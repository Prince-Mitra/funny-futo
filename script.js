'use strict';
const $ = s => document.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rand = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];

/* ---------- timers: one set, cleared on every page change ---------- */
const timers = new Set();
function later(fn, ms) {
  const id = setTimeout(() => { timers.delete(id); fn(); }, ms);
  timers.add(id);
  return id;
}
function cancel(id) { clearTimeout(id); timers.delete(id); }
function clearTimers() { timers.forEach(clearTimeout); timers.clear(); }

/* ---------- YOUR PHOTOS: put the files in the "images" folder ----------
   Change a file name here if yours is different (capital letters matter).
   If a file is missing, the cartoon drawing is shown instead. */
const PHOTOS = {
  futo:      'images/futo.jpg',
  priyoshi:  'images/priyoshi.jpg',
  rick:      'images/rick.jpg',
  trio:      'images/trio.jpg',
  childhood: 'images/childhood.jpg',
  chintu:    'images/chintu.jpg',
  dance:     'images/dance.jpg'
};
function usePhoto(box, name) {
  const img = new Image();
  img.alt = name;
  img.onload = () => box.replaceChildren(img);
  img.src = PHOTOS[name];
}

/* ---------- illustrations (original SVG, same three characters everywhere) ---------- */
const LOOK = {
  futo:     { shirt:'#FFCB70', skin:'#d99a6c', hair:'#1d1420' },
  priyoshi: { shirt:'#FF75AD', skin:'#eab08a', hair:'#2a1620' },
  rick:     { shirt:'#62B7FF', skin:'#e2a67c', hair:'#3a2318' }
};
function person(who, x, y, s = 1, dance = 0) {
  const c = LOOK[who], h = c.hair;
  const back = who === 'priyoshi' ? `<path d="M-36 -112q-4-42 36-42t36 42l8 62q-44 20-88 0z" fill="${h}"/>` : '';
  const front = {
    futo: `<path d="M-33 -112q-4-34 18-36l5-12 8 10 10-12 5 13q24 6 20 37q-14-20-33-18t-33 18z" fill="${h}"/>`,
    priyoshi: `<path d="M-32 -108q0-40 32-40t32 40q-22-4-34-24q-8 18-30 24z" fill="${h}"/><g fill="#fff"><circle cx="24" cy="-136" r="6"/><circle cx="33" cy="-130" r="6"/><circle cx="24" cy="-126" r="6"/></g><circle cx="27" cy="-131" r="4" fill="#FFCB70"/>`,
    rick: `<path d="M-33 -110q-6-42 36-42q34 2 30 42q-6-22-20-24q-18 14-46 24z" fill="${h}"/>`
  }[who];
  const arms = dance
    ? `<path d="M-24 -62L${-54} ${dance > 0 ? -104 : -34}M24 -62L54 ${dance > 0 ? -34 : -104}"/>`
    : `<path d="M-26 -62L-42 -18M26 -62L42 -18"/>`;
  const body = who === 'priyoshi' ? 'M-24 -74h48l22 90h-92z' : 'M-32 -74h64l6 72h-76z';
  const legs = dance
    ? `<path d="M-14 -2L${dance > 0 ? -34 : -16} 56M14 -2L${dance > 0 ? 16 : 36} 52"/>`
    : `<path d="M-14 -2V56M14 -2V56"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">${back}
    <g stroke="#34264a" stroke-width="15" stroke-linecap="round" fill="none">${legs}</g>
    <g stroke="${c.skin}" stroke-width="12" stroke-linecap="round" fill="none">${arms}</g>
    <path d="${body}" fill="${c.shirt}" stroke="${c.shirt}" stroke-width="10" stroke-linejoin="round"/>
    <circle cy="-108" r="32" fill="${c.skin}"/>${front}
    <g fill="#24161c"><circle cx="-11" cy="-108" r="4"/><circle cx="11" cy="-108" r="4"/></g>
    <g fill="#ff6f91" opacity=".45"><circle cx="-19" cy="-97" r="6"/><circle cx="19" cy="-97" r="6"/></g>
    <path d="M-10 -95q10 10 20 0" stroke="#7a2f3d" stroke-width="3" fill="none" stroke-linecap="round"/></g>`;
}
const heart = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 8C-14-6-4-18 0-8C4-18 14-6 0 8Z" fill="${c}"/>`;
const svg = (label, w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`;
const sky = (top, bottom, id) => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="400" height="300" fill="url(#${id})"/>`;
const hearts = () => heart(60,60,1.4,'#FF75AD') + heart(200,38,2,'#FF75AD') + heart(345,66,1.4,'#62B7FF') + heart(130,44,.8,'#FFCB70') + heart(280,36,.9,'#62B7FF');

const ART = {
  trio: () => svg('Futo, Priyoshi and Rick together', 400, 300,
    sky('#3b2163','#c9608f','g1') + '<circle cx="200" cy="150" r="100" fill="#FFD6A0" opacity=".35"/><ellipse cx="200" cy="310" rx="260" ry="60" fill="#2c5a4c"/>' +
    hearts() + person('priyoshi',92,232) + person('rick',308,232) + person('futo',200,228,1.12)),
  childhood: () => svg('A little boy and girl meeting at a village polio camp', 400, 300,
    sky('#f7a36b','#ffd9a0','g2') + '<circle cx="336" cy="58" r="30" fill="#fff3c4"/>' +
    '<rect y="220" width="400" height="80" fill="#6c9a54"/><path d="M14 130h96v92H14z" fill="#b8734a"/><path d="M4 134l58-48 58 48z" fill="#7a3f33"/><path d="M45 222v-46h28v46" fill="#4d2a24"/>' +
    '<path d="M378 222V110" stroke="#6b432c" stroke-width="12"/><circle cx="372" cy="110" r="38" fill="#3f7a4a"/>' +
    '<rect x="122" y="46" width="170" height="40" rx="8" fill="#fff"/><text x="207" y="73" text-anchor="middle" font-size="19" font-weight="700" fill="#c2264f">পোলিও টিকা কেন্দ্র</text>' +
    person('futo',160,248,.68) + person('priyoshi',250,248,.68) + heart(205,140,1.6,'#e8356f')),
  chintu: () => svg('Rick calling out at Chintu shop', 400, 300,
    sky('#27335f','#7a5a9a','g3') + '<rect y="240" width="400" height="60" fill="#3a2c44"/><rect x="190" y="90" width="190" height="156" fill="#8a5a44"/><path d="M178 92h214l-14-34H192z" fill="#FF75AD"/><rect x="210" y="128" width="150" height="66" fill="#2b1b25"/><g fill="#FFCB70"><circle cx="236" cy="178" r="13"/><circle cx="268" cy="178" r="13"/><rect x="292" y="150" width="20" height="44" rx="6"/><rect x="322" y="158" width="22" height="36" rx="6"/></g><text x="285" y="118" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">চিন্টুর দোকান</text>' +
    person('rick',105,232,1,1) + '<rect x="12" y="20" width="220" height="42" rx="21" fill="#fff"/><text x="122" y="47" text-anchor="middle" font-size="16" font-weight="700" fill="#1565b0">FUTO, DOKANE ASO!</text>'),
  portrait: who => svg(who + ' portrait', 240, 260,
    `<rect width="240" height="260" fill="#25182F"/><circle cx="120" cy="118" r="100" fill="${LOOK[who].shirt}" opacity=".25"/><circle cx="120" cy="118" r="72" fill="${LOOK[who].shirt}" opacity=".25"/>` +
    person(who,120,245,1.4)),
  dance: () => svg('The three friends dancing on a village festival stage', 400, 300,
    sky('#1c1140','#6a2a70','g4') + '<path d="M0 30q100 44 200 6t200 0" stroke="#fff" fill="none" opacity=".5"/>' +
    [20,60,100,140,180,220,260,300,340,380].map((x, i) => `<path d="M${x-10} ${i%2?52:42}h20l-10 22z" fill="${['#FF75AD','#FFCB70','#62B7FF','#69E6B0'][i%4]}"/>`).join('') +
    '<path d="M70 0L10 250h120zM330 0L270 250h120z" fill="#fff" opacity=".08"/><rect y="238" width="400" height="62" fill="#7c3f2c"/><rect y="238" width="400" height="10" fill="#FFCB70"/>' +
    person('priyoshi',90,222,.95,1) + person('rick',310,222,.95,-1) + person('futo',200,216,1.05,1) +
    '<g fill="#FFD6A0" font-size="28"><text x="40" y="115">♪</text><text x="255" y="100">♫</text><text x="360" y="130">♪</text></g>')
};

/* ---------- audio: everything is synthesised, no sound files needed ---------- */
let ac, sfxBus, musicBus, musicTimer = null, muted = false;

/* ---------- YOUR MUSIC AND SOUNDS: put the files in the "sounds" folder ----------
   If a file is missing, the built-in sound is used instead. */
const SOUNDS = {
  music:      'sounds/romantic-music.mp3',
  boing:      'sounds/boing.mp3',
  pop:        'sounds/pop.mp3',
  swoosh:     'sounds/swoosh.mp3',
  oops:       'sounds/oops.mp3',
  transition: 'sounds/transition.mp3',
  success:    'sounds/success.mp3'
};
const FILES = {};
for (const name in SOUNDS) {
  const a = new Audio();
  a.preload = 'auto';
  a.onerror = () => a.broken = true;
  a.src = SOUNDS[name];
  FILES[name] = a;
}
FILES.music.loop = true;
let fadeTimers = [];

/* phones only allow sound after a tap, so prepare every effect on the first one */
function unlockSounds() {
  for (const name in FILES) {
    const a = FILES[name];
    if (name === 'music' || a.broken || a.wanted) continue;
    a.muted = true;
    a.play().then(() => {
      if (!a.wanted) { a.pause(); a.currentTime = 0; }
      a.muted = muted;
    }).catch(() => a.muted = muted);
  }
}
document.addEventListener('click', unlockSounds, { once: true, capture: true });
function audio() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  if (!ac) {
    ac = new AC();
    sfxBus = ac.createGain(); sfxBus.connect(ac.destination);
    sfxBus.gain.value = muted ? 0 : 1;
  }
  if (ac.state === 'suspended') ac.resume();
  return true;
}
function tone(freq, at, dur, vol = .15, type = 'sine', to = 0, bus = sfxBus) {
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + Math.min(.05, dur / 3));
  g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g); g.connect(bus);
  o.start(t); o.stop(t + dur + .05);
}
const SFX = {
  boing: () => { tone(180,0,.18,.2,'triangle',520); tone(520,.16,.2,.15,'triangle',240); },
  pop: () => tone(700,0,.09,.22,'sine',160),
  swoosh: () => tone(1200,0,.25,.08,'sawtooth',200),
  oops: () => { tone(420,0,.18,.12,'square',380); tone(300,.2,.3,.12,'square',220); },
  transition: () => [392,523,659,784].forEach((f, i) => tone(f, i*.12, .4)),
  success: () => [523,659,784,1047,1319].forEach((f, i) => tone(f, i*.11, .8, .18, 'triangle'))
};
function play(name) {
  const synth = () => { if (audio()) SFX[name](); };
  const a = FILES[name];
  if (a.broken) return synth();
  a.wanted = true;
  a.muted = muted;
  a.currentTime = 0;
  a.play().catch(e => { if (e.name !== 'AbortError') synth(); });
}

