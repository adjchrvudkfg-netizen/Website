const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data.json');

const BOT_TOKEN = process.env.BOT_TOKEN || '';
const TELEGRAM_CHANNEL_ID = process.env.TELEGRAM_CHANNEL_ID || '';
const ADMIN_ID = String(process.env.ADMIN_ID || '8805135936');

app.use(express.json({ limit: '5mb' }));
app.use(express.static(path.join(__dirname, 'public')));

function getInitialData() {
  return {
    settings: {
      adminId: ADMIN_ID,
      upiId: '9694421148@fam',
      merchantName: 'TATSER BHAI SHOP',
      qrImageUrl: ''
    },
    products: [
      {
        id: 'myth-panel',
        name: 'MYTH PANEL { MAIN ID SAFE }',
        category: 'Android Panel',
        maintenance: false,
        demoVideoUrl: 'https://t.me/TATSAR_SUPPORT',
        updateFileUrl: 'https://t.me/TATSAR_SUPPORT',
        durations: [
          { id: '1h', label: '1 HOURS', price: 13.0 },
          { id: '3h', label: '3 HOURS', price: 17.84 },
          { id: '6h', label: '6 HOURS', price: 26.0 },
          { id: '12h', label: '12 HOURS', price: 41.0 },
          { id: '1d', label: '1 DAYS', price: 49.2 }
        ],
        keyStock: {
          '1h': ['TATSER-MYTH-1H-A101', 'TATSER-MYTH-1H-A102'],
          '3h': ['TATSER-MYTH-3H-B201'],
          '6h': ['TATSER-MYTH-6H-C301'],
          '12h': ['TATSER-MYTH-12H-D401'],
          '1d': ['TATSER-MYTH-1D-E501']
        }
      },
      {
        id: 'xyz-nonroot',
        name: 'XYZ CHEATS FF NONROOT',
        category: 'Non-Root',
        maintenance: true,
        demoVideoUrl: 'https://t.me/TATSAR_SUPPORT',
        updateFileUrl: 'https://t.me/TATSAR_SUPPORT',
        durations: [{ id: '1d', label: '1 DAYS', price: 55.0 }],
        keyStock: { '1d': [] }
      },
      {
        id: 'br-mod-nonroot',
        name: 'BR MOD NONROOT APKMOD FF',
        category: 'Non-Root',
        maintenance: true,
        demoVideoUrl: 'https://t.me/TATSAR_SUPPORT',
        updateFileUrl: 'https://t.me/TATSAR_SUPPORT',
        durations: [{ id: '1d', label: '1 DAYS', price: 45.0 }],
        keyStock: { '1d': [] }
      },
      {
        id: 'delta-proxy-ios',
        name: 'DELTA PROXY IOS IPHONE FF',
        category: 'iOS',
        maintenance: false,
        demoVideoUrl: 'https://t.me/TATSAR_SUPPORT',
        updateFileUrl: 'https://t.me/TATSAR_SUPPORT',
        durations: [
          { id: '1d', label: '1 DAYS', price: 99.0 },
          { id: '7d', label: '7 DAYS', price: 299.0 }
        ],
        keyStock: {
          '1d': ['TATSER-IOS-1D-X901'],
          '7d': ['TATSER-IOS-7D-Z999']
        }
      }
    ],
    users: {
      Aditya1: {
        userId: 'Aditya1',
        username: 'Aditya1',
        email: 'adjchrvudkfg@gmail.com',
        walletBalance: 0,
        todayDeposit: 0
      },
      [ADMIN_ID]: {
        userId: ADMIN_ID,
        username: `Admin_${ADMIN_ID}`,
        email: 'admin@tatsershop.local',
        walletBalance: 0,
        todayDeposit: 0
      }
    },
    pendingRequests: {}
  };
}

function readDb() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      const init = getInitialData();
      fs.writeFileSync(DATA_FILE, JSON.stringify(init, null, 2));
      return init;
    }
    const parsed = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    const init = getInitialData();
    return {
      ...init,
      ...parsed,
      settings: { ...init.settings, ...(parsed.settings || {}) },
      products: Array.isArray(parsed.products) && parsed.products.length ? parsed.products : init.products
    };
  } catch {
    return getInitialData();
  }
}

