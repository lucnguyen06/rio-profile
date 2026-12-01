'use strict';

/* =========================================================
   Config
   ========================================================= */
const DISCORD_USER_ID = '874234386697056277';
const LANYARD_URL = `https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`;
const VN_TIMEZONE = 'Asia/Ho_Chi_Minh';

const FETCH_INTERVAL = 4000;
const FETCH_TIMEOUT = 8000;
const STALE_THRESHOLD = 12000;
const SYNC_PILL_INTERVAL = 2000;
const DECORATION_ROTATE_INTERVAL = 5000;
const NOTE_ROTATE_INTERVAL = 7000;

const STORAGE_KEYS = {
  birthday: 'rio_birthday_unlocked_v1',
};

const BIRTHDAY_TARGET = { day: 29, month: 12, year: 2006 };
const BIRTHDAY_YEAR_RANGE = { min: 1995, max: 2015 };
const BIRTHDAY_CLOSE_RANGE = { day: 2, month: 1, year: 1 };
const BIRTHDAY_MAX_ATTEMPTS = 6;

const DECORATIONS = [
  'anime-nani.png',
  'anime-dang-yeu.png',
  'anime-do-mo-hoi.png',
  'anime-gian-du.png',
  'anime-hon-lia-kho-xac.png',
  'anime-mat-long-lanh.png',
  'anime-toa-nang-luong.png',
  'a_57807030ab60f7ac0c4a1998aa091bbf.png',
  'fantasy-hoa-kiem.png',
  'fantasy-ma-thuat.png',
  'fantasy-tinh-linh.png',
];

const CAMERA_FILTERS = [
  { id: 'normal', label: 'FILTER · RAW' },
  { id: 'film', label: 'FILTER · FILM 2K6' },
  { id: 'cyber', label: 'FILTER · NEO TOKYO' },
  { id: 'sunset', label: 'FILTER · GOLDEN HR' },
];

const HOBBIES = {
  badminton: {
    title: 'Cầu lông',
    exif: 'COURT · PHONG TRÀO',
    desc: 'Thể thao phong trào, rèn luyện sức khỏe và giải trí. Tôi thích những trận đấu gay cấn và tinh thần thể thao.',
    specs: ['Mode: Đánh đôi', 'Energy: 100%', 'Mood: Cháy hết mình'],
    povs: [
      'POV: Đánh xong set 3 mồ hôi ướt áo nhưng đầu óc nhẹ tênh, hết stress code luôn.',
      'POV: Một pha cứu cầu sát lưới là đủ vui nguyên buổi tối.',
    ],
  },
  music: {
    title: 'Nghe nhạc',
    exif: 'TEMPO · INDIE & LOFI',
    desc: 'Thưởng thức âm nhạc, khám phá các thể loại mới. Indie, acoustic, lofi là những thể loại tôi yêu thích.',
    specs: ['Vibe: Indie / Acoustic', 'Time: Đêm muộn', 'Sync: Spotify Live'],
    povs: [
      'POV: Đeo tai nghe lúc 1h sáng, mở list nhạc nhẹ rồi viết tiếp vài dòng code.',
      'POV: Nhạc hay nhất là lúc vừa đi bộ vừa nghe một track hợp tâm trạng.',
    ],
  },
  walk: {
    title: 'Đi bộ',
    exif: 'ROUTE · TRUNG MỸ TÂY',
    desc: 'Đi bộ thư giãn, khám phá và tận hưởng không gian xung quanh. Mỗi bước chân đều mang một câu chuyện.',
    specs: ['Zone: Trung Mỹ Tây, HCM', 'Pace: Sống chậm', 'Bonus: Bắt khoảnh khắc'],
    povs: [
      'POV: Đi bộ không cần vội, tự nhiên thấy góc quán cũ với ánh đèn vàng rất đẹp.',
      'POV: Sống chậm giúp nhận ra mấy chi tiết nhỏ mà bình thường lướt qua mất.',
    ],
  },
  photo: {
    title: 'Nhiếp ảnh',
    exif: 'GEAR · SONY ALPHA',
    desc: 'Ghi lại khoảnh khắc đẹp, lưu giữ kỷ niệm qua ống kính. Máy ảnh Sony là người bạn đồng hành trong những buổi dạo phố.',
    specs: ['Gear: Sony Alpha', 'Subject: Street & Nắng', 'Style: Giản dị'],
    povs: [
      'POV: Canh đúng tia nắng xiên qua ô cửa sổ rồi bấm một tấm RAW — quá đã.',
      'POV: Một bức ảnh đẹp không cần cầu kỳ, chỉ cần giữ được đúng cảm xúc lúc đó.',
    ],
  },
};
const DEFAULT_HOBBY = 'badminton';

const BIRTHDAY_HINTS = [
  'Cung hoàng đạo: Ma Kết (Capricorn) — kiên nhẫn, thực tế và điềm tĩnh.',
  'Rơi vào những ngày cuối cùng của năm, ngay sau dịp Giáng sinh.',
  'Thuộc thế hệ Gen Z cuối 2k6 (năm 2006).',
];