function startMusic(delay = 0) {
  stopMusic();
  const m = FILES.music;
  if (m.broken) return synthMusic(delay);
  m.muted = true;                       // start during the tap, stay silent until the chime ends
  m.currentTime = 0;
  m.play().catch(e => { if (e.name !== 'AbortError') synthMusic(delay); });
  fadeTimers.push(setTimeout(() => {
    m.currentTime = 0; m.volume = 0; m.muted = muted;
    for (let i = 1; i <= 20; i++) fadeTimers.push(setTimeout(() => m.volume = i / 20 * .8, i * 200));
  }, delay * 1000));
}
function synthMusic(delay = 0) {
  if (!audio()) return;
  musicBus = ac.createGain(); musicBus.connect(ac.destination);
  const t = ac.currentTime;
  musicBus.gain.setValueAtTime(.0001, t);
  if (!muted) musicBus.gain.exponentialRampToValueAtTime(1, t + delay + 4);
  const chords = [[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]];
  let bar = 0, first = delay;
  const playBar = () => {
    if (ac.state !== 'running') return;
    const c = chords[bar++ % 4];
    c.forEach(f => tone(f, first, 3.4, .035, 'sine', 0, musicBus));
    tone(c[0] / 2, first, 3.2, .06, 'sine', 0, musicBus);
    [0,1,2,1,2,0,2,1].forEach((n, i) => tone(c[n] * 2, first + i * .4, .8, .045, 'triangle', 0, musicBus));
    first = 0;
  };
  const loop = () => { playBar(); musicTimer = setTimeout(loop, (3.2 + first) * 1000); };
  playBar();
  musicTimer = setTimeout(loop, (3.2 + delay) * 1000);
}
function stopMusic() {
  fadeTimers.forEach(clearTimeout); fadeTimers = [];
  FILES.music.pause();
  clearTimeout(musicTimer); musicTimer = null;
  if (musicBus) { musicBus.disconnect(); musicBus = null; }
}
$('#muteBtn').onclick = () => {
  muted = !muted;
  $('#muteBtn').textContent = muted ? '🔇' : '🔊';
  $('#muteBtn').setAttribute('aria-label', muted ? 'Unmute sound' : 'Mute sound');
  Object.values(FILES).forEach(a => a.muted = muted);
  if (!audio()) return;
  sfxBus.gain.value = muted ? 0 : 1;
  if (musicBus) {
    musicBus.gain.cancelScheduledValues(ac.currentTime);
    musicBus.gain.setValueAtTime(muted ? 0 : 1, ac.currentTime);
  }
};
$('#replayMusicBtn').onclick = () => startMusic();
document.addEventListener('visibilitychange', () => {
  const m = FILES.music;
  if (document.hidden) { m.resume = !m.paused; m.pause(); }
  else if (m.resume) m.play().catch(() => {});
  if (ac) document.hidden ? ac.suspend() : ac.resume();
});

