const DISCORD_USER_ID = '874234386697056277';
const BIRTHDAY_TARGET = { day: 29, month: 12, year: 2006 };
const BIRTHDAY_YEAR_RANGE = { min: 1995, max: 2015 };
const BIRTHDAY_MAX_ATTEMPTS = 6;
const BIRTHDAY_STORAGE_KEY = 'rio_birthday_unlocked_v1';
const DECORATION_STORAGE_KEY = 'rio_decoration_v1';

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

const statusLabels = {
  online: 'Đang online',
  idle: 'Đang rảnh',
  dnd: 'Đừng làm phiền',
  offline: 'Đang offline',
};

const activityTypes = {
  0: 'Đang chơi',
  1: 'Đang stream',
  2: 'Đang nghe',
  3: 'Đang xem',
  5: 'Đang thi đấu',
};

const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  const mins = Math.floor(total / 60);
  const secs = String(total % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

/* =========================================================
   1. Digicam Filter Switcher & Tactile Bento Tilt
   ========================================================= */
const heroBanner = document.querySelector('.hero-banner');
const snapFilterBtn = document.getElementById('snap-filter-btn');
const filterLabel = document.getElementById('filter-label');
const shutterFlash = document.getElementById('shutter-flash');
let filterIndex = 0;

snapFilterBtn.addEventListener('click', () => {
  filterIndex = (filterIndex + 1) % CAMERA_FILTERS.length;
  const activeFilter = CAMERA_FILTERS[filterIndex];
  heroBanner.dataset.filter = activeFilter.id;
  filterLabel.textContent = activeFilter.label;

  if (!REDUCED_MOTION) {
    shutterFlash.classList.remove('active');
    void shutterFlash.offsetWidth;
    shutterFlash.classList.add('active');
  }
});

if (!REDUCED_MOTION && window.matchMedia('(hover: hover)').matches) {
  document.querySelectorAll('[data-tilt]').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;
      const tiltY = (px - 0.5) * 4.5;
      const tiltX = (0.5 - py) * 4.5;
      card.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      card.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
    });
    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
}

/* =========================================================
   2. Vietnam Clock, Discord Lanyard Presence & Spotify Vinyl
   ========================================================= */
const presenceEls = {
  avatar: document.getElementById('avatar-image'),
  decoration: document.getElementById('avatar-decoration'),
  username: document.getElementById('username'),
  orb: document.getElementById('status-orb'),
  statusText: document.getElementById('status-text'),
  customStatusLine: document.getElementById('custom-status-line'),
  clock: document.getElementById('vn-clock'),
  syncPill: document.getElementById('sync-pill'),
  activityVisual: document.getElementById('activity-visual'),
  activityFallbackIcon: document.getElementById('activity-fallback-icon'),
  activityTitle: document.getElementById('activity-title'),
  activityName: document.getElementById('activity-name'),
  activityDetail: document.getElementById('activity-detail'),
  activityTime: document.getElementById('activity-time'),
  spotifyProgressWrap: document.getElementById('spotify-progress-wrap'),
  spotifyProgressFill: document.getElementById('spotify-progress-fill'),
  spotifyElapsed: document.getElementById('spotify-elapsed'),
  spotifyDuration: document.getElementById('spotify-duration'),
  vibeBadge: document.getElementById('vibe-badge'),
  typingName: document.getElementById('profile-typing-name'),
  cycleDecoBtn: document.getElementById('cycle-decoration-btn'),
};

const profileTypingWords = ['RIO🌸', 'Nguyễn Tấn Lực', 'Software Developer'];

let lastFetchTimestamp = 0;
let lastFetchError = false;
let isFetching = false;
let pendingFetch = false;
let currentDecorationIndex = 0;
let manualDecorationActive = false;
let activeSpotifyTimestamps = null;
let spotifyArtEl = null;
const FETCH_INTERVAL = 4000;
const FETCH_TIMEOUT = 8000;
const STALE_THRESHOLD = 12000;

function formatVietnamTime() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Ho_Chi_Minh',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).formatToParts(new Date());
  const get = (type) => parts.find((part) => part.type === type)?.value || '';
  return `VN ${get('hour')}:${get('minute')}:${get('second')} ${get('dayPeriod')}`;
}

function updateVietnamClock() {
  presenceEls.clock.textContent = formatVietnamTime();
}

