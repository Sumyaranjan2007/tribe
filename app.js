/* ============================================
   TRIBE — Community Volunteering Platform
   Application Logic
   ============================================ */

// =============================================
// DEMO DATA
// =============================================
const DEMO_NGOS = [
  { id: 'ngo1', name: 'GreenEarth Foundation', icon: '🌳', verified: true, category: 'Environment' },
  { id: 'ngo2', name: 'ShikshaDaan', icon: '📚', verified: true, category: 'Education' },
  { id: 'ngo3', name: 'HealthFirst India', icon: '🏥', verified: true, category: 'Health' },
  { id: 'ngo4', name: 'PawsConnect', icon: '🐾', verified: true, category: 'Animals' },
  { id: 'ngo5', name: 'CodeForGood', icon: '💻', verified: true, category: 'Tech' },
  { id: 'ngo6', name: 'NeighborsUnite', icon: '🏘️', verified: false, category: 'Community' },
  { id: 'ngo7', name: 'CleanCity Initiative', icon: '♻️', verified: true, category: 'Environment' },
  { id: 'ngo8', name: 'Rural Ed Connect', icon: '🎓', verified: true, category: 'Education' },
];

const DEMO_EVENTS = [
  { id: 'e1', ngoId: 'ngo1', title: 'Beach Cleanup Drive — Juhu', desc: 'Join us for a 3-hour beach cleanup along Juhu beach. Supplies provided. Bring sunscreen!', category: 'Environment', location: 'Mumbai', date: '2026-03-08', time: '07:00 AM', duration: 3, spots: 30, spotsLeft: 12, points: 300, skills: [], urgent: false },
  { id: 'e2', ngoId: 'ngo2', title: 'Teach English to Underprivileged Kids', desc: 'Help teach basic English speaking and reading skills at a local community center.', category: 'Education', location: 'Delhi', date: '2026-03-10', time: '10:00 AM', duration: 2, spots: 15, spotsLeft: 6, points: 200, skills: ['Teaching'], urgent: false },
  { id: 'e3', ngoId: 'ngo3', title: 'Free Health Camp Setup', desc: 'Assist doctors and nurses in setting up a free health check-up camp for the elderly.', category: 'Health', location: 'Bangalore', date: '2026-03-09', time: '08:00 AM', duration: 4, spots: 20, spotsLeft: 9, points: 400, skills: ['First Aid'], urgent: false },
  { id: 'e4', ngoId: 'ngo4', title: 'Animal Shelter Volunteering', desc: 'Spend a day at PawsConnect shelter — feed animals, clean enclosures, and help with adoptions.', category: 'Animals', location: 'Pune', date: '2026-03-12', time: '09:00 AM', duration: 5, spots: 10, spotsLeft: 4, points: 500, skills: [], urgent: false },
  { id: 'e5', ngoId: 'ngo5', title: 'Website Redesign Hackathon', desc: 'Help an NGO redesign their website in a 6-hour hackathon. Coders and designers needed!', category: 'Tech', location: 'Hyderabad', date: '2026-03-15', time: '10:00 AM', duration: 6, spots: 8, spotsLeft: 3, points: 600, skills: ['Coding', 'Graphic Design'], urgent: false },
  { id: 'e6', ngoId: 'ngo6', title: 'Community Park Renovation', desc: 'Paint benches, plant saplings, and help beautify the local park.', category: 'Community', location: 'Chennai', date: '2026-03-11', time: '06:30 AM', duration: 3, spots: 25, spotsLeft: 18, points: 300, skills: [], urgent: false },
  { id: 'e7', ngoId: 'ngo7', title: 'Tree Plantation Drive', desc: 'Plant 500 saplings across the city. Together we can make our city greener!', category: 'Environment', location: 'Kolkata', date: '2026-03-14', time: '07:00 AM', duration: 4, spots: 50, spotsLeft: 31, points: 400, skills: [], urgent: false },
  { id: 'e8', ngoId: 'ngo8', title: 'Rural School Computer Lab Setup', desc: 'Set up and configure 20 donated laptops at a rural school.', category: 'Education', location: 'Pune', date: '2026-03-16', time: '09:00 AM', duration: 5, spots: 6, spotsLeft: 2, points: 500, skills: ['Coding'], urgent: false },
];

const DEMO_RED_ALERTS = [
  { id: 'ra1', ngoId: 'ngo7', title: 'Flood Prep — Sandbag the Creek NOW', desc: 'Need 5 people urgently to sandbag the local creek near MG Road before the storm hits.', category: 'Community', location: 'Mumbai', deadline: Date.now() + 2 * 60 * 60 * 1000, spots: 5, spotsLeft: 3, points: 250, skills: [] },
  { id: 'ra2', ngoId: 'ngo3', title: 'Emergency Blood Donation Camp', desc: 'Critical blood shortage at City Hospital — walk-in donors needed immediately.', category: 'Health', location: 'Delhi', deadline: Date.now() + 1.5 * 60 * 60 * 1000, spots: 20, spotsLeft: 14, points: 300, skills: [] },
];