/* ---------- story content ---------- */
const L = (cls, html, c) => ({ cls, html, c });
const P = t => L('text', t);
const H = (t, c) => L('high zoom', t, c);
const B = (t, c) => L('big zoom', t, c);
const T = t => L('title', t);
const A = (photo, art, extra = '', c) => ({ photo, art, extra, c });
const F = '#FFCB70', PK = '#FF75AD', BL = '#62B7FF';
const hero = (who, name, sub, c) => [
  A(who, () => ART.portrait(who), 'portrait', c), L('name zoom', name, c), L('sub', sub)];

const STORY = [
  { next:'START THE STORY ❤️', lines:[
    L('main zoom','BAGMARA R POLAPAIN ❤️'), T('THE UNTOLD LOVE STORY'), H('FUTO × PRIYOSHI × RICK'),
    P('A story of childhood love, sweet memories and unexpected feelings.'), A('trio', ART.trio) ]},
  { lines:[
    T('Some Stories Begin in Childhood ❤️'), A('childhood', ART.childhood),
    P('কিছু ভালোবাসা শুরু হয় Facebook-এর Friend Request দিয়ে, কিছু শুরু হয় Instagram-এর Like দিয়ে।'),
    P('কিন্তু Futo আর Priyoshi-র গল্পটা একটু অন্যরকম!'),
    P('তাদের প্রথম দেখা হয়েছিল ছোটবেলায়, পোলিও খেতে গিয়ে।'),
    P('সেদিন দুজনেই এসেছিল দু-ফোঁটা পোলিও খেতে।'),
    P('কিন্তু কে জানত, সেই দিন থেকেই দুজনের মনের মধ্যে জন্ম নেবে এক মিষ্টি অনুভূতি!'),
    P('একটু দেখা, একটু হাসি, আর সেখান থেকেই শুরু হয়েছিল তাদের প্রথম প্রেমের গল্প।'),
    H('দু-ফোঁটা পোলিও, আর এক জীবনের মিষ্টি স্মৃতি! 😂❤️') ]},
  { lines:[
    T('Meet Futo'), ...hero('futo','FUTO 😎','THE MAIN HERO',F),
    P('এই গল্পের কেন্দ্রবিন্দু আমাদের Futo।'),
    P('বাইরে সাধারণ, কিন্তু মনের মধ্যে চলছে একেবারে সিনেমা!'),
    P('Priyoshi-র সঙ্গে ছোটবেলার স্মৃতি আর Rick-এর সঙ্গে প্রতিদিনের মিষ্টি মুহূর্ত—দুটোই তার কাছে বিশেষ।'),
    P('Futo-র মনটা যেন একটা রহস্যময় গল্পের বই!'),
    H('THE MAIN HERO — FUTO 😎',F) ]},
  { lines:[
    T('Meet Priyoshi'), ...hero('priyoshi','PRIYOSHI ❤️','THE CHILDHOOD FIRST LOVE',PK),
    P('ছোটবেলার সেই পোলিও খাওয়ার দিন।'),
    P('সেখানেই প্রথম দেখা, আর সেখান থেকেই Futo-র মনে Priyoshi-র জন্য প্রথম ভালোবাসার শুরু।'),
    P('সময় চলে গেছে, কিন্তু প্রথম ভালোবাসার সেই স্মৃতি আজও আলাদা।'),
    P('Futo হয়তো আজও ভাবে—'),
    B('"সেদিন পোলিও খেতে গিয়েছিলাম, কিন্তু হৃদয়টা যে দিয়ে এলাম, সেটা বুঝতেই পারিনি!" 😂',PK),
    H('PRIYOSHI — THE FIRST LOVE ❤️',PK) ]},
  { lines:[
    T('The Entry of Rick'), ...hero('rick','RICK 💙','THE SWEETEST CALLER',BL),
    P('এবার গল্পে আসে Rick!'),
    P('Futo আর Rick একসঙ্গে টিউশনে পড়তে যেত।'),
    P('Rick প্রায়ই Futo-কে টিউশনে যাওয়ার জন্য ডাকতে আসত।'),
    P('Rick-এর ডাকটা ছিল এমন—'),
    B('"এই FUTO, চল! TUTION যেতে হবে!"',BL), L('who','— Rick 💙'),
    P('আবার Chintu-র দোকানে গিয়ে Rick যখন বলত—'),
    A('chintu', ART.chintu,'',BL),
    B('"FUTO, DOKANE ASO!"',BL), L('who','— Rick, The Legendary Caller 😂'),
    P('এই ডাকের মধ্যেই ছিল একটা আলাদা মিষ্টতা।'),
    P('Futo-র শুনতে ভীষণ ভালো লাগত Rick-এর এই ডাক।'),
    P('অন্য কেউ ডাকলে হয়তো Futo বলত, "পরে আসছি!"'),
    P('কিন্তু Rick ডাকলে মনের মধ্যে যেন আলাদা Notification বাজত!'),
    B('TING TING! RICK IS CALLING! 🔔😂',F),
    P('কখন যে Rick-এর এই ছোট ছোট মুহূর্ত Futo-র মনের এতটা কাছের হয়ে উঠেছিল, সেটা হয়তো Futo নিজেও বুঝতে পারেনি।'),
    H('RICK — THE SWEETEST CALLER 💙',BL) ]},
  { lines:[
    T('Three Hearts, Different Feelings'), A('trio', ART.trio),
    P('একদিকে Priyoshi, ছোটবেলার প্রথম ভালোবাসা।'),
    P('অন্যদিকে Rick, যার প্রতিদিনের ডাক Futo-র মুখে হাসি এনে দিত।'),
    P('আর মাঝখানে Futo!'),
    P('তিনজনের গল্পটা একটু অন্যরকম।'),
    P('তবে এখানে কোনো প্রতিযোগিতা নেই, কাউকে হারানোর গল্প নেই।'),
    B("Priyoshi-র জায়গা আলাদা। Rick-এর জায়গাও আলাদা। ❤️"),
    P('কিছু অনুভূতি আলাদা হয়, কিন্তু সেগুলোও সমান সুন্দর হতে পারে।') ]},
  { next:"LET'S FIND OUT! 🎮", dramatic:true, lines:[
    L('main zoom','BUT NOW THE BIG QUESTION... 🤔'), H('WHO WOULD FUTO CHOOSE?',F),
    B('Priyoshi or Rick?',PK), P('Or is there a twist waiting for everyone?') ]}
];