function updateSyncPill(state) {
  const pill = presenceEls.syncPill;
  if (!pill) return;

  if (state === 'error') {
    pill.className = 'sync-pill error';
    pill.textContent = 'lỗi kết nối';
    return;
  }

  const elapsed = lastFetchTimestamp ? Date.now() - lastFetchTimestamp : 0;
  if (lastFetchTimestamp && elapsed > STALE_THRESHOLD) {
    pill.className = 'sync-pill stale';
    pill.textContent = 'chậm phản hồi';
    return;
  }

  pill.className = 'sync-pill synced';
  pill.textContent = 'Lanyard OK';
}

function setStatusClass(status) {
  const normalized = ['online', 'idle', 'dnd', 'offline'].includes(status) ? status : 'offline';
  presenceEls.orb.className = `status-orb ${normalized}`;
  return normalized;
}

function renderStatusPill(status, text) {
  presenceEls.statusText.innerHTML = `<span class="inline-dot ${status}"></span>${escapeHtml(text)}`;
}

function getAvatarUrl(user) {
  if (!user) return '';
  if (!user.avatar) {
    try {
      const idx = user.id ? Number((BigInt(user.id) >> 22n) % 6n) : 0;
      return `https://cdn.discordapp.com/embed/avatars/${idx}.png`;
    } catch {
      return 'https://cdn.discordapp.com/embed/avatars/0.png';
    }
  }
  const ext = user.avatar.startsWith('a_') ? 'gif' : 'png';
  return `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=256`;
}