const DEMO_MICRO_TASKS = [
  { id: 't1', ngoId: 'ngo1', title: 'Design a Poster for Cleanup Drive', skill: 'Graphic Design', duration: 30, points: 50, status: 'open', desc: 'Create an A4 poster for our upcoming beach cleanup. Use green & blue tones.' },
  { id: 't2', ngoId: 'ngo2', title: 'Proofread 5 Pages of Study Material', skill: 'Writing', duration: 15, points: 30, status: 'open', desc: 'Check grammar and spelling in our English study booklet for Class 5 students.' },
  { id: 't3', ngoId: 'ngo5', title: 'Fix Contact Form Bug on Our Website', skill: 'Coding', duration: 20, points: 40, status: 'open', desc: 'Our contact form doesn\'t submit. We think it\'s a JavaScript issue. GitHub link provided.' },
  { id: 't4', ngoId: 'ngo3', title: 'Enter Patient Survey Data', skill: 'Data Entry', duration: 25, points: 35, status: 'open', desc: 'Transfer 50 paper survey results into our Google Sheet. Template provided.' },
  { id: 't5', ngoId: 'ngo8', title: 'Translate Lesson Plans to Hindi', skill: 'Translation', duration: 30, points: 50, status: 'open', desc: 'Translate 3 pages of English lesson plans into Hindi for our rural schools.' },
  { id: 't6', ngoId: 'ngo4', title: 'Edit a 2-Min Adoption Video', skill: 'Video Editing', duration: 30, points: 50, status: 'open', desc: 'Trim, color-correct, and add subtitles to a short pet adoption promo video.' },
  { id: 't7', ngoId: 'ngo6', title: 'Create Social Media Graphics (3)', skill: 'Graphic Design', duration: 20, points: 40, status: 'open', desc: 'Design 3 Instagram post graphics for our community event announcement.' },
  { id: 't8', ngoId: 'ngo1', title: 'Write a Blog Post on Sustainability', skill: 'Writing', duration: 25, points: 45, status: 'open', desc: 'Write a 500-word blog post about easy sustainability tips for beginners.' },
  { id: 't9', ngoId: 'ngo5', title: 'Build a Landing Page', skill: 'Coding', duration: 30, points: 50, status: 'open', desc: 'Create a simple responsive landing page using HTML/CSS for our new program.' },
  { id: 't10', ngoId: 'ngo2', title: 'Photograph Study Materials', skill: 'Photography', duration: 10, points: 25, status: 'open', desc: 'Take clear, well-lit photos of 10 reference books for our digital catalog.' },
];

const DEMO_LEADERBOARD = [
  { name: 'Priya Mehta', avatar: 'PM', score: 12500, events: 42, location: 'Mumbai' },
  { name: 'Arjun Rao', avatar: 'AR', score: 11200, events: 38, location: 'Bangalore' },
  { name: 'Sneha Kapoor', avatar: 'SK', score: 9800, events: 35, location: 'Delhi' },
  { name: 'Vikram Singh', avatar: 'VS', score: 7600, events: 28, location: 'Pune' },
  { name: 'Ananya Das', avatar: 'AD', score: 6200, events: 22, location: 'Kolkata' },
  { name: 'Rohan Pillai', avatar: 'RP', score: 5100, events: 19, location: 'Chennai' },
  { name: 'Kavya Iyer', avatar: 'KI', score: 4300, events: 16, location: 'Hyderabad' },
  { name: 'Nikhil Joshi', avatar: 'NJ', score: 3200, events: 12, location: 'Mumbai' },
];

const BADGE_DEFINITIONS = [
  { id: 'creative_catalyst', name: 'Creative Catalyst', icon: '🎨', skill: 'Graphic Design', threshold: 3, desc: 'Complete 3 design tasks' },
  { id: 'wordsmith', name: 'Wordsmith', icon: '✍️', skill: 'Writing', threshold: 3, desc: 'Complete 3 writing tasks' },
  { id: 'code_hero', name: 'Code Hero', icon: '💻', skill: 'Coding', threshold: 3, desc: 'Complete 3 coding tasks' },
  { id: 'data_wizard', name: 'Data Wizard', icon: '📊', skill: 'Data Entry', threshold: 3, desc: 'Complete 3 data tasks' },
  { id: 'lens_master', name: 'Lens Master', icon: '📷', skill: 'Photography', threshold: 2, desc: 'Complete 2 photo tasks' },
  { id: 'globe_trotter', name: 'Globe Trotter', icon: '🌐', skill: 'Translation', threshold: 2, desc: 'Complete 2 translation tasks' },
  { id: 'first_responder', name: 'First Responder', icon: '🚨', skill: 'alert', threshold: 2, desc: 'Respond to 2 Red Alerts' },
  { id: 'tree_hugger', name: 'Tree Hugger', icon: '🌳', skill: 'Environment', threshold: 3, desc: 'Attend 3 environment events' },
  { id: 'mentor', name: 'Mentor', icon: '📚', skill: 'Teaching', threshold: 3, desc: 'Attend 3 teaching events' },
  { id: 'pillar', name: 'Community Pillar', icon: '⭐', skill: 'synergy', threshold: 1, desc: 'High CSS + High DS' },
];

const TIER_DATA = [
  { name: 'Bronze', icon: '🥉', colorClass: 'bronze', required: 500, reward: 'The "Local" Perk', rewardDesc: '10% off at a partnered local café or bookstore. Show your Tribe profile at the counter!' },
  { name: 'Silver', icon: '🥈', colorClass: 'silver', required: 2500, reward: 'The "Pro" Tool', rewardDesc: 'Free 1-month subscription to Canva Pro for your micro-task designs.' },
  { name: 'Gold', icon: '🥇', colorClass: 'gold', required: 10000, reward: 'The "VIP" Access', rewardDesc: 'Early access to high-profile charity galas and community leadership workshops.' },
  { name: 'Platinum', icon: '💎', colorClass: 'platinum', required: 25000, reward: 'The "Impact" Grant', rewardDesc: 'A pool of Community Credits you can grant to any NGO of your choice. You shape the change!' },
];


// =============================================
// STATE MANAGEMENT
// =============================================
const DEFAULT_STATE = {
  user: null,
  css: 0,          // Community Service Score
  ds: 0,           // Donation Score
  crosses: 0,
  consecutiveAttend: 0,
  multiplier: 1.0,
  scoreFrozen: false,
  registeredEvents: [],
  completedEvents: [],
  claimedTasks: [],
  completedTasks: [],
  respondedAlerts: [],
  skillCounts: {},
  categoryCounts: {},
  donations: [],
  totalDonated: 0,
  couponsUnlocked: [],
  banned: false,
  proofUploaded: {},
};