const FINAL = [
  L('main zoom','🎉 CONGRATULATIONS! 🎉'), H('YOU DID IT!','#69E6B0'), T("FUTO'S STORY IS COMPLETE!"),
  H('PRIYOSHI + RICK + FUTO ❤️',PK), L('sub','THREE HEARTS. ONE STORY.'), A('trio', ART.trio),
  T('PRIYOSHI, THE FIRST LOVE ❤️'),
  P('Futo-র জীবনে Priyoshi এসেছে ছোটবেলার প্রথম ভালোবাসা হয়ে।'),
  P('পোলিও খেতে গিয়ে সেই প্রথম দেখা আজও তাদের গল্পের সবচেয়ে মিষ্টি স্মৃতি।'),
  T('RICK, THE SWEETEST CALL 💙'),
  P('Rick-এর সেই টিউশনে যাওয়ার ডাক, Chintu-র দোকানে গিয়ে "Futo, dokane aso!" বলা—এই ছোট ছোট মুহূর্তগুলো Futo-র কাছে ভীষণ মিষ্টি।'),
  P('Rick হয়তো জানতেও পারেনি, তার সাধারণ ডাক কারও কাছে কতটা বিশেষ হয়ে উঠেছিল।'),
  T("FUTO'S HEART 😎"),
  P('Futo-র মনে Priyoshi-র জন্য ছোটবেলার ভালোবাসা, আর Rick-এর জন্য অন্যরকম গভীর টান ও মায়া।'),
  P('দুজনের সম্পর্ক আলাদা, কিন্তু দুজনেই তার কাছে বিশেষ।'),
  B('Priyoshi-র জায়গা আলাদা। Rick-এর জায়গাও আলাদা। ❤️'),
  T('LOVE HAS NO COMPETITION 🌈'),
  P('এটা ঘরওয়ালি বনাম বাইরেওয়ালি গল্প নয়।'),
  P('এটা কাউকে জেতানো বা কাউকে হারানোর গল্পও নয়।'),
  P('ভালোবাসা শুধু ছেলে আর মেয়ের পরিচয়ে আটকে থাকে না।'),
  P('LGBTQ+ মানুষদের ভালোবাসা এবং সম্মানও সমান গুরুত্বপূর্ণ।'),
  P('ভালোবাসার আসল ভিত্তি হলো:'),
  L('pillars zoom','<b>Respect.</b><b>Trust.</b><b>Consent.</b><b>Understanding.</b>'),
  B('ভালোবাসার কোনো একটাই নিয়ম নেই। ❤️',PK),
  T('THE MOST AWAITED TRIO DANCE! 😂💃'), A('dance', ART.dance),
  P('আর সবশেষে আমাদের একটা ছোট্ট আশা!'),
  P('আমরা আশা করি, সামনের কোনো পাড়ার অনুষ্ঠানে Rick, Futo আর Priyoshi-র সেই বহু প্রতীক্ষিত TRIO DANCE দেখতে পারব!'),
  P('ভাবুন তো একবার!'),
  P('DJ বাজছে, দর্শকরা হাততালি দিচ্ছে, আর মঞ্চে আমাদের তিনজনের দুর্দান্ত পারফরম্যান্স!'),
  P('Futo মাঝখানে, Priyoshi একদিকে, Rick অন্যদিকে!'),
  P('তবে একটা অনুরোধ...'),
  B('Dance Step যেন ঠিক থাকে!',F),
  B('নাহলে Love Story থেকে সরাসরি Comedy Show হয়ে যাবে! 😂😂',F),
  L('main zoom','THREE HEARTS.<br>ONE STORY. ❤️'), A('trio', ART.trio),
  H('FUTO + PRIYOSHI + RICK'), T('BAGMARA R POLAPAIN'),
  B('"কিছু গল্প সবার মতো হয় না। আর সেই আলাদা হওয়াটাই গল্পটাকে সুন্দর করে তোলে।" ❤️'),
  L('sub fadeout','WITH LOVE, BAGMARA R POLAPAIN')
];

