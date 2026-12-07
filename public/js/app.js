const STORAGE_KEY = 'tatser_shop_state_v3';
const ADMIN_ID = '8805135936';
const ALL_CATEGORIES = ['All Applications', 'Android Panel', 'Non-Root', 'Root', 'iOS', 'PC'];

const BANNER_ART_SVG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(`
  <svg xmlns="http://www.w3.org/2000/svg" width="800" height="420" viewBox="0 0 800 420">
    <defs>
      <radialGradient id="moon" cx="50%" cy="32%" r="35%">
        <stop offset="0%" stop-color="#e0f2fe"/>
        <stop offset="60%" stop-color="#38bdf8" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#04070d" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#07132b"/>
        <stop offset="100%" stop-color="#03060c"/>
      </linearGradient>
    </defs>
    <rect width="800" height="420" fill="url(#bg)"/>
    <circle cx="400" cy="145" r="145" fill="url(#moon)"/>
    <circle cx="400" cy="145" r="78" fill="#dbeafe" opacity="0.9"/>
    <path d="M90 250 L145 250 L145 235 L90 235 Z M105 235 L105 185 M130 235 L130 185 M85 185 L150 185" stroke="#1d4ed8" stroke-width="5" fill="none"/>
    <path d="M620 245 L695 245 L685 180 L630 180 Z M610 180 L705 180 L658 150 Z" fill="#0f172a" stroke="#2563eb" stroke-width="2"/>
    <polygon points="400,130 330,275 470,275" fill="#1e293b"/>
    <ellipse cx="400" cy="135" rx="95" ry="22" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
    <rect x="372" y="145" width="56" height="24" rx="8" fill="#e2e8f0"/>
    <text x="400" y="345" text-anchor="middle" fill="#38bdf8" font-family="Orbitron, sans-serif" font-size="56" font-weight="900" letter-spacing="4">TATSER</text>
  </svg>
`);

