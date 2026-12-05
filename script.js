/* ============================================================
   POKÉMON: A JOURNEY OF US -- vanilla JS
   All editable content lives in the CONFIG block at the top.
   ============================================================ */

'use strict';

function $(id){ var el = document.getElementById(id); if (!el) { el = { _noop:true, addEventListener:function(){}, classList:{add:function(){},remove:function(){},contains:function(){return false;}}, style:{}, textContent:'', innerHTML:'', dataset:{}, appendChild:function(){}, querySelectorAll:function(){return [];}, add:function(){}, remove:function(){}, contains:function(){return false;} }; } return el; }


/* ---------- CONFIG: edit everything personal here ---------- */
const CONFIG = {
  couple: {
    trainer1: {
      name: 'Ken',
      avatar: '🧢',
      avatarImg: 'images/avatar/k1.jpg',
      favPokemon: 'Gengar',
      favColor: 'Blue',
      birthday: 'October 3, 2001',
      abilities: ['Best Chef specialized in meals in bed'],
      description: 'Tall, smart and tough outside but soft for Tj.'
    },
    trainer2: {
      name: 'TJ',
      avatar: '🎀',
      avatarImg: 'images/avatar/tj.jpg',
      favPokemon: 'Vaporeon',
      favColor: 'Green',
      birthday: 'November 28, 2001',
      abilities: ['Eats Kens cooking and tests his patience (evil laugh)'],
      description: 'Loves Kenneth so much.'
    }
  },

  locations: [
    { id:'pallet',  title:'PALLET TOWN', emoji:'🏠',
      intro:'Where it all began. A small town, a first hello, and the start of everything.',
      photos: ['images/location/pallet/1.jpg','images/location/pallet/2.jpg'],
      message: '"Our first hello is still my favorite beginning."' },
    { id:'viridian', title:'VIRIDIAN FOREST', emoji:'🌲',
      intro:'A forest of first memories -- walks, talks, and photos we\'ll keep forever.',
      photos: ['images/location/viridian/1.jpg'],
      message: '"Every path we took led me closer to you."' },
    { id:'cerulean', title:'CERULEAN CITY', emoji:'💙',
      intro:'Our favorite moments, blue as the sky we watched them under.',
      photos: ['images/location/cerulean/1.jpg','images/location/cerulean/2.jpg'],
      message: '"You turned ordinary days into my favorite color."' },
    { id:'lavender', title:'LAVENDER TOWN', emoji:'💜',
      intro:'Through everything -- the hard days, the quiet ones, the ones we held on.',
      photos: ['images/location/lavender/1.jpg'],
      message: '"You stayed. That is the bravest thing anyone has ever done for me."' },
    { id:'vermilion', title:'VERMILION CITY', emoji:'⛵',
      intro:'Dates, trips, and the adventures that made us laugh until we cried.',
      photos: ['images/location/vermilion/1.jpg','images/location/vermilion/2.jpg'],
      message: '"Every trip with you is my favorite trip."' },
    { id:'indigo', title:'INDIGO PLATEAU', emoji:'🌌',
      intro:'One year together. The final badge. The letter waiting at the end.',
      photos: ['images/location/indigo/1.jpg'],
      message: '"This isn\'t the end of our journey. It\'s only the beginning."' }
  ],

  memories: [
    { num:'001', title:'OUR FIRST PHOTO', date:'TODO: date', loc:'Pallet Town',
      img:'images/memories/1.jpg', desc:'One of the first pages of our favorite story.' },
    { num:'002', title:'OUR FIRST ADVENTURE', date:'TODO: date', loc:'Viridian Forest',
      img:'images/memories/2.jpg', desc:'Every moment became special because I was with you.' },
    { num:'003', title:'OUR LITTLE MOMENTS', date:'TODO: date', loc:'Cerulean City',
      img:'images/memories/3.jpg', desc:'Even the simplest days became unforgettable.' },
    { num:'004', title:'THE DAY YOU STAYED', date:'TODO: date', loc:'Lavender Town',
      img:'images/memories/4.jpg', desc:'You chose me on a day I almost chose to be alone.' },
    { num:'005', title:'RECENT MOMENT TOGETHER', date:'TODO: date', loc:'Vermilion City',
      img:'images/memories/5.jpg', desc:'Seasons change same love.' }
  ],

  badges: [
    { id:'meeting',    name:'MEETING',    icon:'🤝', desc:'The beginning of everything.' },
    { id:'friendship', name:'FRIENDSHIP', icon:'🌟', desc:'Becoming each other\'s favorite person.' },
    { id:'trust',      name:'TRUST',      icon:'🔒', desc:'Learning to trust one another.' },
    { id:'laughter',   name:'SIGN',   icon:'🙏', desc:'The moment we knew' },
    { id:'adventure',  name:'ADVENTURE',  icon:'🗺️', desc:'Exploring the world together.' },
    { id:'support',    name:'SUPPORT',    icon:'🛡️', desc:'Being there through everything.' },
    { id:'love',       name:'LOVE',       icon:'❤️', desc:'Choosing each other every day.' },
    { id:'forever',    name:'FOREVER',    icon:'♾️', desc:'One year down, forever to go.' }
  ],

  quiz: [
    { q:'Where did you first communicate with me? ',
      a:['Instagram','Gmail','Messenger','Tiktok'], correct:0, badge:'meeting' },
    { q:'When did we first meet?',
      a:['August 29, 2025','August 30, 2025','September 29, 2025','September 30, 2025'], correct:1, badge:'friendship' },
    { q:'Where was our first meal together? ',
      a:['MC Donalds','Chowking','Jollibee','KFC'], correct:2, badge:'adventure' },
    { q:'What was the sign I asked God when I fetched you at the airport?',
      a:['White flowers','White doves','Red flowers','Yellow flowers'], correct:0, badge:'laughter' },
    { q:'Who was more clingy at the beginning? ',
      a:['DJ','PJ','TJ','kenneth'], correct:3, badge:'love' },
    { q:'What is our relationship fav number? ',
      a:['9','7','5','19'], correct:1, badge:'trust' },
    { q:'Who is more clingy now? ',
      a:['PJ','Kenneth','TJ','DJ'], correct:2, badge:'support' },
    { q:'Did you ever imagine we will make it to our first anniversary?',
      a:['Without a doubt, YES ❤️','----','----','----'], correct:0, badge:'forever' }
  ],

  letter: 'My Dearest Love,\n\n' +
    'Happy first anniversary!\n\n' +
    "It feels like only yesterday when I said “yes” to being your girlfriend, yet here we are, celebrating a whole year together.\n\n" +
    'Maybe time will always feel too short, too fast, and never quite enough when you are with the person you truly love and want to spend your life with.\n\n' +
    'Thank you for going on countless adventures with me and for choosing to stay, even through the difficult ones.\n\n' +
    'You will always be the person I want to cry, laugh, eat, and hold hands with.\n\n' +
    "There are still so many things I want to do, places I want to see, and memories I want to make with you.\n\n" +
    'And to think, we are only just beginning\n\n' +
    'Happy anniversary to favorite pokemon.\n\n' +
    'I love you more than ice cream ❤️',

  whosThat: {
    photo: 'images/who/1.jpg',
    caption: "It's you! My favorite person in this entire world."
  },

  secretMessage: 'I love the way your eyes squint when you are laughing your lungs out.\n\n' +
  'It is one of my favorite things to witness, and I pray that God grants me the opportunity to see that beautiful smile and those happy eyes for the rest of my life.'
  ,
  secretKeyboard: { keys: ['k','e','n','t','j',], message: 'I may not say this enough, but I am incredibly proud of the man you are.\n\n'+
  'Thank you for all the care, love, and comfort you have given me.\n\n' +
  'Thank you for continuously striving to become a better man, not only for yourself and for me, but also for your family.\n\n' +
  'Thank you for pushing through even on the hardest days and for never giving up on becoming the person you aspire to be.\n\n' +
  'Thank you for existing.\n\n' +
  'I choose you every day, not because of what you do for me or what you have yet to become, but because of who you already are.\n\n' +
  'I am already so proud of you, and I am already so deeply in love with the man you are today.\n\n' +
  'We may grow and change as the years go by, but I promise to embrace and love every version of you.\n\n' +
  'I have never regretted choosing to love you, and I know I never will.\n\n' +
  'I will continue to hold your hand as we journey through this life together, trusting that God will remain at the center of everything we build.\n\n' +
  'I love you, my Seveeey. ❤️'
   }
};