/* ---------- line by line reveal (tap the screen to go faster) ---------- */
let reveal = null;
function revealLines(box, scroller, lines, done, onLine) {
  let i = 0, timer;
  const step = () => {
    cancel(timer);
    if (i >= lines.length) { reveal = null; done(); return; }
    const d = lines[i++];
    const el = document.createElement(d.art ? 'div' : /title|name/.test(d.cls) ? 'h2' : /main/.test(d.cls) ? 'h1' : /sub/.test(d.cls) ? 'h3' : /pillars/.test(d.cls) ? 'div' : 'p');
    el.className = 'line ' + (d.art ? 'art zoom ' + d.extra : d.cls);
    el.innerHTML = d.art ? d.art() : d.html;
    if (d.art) usePhoto(el, d.photo);
    if (d.c) el.style.setProperty('--c', d.c);
    box.appendChild(el);
    void el.offsetWidth;
    el.classList.add('show');
    if (i > 1) {
      const over = el.getBoundingClientRect().bottom - scroller.getBoundingClientRect().bottom + 24;
      if (over > 0) scroller.scrollBy({ top: over, behavior: reduced ? 'auto' : 'smooth' });
    }
    if (ac && d.html && d.html.startsWith('TING')) play('pop');
    if (onLine) onLine(i);
    const wait = d.art ? 1900 : Math.min(2800, 800 + d.html.length * 22);
    timer = later(step, reduced ? wait * .6 : wait);
  };
  reveal = step;
  step();
}
['#storyScroll', '#finalScroll'].forEach(s => {
  let y = 0;
  $(s).addEventListener('pointerdown', e => y = e.clientY);
  $(s).addEventListener('pointerup', e => {
    if (reveal && Math.abs(e.clientY - y) < 8 && !e.target.closest('button')) reveal();
  });
});
document.addEventListener('keydown', e => {
  if (reveal && e.key === 'ArrowDown') reveal();
});