const BIRTHDAY_NOTES = [
  '"Cảm ơn bạn đã ghé qua góc nhỏ của Rio. Chúc bạn luôn giữ được sự bình yên trong những điều giản dị nhất."',
  '"2k6 hệ Ma Kết · Chậm một nhịp để nhìn rõ nắng, giữ lại mấy khoảnh khắc bình thường mà đáng nhớ."',
  '"Mừng bạn check var thành công! Chúc ngày hôm nay của bạn nhẹ nhàng, nhiều năng lượng tích cực và thật chill."',
];

const CONFETTI_COLORS = ['#c8ff2e', '#ff5ca8', '#38f2ff', '#ff7834', '#f6f7fb'];
const CONFETTI_COUNT = 24;

const STATUS_LABELS = {
  online: 'Đang online',
  idle: 'Đang rảnh',
  dnd: 'Đừng làm phiền',
  offline: 'Đang offline',
};

const CUSTOM_STATUS_TYPE = 4;
const ACTIVITY_LABELS = {
  0: 'Đang chơi',
  1: 'Đang stream',
  2: 'Đang nghe',
  3: 'Đang xem',
  5: 'Đang thi đấu',
};

/** Which of the three color pickers each colorizer effect uses. */
const COLOR_PICKS_BY_EFFECT = {
  two: [true, false, true],
  mirror: [true, true, false],
  three: [true, true, true],
  solid: [true, false, false],
  random: [false, false, false],
  rainbow: [false, false, false],
};

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const CAN_HOVER = window.matchMedia('(hover: hover)').matches;

/* =========================================================
   Helpers
   ========================================================= */
const byId = (id) => document.getElementById(id);
const pad2 = (value) => String(value).padStart(2, '0');

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[char]));
}

function formatClockSeconds(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(total / 60)}:${pad2(total % 60)}`;
}

/** localStorage wrapper that silently ignores private-mode / quota errors. */
const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Storage unavailable
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      // Storage unavailable
    }
  },
};

/** Current date/time parts in Vietnam, keyed by Intl part type (hour, day, ...). */
function getVietnamParts(options) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: VN_TIMEZONE, ...options }).formatToParts(new Date());
  return Object.fromEntries(parts.map(({ type, value }) => [type, value]));
}

function formatVietnamTime() {
  const p = getVietnamParts({ hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true });
  return `VN ${p.hour}:${p.minute}:${p.second} ${p.dayPeriod}`;
}

function getVietnamDate() {
  const p = getVietnamParts({ year: 'numeric', month: '2-digit', day: '2-digit' });
  return { year: Number(p.year), month: Number(p.month), day: Number(p.day) };
}

/** Copies text and briefly swaps the button label to show the result. */
async function copyWithFeedback(button, text, { success, failure, resetAfter }) {
  button.dataset.label ??= button.textContent;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = success;
  } catch {
    button.textContent = failure;
  }
  setTimeout(() => {
    button.textContent = button.dataset.label;
  }, resetAfter);
}

/* =========================================================
   1. Digicam Filter Switcher & Tactile Bento Tilt
   ========================================================= */
function initCameraFilter() {
  const banner = document.querySelector('.hero-banner');
  const button = byId('snap-filter-btn');
  const label = byId('filter-label');
  const flash = byId('shutter-flash');
  let filterIndex = 0;

  button.addEventListener('click', () => {
    filterIndex = (filterIndex + 1) % CAMERA_FILTERS.length;
    const filter = CAMERA_FILTERS[filterIndex];
    banner.dataset.filter = filter.id;
    label.textContent = filter.label;

    if (!REDUCED_MOTION) {
      // Force a reflow so the flash animation restarts on every click.
      flash.classList.remove('active');
      void flash.offsetWidth;
      flash.classList.add('active');
    }
  });
}

function initTilt() {
  if (REDUCED_MOTION || !CAN_HOVER) return;

  const MAX_TILT_DEG = 4.5;
  const setTilt = (card, x, y) => {
    card.style.setProperty('--tilt-x', `${x}deg`);
    card.style.setProperty('--tilt-y', `${y}deg`);
  };

  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      setTilt(card, ((0.5 - py) * MAX_TILT_DEG).toFixed(2), ((px - 0.5) * MAX_TILT_DEG).toFixed(2));
    });
    card.addEventListener('pointerleave', () => setTilt(card, 0, 0));
  });
}

/* =========================================================
   2. Vietnam Clock, Discord Lanyard Presence & Spotify Vinyl
   ========================================================= */
const presenceEls = {
  avatar: byId('avatar-image'),
  decoration: byId('avatar-decoration'),
  avatarButton: byId('avatar-wrap'),
  typingName: byId('profile-typing-name'),
  username: byId('username'),
  orb: byId('status-orb'),
  statusText: byId('status-text'),
  customStatusLine: byId('custom-status-line'),
  clock: byId('vn-clock'),
  syncPill: byId('sync-pill'),
  activityVisual: byId('activity-visual'),
  activityFallbackIcon: byId('activity-fallback-icon'),
  activityTitle: byId('activity-title'),
  activityName: byId('activity-name'),
  activityDetail: byId('activity-detail'),
  activityTime: byId('activity-time'),
  spotifyProgressWrap: byId('spotify-progress-wrap'),
  spotifyProgressFill: byId('spotify-progress-fill'),
  spotifyElapsed: byId('spotify-elapsed'),
  spotifyDuration: byId('spotify-duration'),
  vibeBadge: byId('vibe-badge'),
};

const presenceState = {
  lastFetchAt: 0,
  hasError: false,
  isFetching: false,
  pendingFetch: false,
  spotifyTimestamps: null,
  spotifyArtEl: null,
};

/**
 * Avatar frames rotate automatically. Slot 0 is the user's Discord decoration
 * (when they have one), followed by the local frames in DECORATIONS.
 */
const decorationState = {
  index: 0,
  discordUrls: [],
  timer: null,
};

// The first word is replaced by the Discord display name once presence loads.
const typingWords = [presenceEls.typingName.textContent, 'Nguyễn Tấn Lực', 'Software Developer'];

function updateVietnamClock() {
  presenceEls.clock.textContent = formatVietnamTime();
}

function refreshSyncPill() {
  let state = 'synced';
  let label = 'Lanyard OK';

  if (presenceState.hasError) {
    state = 'error';
    label = 'lỗi kết nối';
  } else if (presenceState.lastFetchAt && Date.now() - presenceState.lastFetchAt > STALE_THRESHOLD) {
    state = 'stale';
    label = 'chậm phản hồi';
  }

  presenceEls.syncPill.className = `sync-pill ${state}`;
  presenceEls.syncPill.textContent = label;
}

function setStatusOrb(status) {
  const normalized = status in STATUS_LABELS ? status : 'offline';
  presenceEls.orb.className = `status-orb ${normalized}`;
  return normalized;
}

function renderStatusPill(status, text) {
  presenceEls.statusText.innerHTML = `<span class="inline-dot ${status}"></span>${escapeHtml(text)}`;
}

function getAvatarUrl(user) {
  if (!user.avatar) {
    try {
      const index = Number((BigInt(user.id) >> 22n) % 6n);
      return `https://cdn.discordapp.com/embed/avatars/${index}.png`;
    } catch {
      return 'https://cdn.discordapp.com/embed/avatars/0.png';
    }
  }
  const ext = user.avatar.startsWith('a_') ? 'gif' : 'png';
  return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=256`;
}

function getDiscordDecorationUrls(user) {
  const asset = user.avatar_decoration_data?.asset;
  if (!asset) return [];
  const name = asset.replace(/^avatar-decoration-presets\//, '');
  const ext = name.startsWith('a_') ? 'gif' : 'png';
  const base = `https://cdn.discordapp.com/avatar-decoration-presets/${name}`;
  return [
    `${base}.${ext}?size=240&passthrough=true`,
    `${base}.png?size=240&passthrough=true`,
  ];
}