let state = loadState();

function loadState() {
  try {
    const saved = localStorage.getItem('tribe_state');
    if (saved) return { ...DEFAULT_STATE, ...JSON.parse(saved) };
  } catch (_) {}
  return { ...DEFAULT_STATE };
}

function saveState() {
  localStorage.setItem('tribe_state', JSON.stringify(state));
}


// =============================================
// NAVIGATION
// =============================================
const screens = document.querySelectorAll('.screen');
const navItems = document.querySelectorAll('.nav-item');
const bottomNav = document.getElementById('bottom-nav');

function showScreen(id) {
  screens.forEach(s => s.classList.remove('active'));
  const target = document.getElementById(id);
  if (target) {
    target.classList.add('active');
    // Re-trigger animation
    target.style.animation = 'none';
    target.offsetHeight; // reflow
    target.style.animation = '';
  }
  navItems.forEach(n => {
    n.classList.toggle('active', n.dataset.screen === id);
  });
}

navItems.forEach(item => {
  item.addEventListener('click', () => {
    if (state.banned && item.dataset.screen !== 'profile-screen') {
      showToast('🚫 You are banned. Complete redemption events to regain access.', 'error');
      return;
    }
    showScreen(item.dataset.screen);
    refreshCurrentScreen(item.dataset.screen);
  });
});

function refreshCurrentScreen(id) {
  switch (id) {
    case 'hub-screen': renderHub(); break;
    case 'tasks-screen': renderTasks(); break;
    case 'alert-screen': renderAlerts(); break;
    case 'profile-screen': renderProfile(); break;
    case 'rewards-screen': renderRewards(); break;
    case 'leaderboard-screen': renderLeaderboard(); break;
  }
}


// =============================================
// SPLASH & AUTH
// =============================================
document.getElementById('btn-get-started').addEventListener('click', () => {
  if (state.user) {
    showScreen('hub-screen');
    bottomNav.classList.remove('hidden');
    renderHub();
  } else {
    showScreen('auth-screen');
  }
});

// Skill chip selection
document.getElementById('skills-picker').addEventListener('click', (e) => {
  const chip = e.target.closest('.skill-chip');
  if (chip) chip.classList.toggle('selected');
});

// Auth form submit
document.getElementById('auth-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('input-name').value.trim();
  const location = document.getElementById('input-location').value;
  const role = document.getElementById('input-role').value;
  const skillChips = document.querySelectorAll('#skills-picker .skill-chip.selected');
  const skills = Array.from(skillChips).map(c => c.dataset.skill);

  if (!name) {
    showToast('Please enter your name', 'error');
    return;
  }

  state.user = { name, location, role, skills };

  // Give starter points so profile isn't empty
  state.css = 150;
  state.ds = 50;
  state.consecutiveAttend = 2;
  state.completedEvents = ['starter1', 'starter2'];
  state.skillCounts = {};
  skills.forEach(s => { state.skillCounts[s] = 0; });

  saveState();
  showScreen('hub-screen');
  bottomNav.classList.remove('hidden');
  renderHub();
  showToast('🎉 Welcome to Tribe, ' + name + '!', 'success');
});

// Auto-login if user exists
if (state.user) {
  // Don't auto-navigate; let splash show, but click will go to hub
}


// =============================================
// THE HUB
// =============================================
let hubFilter = 'all';