function writeDb(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}
async function tgCall(method, body) {
  if (!BOT_TOKEN) return { ok: false, reason: 'BOT_TOKEN missing' };
  const resp = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/${method}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  return resp.json();
}

async function sendTelegramApprovalRequest(reqObj) {
  if (!BOT_TOKEN || !TELEGRAM_CHANNEL_ID) {
    return { sent: false, reason: 'BOT_TOKEN or TELEGRAM_CHANNEL_ID not configured' };
  }

  const text = [
    '🔔 *TATSER SHOP - DEPOSIT APPROVAL REQUEST*',
    `• *Txn ID:* \`${reqObj.id}\``,
    `• *User / Admin ID:* \`${reqObj.userId}\``,
    `• *Amount:* *₹${Number(reqObj.amount).toFixed(2)}*`,
    `• *UPI ID:* \`${reqObj.upiId}\``,
    `• *Status:* PENDING`
  ].join('\n');

  const json = await tgCall('sendMessage', {
    chat_id: TELEGRAM_CHANNEL_ID,
    text,
    parse_mode: 'Markdown',
    reply_markup: {
      inline_keyboard: [
        [
          { text: '✅ Approve', callback_data: `approve_dep:${reqObj.id}` },
          { text: '❌ Reject', callback_data: `reject_dep:${reqObj.id}` }
        ]
      ]
    }
  });

  return { sent: Boolean(json.ok), telegramResponse: json };
}

function applyApprovalDecision(db, reqId, decision) {
  const reqItem = db.pendingRequests[reqId];
  if (!reqItem) return { ok: false, message: 'Request not found' };
  if (reqItem.status !== 'PENDING') {
    return { ok: true, status: reqItem.status, amount: reqItem.amount, alreadyProcessed: true };
  }

  reqItem.status = decision;
  reqItem.updatedAt = new Date().toISOString();

  if (decision === 'APPROVED') {
    const uid = String(reqItem.userId);
    if (!db.users[uid]) {
      db.users[uid] = { userId: uid, username: uid, email: '', walletBalance: 0, todayDeposit: 0 };
    }
    const amt = Number(reqItem.amount || 0);
    db.users[uid].walletBalance = Number((Number(db.users[uid].walletBalance || 0) + amt).toFixed(2));
    db.users[uid].todayDeposit = Number((Number(db.users[uid].todayDeposit || 0) + amt).toFixed(2));
  }

  return { ok: true, status: reqItem.status, amount: reqItem.amount, userId: reqItem.userId };
}

function slugifyId(str) {
  return (
    String(str || 'panel')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') +
    '-' +
    Math.random().toString(36).slice(2, 6)
  );
}
app.get('/api/bootstrap', (req, res) => {
  const db = readDb();
  res.json({
    ok: true,
    settings: db.settings,
    products: db.products,
    users: db.users,
    pendingRequests: Object.values(db.pendingRequests).slice(-25)
  });
});

app.post('/api/admin/products/add', (req, res) => {
  const { adminId, name, category, durationLabel, durationId, price, demoVideoUrl, updateFileUrl, maintenance } = req.body;
  const db = readDb();
  if (String(adminId) !== String(db.settings.adminId)) {
    return res.status(403).json({ ok: false, message: 'Unauthorized Admin ID' });
  }
  const cleanName = String(name || '').trim();
  const numPrice = Number(price);
  if (!cleanName || !numPrice || numPrice <= 0) {
    return res.status(400).json({ ok: false, message: 'Product name and valid price required' });
  }

  const dLabel = String(durationLabel || '1 DAYS').trim().toUpperCase();
  const dId = String(durationId || dLabel.toLowerCase().replace(/[^a-z0-9]+/g, '') || '1d');
  const newProd = {
    id: slugifyId(cleanName),
    name: cleanName.toUpperCase(),
    category: String(category || 'Android Panel').trim(),
    maintenance: Boolean(maintenance),
    demoVideoUrl: String(demoVideoUrl || 'https://t.me/TATSAR_SUPPORT').trim(),
    updateFileUrl: String(updateFileUrl || 'https://t.me/TATSAR_SUPPORT').trim(),
    durations: [{ id: dId, label: dLabel, price: numPrice }],
    keyStock: { [dId]: [] }
  };

  db.products.unshift(newProd);
  writeDb(db);
  res.json({ ok: true, product: newProd, products: db.products });
});