const hasDiscordDecoration = () => decorationState.discordUrls.length > 0;

function showDecoration(index) {
  const offset = hasDiscordDecoration() ? 1 : 0;
  const count = DECORATIONS.length + offset;
  decorationState.index = (index + count) % count;

  const img = presenceEls.decoration;
  if (offset && decorationState.index === 0) {
    // Try each Discord CDN url in turn; if all fail, skip to the next frame.
    const urls = decorationState.discordUrls;
    let attempt = 0;
    img.onerror = () => {
      attempt += 1;
      if (urls[attempt]) img.src = urls[attempt];
      else showDecoration(decorationState.index + 1);
    };
    img.src = urls[0];
    return;
  }

  img.onerror = null;
  img.src = `./data/decoration/${DECORATIONS[decorationState.index - offset]}`;
}

function startDecorationRotation() {
  clearInterval(decorationState.timer);
  decorationState.timer = setInterval(() => showDecoration(decorationState.index + 1), DECORATION_ROTATE_INTERVAL);
}

/** Avatar click: jump to the next frame and restart the auto-rotation timer. */
function cycleDecoration() {
  showDecoration(decorationState.index + 1);
  startDecorationRotation();
}

/** Keeps the Discord decoration slot in sync; shows it right away when it first appears or changes. */
function setDiscordDecoration(urls) {
  if (urls[0] === decorationState.discordUrls[0]) return;
  decorationState.discordUrls = urls;
  showDecoration(0);
  startDecorationRotation();
}

function getElapsedText(timestamps) {
  if (!timestamps?.start) return '';
  const minutes = Math.floor(Math.max(0, Date.now() - timestamps.start) / 60000);
  const hours = Math.floor(minutes / 60);
  return hours ? `Đã chạy ${hours}h ${minutes % 60}m` : `Đã chạy ${minutes}m`;
}

function renderSpotifyProgress() {
  const timestamps = presenceState.spotifyTimestamps;
  if (!timestamps?.start || !timestamps?.end) {
    presenceEls.spotifyProgressWrap.classList.add('hidden');
    return;
  }

  const total = Math.max(1000, timestamps.end - timestamps.start);
  const current = Math.min(total, Math.max(0, Date.now() - timestamps.start));

  presenceEls.spotifyProgressWrap.classList.remove('hidden');
  presenceEls.spotifyProgressFill.style.width = `${((current / total) * 100).toFixed(1)}%`;
  presenceEls.spotifyElapsed.textContent = formatClockSeconds(current);
  presenceEls.spotifyDuration.textContent = formatClockSeconds(total);
}