document.getElementById('hub-filters').addEventListener('click', (e) => {
  const chip = e.target.closest('.filter-chip');
  if (!chip) return;
  document.querySelectorAll('#hub-filters .filter-chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  hubFilter = chip.dataset.filter;
  renderHub();
});

function renderHub() {
  const container = document.getElementById('hub-events');
  const suggestedContainer = document.getElementById('suggested-events');
  const suggestedHeader = document.getElementById('suggested-header');

  // Filter events
  let events = [...DEMO_EVENTS];
  if (hubFilter !== 'all') {
    events = events.filter(ev => ev.category === hubFilter);
  }

  // Skill-matched suggestions
  const userSkills = state.user?.skills || [];
  const suggested = events.filter(ev =>
    ev.skills.some(s => userSkills.includes(s)) &&
    !state.registeredEvents.includes(ev.id) &&
    !state.completedEvents.includes(ev.id)
  );

  if (suggested.length > 0) {
    suggestedHeader.style.display = 'flex';
    suggestedContainer.innerHTML = suggested.map(ev => renderEventCard(ev, true)).join('');
  } else {
    suggestedHeader.style.display = 'none';
    suggestedContainer.innerHTML = '';
  }

  // All events
  container.innerHTML = events.map(ev => renderEventCard(ev, false)).join('');

  // Red alert banner
  const alertBanner = document.getElementById('hub-red-alert');
  if (DEMO_RED_ALERTS.length > 0) {
    alertBanner.classList.remove('hidden');
    document.getElementById('red-alert-count').textContent =
      `${DEMO_RED_ALERTS.length} urgent tasks need volunteers within 2 hours`;
    alertBanner.onclick = () => {
      showScreen('alert-screen');
      navItems.forEach(n => {
        n.classList.toggle('active', n.dataset.screen === 'alert-screen');
      });
      renderAlerts();
    };
  } else {
    alertBanner.classList.add('hidden');
  }

  // Attach event listeners
  container.querySelectorAll('.event-card').forEach(card => {
    card.addEventListener('click', () => openEventModal(card.dataset.eventId));
  });
  suggestedContainer.querySelectorAll('.event-card').forEach(card => {
    card.addEventListener('click', () => openEventModal(card.dataset.eventId));
  });
}

function renderEventCard(ev, isSuggested) {
  const ngo = DEMO_NGOS.find(n => n.id === ev.ngoId);
  const isRegistered = state.registeredEvents.includes(ev.id);
  const isCompleted = state.completedEvents.includes(ev.id);

  let badge = '<span class="event-card-badge badge-upcoming">Upcoming</span>';
  if (isCompleted) badge = '<span class="event-card-badge badge-completed">Completed</span>';
  else if (isRegistered) badge = '<span class="event-card-badge badge-upcoming">Registered</span>';

  const matchTag = isSuggested ? '<span class="skill-match-tag">✨ Skill Match</span>' : '';

  return `
    <div class="card event-card" data-event-id="${ev.id}">
      <div class="event-card-header">
        <div class="event-card-org">
          <div class="org-avatar">${ngo.icon}</div>
          <div>
            <div class="org-name">${ngo.name} ${ngo.verified ? '<span class="org-verified">✓ Verified</span>' : ''}</div>
          </div>
        </div>
        ${badge}
      </div>
      <div class="event-card-title">${ev.title}</div>
      ${matchTag}
      <div class="event-card-desc">${ev.desc}</div>
      <div class="event-card-meta">
        <span class="meta-tag">📍 ${ev.location}</span>
        <span class="meta-tag">📅 ${formatDate(ev.date)}</span>
        <span class="meta-tag">⏰ ${ev.time}</span>
        <span class="meta-tag">🕐 ${ev.duration}h</span>
      </div>
      <div class="event-card-footer">
        <span class="event-card-points">+${ev.points} pts</span>
        <span class="event-spots">${ev.spotsLeft}/${ev.spots} spots</span>
      </div>
    </div>
  `;
}


// =============================================
// EVENT MODAL
// =============================================
let currentModalEventId = null;

function openEventModal(eventId) {
  const ev = DEMO_EVENTS.find(e => e.id === eventId);
  if (!ev) return;
  currentModalEventId = eventId;
  const ngo = DEMO_NGOS.find(n => n.id === ev.ngoId);
  const isRegistered = state.registeredEvents.includes(ev.id);
  const isCompleted = state.completedEvents.includes(ev.id);

  let actionBtn = '';
  if (isCompleted) {
    if (state.proofUploaded[ev.id]) {
      actionBtn = `<div class="proof-verified"><span>✅</span><span>Impact verified — Great job!</span></div>`;
    } else {
      actionBtn = `<button class="btn btn-primary btn-full" onclick="openProofModal('${ev.id}')">📸 Upload Proof of Impact</button>`;
    }
  } else if (isRegistered) {
    actionBtn = `
      <button class="btn btn-primary btn-full" onclick="completeEvent('${ev.id}')">✅ Mark as Attended</button>
      <button class="btn btn-danger btn-full mt-md" onclick="noShowEvent('${ev.id}')">✕ I Couldn't Make It (No-Show)</button>
    `;
  } else if (state.banned) {
    actionBtn = `<button class="btn btn-secondary btn-full" disabled>🚫 Account Suspended</button>`;
  } else {
    actionBtn = `<button class="btn btn-primary btn-full" onclick="registerEvent('${ev.id}')">Register for Event</button>`;
  }

  document.getElementById('event-modal-content').innerHTML = `
    <div class="modal-handle"></div>
    <div style="display: flex; align-items: center; gap: var(--space-sm); margin-bottom: var(--space-lg);">
      <div class="org-avatar" style="width:44px; height:44px; font-size:22px;">${ngo.icon}</div>
      <div>
        <div style="font-weight: 600;">${ngo.name}</div>
        <div style="font-size: 12px; color: var(--text-muted);">${ngo.verified ? '✓ Verified NGO' : '🏘️ Community Champion'}</div>
      </div>
    </div>
    <h2 style="font-size: 22px; font-weight: 800; margin-bottom: var(--space-sm);">${ev.title}</h2>
    <p style="font-size: 14px; color: var(--text-secondary); line-height: 1.6; margin-bottom: var(--space-lg);">${ev.desc}</p>
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-sm); margin-bottom: var(--space-lg);">
      <div class="stat-item"><div class="stat-value">📍</div><div class="stat-label">${ev.location}</div></div>
      <div class="stat-item"><div class="stat-value">📅</div><div class="stat-label">${formatDate(ev.date)}</div></div>
      <div class="stat-item"><div class="stat-value">${ev.duration}h</div><div class="stat-label">Duration</div></div>
      <div class="stat-item"><div class="stat-value">+${ev.points}</div><div class="stat-label">Points</div></div>
    </div>
    ${ev.skills.length > 0 ? `<div style="margin-bottom: var(--space-lg);"><span class="task-skill-tag">${ev.skills.join(', ')}</span></div>` : ''}
    <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-lg); padding: var(--space-md); background: var(--bg-glass); border-radius: var(--radius-md);">
      <span style="font-size: 14px; font-weight: 600;">Spots Available</span>
      <span style="font-size: 14px; font-weight: 700; color: var(--accent-2);">${ev.spotsLeft} / ${ev.spots}</span>
    </div>
    ${actionBtn}
    <button class="btn btn-secondary btn-full mt-md" onclick="closeEventModal()">Close</button>
  `;

  document.getElementById('event-modal').classList.add('active');
}

function closeEventModal() {
  document.getElementById('event-modal').classList.remove('active');
  currentModalEventId = null;
}

document.getElementById('event-modal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('event-modal')) closeEventModal();
});


// =============================================
// EVENT ACTIONS
// =============================================
function registerEvent(eventId) {
  if (state.banned) {
    showToast('🚫 You are banned. Complete redemption to regain access.', 'error');
    return;
  }
  if (state.registeredEvents.includes(eventId)) return;

  state.registeredEvents.push(eventId);
  saveState();
  closeEventModal();
  renderHub();
  showToast('✅ Registered successfully! Don\'t forget to show up.', 'success');
}