app.post('/api/admin/products/price', (req, res) => {
  const { adminId, productId, durationId, durationLabel, price } = req.body;
  const db = readDb();
  if (String(adminId) !== String(db.settings.adminId)) {
    return res.status(403).json({ ok: false, message: 'Unauthorized Admin ID' });
  }
  const prod = db.products.find((p) => p.id === productId);
  if (!prod) return res.status(404).json({ ok: false, message: 'Product not found' });

  const numPrice = Number(price);
  if (!numPrice || numPrice <= 0) {
    return res.status(400).json({ ok: false, message: 'Valid price required' });
  }

  const existingDur = prod.durations.find((d) => d.id === durationId);
  if (existingDur) {
    existingDur.price = numPrice;
    if (durationLabel) existingDur.label = String(durationLabel).trim().toUpperCase();
  } else {
    const label = String(durationLabel || durationId || '1 DAYS').trim().toUpperCase();
    const id = String(durationId || label.toLowerCase().replace(/[^a-z0-9]+/g, ''));
    prod.durations.push({ id, label, price: numPrice });
    if (!prod.keyStock[id]) prod.keyStock[id] = [];
  }

  writeDb(db);
  res.json({ ok: true, product: prod, products: db.products });
});

app.post('/api/admin/keys', (req, res) => {
  const { adminId, productId, durationId, keys } = req.body;
  const db = readDb();
  if (String(adminId) !== String(db.settings.adminId)) {
    return res.status(403).json({ ok: false, message: 'Unauthorized Admin ID' });
  }

  const prod = db.products.find((p) => p.id === productId);
  if (!prod) return res.status(404).json({ ok: false, message: 'Product not found' });

  const list = Array.isArray(keys)
    ? keys.map((k) => String(k).trim()).filter(Boolean)
    : String(keys || '')
        .split(/[\n,]+/)
        .map((k) => k.trim())
        .filter(Boolean);

  if (!prod.keyStock[durationId]) prod.keyStock[durationId] = [];
  prod.keyStock[durationId].push(...list);

  writeDb(db);
  res.json({ ok: true, addedCount: list.length, stockCount: prod.keyStock[durationId].length, products: db.products });
});

app.post('/api/admin/demo-video', (req, res) => {
  const { adminId, productId, category, demoVideoUrl, updateFileUrl, maintenance } = req.body;
  const db = readDb();
  if (String(adminId) !== String(db.settings.adminId)) {
    return res.status(403).json({ ok: false, message: 'Unauthorized Admin ID' });
  }

  const prod = db.products.find((p) => p.id === productId);
  if (!prod) return res.status(404).json({ ok: false, message: 'Product not found' });

  if (typeof category === 'string' && category.trim()) prod.category = category.trim();
  if (typeof demoVideoUrl === 'string') prod.demoVideoUrl = demoVideoUrl.trim();
  if (typeof updateFileUrl === 'string') prod.updateFileUrl = updateFileUrl.trim();
  if (typeof maintenance === 'boolean') prod.maintenance = maintenance;

  writeDb(db);
  res.json({ ok: true, product: prod, products: db.products });
});

app.post('/api/admin/qr-settings', (req, res) => {
  const { adminId, upiId, merchantName, qrImageUrl } = req.body;
  const db = readDb();
  if (String(adminId) !== String(db.settings.adminId)) {
    return res.status(403).json({ ok: false, message: 'Unauthorized Admin ID' });
  }

  if (upiId) db.settings.upiId = String(upiId).trim();
  if (merchantName) db.settings.merchantName = String(merchantName).trim();
  if (typeof qrImageUrl === 'string') db.settings.qrImageUrl = qrImageUrl.trim();

  writeDb(db);
  res.json({ ok: true, settings: db.settings });
});
app.post('/api/deposits/request', async (req, res) => {
  const { id, userId, amount } = req.body;
  const numAmt = Number(amount);
  if (!numAmt || numAmt < 1 || numAmt > 10000) {
    return res.status(400).json({ ok: false, message: 'Invalid amount (₹1 - ₹10,000)' });
  }

  const db = readDb();
  const txnId = id || `TS${Date.now()}`;
  const uid = String(userId || 'Aditya1');

  if (!db.users[uid]) {
    db.users[uid] = { userId: uid, username: uid, email: '', walletBalance: 0, todayDeposit: 0 };
  }

  const reqObj = {
    id: txnId,
    userId: uid,
    amount: numAmt,
    upiId: db.settings.upiId,
    status: 'PENDING',
    createdAt: new Date().toISOString()
  };

  db.pendingRequests[txnId] = reqObj;
  writeDb(db);

  let tgResult = { sent: false };
  try {
    tgResult = await sendTelegramApprovalRequest(reqObj);
  } catch (err) {
    tgResult = { sent: false, error: err.message };
  }

  res.json({ ok: true, request: reqObj, telegram: tgResult });
});

