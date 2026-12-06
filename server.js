<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>TATSER SHOP | Reseller Access Portal</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <div class="bg-grid"></div>
  <div class="bg-orb orb-1"></div>
  <div class="bg-orb orb-2"></div>

  <!-- Top Navbar -->
  <header class="topbar">
    <div class="topbar-inner">
      <div class="brand" id="brandHomeBtn" role="button" tabindex="0">
        <div class="brand-ring">
          <div class="brand-avatar">TS</div>
        </div>
        <span class="brand-title">TATSER SHOP</span>
      </div>

      <div class="nav-actions" id="guestNavActions">
        <button class="btn-signin" id="openLoginModalBtn" type="button">Sign In</button>
      </div>

      <div class="nav-actions hidden" id="authNavActions">
        <button class="wallet-pill" id="topWalletBtn" type="button">
          <span>💼</span>
          <span id="topWalletAmount">₹0.00</span>
        </button>
        <button class="menu-btn" id="openDrawerBtn" type="button" aria-label="Menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- Main Content -->
  <main class="container" id="appRoot"></main>

  <!-- Floating Telegram Button -->
  <a class="fab-telegram" href="https://t.me/TATSAR_SUPPORT" target="_blank" rel="noopener noreferrer" title="TATSER SHOP Telegram Support">
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M21.944 4.507a1.5 1.5 0 0 0-1.64-.254L2.94 11.11a1.5 1.5 0 0 0 .14 2.823l3.77 1.24 1.46 4.566a1.5 1.5 0 0 0 2.53.61l2.14-2.19 4.18 3.07a1.5 1.5 0 0 0 2.36-.91l2.73-14.42a1.5 1.5 0 0 0-.536-1.445ZM9.25 14.32l8.53-6.82-6.67 8.15-.26 2.86-1.6-4.19Z"/>
    </svg>
  </a>

  <!-- Login / Sign In Modal -->
  <div class="modal-backdrop hidden" id="loginModal">
    <div class="modal-card neon-cyan">
      <button class="modal-close" id="closeLoginModalBtn" type="button">✕</button>
      <div class="modal-logo-wrap">
        <div class="brand-ring lg">
          <div class="brand-avatar lg">TS</div>
        </div>
        <h2 class="modal-brand-name">TATSER SHOP</h2>
        <p class="modal-subtitle">RESELLER ACCESS KEY MANAGER</p>
      </div>

      <div class="login-box">
        <h3>Welcome Back</h3>
        <p class="login-hint">Sign in to manage your licenses</p>

        <form id="loginForm">
          <label class="field-label">
            <span>Username or Email</span>
            <input type="text" id="loginUsername" placeholder="Enter username or email" value="tatser_reseller" required />
          </label>

          <label class="field-label">
            <span>Password</span>
            <input type="password" id="loginPassword" placeholder="Enter password" value="••••••••" required />
          </label>

          <button type="submit" class="btn-cyan-full">→ Sign In</button>
        </form>

        <div class="divider"><span>OR</span></div>

        <button type="button" class="btn-google" id="googleSignInBtn">
          <span class="g-icon">G</span>
          <span>Sign in with Google</span>
        </button>

        <p class="create-account-row">
          Don't have an account? <a href="#" id="quickDemoAccountLink">Create one here</a>
        </p>
      </div>
    </div>
  </div>

  <!-- Deposit Wallet Modal -->
  <div class="modal-backdrop hidden" id="depositModal">
    <div class="modal-card neon-pink">
      <button class="modal-close" id="closeDepositModalBtn" type="button">✕</button>
      <h3>Deposit Wallet Balance</h3>
      <p class="login-hint">Add funds to buy keys &amp; unlock Reseller tier</p>

      <div class="preset-amounts">
        <button type="button" class="preset-btn" data-amt="50">+₹50</button>
        <button type="button" class="preset-btn" data-amt="100">+₹100</button>
        <button type="button" class="preset-btn" data-amt="500">+₹500</button>
        <button type="button" class="preset-btn" data-amt="1000">+₹1000</button>
      </div>

      <form id="depositForm">
        <label class="field-label">
          <span>Enter Amount (₹)</span>
          <input type="number" id="depositAmountInput" min="10" step="1" value="100" required />
        </label>
        <button type="submit" class="btn-pink-full">Add Balance to Wallet</button>
      </form>
    </div>
  </div>

  <!-- Slide Drawer -->
  <div class="drawer-backdrop hidden" id="navDrawer">
    <div class="drawer-panel">
      <div class="drawer-head">
        <div>
          <div class="drawer-title">TATSER SHOP</div>
          <div class="drawer-sub" id="drawerUserLabel">@tatser_reseller</div>
        </div>
        <button class="modal-close static-close" id="closeDrawerBtn" type="button">✕</button>
      </div>
      <nav class="drawer-links">
        <button class="drawer-link" data-nav="store" type="button">🛒 Storefront</button>
        <button class="drawer-link" data-nav="dashboard" type="button">📊 Reseller Dashboard</button>
        <button class="drawer-link" data-nav="keys" type="button">🔑 My Keys</button>
        <button class="drawer-link" data-nav="history" type="button">🕒 Order History</button>
        <button class="drawer-link" data-nav="referral" type="button">🎁 Referral Program</button>
        <button class="drawer-link" data-nav="profile" type="button">👤 Profile &amp; Tier</button>
        <button class="drawer-link danger" id="logoutBtn" type="button">🚪 Sign Out</button>
      </nav>
    </div>
  </div>

  <!-- Toast Notification -->
  <div class="toast hidden" id="toastBox"></div>

  <script src="js/app.js"></script>
</body>
</html>