function completeEvent(eventId) {
  const ev = DEMO_EVENTS.find(e => e.id === eventId);
  if (!ev) return;

  // Remove from registered, add to completed
  state.registeredEvents = state.registeredEvents.filter(id => id !== eventId);
  state.completedEvents.push(eventId);

  // Award points (with multiplier)
  if (!state.scoreFrozen) {
    const pts = Math.round(ev.points * state.multiplier);
    state.css += pts;
  }

  // Consecutive attendance
  state.consecutiveAttend++;
  if (state.consecutiveAttend >= 5) {
    state.multiplier = 1.2;
  }

  // Redemption: 2 completions = -1 cross
  if (state.crosses > 0 && state.consecutiveAttend % 2 === 0) {
    state.crosses--;
    if (state.crosses === 0) {
      state.scoreFrozen = false;
      state.banned = false;
    }
    showToast('🌟 Redemption! 1 cross removed for consistent attendance.', 'success');
  }

  // Track category for badges
  if (ev.category) {
    state.categoryCounts[ev.category] = (state.categoryCounts[ev.category] || 0) + 1;
  }

  // Track skills
  ev.skills.forEach(s => {
    state.skillCounts[s] = (state.skillCounts[s] || 0) + 1;
  });

  saveState();
  closeEventModal();
  renderHub();
  showToast(`🎉 Event completed! +${Math.round(ev.points * state.multiplier)} pts`, 'success');
}

function noShowEvent(eventId) {
  state.registeredEvents = state.registeredEvents.filter(id => id !== eventId);

  // Add cross
  state.crosses++;
  state.consecutiveAttend = 0;
  state.multiplier = 1.0;
  state.scoreFrozen = true;

  if (state.crosses >= 3) {
    state.banned = true;
    showToast('🚫 3 strikes — Account suspended! Complete redemption events to return.', 'error');
  } else {
    showToast(`⚠️ No-show recorded. You now have ${state.crosses} cross(es). Score is frozen.`, 'warning');
  }

  saveState();
  closeEventModal();
  renderHub();
}


// =============================================
// PROOF OF IMPACT
// =============================================
function openProofModal(eventId) {
  currentModalEventId = eventId;
  closeEventModal();
  const proofModal = document.getElementById('proof-modal');
  proofModal.classList.add('active');

  // Reset
  document.getElementById('proof-preview').classList.add('hidden');
  document.getElementById('proof-verified').classList.add('hidden');
  document.getElementById('btn-submit-proof').classList.add('hidden');
}

document.getElementById('proof-upload-area').addEventListener('click', () => {
  document.getElementById('proof-file-input').click();
});

document.getElementById('proof-file-input').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const preview = document.getElementById('proof-preview');
    preview.src = ev.target.result;
    preview.classList.remove('hidden');
    document.getElementById('btn-submit-proof').classList.remove('hidden');
  };
  reader.readAsDataURL(file);
});

document.getElementById('btn-submit-proof').addEventListener('click', () => {
  // Simulate AI verification
  document.getElementById('btn-submit-proof').textContent = 'Verifying with AI...';
  setTimeout(() => {
    document.getElementById('proof-verified').classList.remove('hidden');
    document.getElementById('btn-submit-proof').classList.add('hidden');
    if (currentModalEventId) {
      state.proofUploaded[currentModalEventId] = true;
      saveState();
    }
    showToast('📸 Proof of Impact verified! Impact confirmed.', 'success');
  }, 1500);
});

document.getElementById('btn-close-proof').addEventListener('click', () => {
  document.getElementById('proof-modal').classList.remove('active');
});

document.getElementById('proof-modal').addEventListener('click', (e) => {
  if (e.target === document.getElementById('proof-modal')) {
    document.getElementById('proof-modal').classList.remove('active');
  }
});


// =============================================
// MICRO-TASKS
// =============================================
let taskFilter = 'all';

document.getElementById('task-filters').addEventListener('click', (e) => {
  const chip = e.target.closest('.filter-chip');
  if (!chip) return;
  document.querySelectorAll('#task-filters .filter-chip').forEach(c => c.classList.remove('active'));
  chip.classList.add('active');
  taskFilter = chip.dataset.filter;
  renderTasks();
});

function renderTasks() {
  const container = document.getElementById('task-list');
  let tasks = [...DEMO_MICRO_TASKS];

  if (taskFilter !== 'all') {
    tasks = tasks.filter(t => t.skill === taskFilter);
  }

  // Sort: skill-matched first
  const userSkills = state.user?.skills || [];
  tasks.sort((a, b) => {
    const aMatch = userSkills.includes(a.skill) ? 0 : 1;
    const bMatch = userSkills.includes(b.skill) ? 0 : 1;
    return aMatch - bMatch;
  });

  container.innerHTML = tasks.map(task => {
    const ngo = DEMO_NGOS.find(n => n.id === task.ngoId);
    const isClaimed = state.claimedTasks.includes(task.id);
    const isCompleted = state.completedTasks.includes(task.id);
    const isSkillMatch = userSkills.includes(task.skill);

    let actionBtn;
    if (isCompleted) {
      actionBtn = `<span class="event-card-badge badge-completed">Done</span>`;
    } else if (isClaimed) {
      actionBtn = `<button class="btn btn-primary btn-xs" onclick="completeMicroTask('${task.id}')">Submit</button>`;
    } else {
      actionBtn = `<button class="btn btn-secondary btn-xs" onclick="claimMicroTask('${task.id}')">Claim</button>`;
    }

    return `
      <div class="card task-card">
        <div class="task-card-top">
          <span class="task-skill-tag">${task.skill}</span>
          <span class="task-time">⏱ ${task.duration} min</span>
        </div>
        <div class="task-title">${task.title}</div>
        <div class="task-org">${ngo.icon} ${ngo.name}</div>
        <p style="font-size: 12px; color: var(--text-muted); margin-bottom: var(--space-md); line-height: 1.5;">${task.desc}</p>
        ${isSkillMatch && !isCompleted ? '<span class="skill-match-tag">✨ Matches your skills</span>' : ''}
        <div class="task-footer" style="margin-top: var(--space-sm);">
          <span class="task-points">+${task.points} pts</span>
          ${actionBtn}
        </div>
      </div>
    `;
  }).join('');

  // Update stats
  document.getElementById('tasks-completed-count').textContent = state.completedTasks.length;
  const taskPts = state.completedTasks.reduce((sum, tid) => {
    const t = DEMO_MICRO_TASKS.find(x => x.id === tid);
    return sum + (t ? t.points : 0);
  }, 0);
  document.getElementById('tasks-points-earned').textContent = taskPts;
  const totalMin = state.completedTasks.reduce((sum, tid) => {
    const t = DEMO_MICRO_TASKS.find(x => x.id === tid);
    return sum + (t ? t.duration : 0);
  }, 0);
  document.getElementById('tasks-time-saved').textContent = totalMin >= 60 ? `${Math.floor(totalMin/60)}h` : `${totalMin}m`;
}