function getDiscordDecorationUrls(user) {
  const asset = user?.avatar_decoration_data?.asset;
  if (!asset) return [];
  const normalized = asset.replace(/^avatar-decoration-presets\//, '');
  const ext = normalized.startsWith('a_') ? 'gif' : 'png';
  return [
    `https://cdn.discordapp.com/avatar-decoration-presets/${normalized}.${ext}?size=240&passthrough=true`,
    `https://cdn.discordapp.com/avatar-decoration-presets/${normalized}.png?size=240&passthrough=true`,
  ];
}

function applyLocalDecoration(index, persist = false) {
  currentDecorationIndex = (index + DECORATIONS.length) % DECORATIONS.length;
  const filename = DECORATIONS[currentDecorationIndex];
  presenceEls.decoration.onerror = null;
  presenceEls.decoration.src = `./data/decoration/${filename}`;
  presenceEls.decoration.dataset.source = 'local';
  if (persist) {
    try {
      localStorage.setItem(DECORATION_STORAGE_KEY, filename);
    } catch {
      // Ignore storage failures
    }
  }
}

function cycleDecoration() {
  manualDecorationActive = true;
  applyLocalDecoration(currentDecorationIndex + 1, true);
}

function setDiscordDecoration(urls) {
  if (manualDecorationActive) return;
  if (!urls.length) {
    if (presenceEls.decoration.dataset.source !== 'local') {
      applyLocalDecoration(Math.floor(Math.random() * DECORATIONS.length));
    }
    return;
  }

  let index = 0;
  presenceEls.decoration.dataset.source = 'discord';
  presenceEls.decoration.onerror = () => {
    index += 1;
    if (urls[index]) {
      presenceEls.decoration.src = urls[index];
    } else {
      applyLocalDecoration(currentDecorationIndex);
    }
  };
  presenceEls.decoration.src = urls[index];
}

function getElapsedText(timestamps) {
  if (!timestamps?.start) return '';
  const elapsed = Math.max(0, Date.now() - timestamps.start);
  const minutes = Math.floor(elapsed / 60000);
  const hours = Math.floor(minutes / 60);
  return hours ? `Đã chạy ${hours}h ${minutes % 60}m` : `Đã chạy ${minutes}m`;
}

function renderSpotifyProgress() {
  if (!activeSpotifyTimestamps?.start || !activeSpotifyTimestamps?.end) {
    presenceEls.spotifyProgressWrap.classList.add('hidden');
    return;
  }

  const total = Math.max(1000, activeSpotifyTimestamps.end - activeSpotifyTimestamps.start);
  const current = Math.min(total, Math.max(0, Date.now() - activeSpotifyTimestamps.start));
  const pct = (current / total) * 100;

  presenceEls.spotifyProgressWrap.classList.remove('hidden');
  presenceEls.spotifyProgressFill.style.width = `${pct.toFixed(1)}%`;
  presenceEls.spotifyElapsed.textContent = formatClockSeconds(current);
  presenceEls.spotifyDuration.textContent = formatClockSeconds(total);
}

function showActivityFallbackVisual() {
  if (spotifyArtEl) spotifyArtEl.classList.add('hidden');
  presenceEls.activityFallbackIcon.classList.remove('hidden');
  presenceEls.activityVisual.classList.remove('is-vinyl');
}

function describeActivity(activities = [], spotifyData = null) {
  if (spotifyData) {
    activeSpotifyTimestamps = spotifyData.timestamps || null;
    if (spotifyData.album_art_url) {
      if (!spotifyArtEl) {
        spotifyArtEl = document.createElement('img');
        spotifyArtEl.alt = 'Spotify album cover';
        spotifyArtEl.onerror = showActivityFallbackVisual;
        presenceEls.activityVisual.appendChild(spotifyArtEl);
      }
      spotifyArtEl.src = spotifyData.album_art_url;
      spotifyArtEl.classList.remove('hidden');
      presenceEls.activityFallbackIcon.classList.add('hidden');
      presenceEls.activityVisual.classList.add('is-vinyl');
    } else {
      showActivityFallbackVisual();
    }
    renderSpotifyProgress();

    return {
      heading: 'SPOTIFY · ĐANG PHÁT',
      name: spotifyData.song || 'Đang nghe nhạc',
      detail: [spotifyData.artist, spotifyData.album].filter(Boolean).join(' · ') || 'Đang phát qua Spotify',
      time: '',
      vibe: 'Music On · Chill',
    };
  }

  activeSpotifyTimestamps = null;
  renderSpotifyProgress();
  showActivityFallbackVisual();

  const activity = activities.find((item) => item.type !== 4);
  if (!activity) {
    return {
      heading: 'ĐANG CHILL',
      name: 'Chưa phát hiện hoạt động',
      detail: 'Game, Spotify hoặc app đang mở sẽ hiện ngay tại đây.',
      time: '',
      vibe: 'Sống chậm · 2k6',
    };
  }

  const label = activityTypes[activity.type] || 'Hoạt động';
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
  const custom = activities.find((item) => item.type === 4);
  if (!custom) return '';
  const emojiText = custom.emoji
    ? (custom.emoji.id ? `:${custom.emoji.name}:` : custom.emoji.name || '')
    : '';
  return [emojiText, custom.state].filter(Boolean).join(' ').trim();
}

async function fetchDiscordPresence() {
  if (!DISCORD_USER_ID || DISCORD_USER_ID === 'YOUR_DISCORD_ID') {
    setStatusClass('offline');
    renderStatusPill('offline', 'Chưa kết nối Discord');
    presenceEls.customStatusLine.textContent = 'Sống chậm thôi';
    return;
  }

  if (isFetching) {
    pendingFetch = true;
    return;
  }

  isFetching = true;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), FETCH_TIMEOUT);

  try {
    const response = await fetch(`https://api.lanyard.rest/v1/users/${DISCORD_USER_ID}`, {
      cache: 'no-store',
      signal: controller.signal,
    });
    if (!response.ok) throw new Error(`Lanyard HTTP ${response.status}`);

    const payload = await response.json();
    if (!payload.success) throw new Error('Lanyard returned unsuccessful response');

    lastFetchTimestamp = Date.now();
    lastFetchError = false;
    updateSyncPill('synced');

    const data = payload.data;
    const user = data.discord_user;
    const status = setStatusClass(data.discord_status);
    const statusLabel = statusLabels[status] || 'Đang offline';
    const clientText = getClientText(data);
    const customStatusText = getCustomStatusText(data.activities);
    const activity = describeActivity(data.activities, data.listening_to_spotify ? data.spotify : null);
    const avatarUrl = getAvatarUrl(user);

    const resolvedName = (user.global_name || user.display_name || '').trim();
    if (resolvedName) {
      profileTypingWords[0] = resolvedName;
    }
    presenceEls.username.textContent = user.username || 'lcnguyn06';
    presenceEls.customStatusLine.textContent = customStatusText || 'Sống chậm, sống thật';
    renderStatusPill(status, `${statusLabel}${clientText ? ` · ${clientText}` : ''}`);
    if (avatarUrl && presenceEls.avatar) {
      presenceEls.avatar.src = avatarUrl;
    }

    setDiscordDecoration(getDiscordDecorationUrls(user));
    presenceEls.activityTitle.textContent = activity.heading;
    presenceEls.activityName.textContent = activity.name;
    presenceEls.activityDetail.textContent = activity.detail;
    presenceEls.activityTime.textContent = activity.time;
    presenceEls.vibeBadge.textContent = activity.vibe;
  } catch (error) {
    console.warn('Unable to retrieve Discord presence:', error);
    lastFetchError = true;
    setStatusClass('offline');
    renderStatusPill('offline', 'Chưa thể đồng bộ Discord');
    presenceEls.customStatusLine.textContent = 'Sống chậm thôi';
    updateSyncPill('error');
  } finally {
    clearTimeout(timeoutId);
    isFetching = false;
    if (pendingFetch) {
      pendingFetch = false;
      fetchDiscordPresence();
    }
  }
}