function makeDemoThumb(label, accent = '#38bdf8') {
  return (
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="760" height="380" viewBox="0 0 760 380">
      <rect width="760" height="380" fill="#09101d"/>
      <rect x="18" y="18" width="724" height="344" rx="14" fill="#050911" stroke="${accent}" stroke-width="2" stroke-opacity="0.45"/>
      <circle cx="380" cy="165" r="54" fill="${accent}" fill-opacity="0.16" stroke="${accent}" stroke-width="2"/>
      <polygon points="366,142 406,165 366,188" fill="${accent}"/>
      <text x="380" y="255" text-anchor="middle" fill="#f8fafc" font-family="Orbitron, sans-serif" font-size="22" font-weight="800">${label}</text>
      <text x="380" y="286" text-anchor="middle" fill="#94a3b8" font-family="Plus Jakarta Sans, sans-serif" font-size="14">TATSER SHOP PREVIEW</text>
    </svg>
  `)
  );
}

const DEFAULT_PRODUCTS = [
  {
    id: 'myth-panel',
    name: 'MYTH PANEL { MAIN ID SAFE }',
    category: 'Android Panel',
    maintenance: false,
    demoVideoUrl: 'https://t.me/TATSAR_SUPPORT',
    updateFileUrl: 'https://t.me/TATSAR_SUPPORT',
    thumb: makeDemoThumb('MYTH PANEL PREVIEW', '#38bdf8'),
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
    thumb: makeDemoThumb('XYZ CHEATS NONROOT', '#f59e0b'),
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
    thumb: makeDemoThumb('BR MOD NONROOT', '#f59e0b'),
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
    thumb: makeDemoThumb('DELTA PROXY IOS PREVIEW', '#a855f7'),
    durations: [
      { id: '1d', label: '1 DAYS', price: 99.0 },
      { id: '7d', label: '7 DAYS', price: 299.0 }
    ],
    keyStock: {
      '1d': ['TATSER-IOS-1D-X901'],
      '7d': ['TATSER-IOS-7D-Z999']
    }
  }
];

const TOP_RESELLERS = [
  { rank: 1, username: '@VANSH', role: 'RESELLER', keys: 117 },
  { rank: 2, username: '@Vettri', role: 'RESELLER', keys: 14 },
  { rank: 3, username: '@Ravi', role: 'RESELLER', keys: 6 },
  { rank: 4, username: '@Minhaj', role: 'RESELLER', keys: 4 },
  { rank: 5, username: '@Omkar', role: 'RESELLER', keys: 4 }
];

const defaultState = {
  isLoggedIn: false,
  isAdmin: false,
  adminId: ADMIN_ID,
  settings: {
    adminId: ADMIN_ID,
    upiId: '9694421148@fam',
    merchantName: 'TATSER BHAI SHOP',
    qrImageUrl: ''
  },
  products: DEFAULT_PRODUCTS,
  user: {
    userId: 'Aditya1',
    username: 'Aditya1',
    email: 'adjchrvudkfg@gmail.com',
    password: '123456'
  },
  walletBalance: 0.0,
  todayDeposit: 0.0,
  totalSpent: 0.0,
  todaySalesCount: 0,
  todaySalesAmount: 0.0,
  monthlySalesCount: 0,
  monthlySalesAmount: 0.0,
  referralEarnings: 0.0,
  referralCommissionsCount: 0,
  referredBuyersCount: 0,
  commissionHistory: [],
  keys: [],
  orders: [],
  transactions: []
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(defaultState));
    const parsed = JSON.parse(raw);
    const base = JSON.parse(JSON.stringify(defaultState));
    return {
      ...base,
      ...parsed,
      settings: { ...base.settings, ...(parsed.settings || {}) },
      products: Array.isArray(parsed.products) && parsed.products.length ? parsed.products : DEFAULT_PRODUCTS
    };
  } catch {
    return JSON.parse(JSON.stringify(defaultState));
  }
}

let state = loadState();
let currentRoute = normalizePath(window.location.pathname);
let selectedCategory = 'All Applications';
let expandedProductId = null;
const qtyMap = {};
let qrCountdownInterval = null;
let statusPollInterval = null;
let pendingUpiTxn = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  syncHeaderUI();
}

function normalizePath(pathname) {
  const valid = ['/dashboard', '/keys', '/my-keys', '/orders', '/wallet', '/referral', '/profile', '/admin'];
  return valid.includes(pathname) ? pathname : '/';
}

function navigate(route) {
  const target = normalizePath(route);
  if (target === '/admin' && !state.isAdmin) {
    showToast(`Admin access requires Admin ID ${ADMIN_ID}`);
    return;
  }
  currentRoute = target;
  window.history.pushState({}, '', target);
  closeDrawer();
  render();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('popstate', () => {
  currentRoute = normalizePath(window.location.pathname);
  render();
});

function formatINR(val) {
  return `₹${Number(val || 0).toFixed(2)}`;
}

function showToast(msg) {
  const toast = document.getElementById('toastBox');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.add('hidden'), 2800);
}

function syncHeaderUI() {
  const guestNav = document.getElementById('guestNavActions');
  const authNav = document.getElementById('authNavActions');
  const walletAmt = document.getElementById('topWalletAmount');
  const adminLink = document.querySelector('.admin-only-link');
  const drawerRole = document.getElementById('drawerRoleLabel');

  if (state.isLoggedIn) {
    guestNav?.classList.add('hidden');
    authNav?.classList.remove('hidden');
    if (walletAmt) walletAmt.textContent = formatINR(state.walletBalance);
  } else {
    guestNav?.classList.remove('hidden');
    authNav?.classList.add('hidden');
  }

  if (state.isAdmin) {
    adminLink?.classList.remove('hidden');
    if (drawerRole) drawerRole.textContent = `ADMIN • ${ADMIN_ID}`;
  } else {
    adminLink?.classList.add('hidden');
    if (drawerRole) drawerRole.textContent = 'RESELLER ACCESS';
  }
}

function getStockCount(product, durationId) {
  return (product.keyStock?.[durationId] || []).length;
}

function getTotalProductStock(product) {
  return Object.values(product.keyStock || {}).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);
}
function renderBannerCard() {
  return `
    <section class="card neon-amber banner-card">
      <img class="banner-img" src="${BANNER_ART_SVG}" alt="TATSER Banner" />
      <div class="banner-caption">
        <span>📢</span>
        <span>WELCOME TO RESELLER ACCESS PORTAL</span>
      </div>
    </section>
  `;
}

function renderFooter() {
  return `
    <footer class="site-footer">
      © 2026 TATSER - SHOP RESELLER ACCESS. All rights reserved.
    </footer>
  `;
}

function getQty(productId, durationId) {
  const k = `${productId}:${durationId}`;
  return qtyMap[k] || 1;
}

function setQty(productId, durationId, nextVal) {
  const k = `${productId}:${durationId}`;
  qtyMap[k] = Math.max(1, Math.min(50, nextVal));
  render();
}

function renderStorefrontOrKeys(isKeysPage = false) {
  const categories = [...new Set([...ALL_CATEGORIES, ...state.products.map((p) => p.category)])];
  const filtered =
    selectedCategory === 'All Applications'
      ? state.products
      : state.products.filter((p) => p.category === selectedCategory);

  const cardsHtml = filtered
    .map((p) => {
      const isExpanded = expandedProductId === p.id;
      const totalStock = getTotalProductStock(p);

      const durationsHtml = isExpanded
        ? `
          <div class="durations-wrap">
            ${p.durations
              .map((d) => {
                const q = getQty(p.id, d.id);
                const stockLeft = getStockCount(p, d.id);
                return `
                  <div class="duration-row">
                    <div class="duration-top">
                      <span class="duration-label">${d.label} (${stockLeft} in stock)</span>
                      <span class="duration-price">${formatINR(d.price)}</span>
                    </div>
                    <div class="duration-bottom">
                      <div class="qty-box">
                        <button type="button" class="qty-btn" data-qty-delta="-1" data-pid="${p.id}" data-did="${d.id}">-</button>
                        <span class="qty-val">${q}</span>
                        <button type="button" class="qty-btn" data-qty-delta="1" data-pid="${p.id}" data-did="${d.id}">+</button>
                      </div>
                      <button type="button" class="btn-buy-pink" data-buy-pid="${p.id}" data-buy-did="${d.id}">BUY NOW</button>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </div>
        `
        : '';

      return `
        <article class="card neon-cyan product-card">
          <div class="media-stage ${p.maintenance ? 'is-maintenance' : ''}">
            <img src="${p.thumb || makeDemoThumb(p.name, '#38bdf8')}" alt="${p.name}" />
            ${!p.maintenance ? `<span class="demo-chip">▶ Demo</span><span class="stock-chip">🔑 Stock: ${totalStock}</span><button type="button" class="play-overlay-btn" data-demo-pid="${p.id}">▶</button>` : ''}
            ${
              p.maintenance
                ? `
              <div class="maintenance-badge">
                <div class="m-title">🛠 UNDER MAINTENANCE</div>
                <div class="m-sub">TEMPORARILY UNAVAILABLE</div>
              </div>
            `
                : ''
            }
          </div>

          <h3 class="product-title">${p.name}</h3>
          <div style="text-align:center;font-size:0.72rem;color:#94a3b8;margin-top:4px;">Category: <strong style="color:#38bdf8;">${p.category}</strong></div>

          <div class="action-row-2">
            <button type="button" class="btn-dark-action" data-update-pid="${p.id}">📄 CHECK UPDATE FILE</button>
            <button type="button" class="btn-dark-action" data-demo-pid="${p.id}">▶ CHECK VIDEO / FEEDBACK</button>
          </div>

          ${
            !p.maintenance
              ? `<button type="button" class="btn-purchase-key" data-toggle-durations="${p.id}">PURCHASE KEY</button>`
              : ''
          }
          ${durationsHtml}
        </article>
      `;
    })
    .join('');

  return `
    ${isKeysPage ? renderBannerCard() : ''}
    <section class="card neon-cyan filter-box">
      <div class="filter-label">SELECT CATEGORY / MOD</div>
      <select class="select-input" id="categoryFilterSelect">
        ${categories.map((c) => `<option value="${c}" ${c === selectedCategory ? 'selected' : ''}>${c}</option>`).join('')}
      </select>
      ${
        state.isAdmin
          ? `<button type="button" class="btn-purple" style="width:100%;" data-go="/admin">🛡️ Open Admin Panel (${ADMIN_ID})</button>`
          : ''
      }
    </section>
    ${cardsHtml || `<section class="card neon-amber center-card"><div class="empty-title">No products in "${selectedCategory}"</div></section>`}
    ${renderFooter()}
  `;
}
function renderDashboard() {
  const neededForReseller = Math.max(0, 10 - state.totalSpent);
  const progressPct = Math.min(100, Math.round((state.totalSpent / 10) * 100));
  const unlockedCount = state.totalSpent >= 10 ? 10 : 0;

  const leaderboardRows = TOP_RESELLERS.map(
    (r) => `
      <tr>
        <td>#${r.rank}</td>
        <td>${r.username}</td>
        <td><span class="role-pill">${r.role}</span></td>
        <td><span class="keys-pill">${r.keys}</span></td>
        <td><span class="masked-buy">₹ *****</span></td>
      </tr>
    `
  ).join('');

  return `
    ${renderBannerCard()}

    <section class="card neon-pink center-card">
      <div class="small-label">💼 TOTAL CURRENT BALANCE</div>
      <div class="big-pink-balance">${formatINR(state.walletBalance)}</div>
    </section>

    <section class="card neon-green">
      <div class="progress-head">
        <span>👑 RESELLER UNLOCK PROGRESS</span>
        <span>[${unlockedCount}/10]</span>
      </div>
      <div class="progress-track">
        <div class="progress-fill" style="width: ${progressPct}%;"></div>
      </div>
      <p class="progress-sub">
        ${
          neededForReseller > 0
            ? `Spend <strong style="color:#fff;">${formatINR(neededForReseller)}</strong> more to become a Reseller`
            : `<strong style="color:#34d399;">Reseller Tier Unlocked!</strong>`
        }
      </p>
    </section>

    <section class="stats-2">
      <div class="card neon-cyan">
        <div class="small-label">🛒 TODAY SALES</div>
        <div class="stat-num">${state.todaySalesCount}</div>
        <div class="stat-foot">
          <span>U: ${state.todaySalesCount}</span>
          <span>Me: ${formatINR(state.todaySalesAmount)}</span>
        </div>
      </div>
      <div class="card neon-purple">
        <div class="small-label">📅 MONTHLY SALES</div>
        <div class="stat-num">${state.monthlySalesCount}</div>
        <div class="stat-foot">
          <span>U: ${state.monthlySalesCount}</span>
          <span>Me: ${formatINR(state.monthlySalesAmount)}</span>
        </div>
      </div>
    </section>

    <section class="card neon-amber">
      <div class="leaderboard-head">
        <span>🏆 5 TOP RESELLERS</span>
        <span class="swipe-hint">↔ SWIPE TO SLIDE</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>RANK</th>
              <th>USERNAME</th>
              <th>ROLE</th>
              <th>KEYS</th>
              <th>BUY</th>
            </tr>
          </thead>
          <tbody>${leaderboardRows}</tbody>
        </table>
      </div>
    </section>

    <section class="tiles-grid">
      <button type="button" class="tile-btn neon-cyan" data-go="/wallet">
        <span class="tile-icon">💳</span>
        <span>DEPOSIT</span>
      </button>
      <button type="button" class="tile-btn neon-pink" data-go="/keys">
        <span class="tile-icon">🛒</span>
        <span>BUY KEYS</span>
      </button>
      <button type="button" class="tile-btn neon-amber" data-go="/my-keys">
        <span class="tile-icon">🔑</span>
        <span>MY KEYS</span>
      </button>
      <button type="button" class="tile-btn neon-green" data-go="/orders">
        <span class="tile-icon">🕒</span>
        <span>HISTORY</span>
      </button>
      <button type="button" class="tile-btn neon-amber" data-go="/referral">
        <span class="tile-icon">🎁</span>
        <span>REFERRAL</span>
      </button>
      <button type="button" class="tile-btn neon-purple" data-go="${state.isAdmin ? '/admin' : '/profile'}">
        <span class="tile-icon">${state.isAdmin ? '🛡️' : '👤'}</span>
        <span>${state.isAdmin ? 'ADMIN' : 'PROFILE'}</span>
      </button>
    </section>

    ${renderFooter()}
  `;
}

function renderReferral() {
  const refUrl = `${window.location.origin}/register?ref=${encodeURIComponent(state.user.username)}`;
  const rowsHtml =
    state.commissionHistory.length === 0
      ? `
        <div class="empty-state">
          <div class="empty-icon">📥</div>
          <div class="empty-title">No commission earned yet. Share your referral link to start earning!</div>
        </div>
      `
      : `
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>#</th><th>REFERRED USER</th><th>COMMISSION</th><th>DATE</th></tr>
            </thead>
            <tbody>
              ${state.commissionHistory
                .map(
                  (c, i) => `
                <tr>
                  <td>${i + 1}</td>
                  <td>${c.user}</td>
                  <td style="color:#34d399;">+${formatINR(c.amount)}</td>
                  <td>${c.date}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;

  return `
    <section class="card neon-green">
      <div class="small-label" style="color:#34d399;">💰 TOTAL REFERRAL EARNING</div>
      <div class="ref-big-amount">${formatINR(state.referralEarnings)}</div>
      <div class="ref-stats-2">
        <div class="ref-mini-box">
          <div class="small-label">COMMISSIONS</div>
          <div style="font-size:1.3rem;font-weight:800;margin-top:4px;">${state.referralCommissionsCount}</div>
        </div>
        <div class="ref-mini-box">
          <div class="small-label">REFERRED BUYERS</div>
          <div style="font-size:1.3rem;font-weight:800;margin-top:4px;">${state.referredBuyersCount}</div>
        </div>
      </div>
    </section>

    <section class="card neon-cyan">
      <h3 class="section-heading">🔗 Your Referral Link</h3>
      <p class="section-sub">Share this link. When someone registers through it and buys a key, you earn 5% — forever.</p>
      <div class="ref-link-box" id="referralLinkText">${refUrl}</div>
      <button type="button" class="btn-copy-green" id="copyReferralBtn">📋 Copy Link</button>
      <div class="share-row">
        <span class="small-label">SHARE:</span>
        <button type="button" class="share-btn" data-share="whatsapp">WhatsApp</button>
        <button type="button" class="share-btn" data-share="telegram">Telegram</button>
        <button type="button" class="share-btn" data-share="x">𝕏 X</button>
      </div>
    </section>

    <section class="card neon-cyan">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h3 class="section-heading" style="margin:0;">🕒 Commission History</h3>
        <span class="small-label">${state.commissionHistory.length} records</span>
      </div>
      ${rowsHtml}
    </section>

    <section class="card neon-cyan step-card">
      <div class="step-icon">🔗</div>
      <div class="step-title">1. Share Link</div>
      <div class="step-desc">Send your referral link to friends &amp; customers.</div>
    </section>

    <section class="card neon-cyan step-card">
      <div class="step-icon">👤+</div>
      <div class="step-title">2. They Register</div>
      <div class="step-desc">They sign up using your link and buy keys.</div>
    </section>

    <section class="card neon-cyan step-card">
      <div class="step-icon">💵</div>
      <div class="step-title">3. You Earn 5%</div>
      <div class="step-desc">5% of every purchase — lifetime, auto in wallet.</div>
    </section>

    ${renderFooter()}
  `;
}
function renderProfile() {
  return `
    ${renderBannerCard()}

    <section class="card neon-cyan">
      <h3 class="section-heading">My Settings</h3>
      <p class="section-sub">Configure profile settings, change security passwords, or reset device logs.</p>
      <div class="badge-count">👤 ${state.user.username} ${state.isAdmin ? `(Admin: ${ADMIN_ID})` : ''}</div>
    </section>

    <section class="card neon-cyan">
      <h3 class="section-heading">👤 Update Profile</h3>
      <form id="updateProfileForm">
        <label class="field-label">
          <span>USERNAME *</span>
          <input type="text" id="profileUsername" value="${state.user.username}" required />
        </label>
        <label class="field-label">
          <span>EMAIL ADDRESS *</span>
          <input type="email" id="profileEmail" value="${state.user.email}" required />
        </label>
        <button type="submit" class="btn-cyan">💾 Save Profile</button>
      </form>
    </section>

    <section class="card neon-purple">
      <h3 class="section-heading">🔒 Change Password</h3>
      <form id="changePasswordForm">
        <label class="field-label">
          <span>CURRENT PASSWORD *</span>
          <input type="password" id="currentPassInput" placeholder="Enter current password" required />
        </label>
        <label class="field-label">
          <span>NEW PASSWORD *</span>
          <input type="password" id="newPassInput" placeholder="Min 6 characters" minlength="6" required />
        </label>
        <label class="field-label">
          <span>CONFIRM NEW PASSWORD *</span>
          <input type="password" id="confirmPassInput" placeholder="Re-enter new password" minlength="6" required />
        </label>
        <button type="submit" class="btn-purple" style="width:100%;">🔑 Update Password</button>
      </form>
    </section>

    <section class="card neon-red">
      <h3 class="section-heading">↻ Device Authorization</h3>
      <p class="section-sub">Reset device logs if you are unable to login due to device locked restrictions.</p>
      <form id="resetDeviceForm">
        <label class="field-label">
          <span>CONFIRM PASSWORD *</span>
          <input type="password" id="resetDevicePassInput" placeholder="Enter account password" required />
        </label>
        <button type="submit" class="btn-red-outline">↻ Reset Authorized Device</button>
      </form>
    </section>

    ${renderFooter()}
  `;
}

function renderOrders() {
  const hasOrders = state.orders.length > 0;
  return `
    <div class="banner-caption" style="padding:0 4px;">
      <span>📢</span>
      <span>WELCOME TO RESELLER ACCESS PORTAL</span>
    </div>

    <section class="card neon-cyan">
      <h3 class="section-heading">My Orders</h3>
      <p class="section-sub">View and track the status of your purchases.</p>
      <div class="badge-count">🧾 ${state.orders.length} Orders</div>
    </section>

    <section class="card neon-purple">
      <h3 class="section-heading">🕒 Order History</h3>
      <div class="table-wrap" style="margin-top:10px;">
        <table>
          <thead>
            <tr>
              <th>ORDER DETAILS</th>
              <th>DATE</th>
              <th>STATUS</th>
              <th>AMOUNT</th>
            </tr>
          </thead>
          <tbody>
            ${
              hasOrders
                ? state.orders
                    .map(
                      (o) => `
                  <tr>
                    <td>${o.details}</td>
                    <td>${o.date}</td>
                    <td style="color:#34d399;">${o.status}</td>
                    <td>${formatINR(o.amount)}</td>
                  </tr>
                `
                    )
                    .join('')
                : ''
            }
          </tbody>
        </table>
      </div>

      ${
        !hasOrders
          ? `
        <div class="empty-state">
          <div class="empty-icon">📦</div>
          <div class="empty-title">You haven't made any orders yet.</div>
          <button type="button" class="btn-purple" data-go="/keys">Go to Store →</button>
        </div>
      `
          : ''
      }
    </section>

    ${renderFooter()}
  `;
}

function renderMyKeys() {
  const hasKeys = state.keys.length > 0;
  return `
    ${renderBannerCard()}

    <section class="card neon-cyan">
      <h3 class="section-heading">My Keys</h3>
      <div class="badge-count" style="margin-top:8px;">🔑 ${state.keys.length} Keys</div>
    </section>

    <section class="card neon-purple">
      <h3 class="section-heading">🔑 Purchased Keys History</h3>
      ${
        hasKeys
          ? `
          <div style="margin-top:12px;">
            ${state.keys
              .map(
                (k) => `
              <div class="key-item">
                <div>
                  <div style="font-weight:800;font-size:0.86rem;">${k.product} (${k.duration})</div>
                  <div class="key-code">${k.code}</div>
                </div>
                <button type="button" class="share-btn" data-copy-key="${k.code}">Copy</button>
              </div>
            `
              )
              .join('')}
          </div>
        `
          : `
          <div class="empty-state">
            <div class="empty-icon">📦</div>
            <div class="empty-title">No Keys Purchased Yet</div>
            <div class="empty-desc">You have not purchased any keys yet. Visit the store to buy keys.</div>
            <button type="button" class="btn-purple" data-go="/keys">🛍 Go to Buy Keys</button>
          </div>
        `
      }
    </section>

    ${renderFooter()}
  `;
}

function renderWallet() {
  const txRows =
    state.transactions.length === 0
      ? `
        <div class="empty-state">
          <div class="empty-icon">🧾</div>
          <div class="empty-desc" style="margin:0;">No transaction history available.</div>
        </div>
      `
      : `
        <div class="table-wrap" style="margin-top:10px;">
          <table>
            <thead>
              <tr>
                <th>TRANSACTION ID</th>
                <th>TYPE</th>
                <th>REFERENCE / DETAILS</th>
                <th>DATE</th>
                <th>AMOUNT</th>
              </tr>
            </thead>
            <tbody>
              ${state.transactions
                .map(
                  (t) => `
                <tr>
                  <td style="font-family:monospace;">${t.id}</td>
                  <td>${t.type}</td>
                  <td>${t.ref}</td>
                  <td>${t.date}</td>
                  <td style="color:${t.status === 'REJECTED' ? '#f87171' : '#34d399'};">${t.status === 'REJECTED' ? 'REJECTED' : '+' + formatINR(t.amount)}</td>
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      `;

  return `
    ${renderBannerCard()}

    <section class="card neon-cyan center-card">
      <div class="small-label">CURRENT BALANCE</div>
      <div style="font-family:'Orbitron',sans-serif;font-size:1.7rem;font-weight:900;margin-top:8px;">${formatINR(state.walletBalance)}</div>
    </section>

    <section class="card neon-cyan center-card">
      <div class="small-label">TODAY DEPOSIT</div>
      <div style="font-family:'Orbitron',sans-serif;font-size:1.7rem;font-weight:900;margin-top:8px;">${formatINR(state.todayDeposit)}</div>
    </section>

    <section class="card neon-green center-card">
      <div style="font-weight:800;font-size:1.05rem;margin-bottom:6px;">⚡ Instant UPI Deposit</div>
      <div style="font-size:0.78rem;color:#94a3b8;margin-bottom:12px;">UPI: <strong style="color:#fff;">${state.settings.upiId}</strong> • Telegram Channel Approval</div>
      <button type="button" class="btn-yt-red" id="howToDepositBtn">▶ HOW TO DEPOSIT?</button>
    </section>

    <section class="card neon-purple">
      <form id="upiDepositForm">
        <label class="field-label">
          <span>AMOUNT (₹)</span>
          <input type="number" id="upiAmountInput" min="1" max="10000" step="0.01" placeholder="Enter amount (Min ₹1 / Max ₹10,000)" required />
        </label>
        <button type="submit" class="btn-purple" style="width:100%;">⚡ PAY INSTANTLY</button>
      </form>
    </section>

    <section class="card neon-cyan">
      <h3 class="section-heading">🧾 Transaction History</h3>
      ${txRows}
    </section>

    ${renderFooter()}
  `;
}
async function pollDepositApproval(txnId) {
  clearInterval(statusPollInterval);
  statusPollInterval = setInterval(async () => {
    try {
      const res = await fetch(`/api/deposits/status/${encodeURIComponent(txnId)}`);
      if (!res.ok) return;
      const data = await res.json();
      const status = data?.request?.status;
      const statusEl = document.getElementById('qrApprovalStatus');
      if (status === 'APPROVED') {
        clearInterval(statusPollInterval);
        if (statusEl) {
          statusEl.textContent = '✅ Approved on Telegram Channel! Wallet Credited.';
          statusEl.style.color = '#34d399';
        }
        state.walletBalance = Number(data.walletBalance ?? state.walletBalance);
        state.todayDeposit = Number(data.todayDeposit ?? state.todayDeposit);
        const existingTx = state.transactions.find((t) => t.id === txnId);
        if (existingTx) existingTx.status = 'APPROVED';
        saveState();
        setTimeout(() => {
          closeUpiCheckoutModal();
          render();
          showToast('Deposit approved via Telegram Channel');
        }, 900);
      } else if (status === 'REJECTED') {
        clearInterval(statusPollInterval);
        if (statusEl) {
          statusEl.textContent = '❌ Rejected on Telegram Channel.';
          statusEl.style.color = '#f87171';
        }
        const existingTx = state.transactions.find((t) => t.id === txnId);
        if (existingTx) existingTx.status = 'REJECTED';
        saveState();
      }
    } catch (_) {}
  }, 3000);
}

async function openUpiCheckoutModal(amount) {
  const txnId = 'TS' + Array.from({ length: 14 }, () => '0123456789ABCDEF'[Math.floor(Math.random() * 16)]).join('');
  const upiId = state.settings.upiId || '9694421148@fam';
  const merchantName = encodeURIComponent(state.settings.merchantName || 'TATSER BHAI SHOP');
  const upiString = `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${merchantName}&tr=${txnId}&am=${Number(amount).toFixed(2)}&cu=INR`;

  pendingUpiTxn = {
    id: txnId,
    amount: Number(amount),
    date: new Date().toLocaleDateString('en-IN')
  };

  document.getElementById('qrMerchantName').textContent = state.settings.merchantName || 'TATSER BHAI SHOP';
  document.getElementById('qrUpiIdLabel').textContent = upiId;
  document.getElementById('qrAmountDisplay').textContent = formatINR(amount);
  document.getElementById('qrTxnDisplay').textContent = `Transaction ID: ${txnId}`;

  const statusEl = document.getElementById('qrApprovalStatus');
  statusEl.textContent = 'Sending request to Telegram Channel for approval...';
  statusEl.style.color = '#fbbf24';

  document.getElementById('gpayDeepLink').href = upiString;
  document.getElementById('paytmDeepLink').href = upiString;

  const customImg = document.getElementById('qrCustomImage');
  const canvas = document.getElementById('upiQrCanvas');

  if (state.settings.qrImageUrl) {
    customImg.src = state.settings.qrImageUrl;
    customImg.classList.remove('hidden');
    canvas.classList.add('hidden');
  } else {
    customImg.classList.add('hidden');
    canvas.classList.remove('hidden');

    if (window.QRCode && typeof window.QRCode.toCanvas === 'function') {
      window.QRCode.toCanvas(
        canvas,
        upiString,
        {
          width: 210,
          margin: 2,
          color: {
            dark: '#04070d',
            light: '#ffffff'
          }
        },
        (err) => {
          if (err) {
            customImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=210x210&data=${encodeURIComponent(upiString)}`;
            customImg.classList.remove('hidden');
            canvas.classList.add('hidden');
          }
        }
      );
    } else {
      customImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=210x210&data=${encodeURIComponent(upiString)}`;
      customImg.classList.remove('hidden');
      canvas.classList.add('hidden');
    }
  }

  state.transactions.unshift({
    id: txnId,
    type: 'UPI DEPOSIT',
    ref: `${upiId} (Pending Telegram Approval)`,
    date: pendingUpiTxn.date,
    amount: Number(amount),
    status: 'PENDING'
  });
  saveState();

  try {
    const resp = await fetch('/api/deposits/request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        id: txnId,
        userId: state.user.userId || state.user.username,
        amount: Number(amount)
      })
    });
    const out = await resp.json();
    if (out?.telegram?.sent) {
      statusEl.textContent = '📨 Approval request sent to Telegram Channel! Waiting for Approve/Reject.';
    } else {
      statusEl.textContent = '⚠️ Request created. Set BOT_TOKEN & TELEGRAM_CHANNEL_ID + /setWebhook for live approval.';
    }
  } catch {
    statusEl.textContent = '⚠️ Offline mode: request recorded locally.';
  }

  document.getElementById('upiQrModal').classList.remove('hidden');

  let remaining = 8 * 60;
  clearInterval(qrCountdownInterval);
  const updateTimerLabel = () => {
    const mins = String(Math.floor(remaining / 60)).padStart(2, '0');
    const secs = String(remaining % 60).padStart(2, '0');
    document.getElementById('qrTimerDisplay').textContent = `${mins}:${secs}`;
    if (remaining <= 0) {
      clearInterval(qrCountdownInterval);
      closeUpiCheckoutModal();
      showToast('Payment session expired');
    }
    remaining -= 1;
  };
  updateTimerLabel();
  qrCountdownInterval = setInterval(updateTimerLabel, 1000);

  pollDepositApproval(txnId);
}

function closeUpiCheckoutModal() {
  clearInterval(qrCountdownInterval);
  clearInterval(statusPollInterval);
  document.getElementById('upiQrModal').classList.add('hidden');
}

async function handleBuyDuration(productId, durationId) {
  if (!state.isLoggedIn) {
    openLoginModal();
    showToast('Please sign in first to purchase keys');
    return;
  }

  const prod = state.products.find((p) => p.id === productId);
  const dur = prod?.durations.find((d) => d.id === durationId);
  if (!prod || !dur) return;

  const qty = getQty(productId, durationId);
  const totalPrice = Number((dur.price * qty).toFixed(2));

  if (state.walletBalance < totalPrice) {
    showToast(`Insufficient balance (${formatINR(state.walletBalance)}). Please deposit first.`);
    navigate('/wallet');
    return;
  }

  const nowStr = new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
  const createdKeys = [];

  for (let i = 0; i < qty; i++) {
    let keyCode = null;
    try {
      const r = await fetch('/api/keys/claim', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, durationId })
      });
      if (r.ok) {
        const d = await r.json();
        keyCode = d.key;
      }
    } catch (_) {}

    if (!keyCode) {
      const localStock = prod.keyStock?.[durationId] || [];
      keyCode = localStock.shift() || `TATSER-${Math.random().toString(36).substring(2, 8).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    }

    createdKeys.push(keyCode);
    state.keys.unshift({
      product: prod.name,
      duration: dur.label,
      code: keyCode,
      date: nowStr
    });
  }

  state.walletBalance = Number((state.walletBalance - totalPrice).toFixed(2));
  state.totalSpent = Number((state.totalSpent + totalPrice).toFixed(2));
  state.todaySalesCount += qty;
  state.todaySalesAmount = Number((state.todaySalesAmount + totalPrice).toFixed(2));
  state.monthlySalesCount += qty;
  state.monthlySalesAmount = Number((state.monthlySalesAmount + totalPrice).toFixed(2));

  state.orders.unshift({
    details: `${prod.name} • ${dur.label} x${qty}`,
    date: nowStr,
    status: 'COMPLETED',
    amount: totalPrice
  });

  saveState();
  render();
  showToast(`Purchased ${qty} key(s): ${createdKeys[0]}`);
}
function render() {
  const root = document.getElementById('appRoot');
  if (!root) return;

  if (!state.isLoggedIn) {
    root.innerHTML = renderStorefrontOrKeys(false);
  } else {
    switch (currentRoute) {
      case '/dashboard':
        root.innerHTML = renderDashboard();
        break;
      case '/keys':
        root.innerHTML = renderStorefrontOrKeys(true);
        break;
      case '/my-keys':
        root.innerHTML = renderMyKeys();
        break;
      case '/orders':
        root.innerHTML = renderOrders();
        break;
      case '/wallet':
        root.innerHTML = renderWallet();
        break;
      case '/referral':
        root.innerHTML = renderReferral();
        break;
      case '/profile':
        root.innerHTML = renderProfile();
        break;
      case '/admin':
        root.innerHTML = renderAdminPanel();
        break;
      default:
        root.innerHTML = renderStorefrontOrKeys(false);
    }
  }

  bindDynamicEvents();
  syncHeaderUI();
}