app.get('/api/deposits/status/:id', (req, res) => {
  const db = readDb();
  const item = db.pendingRequests[req.params.id];
  if (!item) return res.status(404).json({ ok: false, message: 'Not found' });
  const user = db.users[String(item.userId)] || { walletBalance: 0, todayDeposit: 0 };
  res.json({ ok: true, request: item, walletBalance: user.walletBalance, todayDeposit: user.todayDeposit });
});

app.post('/api/deposits/decide', (req, res) => {
  const { requestId, decision } = req.body;
  if (!['APPROVED', 'REJECTED'].includes(decision)) {
    return res.status(400).json({ ok: false, message: 'Invalid decision' });
  }
  const db = readDb();
  const out = applyApprovalDecision(db, requestId, decision);
  writeDb(db);
  res.json(out);
});

async function handleChannelAdminCommand(chatId, text) {
  const db = readDb();
  const trimmed = text.trim();

  if (trimmed === '/adminmenu' || trimmed === '/prods') {
    const list = db.products
      .map((p) => `• \`${p.id}\` | *${p.name}* [${p.category}] — ${p.maintenance ? '🛠 MAINT' : '✅ LIVE'}`)
      .join('\n');
    await tgCall('sendMessage', {
      chat_id: chatId,
      parse_mode: 'Markdown',
      text: [
        '🛡️ *TATSER SHOP CHANNEL ADMIN CONTROL*',
        '',
        '*Products:*',
        list || 'No products',
        '',
        '*Commands:*',
        '`/addprod Name | Category | 1 DAYS | 50 | https://...`',
        '`/setprice prodId | durId | 60`',
        '`/setdemo prodId | https://...`',
        '`/toggleprod prodId`'
      ].join('\n')
    });
    return;
  }

  if (trimmed.startsWith('/addprod ')) {
    const parts = trimmed.replace('/addprod ', '').split('|').map((s) => s.trim());
    const [pName, pCat, pDur, pPrice, pDemo] = parts;
    const priceNum = Number(pPrice);
    if (!pName || !priceNum) {
      await tgCall('sendMessage', { chat_id: chatId, text: '❌ Usage: /addprod Name | Category | 1 DAYS | 50 | https://demo-link' });
      return;
    }
    const label = (pDur || '1 DAYS').toUpperCase();
    const dId = label.toLowerCase().replace(/[^a-z0-9]+/g, '') || '1d';
    const created = {
      id: slugifyId(pName),
      name: pName.toUpperCase(),
      category: pCat || 'Android Panel',
      maintenance: false,
      demoVideoUrl: pDemo || 'https://t.me/TATSAR_SUPPORT',
      updateFileUrl: 'https://t.me/TATSAR_SUPPORT',
      durations: [{ id: dId, label, price: priceNum }],
      keyStock: { [dId]: [] }
    };
    db.products.unshift(created);
    writeDb(db);
    await tgCall('sendMessage', {
      chat_id: chatId,
      parse_mode: 'Markdown',
      text: `✅ *Product Added*\n• ID: \`${created.id}\`\n• Name: *${created.name}*\n• Category: *${created.category}*\n• Price: *₹${priceNum.toFixed(2)}* (${label})`
    });
    return;
  }

  if (trimmed.startsWith('/setprice ')) {
    const [pid, did, priceRaw] = trimmed.replace('/setprice ', '').split('|').map((s) => s.trim());
    const priceNum = Number(priceRaw);
    const prod = db.products.find((p) => p.id === pid);
    if (!prod || !priceNum) {
      await tgCall('sendMessage', { chat_id: chatId, text: '❌ Usage: /setprice productId | durationId | newPrice' });
      return;
    }
    const dur = prod.durations.find((d) => d.id === did) || prod.durations[0];
    if (dur) dur.price = priceNum;
    writeDb(db);
    await tgCall('sendMessage', {
      chat_id: chatId,
      parse_mode: 'Markdown',
      text: `✅ *Price Updated* for *${prod.name}* (${dur?.label || did}) → *₹${priceNum.toFixed(2)}*`
    });
    return;
  }

  if (trimmed.startsWith('/setdemo ')) {
    const [pid, demoUrl] = trimmed.replace('/setdemo ', '').split('|').map((s) => s.trim());
    const prod = db.products.find((p) => p.id === pid);
    if (!prod || !demoUrl) {
      await tgCall('sendMessage', { chat_id: chatId, text: '❌ Usage: /setdemo productId | https://demo-link' });
      return;
    }
    prod.demoVideoUrl = demoUrl;
    writeDb(db);
    await tgCall('sendMessage', {
      chat_id: chatId,
      parse_mode: 'Markdown',
      text: `✅ *Demo Video Updated* for *${prod.name}*`
    });
    return;
  }

  if (trimmed.startsWith('/toggleprod ')) {
    const pid = trimmed.replace('/toggleprod ', '').trim();
    const prod = db.products.find((p) => p.id === pid);
    if (!prod) {
      await tgCall('sendMessage', { chat_id: chatId, text: '❌ Product not found' });
      return;
    }
    prod.maintenance = !prod.maintenance;
    writeDb(db);
    await tgCall('sendMessage', {
      chat_id: chatId,
      parse_mode: 'Markdown',
      text: `✅ *${prod.name}* is now *${prod.maintenance ? 'UNDER MAINTENANCE' : 'LIVE'}*`
    });
  }
}
app.post('/api/telegram/webhook', async (req, res) => {
  const post = req.body?.channel_post || req.body?.message;
  if (post?.text && String(post.text).startsWith('/')) {
    try {
      await handleChannelAdminCommand(post.chat.id, post.text);
    } catch (_) {}
    return res.sendStatus(200);
  }

  const cb = req.body?.callback_query;
  if (!cb || !cb.data) return res.sendStatus(200);

  const [action, reqId] = String(cb.data).split(':');
  const decision = action === 'approve_dep' ? 'APPROVED' : action === 'reject_dep' ? 'REJECTED' : null;
  const db = readDb();
  let finalText = '';

  if (decision) {
    const result = applyApprovalDecision(db, reqId, decision);
    writeDb(db);
    finalText = result.ok
      ? `${decision === 'APPROVED' ? '✅ APPROVED' : '❌ REJECTED'} • Txn \`${reqId}\` (₹${Number(result.amount || 0).toFixed(2)})`
      : `⚠️ ${result.message}`;
  }

  if (BOT_TOKEN) {
    try {
      await tgCall('answerCallbackQuery', {
        callback_query_id: cb.id,
        text: decision === 'APPROVED' ? 'Deposit Approved' : 'Deposit Rejected',
        show_alert: false
      });

      if (cb.message?.chat?.id && cb.message?.message_id) {
        const originalText = cb.message.text || '';
        await tgCall('editMessageText', {
          chat_id: cb.message.chat.id,
          message_id: cb.message.message_id,
          text: `${originalText}\n\n*Decision:* ${finalText}`,
          parse_mode: 'Markdown'
        });
      }
    } catch (_) {}
  }

  res.sendStatus(200);
});

app.post('/api/keys/claim', (req, res) => {
  const { productId, durationId } = req.body;
  const db = readDb();
  const prod = db.products.find((p) => p.id === productId);
  if (!prod) return res.status(404).json({ ok: false, message: 'Product not found' });

  const stock = prod.keyStock[durationId] || [];
  const claimed = stock.shift() || null;
  prod.keyStock[durationId] = stock;
  writeDb(db);

  res.json({ ok: true, key: claimed, remainingStock: stock.length });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`TATSER SHOP server running on port ${PORT}`);
});