function startProfileNameTyping() {
  const target = presenceEls.typingName;
  if (!target) return;

  let wordIndex = 0;
  let charIndex = Array.from(profileTypingWords[0]).length;
  let deleting = true;

  const tick = () => {
    const graphemes = Array.from(profileTypingWords[wordIndex] || '');
    target.textContent = graphemes.slice(0, charIndex).join('');

    if (!deleting && charIndex < graphemes.length) {
      charIndex += 1;
      setTimeout(tick, 95);
      return;
    }

    if (!deleting) {
      deleting = true;
      setTimeout(tick, wordIndex === 0 ? 2200 : 1300);
      return;
    }

    if (charIndex > 0) {
      charIndex -= 1;
      setTimeout(tick, 55);
      return;
    }

    deleting = false;
    wordIndex = (wordIndex + 1) % profileTypingWords.length;
    setTimeout(tick, 220);
  };

  setTimeout(tick, 1000);
}

presenceEls.cycleDecoBtn.addEventListener('click', cycleDecoration);
startProfileNameTyping();
updateVietnamClock();
setInterval(() => {
  updateVietnamClock();
  if (activeSpotifyTimestamps) renderSpotifyProgress();
}, 1000);
setInterval(fetchDiscordPresence, FETCH_INTERVAL);
setInterval(() => {
  if (!lastFetchTimestamp || isFetching || lastFetchError) return;
  updateSyncPill('synced');
}, 2000);
setInterval(() => {
  if (manualDecorationActive || presenceEls.decoration.dataset.source === 'discord') return;
  applyLocalDecoration(currentDecorationIndex + 1);
}, 5000);

/* =========================================================
   3. Birthday Decryption Mini-Game & Countdown
   ========================================================= */
const bdayEls = {
  locked: document.getElementById('bday-locked'),
  unlocked: document.getElementById('bday-unlocked'),
  attemptsBadge: document.getElementById('bday-attempts-badge'),
  form: document.getElementById('bday-form'),
  day: document.getElementById('bday-day'),
  month: document.getElementById('bday-month'),
  year: document.getElementById('bday-year'),
  submit: document.getElementById('bday-submit'),
  hintBtn: document.getElementById('bday-hint-btn'),
  feedback: document.getElementById('bday-feedback'),
  hintsList: document.getElementById('bday-hints'),
  history: document.getElementById('bday-history'),
  failedActions: document.getElementById('bday-failed-actions'),
  retryBtn: document.getElementById('bday-retry-btn'),
  secretDate: document.getElementById('bday-secret-date'),
  age: document.getElementById('bday-age'),
  countdownLabel: document.getElementById('bday-countdown-label'),
  cdDays: document.getElementById('cd-days'),
  cdHours: document.getElementById('cd-hours'),
  cdMins: document.getElementById('cd-mins'),
  cdSecs: document.getElementById('cd-secs'),
  secretNote: document.getElementById('bday-secret-note'),
  celebrateBtn: document.getElementById('bday-celebrate-btn'),
  replayBtn: document.getElementById('bday-replay-btn'),
  confettiLayer: document.getElementById('confetti-layer'),
};

let bdayAttemptsLeft = BIRTHDAY_MAX_ATTEMPTS;
let bdayHintsRevealed = 0;
let bdayNoteIndex = 0;
let countdownTimer = null;

function isValidCalendarDate(day, month, year) {
  const probe = new Date(year, month - 1, day);
  return (
    probe.getFullYear() === year &&
    probe.getMonth() === month - 1 &&
    probe.getDate() === day
  );
}

