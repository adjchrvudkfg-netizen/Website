require('dotenv').config();
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const axios = require('axios');
const { randomUUID } = require('crypto');
const ffmpeg = require('fluent-ffmpeg');
const { GoogleGenAI } = require('@google/genai');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use('/outputs', express.static(path.join(__dirname, 'outputs')));

['uploads', 'temp_clips', 'outputs'].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const jobs = {};

function safeParseJsonArray(rawText) {
  const cleaned = rawText
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/g, '')
    .trim();
  return JSON.parse(cleaned);
}

async function generateMovieStoryboard(storyPrompt, totalSeconds, style, charactersInfo) {
  const clipDuration = 8;
  const totalScenes = Math.max(1, Math.ceil(totalSeconds / clipDuration));

  const systemInstruction = `
    You are a 3D animated movie director (Pixar/Disney/Doraemon style).
    Break the user's story into EXACTLY ${totalScenes} sequential scenes of ${clipDuration} seconds each.
    Style: ${style}.
    Characters provided: ${charactersInfo || 'Generate characters from story prompt and keep their appearance 100% identical in every single scene prompt'}.

    CRITICAL RULE FOR CONSISTENCY:
    In EVERY scene's "visual_prompt", repeat the exact physical appearance, clothing, fur/skin color, and accessories of the characters so the video generator never changes their face or outfit.

    Return ONLY valid JSON array:
    [
      {
        "scene_number": 1,
        "visual_prompt": "Detailed 3D animation prompt with consistent character descriptions, lighting, camera angle",
        "hindi_dialogue": "Short funny/dramatic Hindi dialogue for this 8-second scene"
      }
    ]
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: `${systemInstruction}\n\nStory Idea: ${storyPrompt}`,
    config: { responseMimeType: 'application/json' }
  });

  return safeParseJsonArray(response.text);
}

function createSimpleFallbackClip(clipPath, durationSec = 8) {
  return new Promise((resolve, reject) => {
    ffmpeg()
      .input(`color=c=0x1e1b4b:s=720x1280:r=24:d=${durationSec}`)
      .inputFormat('lavfi')
      .outputOptions([
        '-c:v libx264',
        '-pix_fmt yuv420p',
        '-movflags +faststart'
      ])
      .save(clipPath)
      .on('end', () => resolve(clipPath))
      .on('error', reject);
  });
}

async function renderSingleClipWithRetry(scene, characterImagePaths, jobDir, retries = 2) {
  const clipPath = path.join(jobDir, `scene_${String(scene.scene_number).padStart(4, '0')}.mp4`);
  let lastError = '';

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const hasRealVideoKey =
        process.env.VIDEO_API_KEY &&
        process.env.VIDEO_API_KEY.trim() !== '' &&
        process.env.VIDEO_API_KEY !== 'your_fal_or_replicate_or_veo_api_key_here';

      if (hasRealVideoKey) {
        const referenceImagesBase64 = characterImagePaths.map((imgPath) => {
          const fileBuffer = fs.readFileSync(imgPath);
          const ext = path.extname(imgPath).toLowerCase() === '.png' ? 'png' : 'jpeg';
          return `data:image/${ext};base64,${fileBuffer.toString('base64')}`;
        });

        const payload = {
          prompt: scene.visual_prompt,
          duration: '5',
          aspect_ratio: '9:16'
        };
        if (referenceImagesBase64[0]) {
          payload.image_url = referenceImagesBase64[0];
        }

        const apiRes = await axios.post(
          'https://queue.fal.run/fal-ai/kling-video/v1.6/pro/image-to-video',
          payload,
          {
            headers: {
              Authorization: `Key ${process.env.VIDEO_API_KEY.trim()}`,
              'Content-Type': 'application/json'
            },
            timeout: 180000
          }
        );

        const videoUrl = apiRes.data?.video?.url;
        if (!videoUrl) {
          throw new Error('Video API returned no video URL (async queue status: ' + JSON.stringify(apiRes.data) + ')');
        }

        const writer = fs.createWriteStream(clipPath);
        const videoStream = await axios.get(videoUrl, { responseType: 'stream' });
        videoStream.data.pipe(writer);
        await new Promise((resolve, reject) => {
          writer.on('finish', resolve);
          writer.on('error', reject);
        });
        return clipPath;
      }

      // Bina VIDEO_API_KEY ke safe fallback clip
      return await createSimpleFallbackClip(clipPath, 8);
    } catch (err) {
      lastError = err.response?.data ? JSON.stringify(err.response.data) : err.message;
      console.error(`Scene ${scene.scene_number} attempt ${attempt} failed:`, lastError);
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 2000));
      }
    }
  }

  throw new Error(`Scene ${scene.scene_number} failed: ${lastError}`);
}

function mergeClipsToMovie(clipPaths, finalOutputPath) {
  return new Promise((resolve, reject) => {
    const listFilePath = `${finalOutputPath}_list.txt`;
    const fileContent = clipPaths.map((p) => `file '${path.resolve(p).replace(/'/g, "'\\''")}'`).join('\n');
    fs.writeFileSync(listFilePath, fileContent);

    ffmpeg()
      .input(listFilePath)
      .inputOptions(['-f', 'concat', '-safe', '0'])
      .outputOptions(['-c', 'copy'])
      .save(finalOutputPath)
      .on('end', () => {
        if (fs.existsSync(listFilePath)) fs.unlinkSync(listFilePath);
        resolve(finalOutputPath);
      })
      .on('error', reject);
  });
}