/* ---------- State ---------- */
const state = {
  badges: new Set(),
  visited: new Set(),
  sfxOn: true,
  musicOn: false,
  quiz: { step: 0, score: 0, answered: false }
};

/* ---------- Audio (replace placeholder files with royalty-free assets) ---------- */
const bgm = $('bgm');
const SFX = { click: null, pokeball: null, badge: null };
function initSfx(){
  SFX.click  = makeAudio('audio/sound-effects/click.mp3');
  SFX.pokeball = makeAudio('audio/sound-effects/pokeball.mp3');
  SFX.badge  = makeAudio('audio/sound-effects/badge.mp3');
  if (state.musicOn) { bgm.volume = 0.5; bgm.play().catch(() => {}); }
}
function makeAudio(src){ const a = new Audio(src); a.volume = 0.6; return a; }
function playSfx(key){ if (state.sfxOn && SFX[key]) { try { SFX[key].currentTime = 0; SFX[key].play(); } catch(e){} } }

/* ---------- localStorage persistence ---------- */
function saveProgress(){
  try {
    localStorage.setItem('pkmn_journey_badges', JSON.stringify([...state.badges]));
    localStorage.setItem('pkmn_journey_visited', JSON.stringify([...state.visited]));
  } catch(e){}
}
function loadProgress(){
  try {
    const b = JSON.parse(localStorage.getItem('pkmn_journey_badges'));
    const v = JSON.parse(localStorage.getItem('pkmn_journey_visited'));
    if (Array.isArray(b)) state.badges = new Set(b);
    if (Array.isArray(v)) state.visited = new Set(v);
  } catch(e){ state.badges = new Set(); state.visited = new Set(); }
}
function resetProgress(){
  try { localStorage.removeItem('pkmn_journey_badges'); localStorage.removeItem('pkmn_journey_visited'); } catch(e){}
  state.badges = new Set(); state.visited = new Set();
  buildMap(); buildBadges(); toast('Progress reset.');
}