function evaluateBirthdayField(guess, target, closeRange) {
  if (guess === target) return { status: 'exact', marker: '✓' };
  const diff = Math.abs(guess - target);
  const arrow = guess < target ? '↑' : '↓';
  return { status: diff <= closeRange ? 'close' : 'far', marker: arrow };
}

function updateAttemptsBadge() {
  bdayEls.attemptsBadge.textContent = `Còn ${bdayAttemptsLeft}/${BIRTHDAY_MAX_ATTEMPTS} lượt`;
}

function setBirthdayInputsDisabled(disabled) {
  [bdayEls.day, bdayEls.month, bdayEls.year, bdayEls.submit].forEach((el) => {
    el.disabled = disabled;
  });
}

function getVietnamDateParts() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());
  const num = (type) => Number(parts.find((p) => p.type === type)?.value || 0);
  return { year: num('year'), month: num('month'), day: num('day') };
}

function updateBirthdayCountdown() {
  const vnNow = getVietnamDateParts();
  let age = vnNow.year - BIRTHDAY_TARGET.year;
  if (vnNow.month < BIRTHDAY_TARGET.month || (vnNow.month === BIRTHDAY_TARGET.month && vnNow.day < BIRTHDAY_TARGET.day)) {
    age -= 1;
  }
  bdayEls.age.textContent = `Tuổi hiện tại: ${age}`;

  const isBirthdayToday = vnNow.month === BIRTHDAY_TARGET.month && vnNow.day === BIRTHDAY_TARGET.day;
  if (isBirthdayToday) {
    bdayEls.countdownLabel.textContent = 'Hôm nay là sinh nhật Rio!';
    bdayEls.cdDays.textContent = '00';
    bdayEls.cdHours.textContent = '00';
    bdayEls.cdMins.textContent = '00';
    bdayEls.cdSecs.textContent = '00';
    return;
  }

  let targetYear = vnNow.year;
  if (vnNow.month > BIRTHDAY_TARGET.month || (vnNow.month === BIRTHDAY_TARGET.month && vnNow.day > BIRTHDAY_TARGET.day)) {
    targetYear += 1;
  }

  const targetMonth = String(BIRTHDAY_TARGET.month).padStart(2, '0');
  const targetDay = String(BIRTHDAY_TARGET.day).padStart(2, '0');
  const targetMs = Date.parse(`${targetYear}-${targetMonth}-${targetDay}T00:00:00+07:00`);
  const diffMs = Math.max(0, targetMs - Date.now());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;

  bdayEls.countdownLabel.textContent = `Đếm ngược tới ${targetDay}/${targetMonth}/${targetYear}`;
  bdayEls.cdDays.textContent = String(days).padStart(2, '0');
  bdayEls.cdHours.textContent = String(hours).padStart(2, '0');
  bdayEls.cdMins.textContent = String(mins).padStart(2, '0');
  bdayEls.cdSecs.textContent = String(secs).padStart(2, '0');
}