function showActivityFallbackVisual() {
  presenceState.spotifyArtEl?.classList.add('hidden');
  presenceEls.activityFallbackIcon.classList.remove('hidden');
  presenceEls.activityVisual.classList.remove('is-vinyl');
}

/** Spinning album-art "vinyl" + progress bar while Spotify is playing. */
function renderSpotifyVisual(spotify) {
  presenceState.spotifyTimestamps = spotify?.timestamps || null;
  renderSpotifyProgress();

  if (!spotify?.album_art_url) {
    showActivityFallbackVisual();
    return;
  }

  if (!presenceState.spotifyArtEl) {
    const art = document.createElement('img');
    art.alt = 'Spotify album cover';
    art.onerror = showActivityFallbackVisual;
    presenceEls.activityVisual.appendChild(art);
    presenceState.spotifyArtEl = art;
  }

  presenceState.spotifyArtEl.src = spotify.album_art_url;
  presenceState.spotifyArtEl.classList.remove('hidden');
  presenceEls.activityFallbackIcon.classList.add('hidden');
  presenceEls.activityVisual.classList.add('is-vinyl');
}

function describeActivity(activities = [], spotify = null) {
  if (spotify) {
    return {
      heading: 'SPOTIFY · ĐANG PHÁT',
      name: spotify.song || 'Đang nghe nhạc',
      detail: [spotify.artist, spotify.album].filter(Boolean).join(' · ') || 'Đang phát qua Spotify',
      time: '',
      vibe: 'Music On · Chill',
    };
  }

  const activity = activities.find((item) => item.type !== CUSTOM_STATUS_TYPE);
  if (!activity) {
    return {
      heading: 'ĐANG CHILL',
      name: 'Chưa phát hiện hoạt động',
      detail: 'Game, Spotify hoặc app đang mở sẽ hiện ngay tại đây.',
      time: '',
      vibe: 'Sống chậm · 2k6',
    };
  }

  const label = ACTIVITY_LABELS[activity.type] || 'Hoạt động';
  return {
    heading: label.toUpperCase(),
    name: activity.name || 'Hoạt động',
    detail: [activity.details, activity.state].filter(Boolean).join(' · ') || 'Đang chạy trên Discord.',
    time: getElapsedText(activity.timestamps),
    vibe: `${label} · Active`,
  };
}

function getClientText(data) {
  return [
    data.active_on_discord_desktop && 'Desktop',
    data.active_on_discord_mobile && 'Mobile',
    data.active_on_discord_web && 'Web',
  ].filter(Boolean).join(' · ');
}

function getCustomStatusText(activities = []) {
  const custom = activities.find((item) => item.type === CUSTOM_STATUS_TYPE);
  if (!custom) return '';
  const emoji = custom.emoji?.id ? `:${custom.emoji.name}:` : custom.emoji?.name || '';
  return [emoji, custom.state].filter(Boolean).join(' ').trim();
}

function renderPresence(data) {
  const user = data.discord_user;
  const status = setStatusOrb(data.discord_status);
  const clientText = getClientText(data);
  const spotify = data.listening_to_spotify ? data.spotify : null;
  const activity = describeActivity(data.activities, spotify);

  const displayName = (user.global_name || user.display_name || '').trim();
  if (displayName) typingWords[0] = displayName;

  presenceEls.username.textContent = user.username || 'lcnguyn06';
  presenceEls.customStatusLine.textContent = getCustomStatusText(data.activities) || 'Sống chậm, sống thật';
  renderStatusPill(status, clientText ? `${STATUS_LABELS[status]} · ${clientText}` : STATUS_LABELS[status]);

  const avatarUrl = getAvatarUrl(user);
  if (presenceEls.avatar.src !== avatarUrl) presenceEls.avatar.src = avatarUrl;
  setDiscordDecoration(getDiscordDecorationUrls(user));

  renderSpotifyVisual(spotify);
  presenceEls.activityTitle.textContent = activity.heading;
  presenceEls.activityName.textContent = activity.name;
  presenceEls.activityDetail.textContent = activity.detail;
  presenceEls.activityTime.textContent = activity.time;
  presenceEls.vibeBadge.textContent = activity.vibe;
}

function renderPresenceError() {
  setStatusOrb('offline');
  renderStatusPill('offline', 'Chưa thể đồng bộ Discord');
  presenceEls.customStatusLine.textContent = 'Sống chậm thôi';
}

async function fetchDiscordPresence() {
  if (presenceState.isFetching) {
    presenceState.pendingFetch = true;
    return;
  }

  presenceState.isFetching = true;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT);

  try {
    const response = await fetch(LANYARD_URL, { cache: 'no-store', signal: controller.signal });
    if (!response.ok) throw new Error(`Lanyard HTTP ${response.status}`);

    const payload = await response.json();
    if (!payload.success) throw new Error('Lanyard returned an unsuccessful response');

    presenceState.lastFetchAt = Date.now();
    presenceState.hasError = false;
    renderPresence(payload.data);
  } catch (error) {
    console.warn('Unable to retrieve Discord presence:', error);
    presenceState.hasError = true;
    renderPresenceError();
  } finally {
    clearTimeout(timeoutId);
    presenceState.isFetching = false;
    refreshSyncPill();
    if (presenceState.pendingFetch) {
      presenceState.pendingFetch = false;
      fetchDiscordPresence();
    }
  }
}

