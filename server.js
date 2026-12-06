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
    return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  } catch {
    return getInitialData();
  }
}

function writeDb(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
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

  const payload = {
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
  };

  const resp = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const json = await resp.json();
  return { sent: Boolean(json.ok), telegramResponse: json };
}

function applyApprovalDecision(db, reqId, decision) {
  const reqItem = db.pendingRequests[reqId];
  if (!reqItem) return { ok: false, message: 'Request not found' };
  if (reqItem.status !== 'PENDING') {
    return { ok: true, status: reqItem.status, amount: reqItem.amount, alreadyProcessed: true };
  }

  reqItem.status = decision; // 'APPROVED' or 'REJECTED'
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

// State sync endpoint
app.get('/api/bootstrap', (req, res) => {
  const db = readDb();
  res.json({
    settings: db.settings,
    products: db.products,
    users: db.users,
    pendingRequests: Object.values(db.pendingRequests).slice(-25)
  });
});

// Admin: add keys to a product duration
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
  res.json({ ok: true, addedCount: list.length, stockCount: prod.keyStock[durationId].length });
});

// Admin: update demo video URL & maintenance status
app.post('/api/admin/demo-video', (req, res) => {
  const { adminId, productId, demoVideoUrl, updateFileUrl, maintenance } = req.body;
  const db = readDb();
  if (String(adminId) !== String(db.settings.adminId)) {
    return res.status(403).json({ ok: false, message: 'Unauthorized Admin ID' });
  }

  const prod = db.products.find((p) => p.id === productId);
  if (!prod) return res.status(404).json({ ok: false, message: 'Product not found' });

  if (typeof demoVideoUrl === 'string') prod.demoVideoUrl = demoVideoUrl.trim();
  if (typeof updateFileUrl === 'string') prod.updateFileUrl = updateFileUrl.trim();
  if (typeof maintenance === 'boolean') prod.maintenance = maintenance;

  writeDb(db);
  res.json({ ok: true, product: prod });
});

// Admin: update UPI ID & QR image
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

// Create deposit request & send to Telegram Channel for approval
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

// Poll status of a deposit request
app.get('/api/deposits/status/:id', (req, res) => {
  const db = readDb();
  const item = db.pendingRequests[req.params.id];
  if (!item) return res.status(404).json({ ok: false, message: 'Not found' });
  const user = db.users[String(item.userId)] || { walletBalance: 0, todayDeposit: 0 };
  res.json({ ok: true, request: item, walletBalance: user.walletBalance, todayDeposit: user.todayDeposit });
});

// Manual/Admin API approval fallback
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

// Telegram Bot Webhook for inline Approve / Reject buttons in Channel
app.post('/api/telegram/webhook', async (req, res) => {
  const cb = req.body?.callback_query;
  if (!cb || !cb.data) return res.sendStatus(200);

  const [action, reqId] = String(cb.data).split(':');
  const db = readDb();
  let finalText = '';

  if (action === 'approve_dep' || action === 'reject_dep') {
    const decision = action === 'approve_dep' ? 'APPROVED' : 'REJECTED';
    const result = applyApprovalDecision(db, reqId, decision);
    writeDb(db);
    finalText = result.ok
      ? `${decision === 'APPROVED' ? '✅ APPROVED' : '❌ REJECTED'} • Txn \`${reqId}\` (₹${Number(result.amount || 0).toFixed(2)})`
      : `⚠️ ${result.message}`;
  }

  if (BOT_TOKEN) {
    try {
      await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/answerCallbackQuery`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          callback_query_id: cb.id,
          text: decision === 'APPROVED' ? 'Deposit Approved' : 'Deposit Rejected',
          show_alert: false
        })
      });

      if (cb.message?.chat?.id && cb.message?.message_id) {
        const originalText = cb.message.text || '';
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/editMessageText`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: cb.message.chat.id,
            message_id: cb.message.message_id,
            text: `${originalText}\n\n*Decision:* ${finalText}`,
            parse_mode: 'Markdown'
          })
        });
      }
    } catch (_) {}
  }

  res.sendStatus(200);
});

// Consume a key from stock when buying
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