function spawnConfettiBurst() {
  if (REDUCED_MOTION || !bdayEls.confettiLayer) return;
  bdayEls.confettiLayer.innerHTML = '';
  const colors = ['#c8ff2e', '#ff5ca8', '#38f2ff', '#ff7834', '#f6f7fb'];
  for (let i = 0; i < 24; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${(i / 24) * 100 + Math.random() * 4}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.25}s`;
    bdayEls.confettiLayer.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove(), { once: true });
  }
}

function unlockBirthday(celebrate = false) {
  bdayEls.locked.classList.add('hidden');
  bdayEls.unlocked.classList.remove('hidden');
  bdayEls.attemptsBadge.textContent = 'Đã mở khóa';
  bdayEls.secretDate.textContent = `${String(BIRTHDAY_TARGET.day).padStart(2, '0')} · ${String(BIRTHDAY_TARGET.month).padStart(2, '0')} · ${BIRTHDAY_TARGET.year}`;
  updateBirthdayCountdown();
  clearInterval(countdownTimer);
  countdownTimer = setInterval(updateBirthdayCountdown, 1000);
  if (celebrate) spawnConfettiBurst();
  try {
    localStorage.setItem(BIRTHDAY_STORAGE_KEY, '1');
  } catch {
    // Ignore storage failures
  }
}

function resetBirthdayGame() {
  clearInterval(countdownTimer);
  bdayAttemptsLeft = BIRTHDAY_MAX_ATTEMPTS;
  bdayHintsRevealed = 0;
  bdayEls.unlocked.classList.add('hidden');
  bdayEls.locked.classList.remove('hidden');
  bdayEls.secretDate.textContent = '-- · -- · ----';
  bdayEls.history.innerHTML = '';
  bdayEls.hintsList.innerHTML = '';
  bdayEls.hintsList.classList.add('hidden');
  bdayEls.feedback.textContent = '';
  bdayEls.failedActions.classList.add('hidden');
  bdayEls.hintBtn.disabled = false;
  bdayEls.hintBtn.textContent = `Xin hint (0/${BIRTHDAY_HINTS.length})`;
  bdayEls.form.reset();
  setBirthdayInputsDisabled(false);
  updateAttemptsBadge();
  try {
    localStorage.removeItem(BIRTHDAY_STORAGE_KEY);
  } catch {
    // Ignore storage failures
  }
}

function renderGuessRow(guess, evalResult) {
  const row = document.createElement('div');
  row.className = 'guess-row';
  const cells = [
    { label: `${String(guess.day).padStart(2, '0')}`, info: evalResult.day },
    { label: `T${String(guess.month).padStart(2, '0')}`, info: evalResult.month },
    { label: `${guess.year}`, info: evalResult.year },
  ];

  row.innerHTML = cells.map(({ label, info }) => `
    <span class="guess-chip ${info.status}">
      <span>${escapeHtml(label)}</span>
      <span>${info.marker}</span>
    </span>
  `).join('');

  bdayEls.history.prepend(row);
}

bdayEls.form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (bdayAttemptsLeft <= 0) return;

  const guess = {
    day: Number.parseInt(bdayEls.day.value, 10),
    month: Number.parseInt(bdayEls.month.value, 10),
    year: Number.parseInt(bdayEls.year.value, 10),
  };

  if (
    !Number.isInteger(guess.day) ||
    !Number.isInteger(guess.month) ||
    !Number.isInteger(guess.year) ||
    guess.year < BIRTHDAY_YEAR_RANGE.min ||
    guess.year > BIRTHDAY_YEAR_RANGE.max ||
    !isValidCalendarDate(guess.day, guess.month, guess.year)
  ) {
    bdayEls.feedback.textContent = `Ngày tháng năm chưa hợp lệ (năm từ ${BIRTHDAY_YEAR_RANGE.min}–${BIRTHDAY_YEAR_RANGE.max}).`;
    return;
  }

  const evalResult = {
    day: evaluateBirthdayField(guess.day, BIRTHDAY_TARGET.day, 2),
    month: evaluateBirthdayField(guess.month, BIRTHDAY_TARGET.month, 1),
    year: evaluateBirthdayField(guess.year, BIRTHDAY_TARGET.year, 1),
  };

  renderGuessRow(guess, evalResult);

  if (evalResult.day.status === 'exact' && evalResult.month.status === 'exact' && evalResult.year.status === 'exact') {
    bdayEls.feedback.textContent = 'Chuẩn không cần chỉnh!';
    unlockBirthday(true);
    return;
  }

  bdayAttemptsLeft -= 1;
  updateAttemptsBadge();

  if (bdayAttemptsLeft <= 0) {
    bdayEls.feedback.textContent = 'Hết 6 lượt rồi — bấm "Chơi lại" để thử lại nhé.';
    setBirthdayInputsDisabled(true);
    bdayEls.failedActions.classList.remove('hidden');
    return;
  }

  const matchedCount = [evalResult.day, evalResult.month, evalResult.year].filter((c) => c.status === 'exact').length;
  bdayEls.feedback.textContent = matchedCount
    ? `Khớp ${matchedCount}/3 ô rồi — chỉnh nhẹ theo mũi tên nhé.`
    : 'Chưa trúng — canh lại theo hướng mũi tên ↑ / ↓.';
});

bdayEls.hintBtn.addEventListener('click', () => {
  if (bdayHintsRevealed >= BIRTHDAY_HINTS.length) return;
  const item = document.createElement('li');
  item.textContent = BIRTHDAY_HINTS[bdayHintsRevealed];
  bdayEls.hintsList.appendChild(item);
  bdayEls.hintsList.classList.remove('hidden');
  bdayHintsRevealed += 1;
  bdayEls.hintBtn.textContent = `Xin hint (${bdayHintsRevealed}/${BIRTHDAY_HINTS.length})`;
  if (bdayHintsRevealed >= BIRTHDAY_HINTS.length) bdayEls.hintBtn.disabled = true;
});

bdayEls.retryBtn.addEventListener('click', resetBirthdayGame);
bdayEls.replayBtn.addEventListener('click', resetBirthdayGame);
bdayEls.celebrateBtn?.addEventListener('click', () => {
  bdayNoteIndex = (bdayNoteIndex + 1) % BIRTHDAY_NOTES.length;
  if (bdayEls.secretNote) bdayEls.secretNote.textContent = BIRTHDAY_NOTES[bdayNoteIndex];
  spawnConfettiBurst();
});

function restoreSavedDecoration() {
  try {
    const savedDeco = localStorage.getItem(DECORATION_STORAGE_KEY);
    const savedIndex = savedDeco ? DECORATIONS.indexOf(savedDeco) : -1;
    if (savedIndex !== -1) {
      manualDecorationActive = true;
      applyLocalDecoration(savedIndex, false);
    }
  } catch {
    // Ignore storage failures
  }
}

restoreSavedDecoration();
fetchDiscordPresence();

try {
  if (localStorage.getItem(BIRTHDAY_STORAGE_KEY) === '1') {
    unlockBirthday(false);
  }
} catch {
  // Ignore storage failures
}

/* =========================================================
   4. Interactive Hobbies Stage, POV Switcher & Contact Copy
   ========================================================= */
const hobbyTabs = [...document.querySelectorAll('.hobby-tab')];
const hobbyTitle = document.getElementById('hobby-title');
const hobbyDesc = document.getElementById('hobby-desc');
const hobbyExif = document.getElementById('hobby-exif');
const hobbySpecs = document.getElementById('hobby-specs');
const hobbyPov = document.getElementById('hobby-pov');
const hobbyPovBtn = document.getElementById('hobby-pov-btn');
const copyEmailBtn = document.getElementById('copy-email-btn');
const copyPhoneBtn = document.getElementById('copy-phone-btn');

let activeHobbyKey = 'badminton';
let activePovIndex = 0;

function renderHobby(key) {
  const item = HOBBIES[key];
  if (!item) return;
  activeHobbyKey = key;
  activePovIndex = 0;

  hobbyTabs.forEach((btn) => {
    const active = btn.dataset.hobby === key;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  hobbyTitle.textContent = item.title;
  hobbyDesc.textContent = item.desc;
  hobbyExif.textContent = item.exif;
  hobbySpecs.innerHTML = item.specs.map((spec) => `<span>${escapeHtml(spec)}</span>`).join('');
  hobbyPov.textContent = item.povs[0];
}

hobbyTabs.forEach((tab) => {
  tab.addEventListener('click', () => renderHobby(tab.dataset.hobby));
});

hobbyPovBtn.addEventListener('click', () => {
  const item = HOBBIES[activeHobbyKey];
  if (!item?.povs?.length) return;
  activePovIndex = (activePovIndex + 1) % item.povs.length;
  hobbyPov.textContent = item.povs[activePovIndex];
});

renderHobby('badminton');

function wireCopyButton(button, value) {
  button?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = 'Đã copy';
      setTimeout(() => {
        button.textContent = 'Copy';
      }, 1400);
    } catch {
      button.textContent = 'Lỗi';
    }
  });
}

wireCopyButton(copyEmailBtn, 'lucnguyen0562@gmail.com');
wireCopyButton(copyPhoneBtn, '0562903904');

/* =========================================================
   5. Unity Rich Text Colorizer Modal (HTML-safe Preview)
   ========================================================= */
const colorTool = {
  modal: document.getElementById('colorizer-modal'),
  openBtn: document.getElementById('open-colorizer-btn'),
  closeBtn: document.getElementById('color-back'),
  text: document.getElementById('tc-input-text'),
  effect: document.getElementById('tc-effect'),
  font: document.getElementById('tc-font'),
  size: document.getElementById('tc-size'),
  c1: document.getElementById('tc-color-1'),
  c2: document.getElementById('tc-color-2'),
  c3: document.getElementById('tc-color-3'),
  bold: document.getElementById('tc-bold'),
  italic: document.getElementById('tc-italic'),
  word: document.getElementById('tc-word'),
  colorLabels: [...document.querySelectorAll('.color-picks label')],
  preview: document.getElementById('tc-preview'),
  output: document.getElementById('tc-output'),
  copy: document.getElementById('tc-copy'),
};

function hexToRgb(hex) {
  const value = hex.replace('#', '');
  return [0, 2, 4].map((index) => parseInt(value.slice(index, index + 2), 16));
}

function rgbToHex([r, g, b]) {
  return [r, g, b]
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
  let r = 0;
  let g = 0;
  let b = 0;

  if (h < 60) [r, g, b] = [c, x, 0];
  else if (h < 120) [r, g, b] = [x, c, 0];
  else if (h < 180) [r, g, b] = [0, c, x];
  else if (h < 240) [r, g, b] = [0, x, c];
  else if (h < 300) [r, g, b] = [x, 0, c];
  else [r, g, b] = [c, 0, x];

  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

function lerpColor(start, end, step, total) {
  const ratio = total <= 1 ? 0 : step / (total - 1);
  return start.map((value, index) => value + (end[index] - value) * ratio);
}

function lerpThreeStop(start, mid, end, index, total) {
  const half = Math.max(1, Math.floor((total - 1) / 2));
  return index <= half
    ? rgbToHex(lerpColor(start, mid, index, half + 1))
    : rgbToHex(lerpColor(mid, end, index - half, total - half));
}

function colorAt(index, total, effect) {
  const first = hexToRgb(colorTool.c1.value);
  const mid = hexToRgb(colorTool.c2.value);
  const last = hexToRgb(colorTool.c3.value);

  if (effect === 'solid') return rgbToHex(first);
  if (effect === 'rainbow') {
    const hue = Math.round((index / Math.max(1, total)) * 300);
    return rgbToHex(hslToRgb(hue, 100, 62));
  }
  if (effect === 'three') return lerpThreeStop(first, mid, last, index, total);
  if (effect === 'mirror') return lerpThreeStop(first, mid, first, index, total);
  return rgbToHex(lerpColor(first, last, index, total));
}

function updateColorPickState() {
  const effect = colorTool.effect.value;
  const enabledMap = {
    two: [true, false, true],
    mirror: [true, true, false],
    three: [true, true, true],
    solid: [true, false, false],
    random: [false, false, false],
    rainbow: [false, false, false],
  };
  const enabled = enabledMap[effect] || [true, true, true];

  colorTool.colorLabels.forEach((label, index) => {
    label.classList.toggle('disabled', !enabled[index]);
    const input = label.querySelector('input');
    if (input) input.disabled = !enabled[index];
  });

  colorTool.word.closest('label')?.classList.toggle('disabled', effect !== 'random');
  colorTool.word.disabled = effect !== 'random';
}

function buildUnityRichText() {
  updateColorPickState();
  const raw = colorTool.text.value || '';
  const effect = colorTool.effect.value;
  const tokens = effect === 'random' && colorTool.word.checked ? raw.split(/(\s+)/) : Array.from(raw);
  const visibleTokens = tokens.filter((token) => token.trim()).length || raw.length || 1;
  let visibleIndex = 0;
  let html = '';
  let rich = '';

  tokens.forEach((token) => {
    if (!token.trim()) {
      const safeSpace = escapeHtml(token);
      html += safeSpace;
      rich += token;
      return;
    }

    const color = effect === 'random'
      ? rgbToHex([Math.random() * 255, Math.random() * 255, Math.random() * 255])
      : colorAt(visibleIndex, visibleTokens, effect);

    html += `<span style="color:#${color}">${escapeHtml(token)}</span>`;
    rich += `<color=#${color}>${token}</color>`;
    visibleIndex += 1;
  });

  if (colorTool.font.value) {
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

colorTool.openBtn.addEventListener('click', openColorizerModal);
colorTool.closeBtn.addEventListener('click', closeColorizerModal);
colorTool.modal.addEventListener('click', (event) => {
  if (event.target === colorTool.modal) closeColorizerModal();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !colorTool.modal.classList.contains('hidden')) {
    closeColorizerModal();
  }
});

['input', 'change'].forEach((type) => {
  ['text', 'effect', 'font', 'size', 'c1', 'c2', 'c3', 'bold', 'italic', 'word'].forEach((key) => {
    colorTool[key]?.addEventListener(type, buildUnityRichText);
  });
});

colorTool.copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(colorTool.output.value);
    colorTool.copy.textContent = 'Đã copy!';
    setTimeout(() => {
      colorTool.copy.textContent = 'Copy Unity Rich Text';
    }, 1200);
  } catch {
    colorTool.copy.textContent = 'Không thể copy tự động';
  }
});

buildUnityRichText();