/* ---------- pages ---------- */
function showPage(id) {
  clearTimers(); reveal = null;
  stopGame();
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === id));
}
let scene = 0;
function showScene(n) {
  clearTimers();
  scene = n;
  const data = STORY[n], next = $('#nextBtn'), box = $('#storyContent'), scroller = $('#storyScroll');
  next.hidden = true;
  box.innerHTML = '';
  const wrap = document.createElement('div');
  wrap.className = 'scene' + (data.dramatic ? ' dramatic' : '');
  box.appendChild(wrap);
  scroller.scrollTop = 0;
  const progress = f => {
    const v = Math.round((n + f) / STORY.length * 100);
    $('#progressFill').style.width = v + '%';
    $('.progress').setAttribute('aria-valuenow', v);
  };
  progress(0);
  revealLines(wrap, scroller, data.lines, () => {
    next.textContent = data.next || 'Next ➜';
    next.hidden = false;
  }, i => progress(i / data.lines.length));
  if (n === 0) { next.textContent = data.next; next.hidden = false; }
}
$('#nextBtn').onclick = () => {
  audio(); play('pop');
  scene < STORY.length - 1 ? showScene(scene + 1) : startGame();
};
$('#skipBtn').onclick = () => { audio(); startGame(); };

/* ---------- game ---------- */
const arena = $('#arena');
let game = null;
const TOASTS = [
  'Oops! Priyoshi পালিয়ে গেল! 😂', 'Rick is too fast! 💨', 'আরে Futo-র মন ধরতে এত কষ্ট কেন?',
  'Nice try! But you missed! 😂', 'Rick is calling... Futo, dokane aso!'];
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg; t.classList.add('show');
  cancel(toastTimer);
  toastTimer = later(() => t.classList.remove('show'), 1600);
}
function stopGame() {
  if (game) {
    cancelAnimationFrame(game.raf);
    game.abort.abort();
    game = null;
  }
  arena.querySelectorAll('.runner,.final-btn,.float').forEach(e => e.remove());
  $('#twist').hidden = true;
  $('#toast').classList.remove('show');
}
function startGame() {
  showPage('gamePage');
  $('#roundTitle').textContent = 'WHO WOULD YOU THINK FUTO WOULD CHOOSE? 🤔';
  const clock = $('#timer');
  clock.hidden = false; clock.textContent = '30'; clock.classList.remove('low');

  const g = game = { abort: new AbortController(), raf: 0, lastSound: 0, lastToast: 0 };
  const signal = g.abort.signal;
  const speed = reduced ? 40 : 150;
  const runners = [['p','PRIYOSHI ❤️'], ['r','RICK 💙']].map(([cls, label], i) => {
    const el = document.createElement('button');
    el.type = 'button'; el.className = 'runner ' + cls; el.textContent = label;
    arena.appendChild(el);
    const a = rand(0, Math.PI * 2);
    const r = { el, w: el.offsetWidth, h: el.offsetHeight, x: 0, y: 0, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed };
    r.x = (arena.clientWidth - r.w) / 2;
    r.y = (arena.clientHeight - r.h) * (i ? .75 : .25);
    el.addEventListener('click', e => { e.preventDefault(); scare(r); }, { signal });
    return r;
  });
  const maxX = r => Math.max(0, arena.clientWidth - r.w);
  const maxY = r => Math.max(0, arena.clientHeight - r.h);
  const draw = r => r.el.style.transform = `translate(${r.x}px,${r.y}px)`;
  runners.forEach(draw);

  function jump(r, px, py) {
    let best, score = -1;
    const other = runners.find(o => o !== r);
    for (let k = 0; k < 14; k++) {
      const x = rand(0, maxX(r)), y = rand(0, maxY(r));
      const s = Math.min(Math.hypot(x + r.w/2 - px, y + r.h/2 - py),
                         Math.hypot(x - other.x, y - other.y) * 1.5);
      if (s > score) { score = s; best = { x, y }; }
    }
    Object.assign(r, best);
    const a = Math.atan2(r.y + r.h/2 - py, r.x + r.w/2 - px);
    r.vx = Math.cos(a) * speed; r.vy = Math.sin(a) * speed;
    draw(r);
  }
  function scare(r, px = r.x + r.w/2, py = r.y + r.h/2) {
    jump(r, px, py);
    const now = performance.now();
    if (now - g.lastSound > 250) { g.lastSound = now; play(pick(['boing','pop','swoosh','oops'])); }
    if (now - g.lastToast > 1100) { g.lastToast = now; toast(pick(TOASTS)); }
  }
  function near(cx, cy, pad) {
    const box = arena.getBoundingClientRect();
    const px = cx - box.left, py = cy - box.top;
    runners.forEach(r => {
      const dx = Math.max(r.x - px, 0, px - r.x - r.w);
      const dy = Math.max(r.y - py, 0, py - r.y - r.h);
      if (Math.hypot(dx, dy) < pad) scare(r, px, py);
    });
  }
  arena.addEventListener('pointermove', e => near(e.clientX, e.clientY, 55), { signal });
  arena.addEventListener('pointerdown', e => { e.preventDefault(); near(e.clientX, e.clientY, 80); }, { signal });
  arena.addEventListener('touchmove', e => {
    e.preventDefault();
    near(e.touches[0].clientX, e.touches[0].clientY, 70);
  }, { signal, passive: false });

  const end = performance.now() + 30000;
  let last = performance.now(), shown = 30;
  function frame(now) {
    if (game !== g) return;
    const left = Math.max(0, Math.ceil((end - now) / 1000));
    if (left !== shown) {
      shown = left; clock.textContent = left;
      clock.classList.toggle('low', left <= 5);
    }
    if (now >= end) return twist();
    const dt = Math.min(.04, (now - last) / 1000); last = now;
    runners.forEach(r => {
      r.x += r.vx * dt; r.y += r.vy * dt;
      if (r.x <= 0 || r.x >= maxX(r)) r.vx = r.x <= 0 ? Math.abs(r.vx) : -Math.abs(r.vx);
      if (r.y <= 0 || r.y >= maxY(r)) r.vy = r.y <= 0 ? Math.abs(r.vy) : -Math.abs(r.vy);
      r.x = Math.min(maxX(r), Math.max(0, r.x));
      r.y = Math.min(maxY(r), Math.max(0, r.y));
      draw(r);
    });
    g.raf = requestAnimationFrame(frame);
  }
  g.raf = requestAnimationFrame(frame);
}
function twist() {
  stopGame();
  $('#timer').hidden = true;
  $('#roundTitle').textContent = '';
  $('#twist').hidden = false;
  play('transition');
  later(finalRound, 3200);
}
function finalRound() {
  $('#twist').hidden = true;
  $('#roundTitle').innerHTML = 'FINAL ROUND ❤️<br>ONE LAST CHOICE!';
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'final-btn'; b.textContent = 'RICK + PRIYOSHI ❤️';
  arena.appendChild(b);
  [[12,14,'💗'], [80,18,'💙'], [18,76,'💙'], [76,80,'💗'], [48,8,'💛']].forEach(([x, y, h], i) => {
    const s = document.createElement('span');
    s.className = 'float'; s.textContent = h;
    s.style.cssText = `left:${x}%;top:${y}%;animation-delay:${i * .4}s`;
    arena.appendChild(s);
  });
  b.addEventListener('click', () => {
    b.disabled = true;               // only one success event
    showFinal();
  }, { once: true });
}