/* ---------- Screen navigation ---------- */
const screens = {};
document.querySelectorAll('.screen').forEach(s => screens[s.id] = s);
function showScreen(id){
  Object.values(screens).forEach(s => s.classList.remove('active'));
  if (screens[id]) screens[id].classList.add('active');
  window.scrollTo(0,0);
}
function pixelFlash(){
  const t = $('pixel-transition');
  t.classList.add('on');
  setTimeout(() => t.classList.remove('on'), 380);
}
function toast(msg){
  const el = $('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2600);
}
function typeText(el, text, i){
  i = i || 0;
  if (i === 0) el.textContent = '';
  if (i >= text.length) return;
  el.textContent += text[i];
  setTimeout(() => typeText(el, text, i+1), 28);
}

/* ---------- Hearts / confetti particles ---------- */
function spawnHearts(containerId, n){
  const c = document.getElementById(containerId);
  if (!c) return;
  for (let i=0;i<n;i++){
    const h = document.createElement('span');
    h.className = 'heart'; h.textContent = '❤️';
    h.style.left = Math.random()*100 + '%';
    h.style.animationDelay = (Math.random()*1.4) + 's';
    h.style.fontSize = (12 + Math.random()*18) + 'px';
    c.appendChild(h);
    setTimeout(() => h.remove(), 2600);
  }
}
function spawnConfetti(){
  const sky = $('hall-sky');
  if (!sky) return;
  const colors = ['#E63946','#FFD93D','#FFC6D0','#A8DADC','#fff'];
  for (let i=0;i<40;i++){
    const s = document.createElement('span');
    s.textContent = ['✦','❤️','⭐','✿'][Math.floor(Math.random()*4)];
    s.style.left = Math.random()*100 + '%'; s.style.top = Math.random()*100 + '%';
    s.style.color = colors[Math.floor(Math.random()*colors.length)];
    s.style.fontSize = (10 + Math.random()*14) + 'px';
    s.style.position = 'absolute';
    s.style.animation = 'twinkle ' + (1.6 + Math.random()*2) + 's infinite';
    s.style.animationDelay = (Math.random()*2) + 's';
    sky.appendChild(s);
    setTimeout(() => s.remove(), 4200);
  }
}

/* ---------- Map ---------- */
const MAP_POS = {
  pallet:    { left: '12%', top: '16%' },
  viridian:  { left: '46%', top: '12%' },
  cerulean:  { left: '74%', top: '22%' },
  lavender:  { left: '22%', top: '62%' },
  vermilion: { left: '66%', top: '66%' },
  indigo:    { left: '82%', top: '82%' }
};
function buildMap(){
  const map = $('world-map');
  map.innerHTML = '';
  CONFIG.locations.forEach(l => {
    const el = document.createElement('button');
    el.className = 'loc' + (state.visited.has(l.id) ? ' visited' : '');
    el.style.left = MAP_POS[l.id].left; el.style.top = MAP_POS[l.id].top;
    el.innerHTML = l.emoji + '<span class="loc-label">' + l.title + '</span>';
    el.setAttribute('aria-label', l.title);
    el.addEventListener('click', () => openLocation(l.id));
    map.appendChild(el);
  });
}
function openLocation(id){
  const l = CONFIG.locations.find(x => x.id === id);
  if (!l) return;
  pixelFlash(); playSfx('click');
  state.visited.add(id); saveProgress();
  $('loc-title').textContent = l.title;
  $('loc-scene').textContent = l.emoji;
  $('loc-intro').textContent = l.intro;
  $('loc-message').textContent = l.message;
  const ph = $('loc-photos');
  ph.innerHTML = '';
  l.photos.forEach(p => {
    if (!p || p.startsWith('TODO:')) {
      const box = document.createElement('span');
      box.style.cssText = 'width:96px;height:96px;display:inline-flex;align-items:center;justify-content:center;border:3px dashed var(--dark);border-radius:8px;font-size:30px;color:var(--dark);background:var(--cream);';
      box.textContent = '📷';
      box.title = 'Replace with a real photo path in CONFIG.locations';
      ph.appendChild(box);
      return;
    }
    const img = document.createElement('img');
    img.src = p; img.alt = l.title + ' memory';
    img.addEventListener('click', () => openLightbox(p, l.title));
    ph.appendChild(img);
  });
  buildMap();
  showScreen('screen-location');
}

/* ---------- Dex ---------- */
function buildDex(){
  const grid = $('dex-grid');
  grid.innerHTML = '';
  CONFIG.memories.forEach(m => {
    const card = document.createElement('div');
    card.className = 'dex-card';
    const imgTag = (m.img && !m.img.startsWith('TODO:'))
      ? '<img src="' + m.img + '" alt="' + m.title + '">'
      : '<span style="font-size:34px">📷</span>';
    card.innerHTML =
      '<div class="dex-card-inner">' +
        '<div class="dex-face dex-front">' +
          '<div class="scan-line"></div>' +
          '<div class="dex-num">NO. ' + m.num + '</div>' +
          imgTag +
          '<div class="dex-name">' + m.title + '</div>' +
        '</div>' +
        '<div class="dex-face dex-back">' +
          '<strong>' + m.title + '</strong><br>' + m.date + '<br>' + m.loc + '<br><br>' + m.desc +
        '</div>' +
      '</div>';
    card.addEventListener('click', () => {
      playSfx('click');
      if (m.img && !m.img.startsWith('TODO:')) openLightbox(m.img, m.title + ' -- ' + m.date);
      else toast('Replace TODO photo paths in CONFIG.memories to see this memory.');
    });
    grid.appendChild(card);
  });
}

/* ---------- Trainers ---------- */
function buildTrainers(){
  const grid = $('trainer-grid');
  grid.innerHTML = '';
  ['trainer1','trainer2'].forEach(k => {
    const t = CONFIG.couple[k];
    const av = (t.avatarImg && !t.avatarImg.startsWith('TODO:'))
      ? '<img src="' + t.avatarImg + '" alt="' + t.name + '" style="width:72px;height:72px;object-fit:cover;border:3px solid var(--dark);border-radius:8px;">'
      : '<div class="trainer-avatar">' + t.avatar + '</div>';
    const stats = ['LOVE','TRUST','HAPPINESS','TEAMWORK','ADVENTURE'].map(s =>
      '<div class="stat-bar"><div class="stat-fill"></div></div><p style="font-size:12px">' + s + ' 100%</p>').join('');
    const el = document.createElement('div');
    el.className = 'trainer-card';
    el.innerHTML = av +
      '<h3>' + t.name + '</h3>' +
      '<p><b>Fav. Pokémon:</b> ' + t.favPokemon + '</p>' +
      '<p><b>Fav. color:</b> ' + t.favColor + '</p>' +
      '<p><b>Birthday:</b> ' + t.birthday + '</p>' +
      '<p><b>Abilities:</b> ' + t.abilities.join(', ') + '</p>' +
      '<p>' + t.description + '</p>' +
      stats;
    grid.appendChild(el);
  });
}

/* ---------- Badges ---------- */
function buildBadges(){
  const grid = $('badge-grid');
  grid.innerHTML = '';
  CONFIG.badges.forEach(b => {
    const locked = !state.badges.has(b.id);
    const el = document.createElement('div');
    el.className = 'badge' + (locked ? ' locked' : '');
    el.innerHTML = '<div class="b-icon">' + b.icon + '</div><div class="b-name">' + b.name + '</div>';
    el.title = locked ? '???' : b.desc;
    if (!locked) {
      el.addEventListener('click', () => toast(b.name + ' -- ' + b.desc));
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toast(b.name + ' -- ' + b.desc); } });
    }
    grid.appendChild(el);
  });
  $('badge-count').textContent = state.badges.size + ' / 8 collected';
  if (state.badges.size === 8) toast('All eight badges! Indigo Plateau is waiting for you.');
}
function unlockBadge(id){
  state.badges.add(id); saveProgress(); buildBadges();
  playSfx('badge');
  spawnHearts('opening-hearts', 6);
  toast('Badge unlocked!');
}