app.post(
  '/api/generate-movie',
  upload.fields([
    { name: 'mainCharacter', maxCount: 1 },
    { name: 'extraCharacters', maxCount: 5 }
  ]),
  async (req, res) => {
    try {
      const { prompt, durationSeconds, style, characterNames } = req.body;
      const totalSeconds = parseInt(durationSeconds, 10) || 16;
      const jobId = randomUUID();

      const characterImages = [];
      if (req.files?.mainCharacter) {
        characterImages.push(req.files.mainCharacter[0].path);
      }
      if (req.files?.extraCharacters) {
        req.files.extraCharacters.forEach((f) => characterImages.push(f.path));
      }

      jobs[jobId] = {
        status: 'scripting',
        progress: 5,
        message: 'Gemini AI aapki story ke scenes bana raha hai...',
        scenes: [],
        downloadUrl: null
      };

      res.json({ success: true, jobId });

      (async () => {
        try {
          const jobDir = path.join(__dirname, 'temp_clips', jobId);
          fs.mkdirSync(jobDir, { recursive: true });

          const scenes = await generateMovieStoryboard(prompt, totalSeconds, style, characterNames);
          jobs[jobId].scenes = scenes;
          jobs[jobId].status = 'rendering';

          const renderedClips = [];
          for (let i = 0; i < scenes.length; i++) {
            jobs[jobId].progress = Math.round(10 + (i / scenes.length) * 80);
            jobs[jobId].message = `Scene ${i + 1} / ${scenes.length} render ho raha hai...`;

            const clipPath = await renderSingleClipWithRetry(scenes[i], characterImages, jobDir);
            renderedClips.push(clipPath);
          }

          jobs[jobId].status = 'merging';
          jobs[jobId].progress = 95;
          jobs[jobId].message = 'Saare scenes ko jodkar final movie banayi ja rahi hai...';

          const finalFileName = `SheruStudio_${jobId}.mp4`;
          const finalOutputPath = path.join(__dirname, 'outputs', finalFileName);
          await mergeClipsToMovie(renderedClips, finalOutputPath);

          jobs[jobId].status = 'completed';
          jobs[jobId].progress = 100;
          jobs[jobId].message = 'Aapki Movie/Video taiyaar hai!';
          jobs[jobId].downloadUrl = `/outputs/${finalFileName}`;
        } catch (bgError) {
          jobs[jobId].status = 'error';
          jobs[jobId].message = bgError.message;
        }
      })();
    } catch (error) {
      res.status(500).json({ success: false, error: error.message });
    }
  }
);

app.get('/api/status/:jobId', (req, res) => {
  const job = jobs[req.params.jobId];
  if (!job) return res.status(404).json({ error: 'Job not found' });
  res.json(job);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Sheru AI Movie Studio running on http://localhost:${PORT}`));