/* ---------- final page ---------- */
function showFinal() {
  showPage('finalPage');
  play('success');
  startMusic(1.3);
  $('#replayMusicBtn').hidden = false;
  const box = $('#finalContent'), scroller = $('#finalScroll');
  box.innerHTML = ''; scroller.scrollTop = 0;
  celebrate();
  revealLines(box, scroller, FINAL, () => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'btn'; b.textContent = 'REPLAY STORY 🔁';
    b.onclick = replay;
    box.appendChild(b);
    scroller.scrollBy({ top: 200, behavior: 'smooth' });
    celebrate();
  });
}
function replay() {
  stopMusic(); stopFx();
  $('#replayMusicBtn').hidden = true;
  $('#finalContent').innerHTML = '';
  showPage('storyPage');
  showScene(0);
}

/* ---------- confetti and fireworks (loop stops when nothing is left) ---------- */
const canvas = $('#fx'), ctx = canvas.getContext('2d');
const COLORS = [F, PK, BL, '#FFD6A0', '#69E6B0', '#ffffff'];
let bits = [], fxRaf = 0, fxTimers = [];
function stopFx() {
  cancelAnimationFrame(fxRaf); fxRaf = 0; bits = [];
  fxTimers.forEach(clearTimeout); fxTimers = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}