/* ---------- Who's that Pokémon ---------- */
function setupWhos(){
  const sil = $('whos-silhouette');
  const reveal = $('whos-reveal');
  const btn = $('btn-reveal');
  const replay = $('btn-replay');
  btn.addEventListener('click', () => {
    if (reveal.textContent) return;
    playSfx('pokeball');
    sil.classList.add('revealed');
    if (CONFIG.whosThat.photo && !CONFIG.whosThat.photo.startsWith('TODO:')) {
      const img = document.createElement('img');
      img.src = CONFIG.whosThat.photo; img.alt = 'Reveal';
      sil.appendChild(img);
    }
    setTimeout(() => {
      reveal.textContent = CONFIG.whosThat.caption;
      replay.classList.remove('hidden');
      spawnHearts('whos-stage', 6);
    }, 650);
  });
  replay.addEventListener('click', () => {
    sil.classList.remove('revealed'); sil.innerHTML = '';
    reveal.textContent = ''; replay.classList.add('hidden');
  });
}

/* ---------- Quiz ---------- */
function renderQuiz(){
  const box = $('quiz-box');
  const q = CONFIG.quiz[state.quiz.step];
  if (!q) {
    box.innerHTML = '<div class="quiz-score">SCORE: ' + state.quiz.score + ' / ' + CONFIG.quiz.length + '</div>' +
      '<p style="font-family:VT323,monospace;font-size:16px;line-height:1.6;white-space:pre-line">' +
      "Whether you get every answer right or not, you're still my favorite teammate." + '</p>';
    $('btn-quiz-restart').classList.remove('hidden');
    return;
  }
  box.innerHTML = '<div class="quiz-q">Q' + (state.quiz.step+1) + '/' + CONFIG.quiz.length + ': ' + q.q + '</div>' +
    '<div class="quiz-choices">' + q.a.map(function(txt,i){
      return '<button class="quiz-choice" data-i="' + i + '">' + txt + '</button>';
    }).join('') + '</div>';
  box.querySelectorAll('.quiz-choice').forEach(b => {
    b.addEventListener('click', () => {
      if (state.quiz.answered) return;
      state.quiz.answered = true;
      b.classList.add('selected');
      if (Number(b.dataset.i) === q.correct) {
        state.quiz.score++; playSfx('badge'); spawnHearts('quiz-box',5);
        if (q.badge && !state.badges.has(q.badge)) { unlockBadge(q.badge); }
      } else playSfx('click');
      setTimeout(() => { state.quiz.step++; state.quiz.answered = false; renderQuiz(); }, 900);
    });
  });
}
function resetQuiz(){
  state.quiz.step = 0; state.quiz.score = 0; state.quiz.answered = false;
  $('btn-quiz-restart').classList.add('hidden');
  renderQuiz();
}