/** Typewriter loop over `typingWords`: type, pause, delete, next word. */
function startProfileNameTyping() {
  const target = presenceEls.typingName;
  let wordIndex = 0;
  let charIndex = Array.from(typingWords[0]).length;
  let deleting = true;

  const tick = () => {
    const graphemes = Array.from(typingWords[wordIndex] || '');
    target.textContent = graphemes.slice(0, charIndex).join('');

    if (!deleting && charIndex < graphemes.length) {
      charIndex += 1;
      setTimeout(tick, 95);
    } else if (!deleting) {
      deleting = true;
      setTimeout(tick, wordIndex === 0 ? 2200 : 1300);
    } else if (charIndex > 0) {
      charIndex -= 1;
      setTimeout(tick, 55);
    } else {
      deleting = false;
      wordIndex = (wordIndex + 1) % typingWords.length;
      setTimeout(tick, 220);
    }
  };

  setTimeout(tick, 1000);
}

function initPresence() {
  presenceEls.avatarButton.addEventListener('click', cycleDecoration);
  startDecorationRotation();
  startProfileNameTyping();

  updateVietnamClock();
  setInterval(() => {
    updateVietnamClock();
    if (presenceState.spotifyTimestamps) renderSpotifyProgress();
  }, 1000);

  fetchDiscordPresence();
  setInterval(fetchDiscordPresence, FETCH_INTERVAL);
  setInterval(() => {
    if (presenceState.lastFetchAt && !presenceState.isFetching) refreshSyncPill();
  }, SYNC_PILL_INTERVAL);
}

/* =========================================================
   3. Birthday Decryption Mini-Game & Countdown
   ========================================================= */
const bdayEls = {
  locked: byId('bday-locked'),
  unlocked: byId('bday-unlocked'),
  attemptsBadge: byId('bday-attempts-badge'),
  form: byId('bday-form'),
  inputs: { day: byId('bday-day'), month: byId('bday-month'), year: byId('bday-year') },
  submit: byId('bday-submit'),
  hintBtn: byId('bday-hint-btn'),
  feedback: byId('bday-feedback'),
  hintsList: byId('bday-hints'),
  history: byId('bday-history'),
  failedActions: byId('bday-failed-actions'),
  retryBtn: byId('bday-retry-btn'),
  secretDate: byId('bday-secret-date'),
  age: byId('bday-age'),
  countdownLabel: byId('bday-countdown-label'),
  countdown: {
    days: byId('cd-days'),
    hours: byId('cd-hours'),
    mins: byId('cd-mins'),
    secs: byId('cd-secs'),
  },
  secretNote: byId('bday-secret-note'),
  celebrateBtn: byId('bday-celebrate-btn'),
  replayBtn: byId('bday-replay-btn'),
  confettiLayer: byId('confetti-layer'),
};

const BIRTHDAY_FIELDS = ['day', 'month', 'year'];

const bdayState = {
  attemptsLeft: BIRTHDAY_MAX_ATTEMPTS,
  hintsRevealed: 0,
  noteIndex: 0,
  countdownTimer: null,
  noteTimer: null,
};

/** Negative if `a` falls earlier in the year than `b`, 0 if same day, positive if later. */
const compareMonthDay = (a, b) => (a.month - b.month) || (a.day - b.day);

function isValidCalendarDate({ day, month, year }) {
  const probe = new Date(year, month - 1, day);
  return probe.getFullYear() === year && probe.getMonth() === month - 1 && probe.getDate() === day;
}

function isValidGuess(guess) {
  return (
    BIRTHDAY_FIELDS.every((field) => Number.isInteger(guess[field])) &&
    guess.year >= BIRTHDAY_YEAR_RANGE.min &&
    guess.year <= BIRTHDAY_YEAR_RANGE.max &&
    isValidCalendarDate(guess)
  );
}

function evaluateBirthdayField(guess, target, closeRange) {
  if (guess === target) return { status: 'exact', marker: '✓' };
  return {
    status: Math.abs(guess - target) <= closeRange ? 'close' : 'far',
    marker: guess < target ? '↑' : '↓',
  };
}

function updateAttemptsBadge() {
  bdayEls.attemptsBadge.textContent = `Còn ${bdayState.attemptsLeft}/${BIRTHDAY_MAX_ATTEMPTS} lượt`;
}

function updateHintButton() {
  bdayEls.hintBtn.textContent = `Xin hint (${bdayState.hintsRevealed}/${BIRTHDAY_HINTS.length})`;
  bdayEls.hintBtn.disabled = bdayState.hintsRevealed >= BIRTHDAY_HINTS.length;
}

function setBirthdayInputsDisabled(disabled) {
  [...Object.values(bdayEls.inputs), bdayEls.submit].forEach((el) => {
    el.disabled = disabled;
  });
}

function setCountdown(days, hours, mins, secs) {
  const { countdown } = bdayEls;
  countdown.days.textContent = pad2(days);
  countdown.hours.textContent = pad2(hours);
  countdown.mins.textContent = pad2(mins);
  countdown.secs.textContent = pad2(secs);
}