function bindDynamicEvents() {
  const catSelect = document.getElementById('categoryFilterSelect');
  if (catSelect) {
    catSelect.addEventListener('change', (e) => {
      selectedCategory = e.target.value;
      render();
    });
  }

  document.querySelectorAll('[data-toggle-durations]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pid = btn.getAttribute('data-toggle-durations');
      expandedProductId = expandedProductId === pid ? null : pid;
      render();
    });
  });

  document.querySelectorAll('[data-qty-delta]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pid = btn.getAttribute('data-pid');
      const did = btn.getAttribute('data-did');
      const delta = Number(btn.getAttribute('data-qty-delta'));
      setQty(pid, did, getQty(pid, did) + delta);
    });
  });

  document.querySelectorAll('[data-buy-pid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      handleBuyDuration(btn.getAttribute('data-buy-pid'), btn.getAttribute('data-buy-did'));
    });
  });

  document.querySelectorAll('[data-demo-pid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prod = state.products.find((p) => p.id === btn.getAttribute('data-demo-pid'));
      if (prod?.demoVideoUrl) {
        window.open(prod.demoVideoUrl, '_blank', 'noopener,noreferrer');
        showToast(`Opening demo video for ${prod.name}`);
      }
    });
  });

  document.querySelectorAll('[data-update-pid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prod = state.products.find((p) => p.id === btn.getAttribute('data-update-pid'));
      if (prod?.updateFileUrl) {
        window.open(prod.updateFileUrl, '_blank', 'noopener,noreferrer');
        showToast(`Opening update file for ${prod.name}`);
      }
    });
  });

  document.querySelectorAll('[data-go]').forEach((btn) => {
    btn.addEventListener('click', () => navigate(btn.getAttribute('data-go')));
  });

  document.querySelectorAll('[data-copy-key]').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigator.clipboard?.writeText(btn.getAttribute('data-copy-key'));
      showToast('License key copied');
    });
  });

  const copyRefBtn = document.getElementById('copyReferralBtn');
  if (copyRefBtn) {
    copyRefBtn.addEventListener('click', () => {
      const txt = document.getElementById('referralLinkText')?.textContent || '';
      navigator.clipboard?.writeText(txt);
      showToast('Referral link copied');
    });
  }

  document.querySelectorAll('[data-share]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const refUrl = encodeURIComponent(document.getElementById('referralLinkText')?.textContent || '');
      const ch = btn.getAttribute('data-share');
      if (ch === 'whatsapp') window.open(`https://wa.me/?text=${refUrl}`, '_blank');
      else if (ch === 'telegram') window.open(`https://t.me/share/url?url=${refUrl}`, '_blank');
      else window.open(`https://twitter.com/intent/tweet?url=${refUrl}`, '_blank');
    });
  });

  const howToDepBtn = document.getElementById('howToDepositBtn');
  if (howToDepBtn) {
    howToDepBtn.addEventListener('click', () =>
      showToast(`Pay to ${state.settings.upiId} via QR/GPay/Paytm; approval comes from Telegram channel`)
    );
  }

  const upiForm = document.getElementById('upiDepositForm');
  if (upiForm) {
    upiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const amt = Number(document.getElementById('upiAmountInput').value);
      if (!amt || amt < 1 || amt > 10000) {
        showToast('Enter an amount between ₹1 and ₹10,000');
        return;
      }
      openUpiCheckoutModal(amt);
    });
  }

  const addProdForm = document.getElementById('adminAddProductForm');
  if (addProdForm) {
    addProdForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('newProdNameInput').value.trim();
      const category = document.getElementById('newProdCatSelect').value;
      const durationLabel = document.getElementById('newProdDurInput').value.trim() || '1 DAYS';
      const price = Number(document.getElementById('newProdPriceInput').value);
      const demoVideoUrl = document.getElementById('newProdDemoInput').value.trim() || 'https://t.me/TATSAR_SUPPORT';
      if (!name || !price) return;

      try {
        const r = await fetch('/api/admin/products/add', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ adminId: ADMIN_ID, name, category, durationLabel, price, demoVideoUrl })
        });
        const out = await r.json();
        if (out?.products) state.products = out.products;
      } catch (_) {
        const dId = durationLabel.toLowerCase().replace(/[^a-z0-9]+/g, '') || '1d';
        state.products.unshift({
          id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Date.now().toString().slice(-4),
          name: name.toUpperCase(),
          category,
          maintenance: false,
          demoVideoUrl,
          updateFileUrl: 'https://t.me/TATSAR_SUPPORT',
          durations: [{ id: dId, label: durationLabel.toUpperCase(), price }],
          keyStock: { [dId]: [] }
        });
      }
      saveState();
      render();
      showToast('Product added');
    });
  }

  const priceForm = document.getElementById('adminPriceForm');
  if (priceForm) {
    priceForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const productId = document.getElementById('adminPriceProdSelect').value;
      const durationId = document.getElementById('adminPriceDurIdInput').value.trim();
      const price = Number(document.getElementById('adminPriceValInput').value);
      if (!productId || !durationId || !price) return;

      try {
        const r = await fetch('/api/admin/products/price', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ adminId: ADMIN_ID, productId, durationId, price })
        });
        const out = await r.json();
        if (out?.products) state.products = out.products;
      } catch (_) {
        const prod = state.products.find((p) => p.id === productId);
        const dur = prod?.durations.find((d) => d.id === durationId) || prod?.durations[0];
        if (dur) dur.price = price;
      }
      saveState();
      render();
      showToast('Price updated');
    });
  }

  const adminAddKeysForm = document.getElementById('adminAddKeysForm');
  if (adminAddKeysForm) {
    const prodSel = document.getElementById('adminKeyProductSelect');
    const durSel = document.getElementById('adminKeyDurationSelect');
    prodSel.addEventListener('change', () => {
      const p = state.products.find((item) => item.id === prodSel.value);
      durSel.innerHTML = (p?.durations || [])
        .map((d) => `<option value="${d.id}">${d.label} (${formatINR(d.price)})</option>`)
        .join('');
    });

    adminAddKeysForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const pid = prodSel.value;
      const did = durSel.value;
      const rawKeys = document.getElementById('adminKeysInput').value;
      const parsedKeys = rawKeys
        .split(/[\n,]+/)
        .map((k) => k.trim())
        .filter(Boolean);

      if (!parsedKeys.length) {
        showToast('Enter at least one key');
        return;
      }

      const targetProd = state.products.find((item) => item.id === pid);
      if (!targetProd.keyStock) targetProd.keyStock = {};
      if (!targetProd.keyStock[did]) targetProd.keyStock[did] = [];
      targetProd.keyStock[did].push(...parsedKeys);
      saveState();

      try {
        const r = await fetch('/api/admin/keys', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ adminId: ADMIN_ID, productId: pid, durationId: did, keys: parsedKeys })
        });
        const out = await r.json();
        if (out?.products) state.products = out.products;
      } catch (_) {}

      document.getElementById('adminKeysInput').value = '';
      render();
      showToast(`${parsedKeys.length} key(s) added to stock`);
    });
  }

  const adminDemoForm = document.getElementById('adminDemoForm');
  if (adminDemoForm) {
    const demoProdSel = document.getElementById('adminDemoProductSelect');
    const demoCatSel = document.getElementById('adminDemoCatSelect');
    const demoUrlInp = document.getElementById('adminDemoUrlInput');
    const updUrlInp = document.getElementById('adminUpdateUrlInput');
    const maintChk = document.getElementById('adminMaintenanceCheckbox');

    demoProdSel.addEventListener('change', () => {
      const p = state.products.find((item) => item.id === demoProdSel.value);
      if (p) {
        if (demoCatSel && p.category) demoCatSel.value = p.category;
        demoUrlInp.value = p.demoVideoUrl || '';
        updUrlInp.value = p.updateFileUrl || '';
        maintChk.checked = Boolean(p.maintenance);
      }
    });

    adminDemoForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const p = state.products.find((item) => item.id === demoProdSel.value);
      if (!p) return;
      p.category = demoCatSel?.value || p.category;
      p.demoVideoUrl = demoUrlInp.value.trim();
      p.updateFileUrl = updUrlInp.value.trim();
      p.maintenance = maintChk.checked;
      saveState();

      try {
        const r = await fetch('/api/admin/demo-video', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            adminId: ADMIN_ID,
            productId: p.id,
            category: p.category,
            demoVideoUrl: p.demoVideoUrl,
            updateFileUrl: p.updateFileUrl,
            maintenance: p.maintenance
          })
        });
        const out = await r.json();
        if (out?.products) state.products = out.products;
      } catch (_) {}

      render();
      showToast('Demo video, category & status saved');
    });
  }

  const adminQrForm = document.getElementById('adminQrForm');
  if (adminQrForm) {
    adminQrForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      state.settings.merchantName = document.getElementById('adminMerchantNameInput').value.trim() || 'TATSER BHAI SHOP';
      state.settings.upiId = document.getElementById('adminUpiIdInput').value.trim() || '9694421148@fam';
      state.settings.qrImageUrl = document.getElementById('adminQrImageInput').value.trim();
      saveState();

      try {
        await fetch('/api/admin/qr-settings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            adminId: ADMIN_ID,
            merchantName: state.settings.merchantName,
            upiId: state.settings.upiId,
            qrImageUrl: state.settings.qrImageUrl
          })
        });
      } catch (_) {}

      showToast('UPI QR settings updated');
    });
  }

  const profileForm = document.getElementById('updateProfileForm');
  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.user.username = document.getElementById('profileUsername').value.trim() || state.user.username;
      state.user.email = document.getElementById('profileEmail').value.trim() || state.user.email;
      saveState();
      render();
      showToast('Profile updated');
    });
  }

  const passForm = document.getElementById('changePasswordForm');
  if (passForm) {
    passForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const cur = document.getElementById('currentPassInput').value;
      const nw = document.getElementById('newPassInput').value;
      const conf = document.getElementById('confirmPassInput').value;
      if (cur !== state.user.password) {
        showToast('Current password is incorrect');
        return;
      }
      if (nw.length < 6 || nw !== conf) {
        showToast('New passwords must match and be at least 6 characters');
        return;
      }
      state.user.password = nw;
      saveState();
      passForm.reset();
      showToast('Password updated');
    });
  }

  const devForm = document.getElementById('resetDeviceForm');
  if (devForm) {
    devForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const p = document.getElementById('resetDevicePassInput').value;
      if (p !== state.user.password) {
        showToast('Password confirmation failed');
        return;
      }
      saveState();
      devForm.reset();
      showToast('Authorized device logs reset');
    });
  }
}
function openLoginModal() {
  document.getElementById('loginModal')?.classList.remove('hidden');
}