/* ---------- Final & letter ---------- */
function openEnvelope(){
  // idempotent: safe to call from the gift button, the quiz letter button, or the envelope itself
  pixelFlash(); playSfx('pokeball');
  showScreen('screen-letter');
  const stage = $('letter-stage');
  if (!stage.classList.contains('sunset')) stage.classList.add('sunset');
  const env = $('envelope');
  if (!env.classList.contains('opening')) env.classList.add('opening');
  const letterEl = $('env-letter');
  if (!letterEl.classList.contains('opening')) letterEl.classList.add('opening');
  spawnHearts('letter-hearts', 14); spawnConfetti();
  if (!$('letter-paper').textContent) typeText($('letter-paper'), CONFIG.letter);
  setTimeout(() => {
    if (!env.classList.contains('hidden')) env.classList.add('hidden');
    $('letter-opened').classList.remove('hidden');
  }, 550);
}
function setupFinal(){
  const btn = $('btn-open-gift');
  btn.addEventListener('click', openEnvelope);
  $('btn-letter-close').addEventListener('click', () => showScreen('screen-final'));
  $('envelope').addEventListener('click', openEnvelope);
  $('envelope').addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEnvelope(); }
  });
}
function runHall(){
  const sky = $('hall-sky');
  sky.innerHTML = '';
  for (let i=0;i<26;i++){
    const s = document.createElement('span');
    s.className='star'; s.textContent='✦';
    s.style.left = Math.random()*100+'%'; s.style.top = Math.random()*100+'%';
    sky.appendChild(s);
  }
  const el = $('hall-text');
  typeText(el, "You've completed our first adventure together.\n\n" +
    'One year of love, laughter, learning, and countless unforgettable memories.\n\n' +
    "But this isn't the end of our journey...\n\n" +
    "It's only the beginning.\n\n" +
    'Happy 1st Anniversary, My Love!');
}