function updateBirthdayCountdown() {
  const today = getVietnamDate();
  const offset = compareMonthDay(today, BIRTHDAY_TARGET);

  const age = today.year - BIRTHDAY_TARGET.year - (offset < 0 ? 1 : 0);
  bdayEls.age.textContent = `Tuổi hiện tại: ${age}`;

  if (offset === 0) {
    bdayEls.countdownLabel.textContent = 'Hôm nay là sinh nhật Rio!';
    setCountdown(0, 0, 0, 0);
    return;
  }

  const targetYear = today.year + (offset > 0 ? 1 : 0);
  const targetMonth = pad2(BIRTHDAY_TARGET.month);
  const targetDay = pad2(BIRTHDAY_TARGET.day);
  const targetMs = Date.parse(`${targetYear}-${targetMonth}-${targetDay}T00:00:00+07:00`);
  const totalSeconds = Math.floor(Math.max(0, targetMs - Date.now()) / 1000);

  bdayEls.countdownLabel.textContent = `Đếm ngược tới ${targetDay}/${targetMonth}/${targetYear}`;
  setCountdown(
    Math.floor(totalSeconds / 86400),
    Math.floor((totalSeconds % 86400) / 3600),
    Math.floor((totalSeconds % 3600) / 60),
    totalSeconds % 60,
  );
}