function closeLoginModal() {
  document.getElementById('loginModal')?.classList.add('hidden');
}

function openDrawer() {
  document.getElementById('navDrawer')?.classList.remove('hidden');
}

function closeDrawer() {
  document.getElementById('navDrawer')?.classList.add('hidden');
}

function completeSignIn(inputVal) {
  const cleaned = String(inputVal || 'Aditya1').trim();
  const matchedAdmin = cleaned === ADMIN_ID;
  state.isAdmin = matchedAdmin;
  state.user.userId = cleaned || 'Aditya1';
  state.user.username = matchedAdmin ? `Admin_${ADMIN_ID}` : cleaned || 'Aditya1';
  state.isLoggedIn = true;
  saveState();
  closeLoginModal();
  navigate(matchedAdmin ? '/admin' : '/dashboard');
  showToast(matchedAdmin ? `Admin logged in (${ADMIN_ID})` : `Welcome to TATSER - SHOP, ${state.user.username}`);
}

document.getElementById('brandHomeBtn')?.addEventListener('click', () => {
  navigate(state.isLoggedIn ? (state.isAdmin ? '/admin' : '/dashboard') : '/');
});

document.getElementById('openLoginModalBtn')?.addEventListener('click', openLoginModal);
document.getElementById('closeLoginModalBtn')?.addEventListener('click', closeLoginModal);