/* ---------- Easter eggs ---------- */
function setupEasterEggs(){
  const pokeball = $('egg-pokeball');
  let pkCount = 0;
  pokeball.addEventListener('click', () => {
    playSfx('pokeball');
    toast(CONFIG.secretMessage);
    spawnHearts('opening-hearts', 8);
  });
  pokeball.addEventListener('keydown', e => { if (e.key==='Enter'||e.key===' '){ e.preventDefault(); pokeball.click(); } });

  const pika = $('egg-pikachu');
  pika.addEventListener('click', () => {
    pkCount++;
    if (pkCount >= 3) {
      playSfx('badge');
      pika.style.animation = 'none';
      pika.textContent = '💛';
      toast('Pika Pika! I love you!');
      spawnHearts('opening-hearts', 10);
      setTimeout(() => { pika.style.animation=''; pika.textContent='⚡'; pkCount=0; }, 2600);
    } else {
      playSfx('click');
    }
  });

  let combo = [];
  window.addEventListener('keydown', e => {
    combo.push(e.key.toLowerCase());
    if (combo.length > CONFIG.secretKeyboard.keys.length) combo.shift();
    if (combo.join('') === CONFIG.secretKeyboard.keys.join('')) {
      playSfx('badge');
      toast(CONFIG.secretKeyboard.message);
      spawnHearts('opening-hearts', 10);
      combo.length = 0;
    }
  });
}

/* ---------- Lightbox ---------- */
function openLightbox(src, caption){
  const lb = $('lightbox');
  $('lightbox-img').src = src;
  $('lightbox-caption').textContent = caption || '';
  lb.classList.remove('hidden');
  playSfx('click');
}
function closeLightbox(){
  $('lightbox').classList.add('hidden');
}

/* ---------- Audio controls ---------- */
function toggleMusic(){
  state.musicOn = !state.musicOn;
  if (state.musicOn) { bgm.volume = 0.5; bgm.play().catch(()=>{}); toast('Music ON'); }
  else { bgm.pause(); toast('Music OFF'); }
}
function toggleSfx(){
  state.sfxOn = !state.sfxOn;
  toast(state.sfxOn ? 'Sound effects ON' : 'Sound effects OFF');
  if (state.sfxOn) playSfx('click');
}