function spawnConfettiBurst() {
  if (REDUCED_MOTION) return;
  const layer = bdayEls.confettiLayer;
  layer.innerHTML = '';
  for (let i = 0; i < CONFETTI_COUNT; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${(i / CONFETTI_COUNT) * 100 + Math.random() * 4}%`;
    piece.style.background = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    piece.style.animationDelay = `${Math.random() * 0.25}s`;
    piece.addEventListener('animationend', () => piece.remove(), { once: true });
    layer.appendChild(piece);
  }
}

function unlockBirthday(celebrate = false) {
  const { day, month, year } = BIRTHDAY_TARGET;
  bdayEls.locked.classList.add('hidden');
  bdayEls.unlocked.classList.remove('hidden');
  bdayEls.attemptsBadge.textContent = 'Đã mở khóa';
  bdayEls.secretDate.textContent = `${pad2(day)} · ${pad2(month)} · ${year}`;

  updateBirthdayCountdown();
  clearInterval(bdayState.countdownTimer);
  bdayState.countdownTimer = setInterval(updateBirthdayCountdown, 1000);

  startNoteRotation();

  if (celebrate) spawnConfettiBurst();
  storage.set(STORAGE_KEYS.birthday, '1');
}

function resetBirthdayGame() {
  clearInterval(bdayState.countdownTimer);
  clearInterval(bdayState.noteTimer);
  bdayState.attemptsLeft = BIRTHDAY_MAX_ATTEMPTS;
  bdayState.hintsRevealed = 0;

  bdayEls.unlocked.classList.add('hidden');
  bdayEls.locked.classList.remove('hidden');
  bdayEls.secretDate.textContent = '-- · -- · ----';
  bdayEls.history.innerHTML = '';
  bdayEls.hintsList.innerHTML = '';
  bdayEls.hintsList.classList.add('hidden');
  bdayEls.feedback.textContent = '';
  bdayEls.failedActions.classList.add('hidden');
  bdayEls.form.reset();

  setBirthdayInputsDisabled(false);
  updateHintButton();
  updateAttemptsBadge();
  storage.remove(STORAGE_KEYS.birthday);
}

function renderGuessRow(guess, result) {
  const labels = {
    day: pad2(guess.day),
    month: `T${pad2(guess.month)}`,
    year: String(guess.year),
  };

  const row = document.createElement('div');
  row.className = 'guess-row';
  row.innerHTML = BIRTHDAY_FIELDS.map((field) => `
    <span class="guess-chip ${result[field].status}">
      <span>${escapeHtml(labels[field])}</span>
      <span>${result[field].marker}</span>
    </span>
  `).join('');

  bdayEls.history.prepend(row);
}

function handleBirthdayGuess(event) {
  event.preventDefault();
  if (bdayState.attemptsLeft <= 0) return;

  const guess = Object.fromEntries(
    BIRTHDAY_FIELDS.map((field) => [field, Number.parseInt(bdayEls.inputs[field].value, 10)]),
  );

  if (!isValidGuess(guess)) {
    bdayEls.feedback.textContent = `Ngày tháng năm chưa hợp lệ (năm từ ${BIRTHDAY_YEAR_RANGE.min}–${BIRTHDAY_YEAR_RANGE.max}).`;
    return;
  }

  const result = Object.fromEntries(
    BIRTHDAY_FIELDS.map((field) => [
      field,
      evaluateBirthdayField(guess[field], BIRTHDAY_TARGET[field], BIRTHDAY_CLOSE_RANGE[field]),
    ]),
  );
  renderGuessRow(guess, result);

  const matchedCount = BIRTHDAY_FIELDS.filter((field) => result[field].status === 'exact').length;
  if (matchedCount === BIRTHDAY_FIELDS.length) {
    bdayEls.feedback.textContent = 'Chuẩn không cần chỉnh!';
    unlockBirthday(true);
    return;
  }

  bdayState.attemptsLeft -= 1;
  updateAttemptsBadge();

  if (bdayState.attemptsLeft <= 0) {
    bdayEls.feedback.textContent = `Hết ${BIRTHDAY_MAX_ATTEMPTS} lượt rồi — bấm "Chơi lại" để thử lại nhé.`;
    setBirthdayInputsDisabled(true);
    bdayEls.failedActions.classList.remove('hidden');
    return;
  }

  bdayEls.feedback.textContent = matchedCount
    ? `Khớp ${matchedCount}/${BIRTHDAY_FIELDS.length} ô rồi — chỉnh nhẹ theo mũi tên nhé.`
    : 'Chưa trúng — canh lại theo hướng mũi tên ↑ / ↓.';
}

function revealNextHint() {
  if (bdayState.hintsRevealed >= BIRTHDAY_HINTS.length) return;
  const item = document.createElement('li');
  item.textContent = BIRTHDAY_HINTS[bdayState.hintsRevealed];
  bdayEls.hintsList.appendChild(item);
  bdayEls.hintsList.classList.remove('hidden');
  bdayState.hintsRevealed += 1;
  updateHintButton();
}

function showNextBirthdayNote() {
  bdayState.noteIndex = (bdayState.noteIndex + 1) % BIRTHDAY_NOTES.length;
  const note = bdayEls.secretNote;
  note.textContent = BIRTHDAY_NOTES[bdayState.noteIndex];
  // Restart the fade-in animation for every new note.
  note.classList.remove('note-in');
  void note.offsetWidth;
  note.classList.add('note-in');
}

function startNoteRotation() {
  clearInterval(bdayState.noteTimer);
  bdayState.noteTimer = setInterval(showNextBirthdayNote, NOTE_ROTATE_INTERVAL);
}

/** Celebrate button: confetti + next note, then restart the auto-rotation timer. */
function celebrateBirthday() {
  showNextBirthdayNote();
  spawnConfettiBurst();
  startNoteRotation();
}

function initBirthday() {
  bdayEls.form.addEventListener('submit', handleBirthdayGuess);
  bdayEls.hintBtn.addEventListener('click', revealNextHint);
  bdayEls.retryBtn.addEventListener('click', resetBirthdayGame);
  bdayEls.replayBtn.addEventListener('click', resetBirthdayGame);
  bdayEls.celebrateBtn.addEventListener('click', celebrateBirthday);

  if (storage.get(STORAGE_KEYS.birthday) === '1') unlockBirthday(false);
}

/* =========================================================
   4. Interactive Hobbies Stage, POV Switcher & Contact Copy
   ========================================================= */
function initHobbies() {
  const tabs = [...document.querySelectorAll('.hobby-tab')];
  const title = byId('hobby-title');
  const desc = byId('hobby-desc');
  const exif = byId('hobby-exif');
  const specs = byId('hobby-specs');
  const pov = byId('hobby-pov');
  const povBtn = byId('hobby-pov-btn');

  let activeHobby = HOBBIES[DEFAULT_HOBBY];
  let povIndex = 0;

  function renderHobby(key) {
    const hobby = HOBBIES[key];
    if (!hobby) return;
    activeHobby = hobby;
    povIndex = 0;

    tabs.forEach((tab) => {
      const isActive = tab.dataset.hobby === key;
      tab.classList.toggle('active', isActive);
      tab.setAttribute('aria-selected', String(isActive));
    });

    title.textContent = hobby.title;
    desc.textContent = hobby.desc;
    exif.textContent = hobby.exif;
    specs.innerHTML = hobby.specs.map((spec) => `<span>${escapeHtml(spec)}</span>`).join('');
    pov.textContent = hobby.povs[0];
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => renderHobby(tab.dataset.hobby));
  });

  povBtn.addEventListener('click', () => {
    povIndex = (povIndex + 1) % activeHobby.povs.length;
    pov.textContent = activeHobby.povs[povIndex];
  });

  renderHobby(DEFAULT_HOBBY);
}

function initContactCopy() {
  document.querySelectorAll('[data-copy]').forEach((button) => {
    button.addEventListener('click', () => copyWithFeedback(button, button.dataset.copy, {
      success: 'Đã copy',
      failure: 'Lỗi',
      resetAfter: 1400,
    }));
  });
}

/* =========================================================
   5. Unity Rich Text Colorizer Modal (HTML-safe Preview)
   ========================================================= */
const colorTool = {
  modal: byId('colorizer-modal'),
  openBtn: byId('open-colorizer-btn'),
  closeBtn: byId('color-back'),
  text: byId('tc-input-text'),
  effect: byId('tc-effect'),
  font: byId('tc-font'),
  size: byId('tc-size'),
  colors: [byId('tc-color-1'), byId('tc-color-2'), byId('tc-color-3')],
  bold: byId('tc-bold'),
  italic: byId('tc-italic'),
  word: byId('tc-word'),
  colorLabels: [...document.querySelectorAll('.color-picks label')],
  preview: byId('tc-preview'),
  output: byId('tc-output'),
  copy: byId('tc-copy'),
};

function hexToRgb(hex) {
  const value = hex.replace('#', '');
  return [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16));
}

function rgbToHex(rgb) {
  return rgb
    .map((value) => Math.max(0, Math.min(255, Math.round(value))).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
}

function hslToRgb(h, s, l) {
  const sat = s / 100;
  const light = l / 100;
  const c = (1 - Math.abs(2 * light - 1)) * sat;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = light - c / 2;
  let rgb;

  if (h < 60) rgb = [c, x, 0];
  else if (h < 120) rgb = [x, c, 0];
  else if (h < 180) rgb = [0, c, x];
  else if (h < 240) rgb = [0, x, c];
  else if (h < 300) rgb = [x, 0, c];
  else rgb = [c, 0, x];

  return rgb.map((value) => (value + m) * 255);
}

function lerpColor(start, end, step, total) {
  const ratio = total <= 1 ? 0 : step / (total - 1);
  return start.map((value, index) => value + (end[index] - value) * ratio);
}

function lerpThreeStop(start, mid, end, index, total) {
  const half = Math.max(1, Math.floor((total - 1) / 2));
  return index <= half
    ? lerpColor(start, mid, index, half + 1)
    : lerpColor(mid, end, index - half, total - half);
}

/** Hex color (no '#') for the `index`-th visible token out of `total`. */
function colorAt(index, total, effect, [first, mid, last]) {
  switch (effect) {
    case 'solid':
      return rgbToHex(first);
    case 'random':
      return rgbToHex([Math.random() * 255, Math.random() * 255, Math.random() * 255]);
    case 'rainbow':
      return rgbToHex(hslToRgb(Math.round((index / Math.max(1, total)) * 300), 100, 62));
    case 'three':
      return rgbToHex(lerpThreeStop(first, mid, last, index, total));
    case 'mirror':
      return rgbToHex(lerpThreeStop(first, mid, first, index, total));
    default:
      return rgbToHex(lerpColor(first, last, index, total));
  }
}

function updateColorPickState(effect) {
  const enabled = COLOR_PICKS_BY_EFFECT[effect] || [true, true, true];
  colorTool.colorLabels.forEach((label, index) => {
    label.classList.toggle('disabled', !enabled[index]);
    colorTool.colors[index].disabled = !enabled[index];
  });

  const wordModeAvailable = effect === 'random';
  colorTool.word.disabled = !wordModeAvailable;
  colorTool.word.closest('label').classList.toggle('disabled', !wordModeAvailable);
}

function buildUnityRichText() {
  const effect = colorTool.effect.value;
  updateColorPickState(effect);

  const raw = colorTool.text.value;
  const palette = colorTool.colors.map((input) => hexToRgb(input.value));
  const tokens = effect === 'random' && colorTool.word.checked ? raw.split(/(\s+)/) : Array.from(raw);
  const visibleCount = tokens.filter((token) => token.trim()).length || 1;
  let visibleIndex = 0;
  let html = '';
  let rich = '';

  tokens.forEach((token) => {
    if (!token.trim()) {
      html += escapeHtml(token);
      rich += token;
      return;
    }
    const color = colorAt(visibleIndex, visibleCount, effect, palette);
    html += `<span style="color:#${color}">${escapeHtml(token)}</span>`;
    rich += `<color=#${color}>${token}</color>`;
    visibleIndex += 1;
  });

  if (colorTool.font.value) {
    // Unity has no rich-text font tag, so the font only affects the preview.
    html = `<span style="font-family:${escapeHtml(colorTool.font.value)}">${html}</span>`;
  }
  if (colorTool.size.value !== '0') {
    const size = Number.parseInt(colorTool.size.value, 10) || 18;
    html = `<span style="font-size:${size}px">${html}</span>`;
    rich = `<size=${size}>${rich}</size>`;
  }
  if (colorTool.italic.checked) {
    html = `<i>${html}</i>`;
    rich = `<i>${rich}</i>`;
  }
  if (colorTool.bold.checked) {
    html = `<b>${html}</b>`;
    rich = `<b>${rich}</b>`;
  }

  colorTool.preview.innerHTML = html || 'Preview sẽ hiện ở đây';
  colorTool.output.value = rich;
}

function openColorizerModal() {
  buildUnityRichText();
  colorTool.modal.classList.remove('hidden');
  colorTool.text.focus();
}

function closeColorizerModal() {
  colorTool.modal.classList.add('hidden');
}

function initColorizer() {
  colorTool.openBtn.addEventListener('click', openColorizerModal);
  colorTool.closeBtn.addEventListener('click', closeColorizerModal);
  colorTool.modal.addEventListener('click', (event) => {
    if (event.target === colorTool.modal) closeColorizerModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !colorTool.modal.classList.contains('hidden')) closeColorizerModal();
  });

  // Every control in the modal fires `input`, so one delegated listener covers them all.
  colorTool.modal.addEventListener('input', buildUnityRichText);

  colorTool.copy.addEventListener('click', () => copyWithFeedback(colorTool.copy, colorTool.output.value, {
    success: 'Đã copy!',
    failure: 'Không thể copy tự động',
    resetAfter: 1200,
  }));

  buildUnityRichText();
}

/* =========================================================
   Boot
   ========================================================= */
initCameraFilter();
initTilt();
initPresence();
initBirthday();
initHobbies();
initContactCopy();
initColorizer();
