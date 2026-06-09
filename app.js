// ====== STATE ======
let currentUser   = null;
let userBalance   = 0;
let currentFilter = 'all';
let allMatches    = [];
let userBets      = {};
let countdownTimers = {};  // matchId → intervalId

// ====== INIT ======
window.addEventListener('DOMContentLoaded', () => {
  // Loading screen
  setTimeout(() => {
    const ls = document.getElementById('loading-screen');
    ls.style.opacity = '0';
    setTimeout(() => ls.style.display = 'none', 500);
  }, 2000);

  initFirebaseAuth();
  allMatches = [...GROUP_MATCHES];
  renderLiveMatches();
  renderSchedule();
  renderGroups();
  renderKnockout();
});

// ====== FIREBASE AUTH ======
function initFirebaseAuth() {
  if (typeof firebase === 'undefined' || typeof auth === 'undefined') {
    console.warn('Firebase not configured. Please update firebase-config.js');
    return;
  }
  auth.onAuthStateChanged(user => {
    if (user) { currentUser = user; onUserLogin(user); }
    else       { currentUser = null; onUserLogout(); }
  });
}

async function signInWithGoogle() {
  try {
    const result = await auth.signInWithPopup(googleProvider);
    const user = result.user;
    const ref  = db.collection('users').doc(user.uid);
    const doc  = await ref.get();
    if (!doc.exists) {
      await ref.set({
        uid: user.uid, name: user.displayName,
        email: user.email, photo: user.photoURL,
        balance: 1000, totalBets: 0, totalWon: 0,
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      showToast('🎉 স্বাগতম! ৳১,০০০ বোনাস পেয়েছেন!', 'success');
    }
    closeAuthModal();
  } catch(e) {
    showToast('লগইন ব্যর্থ: ' + e.message, 'error');
  }
}

async function signOut() {
  stopAllCountdowns();
  await auth.signOut();
  showToast('লগআউট সফল', 'info');
}

async function onUserLogin(user) {
  document.getElementById('login-btn').classList.add('hidden');
  document.getElementById('user-menu').classList.remove('hidden');
  document.getElementById('nav-balance').classList.remove('hidden');
  document.getElementById('user-avatar').src = user.photoURL || '';
  document.getElementById('user-name-short').textContent = user.displayName?.split(' ')[0] || 'User';

  await loadUserData(user.uid);
  await loadUserBets(user.uid);
  updateBalanceDisplay();
  document.getElementById('profile-login-prompt').classList.add('hidden');
  document.getElementById('profile-main').classList.remove('hidden');
  renderProfile();
  renderLiveMatches(); // re-render with bet buttons
}

function onUserLogout() {
  document.getElementById('login-btn').classList.remove('hidden');
  document.getElementById('user-menu').classList.add('hidden');
  document.getElementById('nav-balance').classList.add('hidden');
  document.getElementById('profile-login-prompt').classList.remove('hidden');
  document.getElementById('profile-main').classList.add('hidden');
  userBalance = 0; userBets = {};
  renderLiveMatches();
}

async function loadUserData(uid) {
  try {
    const doc = await db.collection('users').doc(uid).get();
    if (doc.exists) userBalance = doc.data().balance || 0;
  } catch(e) { console.error(e); }
}

async function loadUserBets(uid) {
  try {
    const snap = await db.collection('bets').where('userId','==',uid).get();
    userBets = {};
    snap.forEach(d => { const b = d.data(); userBets[b.matchId] = { ...b, docId: d.id }; });
  } catch(e) { console.error(e); }
}

// ====== BALANCE ======
function updateBalanceDisplay() {
  document.getElementById('nav-balance-amount').textContent = '৳' + formatNumber(userBalance);
  const el = document.getElementById('modal-balance');
  if (el) el.textContent = formatNumber(userBalance);
}

// ====== SECTIONS ======
function showSection(name) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  document.getElementById('section-' + name)?.classList.add('active');
  document.querySelector(`[data-section="${name}"]`)?.classList.add('active');
  document.getElementById('hero-banner').style.display = (name === 'live') ? 'block' : 'none';
  if (name === 'profile' && currentUser) renderProfile();
  if (name === 'live') renderLiveMatches();
}

// ====== FILTER ======
function filterMatches(filter, btn) {
  currentFilter = filter;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  stopAllCountdowns();
  renderLiveMatches();
}

function getFilteredMatches() {
  if (currentFilter === 'all') return allMatches;
  if (currentFilter === 'live') return allMatches.filter(m => m.status === 'live');
  if (currentFilter === 'upcoming') return allMatches.filter(m => m.status !== 'live' && m.status !== 'finished');
  if (currentFilter === 'finished') return allMatches.filter(m => m.status === 'finished');
  if (currentFilter === 'betting') {
    return allMatches.filter(m => {
      if (m.status === 'finished' || m.status === 'live') return false;
      return getBetWindow(m).isOpen;
    });
  }
  return allMatches;
}

// ====== RENDER LIVE MATCHES ======
function renderLiveMatches() {
  stopAllCountdowns();
  const container = document.getElementById('live-matches');
  const matches = getFilteredMatches();

  if (matches.length === 0) {
    container.innerHTML = `<div class="empty-state"><i class="fas fa-futbol"></i><p>কোনো ম্যাচ পাওয়া যায়নি</p></div>`;
    return;
  }
  container.innerHTML = matches.map(m => buildMatchCard(m)).join('');

  // Start countdowns & load bet stats
  matches.forEach(m => {
    if (m.status !== 'finished') startMatchCountdown(m);
    loadMatchBetStats(m.id);
  });
}

// ====== BUILD MATCH CARD ======
function buildMatchCard(match) {
  const flagA = getFlag(match.teamA);
  const flagB = getFlag(match.teamB);
  const bs    = getBetStatus(match);
  const w     = getBetWindow(match);
  const userBet = userBets[match.id];
  const isLive  = match.status === 'live';
  const isDone  = match.status === 'finished';

  // Status badge
  let statusBadge = '';
  if (isLive) statusBadge = `<span class="status-badge live-badge"><span class="pulse-dot"></span> লাইভ</span>`;
  else if (isDone) statusBadge = `<span class="status-badge finished-badge"><i class="fas fa-check-circle"></i> শেষ</span>`;
  else statusBadge = `<span class="status-badge upcoming-badge"><i class="fas fa-clock"></i> আসছে</span>`;

  // Score / VS
  const scoreDisplay = (isDone || isLive)
    ? `<div class="score-display">${match.scoreA ?? 0} : ${match.scoreB ?? 0}</div>`
    : `<div class="score-display vs">VS</div>`;

  // ── BET SECTION ──────────────────────────────────────────
  let betArea = '';

  // Bet stats row (always shown)
  const statsRow = `
    <div class="bet-info-row">
      <span class="bet-info-item"><i class="fas fa-users"></i> <span id="cnt-a-${match.id}">0</span> জন</span>
      <span class="bet-info-item bet-total"><i class="fas fa-coins"></i> মোট <span id="cnt-total-${match.id}">৳০</span></span>
      <span class="bet-info-item"><i class="fas fa-users"></i> <span id="cnt-b-${match.id}">0</span> জন</span>
    </div>`;

  // User's existing bet
  const myBetBadge = userBet ? `
    <div class="user-bet-badge">
      <i class="fas fa-ticket-alt"></i>
      আপনার বেট: <strong>${userBet.team}</strong> — ৳${formatNumber(userBet.amount)}
      ${isDone
        ? (userBet.won
            ? `<span class="won-badge">🏆 জয়!</span>`
            : `<span class="lost-badge">❌ হার</span>`)
        : `<span class="pending-badge">⏳ অপেক্ষা</span>`}
    </div>` : '';

  if (isDone) {
    betArea = statsRow + myBetBadge;

  } else if (isLive) {
    betArea = statsRow + myBetBadge +
      `<div class="bet-closed-notice"><i class="fas fa-ban"></i> ম্যাচ চলছে — বেট বন্ধ</div>`;

  } else if (bs === 'bet_not_open') {
    // Show countdown to bet opening
    betArea = statsRow + myBetBadge + `
      <div class="bet-countdown-box not-open">
        <i class="fas fa-lock"></i>
        <div>
          <div class="countdown-label">বেট শুরু হবে</div>
          <div class="countdown-timer" id="cd-open-${match.id}">—</div>
        </div>
      </div>`;

  } else if (bs === 'bet_open') {
    const closingIn = `
      <div class="bet-closing-bar">
        <i class="fas fa-hourglass-half"></i>
        বেট বন্ধ হবে: <strong id="cd-close-${match.id}">—</strong>
      </div>`;

    if (!currentUser) {
      betArea = statsRow + closingIn +
        `<button class="btn-login-prompt" onclick="openAuthModal()">
           <i class="fas fa-lock"></i> বেট করতে লগইন করুন
         </button>`;
    } else if (userBet) {
      betArea = statsRow + myBetBadge + closingIn;
    } else {
      betArea = statsRow + closingIn + `
        <div class="bet-buttons">
          <button class="bet-btn bet-a" onclick="openBetModal('${match.id}','${match.teamA}')">
            ${flagA} ${match.teamA} তে বেট
          </button>
          <button class="bet-btn bet-b" onclick="openBetModal('${match.id}','${match.teamB}')">
            ${match.teamB} ${flagB} তে বেট
          </button>
        </div>`;
    }

  } else { // bet_closed
    betArea = statsRow + myBetBadge +
      `<div class="bet-closed-notice"><i class="fas fa-clock"></i> বেট বন্ধ — ম্যাচ শুরুর অপেক্ষায়</div>`;
  }

  return `
    <div class="match-card ${isLive?'live-card':''} ${isDone?'finished-card':''}" id="card-${match.id}">
      <div class="match-card-header">
        <span class="match-group">গ্রুপ ${match.group}</span>
        ${statusBadge}
        <span class="match-venue"><i class="fas fa-map-marker-alt"></i> ${match.venue.split(',')[0]}</span>
      </div>
      <div class="match-teams">
        <div class="team-info team-a">
          <span class="team-flag">${flagA}</span>
          <span class="team-name">${match.teamA}</span>
        </div>
        ${scoreDisplay}
        <div class="team-info team-b">
          <span class="team-name">${match.teamB}</span>
          <span class="team-flag">${flagB}</span>
        </div>
      </div>
      <div class="match-meta">
        <span><i class="fas fa-calendar"></i> ${formatDate(match.date)}</span>
        <span><i class="fas fa-clock"></i> ${match.time}</span>
      </div>
      <div class="bet-section">${betArea}</div>
    </div>`;
}

// ====== COUNTDOWN TIMERS ======
function startMatchCountdown(match) {
  const id = match.id;
  if (countdownTimers[id]) clearInterval(countdownTimers[id]);

  function tick() {
    const w  = getBetWindow(match);
    const bs = getBetStatus(match);

    // Update open countdown
    const elOpen  = document.getElementById(`cd-open-${id}`);
    const elClose = document.getElementById(`cd-close-${id}`);

    if (elOpen  && w.notYetOpen) elOpen.textContent  = formatCountdown(w.msUntilOpen);
    if (elClose && w.isOpen)     elClose.textContent  = formatCountdown(w.msUntilClose);

    // If window just opened/closed, re-render card
    if (bs === 'bet_open' && elOpen) {
      clearInterval(countdownTimers[id]);
      const card = document.getElementById(`card-${id}`);
      if (card) { card.outerHTML = buildMatchCard(match); startMatchCountdown(match); loadMatchBetStats(id); }
    }
    if ((bs === 'bet_closed' || bs === 'live') && elClose) {
      clearInterval(countdownTimers[id]);
      const card = document.getElementById(`card-${id}`);
      if (card) { card.outerHTML = buildMatchCard(match); loadMatchBetStats(id); }
    }
  }

  tick();
  countdownTimers[id] = setInterval(tick, 1000);
}

function stopAllCountdowns() {
  Object.values(countdownTimers).forEach(t => clearInterval(t));
  countdownTimers = {};
}

// ====== BET STATS FROM FIRESTORE ======
async function loadMatchBetStats(matchId) {
  if (typeof db === 'undefined') return;
  try {
    const snap = await db.collection('bets').where('matchId','==',matchId).get();
    let cA=0, cB=0, total=0;
    snap.forEach(d => {
      const b = d.data();
      total += b.amount || 0;
      if (b.teamSide === 'A') cA++; else cB++;
    });
    const ea = document.getElementById(`cnt-a-${matchId}`);
    const eb = document.getElementById(`cnt-b-${matchId}`);
    const et = document.getElementById(`cnt-total-${matchId}`);
    if (ea) ea.textContent = cA;
    if (eb) eb.textContent = cB;
    if (et) et.textContent = '৳' + formatNumber(total);
  } catch(e) {}
}

// ====== SCHEDULE ======
function renderSchedule() {
  const container = document.getElementById('schedule-content');
  const byDate = {};
  GROUP_MATCHES.forEach(m => {
    if (!byDate[m.date]) byDate[m.date] = [];
    byDate[m.date].push(m);
  });

  let html = '';
  Object.keys(byDate).sort().forEach(date => {
    html += `<div class="schedule-day">
      <div class="schedule-date-header"><i class="fas fa-calendar-day"></i> ${formatDate(date)}</div>
      <div class="schedule-list">`;
    byDate[date].forEach(m => {
      const isDone = m.status === 'finished';
      const bs = getBetStatus(m);
      const betTag = {
        bet_open:     `<span class="sched-bet-tag open"><i class="fas fa-unlock"></i> বেট খোলা</span>`,
        bet_not_open: `<span class="sched-bet-tag soon"><i class="fas fa-lock"></i> শীঘ্রই</span>`,
        bet_closed:   `<span class="sched-bet-tag closed"><i class="fas fa-lock"></i> বন্ধ</span>`,
        live:         `<span class="sched-bet-tag live-tag"><i class="fas fa-circle"></i> লাইভ</span>`,
        finished:     `<span class="sched-bet-tag done"><i class="fas fa-check"></i> শেষ</span>`,
      }[bs] || '';

      html += `
        <div class="schedule-item ${m.status}">
          <span class="sched-time">${m.time}</span>
          <span class="sched-group">গ্রুপ ${m.group}</span>
          <div class="sched-teams">
            <span>${getFlag(m.teamA)} ${m.teamA}</span>
            <span class="sched-score">${isDone ? `${m.scoreA} - ${m.scoreB}` : 'VS'}</span>
            <span>${m.teamB} ${getFlag(m.teamB)}</span>
          </div>
          ${betTag}
          <span class="sched-venue"><i class="fas fa-map-marker-alt"></i> ${m.venue.split(',')[0]}</span>
        </div>`;
    });
    html += `</div></div>`;
  });
  container.innerHTML = html;
}

// ====== GROUPS ======
function renderGroups() {
  const container = document.getElementById('groups-content');
  const standings = computeStandings();
  let html = '';
  Object.keys(FIFA2026_GROUPS).forEach(g => {
    const teams = FIFA2026_GROUPS[g].teams.map(t => standings[t] || {
      team:t, group:g, played:0, won:0, drawn:0, lost:0, gf:0, ga:0, gd:0, pts:0
    }).sort((a,b) => b.pts-a.pts || b.gd-a.gd || b.gf-a.gf);

    html += `
      <div class="group-card">
        <div class="group-header"><i class="fas fa-layer-group"></i> গ্রুপ ${g}</div>
        <table class="standings-table">
          <thead><tr>
            <th>#</th><th>দল</th><th>খে</th><th>জয়</th><th>ড্র</th><th>হার</th>
            <th>GF</th><th>GA</th><th>GD</th><th>পয়</th>
          </tr></thead>
          <tbody>
            ${teams.map((t,i) => `
              <tr class="${i<2?'qualified':''}">
                <td>${i+1}</td>
                <td><span>${getFlag(t.team)}</span> ${t.team}</td>
                <td>${t.played}</td><td>${t.won}</td><td>${t.drawn}</td><td>${t.lost}</td>
                <td>${t.gf}</td><td>${t.ga}</td>
                <td>${t.gd>0?'+':''}${t.gd}</td>
                <td><strong>${t.pts}</strong></td>
              </tr>`).join('')}
          </tbody>
        </table>
        <p class="qualified-note"><span class="q-dot"></span> পরের রাউন্ডে যাবে</p>
      </div>`;
  });
  container.innerHTML = html;
}

// ====== KNOCKOUT ======
function renderKnockout() {
  const container = document.getElementById('knockout-content');
  const rounds = ['Round of 32','Round of 16','Quarter Final','Semi Final','Final','3rd Place'];
  let html = `<div class="bracket-wrapper">`;
  rounds.forEach(rName => {
    const ms = KNOCKOUT_MATCHES.filter(m => m.round === rName);
    if (ms.length === 0) return;
    html += `<div class="bracket-round"><div class="round-title">${rName}</div><div class="round-matches">`;
    ms.forEach(m => {
      const fA = getFlag(m.teamA);
      const fB = getFlag(m.teamB);
      const isTBD_A = !FIFA2026_TEAMS[m.teamA];
      const isTBD_B = !FIFA2026_TEAMS[m.teamB];
      html += `
        <div class="bracket-match ${m.status}">
          <div class="bm-team ${m.winner===m.teamA?'winner':''}">
            <span>${isTBD_A?'🏳️':fA}</span>
            <span class="bm-name">${m.teamA}</span>
            <span class="bm-score">${m.scoreA??'-'}</span>
          </div>
          <div class="bm-divider"></div>
          <div class="bm-team ${m.winner===m.teamB?'winner':''}">
            <span>${isTBD_B?'🏳️':fB}</span>
            <span class="bm-name">${m.teamB}</span>
            <span class="bm-score">${m.scoreB??'-'}</span>
          </div>
          <div class="bm-date">${formatDate(m.date)}</div>
        </div>`;
    });
    html += `</div></div>`;
  });
  html += `</div>`;
  container.innerHTML = html;
}

// ====== BET MODAL ======
function openBetModal(matchId, team) {
  if (!currentUser) { openAuthModal(); return; }
  const match = allMatches.find(m => m.id === matchId);
  if (!match) return;

  // Double-check bet window
  const w = getBetWindow(match);
  if (!w.isOpen) { showToast('এই মুহূর্তে বেট করা যাচ্ছে না', 'error'); return; }
  if (userBets[matchId]) { showToast('এই ম্যাচে আগেই বেট করেছেন', 'error'); return; }

  const flagA = getFlag(match.teamA);
  const flagB = getFlag(match.teamB);
  const isA   = team === match.teamA;

  document.getElementById('bet-modal-title').textContent = `${team} তে বেট করুন`;
  document.getElementById('bet-modal-body').innerHTML = `
    <div class="bet-match-preview">
      <div class="bmp-team ${isA?'selected-team':''}">
        <span>${flagA}</span><span>${match.teamA}</span>
      </div>
      <span class="bmp-vs">VS</span>
      <div class="bmp-team ${!isA?'selected-team':''}">
        <span>${flagB}</span><span>${match.teamB}</span>
      </div>
    </div>
    <div class="bet-selected-info">
      <i class="fas fa-check-circle"></i> আপনি <strong>${team}</strong> এর পক্ষে বেট করছেন
    </div>
    <div class="bet-closing-bar" style="margin-bottom:1rem;">
      <i class="fas fa-hourglass-half"></i>
      বেট বন্ধ হবে: <strong id="modal-countdown">—</strong>
    </div>
    <div class="form-group">
      <label>বেটের পরিমাণ (টাকা)</label>
      <input type="number" id="bet-amount-input" placeholder="সর্বনিম্ন ৫০" min="50" max="10000">
    </div>
    <div class="quick-amounts">
      <button onclick="document.getElementById('bet-amount-input').value=100">৳১০০</button>
      <button onclick="document.getElementById('bet-amount-input').value=250">৳২৫০</button>
      <button onclick="document.getElementById('bet-amount-input').value=500">৳৫০০</button>
      <button onclick="document.getElementById('bet-amount-input').value=1000">৳১,০০০</button>
    </div>
    <p class="balance-hint"><i class="fas fa-wallet"></i> আপনার ব্যালেন্স: ৳${formatNumber(userBalance)}</p>
    <button class="btn-primary full-width" onclick="placeBet('${matchId}','${team}','${isA?'A':'B'}')">
      <i class="fas fa-ticket-alt"></i> বেট নিশ্চিত করুন
    </button>`;

  document.getElementById('bet-modal').classList.remove('hidden');

  // Live countdown in modal
  const modalCdInterval = setInterval(() => {
    const ww = getBetWindow(match);
    const el = document.getElementById('modal-countdown');
    if (!el) { clearInterval(modalCdInterval); return; }
    if (ww.isOpen) el.textContent = formatCountdown(ww.msUntilClose);
    else { clearInterval(modalCdInterval); closeBetModal(); showToast('বেট উইন্ডো বন্ধ হয়ে গেছে', 'error'); }
  }, 1000);
}

function closeBetModal() {
  document.getElementById('bet-modal').classList.add('hidden');
}

async function placeBet(matchId, team, teamSide) {
  const match = allMatches.find(m => m.id === matchId);
  if (!match) return;

  // Re-check window
  const w = getBetWindow(match);
  if (!w.isOpen) { showToast('বেট উইন্ডো বন্ধ হয়ে গেছে!', 'error'); closeBetModal(); return; }

  const amount = parseFloat(document.getElementById('bet-amount-input').value);
  if (!amount || amount < 50)     { showToast('সর্বনিম্ন ৫০ টাকা বেট করুন', 'error'); return; }
  if (amount > userBalance)        { showToast('পর্যাপ্ত ব্যালেন্স নেই', 'error'); return; }
  if (amount > 10000)              { showToast('সর্বোচ্চ ১০,০০০ টাকা বেট করা যাবে', 'error'); return; }
  if (userBets[matchId])           { showToast('এই ম্যাচে আগেই বেট করেছেন', 'error'); return; }

  try {
    const newBalance = userBalance - amount;
    await db.collection('bets').add({
      userId: currentUser.uid,
      userName: currentUser.displayName,
      matchId, team, teamSide, amount,
      settled: false, won: false,
      placed: firebase.firestore.FieldValue.serverTimestamp()
    });
    await db.collection('users').doc(currentUser.uid).update({ balance: newBalance });
    userBalance = newBalance;
    userBets[matchId] = { team, teamSide, amount, won: false, settled: false };
    updateBalanceDisplay();
    closeBetModal();

    // Re-render just this card
    const card = document.getElementById(`card-${matchId}`);
    if (card) { card.outerHTML = buildMatchCard(match); startMatchCountdown(match); loadMatchBetStats(matchId); }

    showToast(`✅ বেট সফল! ${team} — ৳${formatNumber(amount)}`, 'success');
  } catch(e) {
    showToast('বেট ব্যর্থ: ' + e.message, 'error');
  }
}

// ====== PROFILE ======
function renderProfile() {
  if (!currentUser) return;
  const container = document.getElementById('profile-main');
  const myBets = Object.values(userBets);
  const wonBets = myBets.filter(b => b.won);
  const totalBetAmt = myBets.reduce((s,b) => s + (b.amount||0), 0);

  container.innerHTML = `
    <div class="profile-card">
      <div class="profile-avatar-section">
        <img src="${currentUser.photoURL||''}" alt="" class="profile-avatar"
          onerror="this.src='https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.displayName||'U')}&background=00c853&color=fff&size=80'">
        <div>
          <h2>${currentUser.displayName}</h2>
          <p><i class="fas fa-envelope"></i> ${currentUser.email}</p>
          <p style="margin-top:0.3rem;font-size:0.75rem;color:var(--text-muted);">
            <i class="fas fa-id-badge"></i> ${currentUser.uid.slice(0,12)}...
          </p>
        </div>
      </div>
      <div class="profile-stats">
        <div class="p-stat"><span>৳${formatNumber(userBalance)}</span><label>ব্যালেন্স</label></div>
        <div class="p-stat"><span>${myBets.length}</span><label>মোট বেট</label></div>
        <div class="p-stat"><span>${wonBets.length}</span><label>জয়</label></div>
        <div class="p-stat"><span>৳${formatNumber(totalBetAmt)}</span><label>বেট করা টাকা</label></div>
      </div>
      <div class="profile-actions">
        <button class="btn-success" onclick="openDepositModal()"><i class="fas fa-plus-circle"></i> ডিপোজিট</button>
        <button class="btn-danger"  onclick="openWithdrawModal()"><i class="fas fa-minus-circle"></i> উইথড্রো</button>
      </div>
    </div>

    <div class="bet-history">
      <h3><i class="fas fa-history"></i> বেটের ইতিহাস</h3>
      ${myBets.length === 0
        ? `<div class="empty-state"><i class="fas fa-ticket-alt"></i><p>এখনো কোনো বেট নেই</p></div>`
        : `<div class="bet-history-list">
            ${Object.entries(userBets).map(([mid, bet]) => {
              const m = allMatches.find(x => x.id === mid);
              const w = m ? getBetWindow(m) : null;
              const bs = m ? getBetStatus(m) : 'upcoming';
              return `<div class="bet-history-item ${bet.won?'won':bet.settled?'lost':'pending'}">
                <div class="bhi-left">
                  <span class="bhi-match">${m ? `${getFlag(m.teamA)} ${m.teamA} vs ${m.teamB} ${getFlag(m.teamB)}` : mid}</span>
                  <span class="bhi-team"><i class="fas fa-hand-point-right"></i> ${bet.team}</span>
                  ${m ? `<span style="font-size:0.72rem;color:var(--text-muted);">${formatDate(m.date)} ${m.time}</span>` : ''}
                </div>
                <div class="bhi-right">
                  <span class="bhi-amount">৳${formatNumber(bet.amount)}</span>
                  <span class="bhi-status">
                    ${bet.won ? '🏆 জয়' : bet.settled ? '❌ হার' : bs === 'bet_open' ? '🟢 খোলা' : '⏳ অপেক্ষা'}
                  </span>
                </div>
              </div>`;
            }).join('')}
          </div>`
      }
    </div>`;
}

// ====== DEPOSIT / WITHDRAW ======
function openDepositModal() {
  document.getElementById('deposit-modal').classList.remove('hidden');
}
function closeDepositModal() {
  document.getElementById('deposit-modal').classList.add('hidden');
}
function setDepositAmount(amt) {
  document.getElementById('deposit-amount').value = amt;
}

async function processDeposit() {
  if (!currentUser) { openAuthModal(); return; }
  const amount = parseFloat(document.getElementById('deposit-amount').value);
  if (!amount || amount < 100) { showToast('সর্বনিম্ন ৳১০০ ডিপোজিট করুন', 'error'); return; }
  try {
    const nb = userBalance + amount;
    await db.collection('users').doc(currentUser.uid).update({ balance: nb });
    await db.collection('transactions').add({
      userId: currentUser.uid, type: 'deposit', amount, status: 'completed',
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    userBalance = nb;
    updateBalanceDisplay();
    closeDepositModal();
    renderProfile();
    showToast(`✅ ৳${formatNumber(amount)} ডিপোজিট সফল!`, 'success');
  } catch(e) { showToast('ডিপোজিট ব্যর্থ', 'error'); }
}

function openWithdrawModal() {
  const el = document.getElementById('modal-balance');
  if (el) el.textContent = formatNumber(userBalance);
  document.getElementById('withdraw-modal').classList.remove('hidden');
}
function closeWithdrawModal() {
  document.getElementById('withdraw-modal').classList.add('hidden');
}

async function processWithdraw() {
  if (!currentUser) return;
  const amount = parseFloat(document.getElementById('withdraw-amount').value);
  if (!amount || amount < 500) { showToast('সর্বনিম্ন ৳৫০০ উইথড্রো করুন', 'error'); return; }
  if (amount > userBalance)    { showToast('পর্যাপ্ত ব্যালেন্স নেই', 'error'); return; }
  try {
    const nb = userBalance - amount;
    await db.collection('users').doc(currentUser.uid).update({ balance: nb });
    await db.collection('transactions').add({
      userId: currentUser.uid, type: 'withdraw', amount, status: 'pending',
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });
    userBalance = nb;
    updateBalanceDisplay();
    closeWithdrawModal();
    renderProfile();
    showToast(`✅ উইথড্রো অনুরোধ পাঠানো হয়েছে`, 'success');
  } catch(e) { showToast('উইথড্রো ব্যর্থ', 'error'); }
}

// ====== MODALS ======
function openAuthModal() { document.getElementById('auth-modal').classList.remove('hidden'); }
function closeAuthModal() { document.getElementById('auth-modal').classList.add('hidden'); }
function closeResultModal() { document.getElementById('result-modal').classList.add('hidden'); }

// ====== ADMIN PANEL ======
function openAdminPanel() { window.open('admin.html','_blank'); }

// ====== MOBILE MENU ======
function toggleMobileMenu() { document.getElementById('mobile-menu').classList.toggle('hidden'); }

// ====== TOAST ======
function showToast(msg, type = 'info') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = `toast toast-${type}`;
  t.classList.remove('hidden');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.add('hidden'), 3500);
}

// ====== HELPERS ======
function formatDate(s) {
  return new Date(s).toLocaleDateString('bn-BD', { day:'numeric', month:'long', year:'numeric' });
}
function formatNumber(n) {
  return Math.round(n||0).toLocaleString('bn-BD');
}

// Auto-refresh bet stats every 30 sec
setInterval(() => {
  if (document.getElementById('section-live').classList.contains('active')) {
    allMatches.forEach(m => loadMatchBetStats(m.id));
  }
}, 30000);