/* ---------- Professor dialogue ---------- */
const PROF_LINES = [
  'Hello, Ken!',
  '',
  'Welcome to a very special adventure.',
  '',
  'Today marks a wonderful milestone: one whole year of memories, laughter, adventures, and love.',
  '',
  'Your mission is simple...',
  '',
  'Explore our journey, discover our memories, and collect all eight anniversary badges.',
  '',
  'Are you ready?'
];
function runProfessor(){
  const el = $('prof-dialogue');
  typeText(el, PROF_LINES.join('\n'));
}

/* ---------- Wire everything ---------- */
function bindButtons(){
  const go = (id) => () => { pixelFlash(); playSfx('click'); showScreen(id); };

  $('btn-newgame').addEventListener('click', () => {
    pixelFlash(); playSfx('click'); runProfessor(); showScreen('screen-professor');
  });
  $('btn-continue').addEventListener('click', () => {
    pixelFlash(); playSfx('click'); buildMap(); showScreen('screen-map');
  });
  $('btn-about').addEventListener('click', go('screen-about'));
  $('btn-about-back').addEventListener('click', go('screen-opening'));
  $('btn-lets-begin').addEventListener('click', () => {
    pixelFlash(); playSfx('badge'); buildMap(); showScreen('screen-map');
  });
  $('btn-map-back').addEventListener('click', go('screen-map'));
  $('btn-dex-back').addEventListener('click', go('screen-map'));
  $('btn-trainers-back').addEventListener('click', go('screen-map'));
  $('btn-badges-back').addEventListener('click', go('screen-map'));
  $('btn-whos-back').addEventListener('click', go('screen-map'));
  $('btn-quiz-back').addEventListener('click', go('screen-map'));
  $('btn-final-back').addEventListener('click', go('screen-map'));

  // Logo click returns to map
  $('logo').addEventListener('click', () => { buildMap(); showScreen('screen-map'); });

  // Map nav buttons (dex, trainers, badges, whos, quiz, final)
  const nav = $('map-nav');
  const entries = [
    ['OUR MEMORY DEX', 'screen-dex', buildDex],
    ['TRAINER PROFILES', 'screen-trainers', buildTrainers],
    ['EIGHT BADGES', 'screen-badges', buildBadges],
    ["WHO'S THAT POKÉMON", 'screen-whos', setupWhos],
    ['LOVE QUEST', 'screen-quiz', () => { resetQuiz(); }],
    ['INDIGO PLATEAU (FINAL)', 'screen-final', runHall]
  ];
  entries.forEach(([label, id, fn]) => {
    const b = document.createElement('button');
    b.className = 'menu-btn'; b.textContent = label;
    b.style.fontSize = '10px'; b.style.padding = '6px 10px';
    b.addEventListener('click', () => { pixelFlash(); playSfx('click'); fn(); showScreen(id); });
    nav.appendChild(b);
  });

  $('btn-quiz-letter').addEventListener('click', () => { pixelFlash(); playSfx('click'); openEnvelope(); });
  $('btn-quiz-restart').addEventListener('click', resetQuiz);
  $('btn-music').addEventListener('click', toggleMusic);
  $('btn-sfx').addEventListener('click', toggleSfx);
  $('lightbox-close').addEventListener('click', closeLightbox);
  $('lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLightbox(); });
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // keep everything functional, just without motion
  }
}

/* ---------- Reset game option (exposed via logo long-press + console) ---------- */
window.__pkmnReset = resetProgress;

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', () => {
  function boot(fn){ try{ if(typeof fn==='function') fn(); }catch(e){ console.error('boot err:', e); } }
  loadProgress();
  boot(bindButtons);
  boot(setupFinal);
  boot(setupEasterEggs);
  boot(()=>spawnHearts('opening-hearts',6));
  boot(buildMap); boot(buildDex); boot(buildTrainers); boot(buildBadges); boot(setupWhos); boot(resetQuiz); boot(runHall);
  window.addEventListener('error', e => console.error('window error:', e.message));

  // Music starts only after first user interaction (autoplay policy)
  const firstPlay = () => {
    if (!state.musicOn) { state.musicOn = true; bgm.volume = 0.5; bgm.play().catch(()=>{}); }
    document.body.removeEventListener('click', firstPlay);
  };
  document.body.addEventListener('click', firstPlay);
});