function claimMicroTask(taskId) {
  if (state.banned) {
    showToast('🚫 Account suspended.', 'error');
    return;
  }
  if (state.claimedTasks.includes(taskId)) return;
  state.claimedTasks.push(taskId);
  saveState();
  renderTasks();
  showToast('⚡ Task claimed! Complete it to earn points.', 'success');
}

function completeMicroTask(taskId) {
  const task = DEMO_MICRO_TASKS.find(t => t.id === taskId);
  if (!task) return;
  state.claimedTasks = state.claimedTasks.filter(id => id !== taskId);
  state.completedTasks.push(taskId);

  if (!state.scoreFrozen) {
    state.css += task.points;
  }

  // Track skill
  state.skillCounts[task.skill] = (state.skillCounts[task.skill] || 0) + 1;

  saveState();
  renderTasks();
  showToast(`🎉 Task completed! +${task.points} pts`, 'success');
}


// =============================================
// RED ALERTS
// =============================================
function renderAlerts() {
  const container = document.getElementById('alert-list');

  container.innerHTML = DEMO_RED_ALERTS.map(alert => {
    const ngo = DEMO_NGOS.find(n => n.id === alert.ngoId);
    const isResponded = state.respondedAlerts.includes(alert.id);
    const timeLeft = Math.max(0, alert.deadline - Date.now());
    const minsLeft = Math.floor(timeLeft / 60000);
    const hrs = Math.floor(minsLeft / 60);
    const mins = minsLeft % 60;

    return `
      <div class="card alert-card">
        <div class="event-card-header">
          <div class="event-card-org">
            <div class="org-avatar">${ngo.icon}</div>
            <div class="org-name">${ngo.name}</div>
          </div>
          <span class="event-card-badge badge-urgent">URGENT</span>
        </div>
        <div class="event-card-title">${alert.title}</div>
        <div class="event-card-desc">${alert.desc}</div>
        <div class="event-card-meta">
          <span class="meta-tag">📍 ${alert.location}</span>
          <span class="meta-tag">👥 ${alert.spotsLeft} needed</span>
        </div>
        <div class="countdown-timer">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          ${timeLeft > 0 ? `${hrs}h ${mins}m remaining` : 'EXPIRED'}
        </div>
        <div style="margin-top: var(--space-md);">
          ${isResponded
            ? '<span class="event-card-badge badge-completed">You responded ✓</span>'
            : `<button class="btn btn-danger btn-full" onclick="respondAlert('${alert.id}')">🚨 I'm On My Way!</button>`
          }
        </div>
        <div class="event-card-footer">
          <span class="event-card-points">+${alert.points} pts</span>
        </div>
      </div>
    `;
  }).join('');

  if (DEMO_RED_ALERTS.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🟢</div>
        <h3>All Clear!</h3>
        <p>No emergency tasks right now. Check back later.</p>
      </div>
    `;
  }
}

function respondAlert(alertId) {
  if (state.banned) {
    showToast('🚫 Account suspended.', 'error');
    return;
  }
  const alert = DEMO_RED_ALERTS.find(a => a.id === alertId);
  if (!alert) return;

  state.respondedAlerts.push(alertId);
  if (!state.scoreFrozen) {
    state.css += alert.points;
  }

  // Track for badge
  state.skillCounts['alert'] = (state.skillCounts['alert'] || 0) + 1;

  // Count as event completion for redemption
  state.completedEvents.push(alertId);
  state.consecutiveAttend++;
  if (state.consecutiveAttend >= 5) state.multiplier = 1.2;

  // Redemption check
  if (state.crosses > 0 && state.consecutiveAttend % 2 === 0) {
    state.crosses--;
    if (state.crosses === 0) {
      state.scoreFrozen = false;
      state.banned = false;
    }
    showToast('🌟 Redemption! 1 cross removed.', 'success');
  }

  saveState();
  renderAlerts();
  showToast(`🚨 Thank you! You're a hero. +${alert.points} pts`, 'success');
}