document.getElementById('loginForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  completeSignIn(document.getElementById('loginUsername')?.value);
});

document.getElementById('googleSignInBtn')?.addEventListener('click', () => {
  completeSignIn('Aditya1');
});

document.getElementById('quickDemoAccountLink')?.addEventListener('click', (e) => {
  e.preventDefault();
  completeSignIn('Aditya1');
});

document.getElementById('topWalletBtn')?.addEventListener('click', () => navigate('/wallet'));
document.getElementById('openDrawerBtn')?.addEventListener('click', openDrawer);
document.getElementById('closeDrawerBtn')?.addEventListener('click', closeDrawer);

document.getElementById('navDrawer')?.addEventListener('click', (e) => {
  if (e.target.id === 'navDrawer') closeDrawer();
});

document.querySelectorAll('.drawer-link[data-nav]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const navKey = btn.getAttribute('data-nav');
    const routeMap = {
      dashboard: '/dashboard',
      keys: '/keys',
      wallet: '/wallet',
      'my-keys': '/my-keys',
      orders: '/orders',
      referral: '/referral',
      profile: '/profile',
      admin: '/admin'
    };
    navigate(routeMap[navKey] || '/dashboard');
  });
});

document.getElementById('logoutBtn')?.addEventListener('click', () => {
  state.isLoggedIn = false;
  state.isAdmin = false;
  saveState();
  closeDrawer();
  navigate('/');
  showToast('Logged out');
});