function celebrate() {
  if (reduced) return;
  stopFx();
  const W = canvas.width = innerWidth, H = canvas.height = innerHeight;
  for (let i = 0; i < 120; i++)
    bits.push({ x: rand(0, W), y: rand(-H, 0), vx: rand(-30, 30), vy: rand(90, 210), g: 0, life: 9, s: rand(5, 10), c: pick(COLORS) });
  for (let n = 0; n < 6; n++) fxTimers.push(setTimeout(() => {
    const x = rand(W * .2, W * .8), y = rand(H * .15, H * .45), c = pick(COLORS);
    for (let i = 0; i < 45; i++) {
      const a = i / 45 * Math.PI * 2, v = rand(60, 190);
      bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 120, life: 1.5, s: 4, c });
    }
    if (!fxRaf) run();
  }, 500 + n * 900));
  run();
}
function run() {
  let last = performance.now();
  const step = now => {
    const dt = Math.min(.04, (now - last) / 1000); last = now;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    bits = bits.filter(b => (b.life -= dt) > 0 && b.y < canvas.height + 20);
    bits.forEach(b => {
      b.vy += b.g * dt; b.x += b.vx * dt; b.y += b.vy * dt;
      ctx.globalAlpha = Math.min(1, b.life);
      ctx.fillStyle = b.c;
      ctx.fillRect(b.x, b.y, b.s, b.s * .65);
    });
    fxRaf = bits.length ? requestAnimationFrame(step) : 0;
  };
  fxRaf = requestAnimationFrame(step);
}

/* ---------- start ---------- */
for (let i = 0; i < 18; i++) {
  const s = document.createElement('span');
  s.textContent = pick(['💗','💙','✨','💛','•']);
  s.style.cssText = `left:${rand(0,100)}%;font-size:${rand(10,22)}px;animation-duration:${rand(9,19)}s;animation-delay:${-rand(0,19)}s`;
  $('#bg').appendChild(s);
}
showScene(0);