// =============================================
// PROFILE
// =============================================
function renderProfile() {
  if (!state.user) return;

  // Avatar
  const initials = state.user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
  document.getElementById('profile-avatar').innerHTML = initials +
    (isCommunityPillar() ? '<div class="pillar-badge" title="Community Pillar">⭐</div>' : '');
  document.getElementById('profile-name').textContent = state.user.name;

  // Status
  let statusText = 'Active Volunteer';
  if (state.banned) statusText = '⚠️ Account Suspended';
  else if (isCommunityPillar()) statusText = '⭐ Community Pillar';
  else if (state.css >= 10000) statusText = '🥇 Gold Volunteer';
  else if (state.css >= 2500) statusText = '🥈 Silver Volunteer';
  else if (state.css >= 500) statusText = '🥉 Bronze Volunteer';
  document.getElementById('profile-status').textContent = statusText;

  // Score rings
  const maxRing = 25000;
  const cssPercent = Math.min(state.css / maxRing, 1);
  const dsPercent = Math.min(state.ds / maxRing, 1);
  const circumference = 2 * Math.PI * 45; // ~283

  setTimeout(() => {
    document.getElementById('css-ring').style.strokeDashoffset = circumference * (1 - cssPercent);
    document.getElementById('ds-ring').style.strokeDashoffset = circumference * (1 - dsPercent);
  }, 100);

  document.getElementById('css-score').textContent = formatNumber(state.css);
  document.getElementById('ds-score').textContent = formatNumber(state.ds);

  // Multiplier
  document.getElementById('multiplier-badge').innerHTML = `🔥 ${state.multiplier.toFixed(1)}x Multiplier`;

  // Crosses
  for (let i = 1; i <= 3; i++) {
    const slot = document.getElementById('cross-' + i);
    if (i <= state.crosses) {
      slot.className = 'cross-slot active';
      slot.textContent = '✕';
    } else {
      slot.className = 'cross-slot clear';
      slot.textContent = '✓';
    }
  }

  // Accountability text
  const accText = document.getElementById('accountability-text');
  if (state.banned) {
    accText.textContent = '🚫 3 strikes — Suspended. Complete 2 events to remove 1 cross.';
  } else if (state.crosses > 0) {
    accText.textContent = `⚠️ ${state.crosses} cross(es). Score frozen. Attend 2 events to clear 1.`;
  } else {
    accText.textContent = '✅ Clean record! Keep showing up.';
  }

  // Score freeze
  document.getElementById('score-freeze').classList.toggle('hidden', !state.scoreFrozen);

  // Synergy
  const synergyCard = document.getElementById('synergy-card');
  synergyCard.classList.toggle('hidden', !isCommunityPillar());

  // Stats
  document.getElementById('stat-events').textContent = state.completedEvents.length;
  const totalHours = state.completedEvents.reduce((sum, eid) => {
    const ev = DEMO_EVENTS.find(e => e.id === eid);
    return sum + (ev ? ev.duration : 1);
  }, 0);
  document.getElementById('stat-hours').textContent = totalHours;
  document.getElementById('stat-tasks').textContent = state.completedTasks.length;

  // Badges
  renderBadges();

  // Activity
  renderProfileActivity();
}

function renderBadges() {
  const container = document.getElementById('badges-list');
  container.innerHTML = BADGE_DEFINITIONS.map(badge => {
    let count = 0;
    if (badge.skill === 'synergy') {
      count = isCommunityPillar() ? 1 : 0;
    } else if (badge.skill === 'alert') {
      count = state.skillCounts['alert'] || 0;
    } else if (['Environment', 'Education', 'Health', 'Animals', 'Community', 'Tech'].includes(badge.skill)) {
      count = state.categoryCounts[badge.skill] || 0;
    } else {
      count = state.skillCounts[badge.skill] || 0;
    }
    const unlocked = count >= badge.threshold;
    const level = unlocked ? Math.min(Math.floor(count / badge.threshold), 5) : 0;

    return `
      <div class="badge-item ${unlocked ? '' : 'locked'}">
        <div class="badge-icon">${badge.icon}</div>
        <div class="badge-name">${badge.name}</div>
        <div class="badge-level">${unlocked ? 'Lvl ' + level : `${count}/${badge.threshold}`}</div>
      </div>
    `;
  }).join('');
}

function renderProfileActivity() {
  const container = document.getElementById('profile-activity');
  const recent = [];

  state.completedEvents.slice(-3).reverse().forEach(eid => {
    const ev = DEMO_EVENTS.find(e => e.id === eid);
    if (ev) {
      recent.push(`<div class="card" style="padding: var(--space-md);"><div style="display:flex;align-items:center;gap:var(--space-sm);"><span>✅</span><div><div style="font-size:14px;font-weight:600;">Completed: ${ev.title}</div><div style="font-size:12px;color:var(--text-muted);">+${ev.points} pts</div></div></div></div>`);
    }
  });

  state.completedTasks.slice(-3).reverse().forEach(tid => {
    const task = DEMO_MICRO_TASKS.find(t => t.id === tid);
    if (task) {
      recent.push(`<div class="card" style="padding: var(--space-md);"><div style="display:flex;align-items:center;gap:var(--space-sm);"><span>⚡</span><div><div style="font-size:14px;font-weight:600;">${task.title}</div><div style="font-size:12px;color:var(--text-muted);">+${task.points} pts</div></div></div></div>`);
    }
  });

  if (recent.length === 0) {
    container.innerHTML = `<div class="card" style="padding: var(--space-lg); text-align: center; color: var(--text-muted);">No activity yet. Start volunteering!</div>`;
  } else {
    container.innerHTML = recent.join('');
  }
}


// =============================================
// DONATIONS
// =============================================
let selectedDonation = 1000;

document.querySelectorAll('.donate-preset').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.donate-preset').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedDonation = parseInt(btn.dataset.amount);
  });
});

document.getElementById('btn-donate').addEventListener('click', () => {
  const pts = selectedDonation * 10;
  state.ds += pts;
  state.totalDonated += selectedDonation;
  state.donations.push({ amount: selectedDonation, date: new Date().toISOString(), points: pts });
  saveState();
  renderProfile();
  showToast(`💜 ₹${selectedDonation} donated! +${pts} Donation Points`, 'success');
});


