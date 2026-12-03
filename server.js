require('dotenv').config();
const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const axios = require('axios');
const { v4: uuidv4 } = require('uuid');
const ffmpeg = require('fluent-ffmpeg');
const { GoogleGenAI } = require('@google/genai');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use('/outputs', express.static(path.join(__dirname, 'outputs')));

// Folders ensure karein
['uploads', 'temp_clips', 'outputs'].forEach(dir => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Character Photo Upload Setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`)
});
const upload = multer({ storage });

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Active jobs ka status track karne ke liye
const jobs = {};

/**
 * Step 1: Gemini se poori movie/video ke scenes aur consistent character prompts generate karna
 */
async function generateMovieStoryboard(storyPrompt, totalSeconds, style, charactersInfo) {
  const clipDuration = 8; // Har clip 8 sec ka (aapke uploaded video jaisa)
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
    model: 'gemini-2.5-flash',
    contents: `${systemInstruction}\n\nStory Idea: ${storyPrompt}`,
    config: { responseMimeType: 'application/json' }
  });

  return JSON.parse(response.text);
}

/**
 * Step 2: Single Scene Video Generator (With Auto-Retry taaki error na aaye)
 * Yahan aap Fal.ai (Kling / Wan / Veo) ya Replicate endpoint connect kar sakte hain
 */
async function renderSingleClipWithRetry(scene, characterImagePaths, jobDir, retries = 3) {
  const clipPath = path.join(jobDir, `scene_${String(scene.scene_number).padStart(4, '0')}.mp4`);

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      // Base64 character reference images tayyar karein (agar user ne upload ki hain)
      const referenceImagesBase64 = characterImagePaths.map(imgPath => {
        const fileBuffer = fs.readFileSync(imgPath);
        return `data:image/jpeg;base64,${fileBuffer.toString('base64')}`;
      });

      /* 
        PRODUCTION API CALL EXAMPLE (Fal.ai / Kling / Veo Image-to-Video / Reference-to-Video):
        Jab aap VIDEO_API_KEY lagayenge, toh yeh block real AI video generate karega:
      */
      if (process.env.VIDEO_API_KEY && process.env.VIDEO_API_KEY !== 'your_fal_or_replicate_or_veo_api_key_here') {
        const apiRes = await axios.post(
          'https://queue.fal.run/fal-ai/kling-video/v1.6/pro/image-to-video',
          {
            prompt: scene.visual_prompt,
            image_url: referenceImagesBase64[0] || undefined, // Main character lock
            duration: '10',
            aspect_ratio: '9:16'
          },
          {
            headers: {
              Authorization: `Key ${process.env.VIDEO_API_KEY}`,
              'Content-Type': 'application/json'
            },
            timeout: 180000
          }
        );

        // Video URL download karke clipPath par save karein
        const videoUrl = apiRes.data?.video?.url;
        if (videoUrl) {
          const writer = fs.createWriteStream(clipPath);
          const videoStream = await axios.get(videoUrl, { responseType: 'stream' });
          videoStream.data.pipe(writer);
          await new Promise((resolve, reject) => {
            writer.on('finish', resolve);
            writer.on('error', reject);
          });
          return clipPath;
        }
      }

      // FALLBACK / TEST MODE: Jab tak Video API key nahi dali hai, 8-sec ka test clip banayega taaki pipeline bina error chale
      await new Promise((resolve, reject) => {
        ffmpeg()
          .input('color=c=0x1e1b4b:s=720x1280:d=8')
          .inputFormat('lavfi')
          .outputOptions([
            '-vf',
            `drawtext=text='Scene ${scene.scene_number}':fontcolor=white:fontsize=48:x=(w-text_w)/2:y=(h-text_h)/2`
          ])
          .save(clipPath)
          .on('end', resolve)
          .on('error', reject);
      });

      return clipPath;
    } catch (err) {
      console.error(`Scene ${scene.scene_number} attempt ${attempt} failed:`, err.message);
      if (attempt === retries) throw new Error(`Scene ${scene.scene_number} failed after ${retries} retries.`);
      await new Promise(r => setTimeout(r, 3000)); // 3 sec wait before retry
    }
  }
}

/**
 * Step 3: Saare clips ko jodkar ek single final Movie (.mp4) banana
 */
function mergeClipsToMovie(clipPaths, finalOutputPath) {
  return new Promise((resolve, reject) => {
    const listFilePath = `${finalOutputPath}_list.txt`;
    const fileContent = clipPaths.map(p => `file '${path.resolve(p)}'`).join('\n');
    fs.writeFileSync(listFilePath, fileContent);

    ffmpeg()
      .input(listFilePath)
      .inputOptions(['-f', 'concat', '-safe', '0'])
      .outputOptions(['-c', 'copy'])
      .save(finalOutputPath)
      .on('end', () => {
        fs.unlinkSync(listFilePath);
        resolve(finalOutputPath);
      })
      .on('error', reject);
  });
}

// API Route: Start Movie / Video Generation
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
      const jobId = uuidv4();

      // Uploaded character photos collect karein
      const characterImages = [];
      if (req.files?.mainCharacter) {
        characterImages.push(req.files.mainCharacter[0].path);
      }
      if (req.files?.extraCharacters) {
        req.files.extraCharacters.forEach(f => characterImages.push(f.path));
      }

      jobs[jobId] = {
        status: 'scripting',
        progress: 5,
        message: 'Gemini AI aapki story ke scenes bana raha hai...',
        scenes: [],
        downloadUrl: null
      };

      res.json({ success: true, jobId });

      // Background Processing (Unlimited duration support without browser timeout)
      (async () => {
        try {
          const jobDir = path.join(__dirname, 'temp_clips', jobId);
          fs.mkdirSync(jobDir, { recursive: true });

          const scenes = await generateMovieStoryboard(prompt, totalSeconds, style, characterNames);
          jobs[jobId].scenes = scenes;
          jobs[jobId].status = 'rendering';

          const renderedClips = [];
          for (let i = 0; i < scenes.length; i++) {
            jobs[jobId].progress = Math.round(10 + ((i / scenes.length) * 80));
            jobs[jobId].message = `Scene ${i + 1} / ${scenes.length} render ho raha hai (Character Lock Active)...`;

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

// API Route: Live Progress Check
app.get('/api/status/:jobId', (req, res) => {
  const job = jobs[req.params.jobId];
  if (!job) return res.status(404).json({ error: 'Job not found' });
  res.json(job);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Sheru AI Movie Studio running on http://localhost:${PORT}`));