document.getElementById('closeUpiQrModalBtn')?.addEventListener('click', closeUpiCheckoutModal);

document.getElementById('saveQrBtn')?.addEventListener('click', () => {
  const customImg = document.getElementById('qrCustomImage');
  const canvas = document.getElementById('upiQrCanvas');
  const link = document.createElement('a');
  link.download = `${pendingUpiTxn?.id || 'tatser-upi-qr'}.png`;
  link.href = customImg && !customImg.classList.contains('hidden') ? customImg.src : canvas.toDataURL('image/png');
  link.click();
  showToast('QR code saved');
});

document.getElementById('checkApprovalBtn')?.addEventListener('click', async () => {
  if (!pendingUpiTxn) return;
  try {
    const res = await fetch(`/api/deposits/status/${encodeURIComponent(pendingUpiTxn.id)}`);
    if (res.ok) {
      const data = await res.json();
      if (data?.request?.status === 'APPROVED') {
        state.walletBalance = Number(data.walletBalance ?? state.walletBalance);
        state.todayDeposit = Number(data.todayDeposit ?? state.todayDeposit);
        const tx = state.transactions.find((t) => t.id === pendingUpiTxn.id);
        if (tx) tx.status = 'APPROVED';
        pendingUpiTxn = null;
        saveState();
        closeUpiCheckoutModal();
        render();
        showToast('Approved! Balance updated');
        return;
      }
    }
  } catch (_) {}
  showToast('Still waiting for Telegram channel approval');
});

async function syncFromServer() {
  try {
    const r = await fetch('/api/bootstrap');
    if (!r.ok) return;
    const data = await r.json();
    if (data?.settings) state.settings = { ...state.settings, ...data.settings };
    if (Array.isArray(data?.products) && data.products.length) state.products = data.products;
    const uid = state.user?.userId || state.user?.username;
    if (uid && data?.users?.[uid]) {
      state.walletBalance = Number(data.users[uid].walletBalance ?? state.walletBalance);
      state.todayDeposit = Number(data.users[uid].todayDeposit ?? state.todayDeposit);
    }
    saveState();
    render();
  } catch (_) {}
}

try {
  render();
  syncFromServer();
} catch (err) {
  console.error('App render error:', err);
  const root = document.getElementById('appRoot');
  if (root) {
    root.innerHTML = `<div class="card neon-red center-card"><div class="small-label" style="color:#fca5a5;">RENDER ERROR</div><p style="margin-top:8px;">${err.message}</p></div>`;
  }
}