// =============================================
// REWARDS
// =============================================
function renderRewards() {
  const totalPoints = state.css + state.ds;
  document.getElementById('rewards-total').textContent = formatNumber(totalPoints);

  // Tier cards
  const tierContainer = document.getElementById('tier-list');
  tierContainer.innerHTML = TIER_DATA.map(tier => {
    const progress = Math.min(totalPoints / tier.required, 1);
    const unlocked = totalPoints >= tier.required;

    if (unlocked && !state.couponsUnlocked.includes(tier.name)) {
      state.couponsUnlocked.push(tier.name);
      saveState();
    }

    return `
      <div class="card tier-card">
        <div class="tier-card-header">
          <div class="tier-info">
            <div class="tier-icon ${tier.colorClass}">${tier.icon}</div>
            <div class="tier-name">${tier.name}</div>
          </div>
          <span class="tier-status ${unlocked ? 'unlocked' : 'locked'}">${unlocked ? '✓ Unlocked' : '🔒 Locked'}</span>
        </div>
        <div class="tier-progress">
          <div class="progress-bar">
            <div class="progress-fill ${tier.colorClass}" style="width: ${progress * 100}%"></div>
          </div>
          <div class="progress-text">${formatNumber(totalPoints)} / ${formatNumber(tier.required)} pts</div>
        </div>
        <div class="tier-reward">
          <div class="tier-reward-title">${tier.reward}</div>
          <div class="tier-reward-desc">${tier.rewardDesc}</div>
        </div>
      </div>
    `;
  }).join('');

  // Coupons
  const couponContainer = document.getElementById('coupon-list');
  if (state.couponsUnlocked.length === 0) {
    couponContainer.innerHTML = `
      <div class="empty-state" style="padding: var(--space-xl);">
        <div class="empty-state-icon">🎟️</div>
        <h3>No Coupons Yet</h3>
        <p>Earn more points to unlock rewards and coupons from our partners.</p>
      </div>
    `;
  } else {
    couponContainer.innerHTML = state.couponsUnlocked.map(tierName => {
      const tier = TIER_DATA.find(t => t.name === tierName);
      return `
        <div class="card" style="padding: var(--space-md);">
          <div style="display: flex; align-items: center; gap: var(--space-sm);">
            <div class="tier-icon ${tier.colorClass}" style="width:36px;height:36px;font-size:18px;">${tier.icon}</div>
            <div>
              <div style="font-size: 14px; font-weight: 600;">${tier.reward}</div>
              <div style="font-size: 12px; color: var(--text-muted);">${tier.name} Tier</div>
            </div>
          </div>
          <div style="margin-top: var(--space-sm); padding: var(--space-sm) var(--space-md); background: var(--bg-glass); border-radius: var(--radius-sm); font-family: monospace; font-size: 13px; color: var(--text-accent); text-align: center; letter-spacing: 2px;">
            TRIBE-${tierName.toUpperCase()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}
          </div>
        </div>
      `;
    }).join('');
  }
}


// =============================================
// LEADERBOARD
// =============================================
function renderLeaderboard() {
  // Insert current user into leaderboard
  const allUsers = [...DEMO_LEADERBOARD];
  if (state.user) {
    allUsers.push({
      name: state.user.name,
      avatar: state.user.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2),
      score: state.css + state.ds,
      events: state.completedEvents.length,
      location: state.user.location,
      isYou: true,
    });
  }

  allUsers.sort((a, b) => b.score - a.score);

  // Podium (top 3)
  const podium = document.getElementById('leaderboard-podium');
  if (allUsers.length >= 3) {
    const top3 = [allUsers[1], allUsers[0], allUsers[2]]; // Order: 2nd, 1st, 3rd
    podium.innerHTML = top3.map((u, i) => {
      const rank = i === 0 ? 2 : i === 1 ? 1 : 3;
      return `
        <div class="podium-item">
          <div class="podium-avatar">${u.avatar}</div>
          <div class="podium-name">${u.name.split(' ')[0]}${u.isYou ? ' (You)' : ''}</div>
          <div class="podium-score">${formatNumber(u.score)} pts</div>
          <div class="podium-bar">#${rank}</div>
        </div>
      `;
    }).join('');
  }

  // Rest of the list
  const listContainer = document.getElementById('leaderboard-list');
  listContainer.innerHTML = allUsers.slice(3).map((u, i) => `
    <div class="leaderboard-item ${u.isYou ? 'you' : ''}">
      <div class="lb-rank">${i + 4}</div>
      <div class="lb-avatar">${u.avatar}</div>
      <div class="lb-info">
        <div class="lb-name">${u.name}${u.isYou ? ' (You)' : ''}</div>
        <div class="lb-events">${u.events} events · ${u.location}</div>
      </div>
      <div class="lb-score">${formatNumber(u.score)}</div>
    </div>
  `).join('');
}


// =============================================
// HELPERS
// =============================================
function isCommunityPillar() {
  return state.css >= 2500 && state.ds >= 1000;
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
}

function formatNumber(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return n.toString();
}

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  const icons = { success: '✅', error: '❌', warning: '⚠️' };
  document.getElementById('toast-icon').textContent = icons[type] || '✅';
  document.getElementById('toast-message').textContent = message;
  toast.className = `toast ${type} show`;
  setTimeout(() => { toast.classList.remove('show'); }, 3000);
}

// Make functions globally accessible
window.registerEvent = registerEvent;
window.completeEvent = completeEvent;
window.noShowEvent = noShowEvent;
window.openProofModal = openProofModal;
window.closeEventModal = closeEventModal;
window.claimMicroTask = claimMicroTask;
window.completeMicroTask = completeMicroTask;
window.respondAlert = respondAlert;
