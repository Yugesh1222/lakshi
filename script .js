// script.js
// Main logic for cinematic diary, 3D page-turning, navigation, special pages, and confession audio sync

// --- Diary Content (original wording, split by page) ---
const diaryPages = [
  {
    type: 'normal',
    title: 'The Beginning',
    content: `Lakshiii na en ipdi unnaku addict ananu therilaa.....🥺 en ipdila nadakuthunu kuda ennaku therilaa...😭 i wishhhh un 1st luv nana iruthurukalammm😩...unna nane 1st meet pannirukalam...unkudaa nane iruthurukalam lakshiima😩😭😫😔 but fate had another plann....🥹 nanum seri un thought la Iruka kudathu yosika kudathunu dhan nenapennn ana..........🥺 engaiyo adhu enna yosichi azha vekkura alavuku pannuthuu 😭 munnadila game veladuven ivagakuda appo ethuvum yosikamaten ana ipo apdi Iruka mudila 🥺 appo dhan ennake purijichu enake theriyama unna avlo luv panranu...reason illama azhaa varuthuu😭`
  },
  {
    type: 'normal',
    title: 'October 24',
    date: 'October 24',
    content: `1st la namba epdi call peasunom ellame adha yosichitu adhu ethuvum marakala apdiye nyabagama irukuu😫😔...en lyf laa nee kedapiyanu therilaa ana kedachaaa....🥹 unna hurt pannamaten or eppoyume happy ah vechipenu poi la sollamatennn.....🤎 but engaiyum unna vitu kudukamaten vitutum pogamatenn...🥺 naa already adhan pannitu iruken..and ik anaiku na adhu sonna aprm again ne seriya peasamataanu...🥺 appa dhan sonnaru adhukaga unnakullaye adha vechitu Iruka mudiyathulanu...😭 enu therila unna oru oru vaatiyum nerla pakka solli 1st tym pakka solli epdi excite aneno apdiye Iruku ennaku...`
  },
  {
    type: 'normal',
    title: 'My Last',
    content: `naa munnadiye solliruken nee dhan en last nu adhu unma dhan..🤎 Summa pechikula illaa....🥺 appo andha edathula itha na yosichi dhan sonna...summa blind ah kedaiyathuu... Nana poi approach panna oruthi nee mattum dhann..🥹 en past la avagala pannaaga vena sonna aprm avaga ennaku avagamela luv vara vechitaga...ana nee apdi illa nee ennaku spcl romba romba spcl....🤎`
  },
  {
    type: 'normal',
    title: 'November 4',
    date: 'November 4',
    content: `unnaku nyabagam irukanu ennaku therila starting la nee enkitta onnu sonna like seriya namba peasavenanu na solum bothu... nov 4 appo neeyum pathilala enna vitutu pogathanu....🥺 nee enkitta keta 1st thing adha😭😔`
  },
  {
    type: 'normal',
    title: 'The Distance',
    content: `and somehow ippo feel aguthu ippo unnaku apdi illanuuuu😫😫 but pathilala unna vitutu pogamaten...as long as I exist u will be always loved by mee...🤎`
  },
  {
    type: 'sai-baba',
    title: 'Sai Baba and My Prayers',
    content: `<div class="sai-baba-bg"><img src="saibaba.png" alt="Sai Baba"></div><span class="glow">saibaba</span> kita prayer vechirukenn...🙏 pls na clg mudichitu ava enkitta peasama pona kuda pls ena avala pakka vechite iru pakkama Iruka mudiyathu...😭 na pakkurenu avaluku theriyanum nu kuda avasiyam illa na avala patha pothumnu😭...<span class="glow">9 week fasting every Thursday</span> na iruken pls...🙏 ithu varaikum na happy ah Iruka mari ne ennaku ethuvum pannala pls intha oru visyathula mattum pannu keten...🥺`
  },
  {
    type: 'normal',
    title: 'Always Loved',
    content: `neeyum enna love pannunu ithu varaikum na ketathum Illa keka porathum illa....🥺 en luv unnakanathu en lavanya kanathu en lakshima kanathu...🤎 adhu eppome kuduthutu dhan irupen...🫶 ne enna veruthalum serii🥹 naa kudukurathu kuduthutu dhan irupenn...nee note paniyanu therila 1st la ne byee solliduvaa na mm solluven na bye solravarikum ne pogamata sollu sollunu solluva ana ippola enga na mm sonnathu apdiyee cut panniduviyoonu bayathuu nane 1st byee solren😩😭😭....`
  },
  {
    type: 'normal',
    title: 'My Promise',
    content: `anaiku na sonnaa lyk na di nu yaraiyum sonnathu illanu...na luv panra enkuda kadaisi vara irukuravagala dhan solanum nu irukenu...appo nee sonna appo andha dii ku sonthakari yarunu pakkurenu...unnake theriyathu ana ennakku appove theriyum nee dhan adhuku sonthakarinuu...ana ippo romba bayam adhigam agiduchi enga unna kupda mudiyama poidumonu...adhuku munnadi nane sollidanum unkittanu iruthenn..anaiku ne revaluation ku call pannala appo dhan nee ennaku call panrathu last uhh nu feel achiii😫😫...adhu crct dhan ippola ne ithamari ethachum iruthadhana ennaku call eh panree😣😔...adhaa anaike call la sollilamnu iruthen ana keshi irutha neeyum kovil la iruthaa...`
  },
  {
    type: 'normal',
    title: 'What I Feel',
    content: `ana neeedhan dii lakshii ippo ellame...maybe ne nenaikalam na unna summa tympass ku luv panreno but illa...sathiyama apdi illaa😣...the 1st tym I saw u,it wasn't luv at frst sight...but as tym passedby,i began to notice u,your personality,your voice,your eye,your humor....every little detail,slowly but surely,showed u were exactly what I needed...u turned out to be everything I wished for..😭😭`
  },
  {
    type: 'shiva-parvathi',
    title: 'Shiva & Parvathi',
    content: `<div class="shiva-parvathi-sticker"><img class="shiva-parvathi-img" src="siva.png" alt="Shiva and Parvathi"></div><div class="shiva-parvathi-message">un shivana na na epome irupen...en parvathiya nee mattum aama sollitaa😹😽...kailasame namba kingdom dhann!!!😹🤎</div>`
  },
  {
    type: 'confession',
    title: 'Forever & Ever',
    confessionWords: ['I', 'Love', 'You', 'Dii', 'Lakshii', 'Forever', 'and', 'Ever', 'and', 'Ever.'],
    confessionTimings: [0.0, 0.6, 1.2, 1.8, 2.5, 3.5, 4.1, 4.7, 5.3, 6.0],
    content: `i love you diii lakshii🤎✨😩,love you forever, and ever, and ever, and everrrrrr🫂😞🙂..no matter what i'll always put my ego and everything aside and find my way back to rasichiifyyinggg you😩😟...and i'll always wait...and I never get tired of waiting for uu..but somehow im afraid you've forgotten that im still waiting😩😩`
  }
];

// --- Utility ---
function el(tag, attrs = {}, html = '') {
  const e = document.createElement(tag);
  for (const k in attrs) if (k.startsWith('on')) e[k] = attrs[k]; else e.setAttribute(k, attrs[k]);
  if (html) e.innerHTML = html;
  return e;
}

// --- Diary Opening Animation ---
const opening = document.getElementById('diary-opening');
const openBtn = document.getElementById('open-diary');
const diaryBook = document.getElementById('diary-book');
const bookPages = diaryBook.querySelector('.book-pages');
const navPrev = document.getElementById('nav-prev');
const navNext = document.getElementById('nav-next');
const confessionAudio = document.getElementById('confession-audio');
const bgm = document.getElementById('bgm');

let currentPage = 0;
let confessionTimer = null;
let confessionReplayBtn = null;

function showDiary() {
  if (opening.hidden) return;
  openBtn.disabled = true;
  const cover = document.querySelector('.diary-cover');
  cover.classList.add('is-opening');
  setTimeout(() => {
    opening.hidden = true;
    const lovePage = document.getElementById('love-page');
    if (lovePage) lovePage.hidden = true;
    diaryBook.hidden = false;
    renderPages();
    showPage(0, true);
  }, 850);
}
openBtn.addEventListener('click', showDiary);
openBtn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') showDiary(); });

const loveReveal = document.getElementById('love-reveal');
const loveSecret = document.getElementById('love-secret');
loveReveal.addEventListener('click', () => {
  loveSecret.classList.add('visible');
  loveReveal.textContent = 'Still loving you ♡';
});

// --- Render Pages ---
function renderPages() {
  bookPages.innerHTML = '';
  for (let i = 0; i < diaryPages.length; i++) {
    const page = diaryPages[i];
    let left = i % 2 === 0;
    let pageEl = el('div', {
      class: `diary-page ${left ? 'left' : 'right'} ${page.type || ''}`,
      'data-index': i
    });
    let content = `<div class="diary-page-content">`;
    if (page.title) content += `<h2>${page.title}</h2>`;
    if (page.date) content += `<div class="date-badge">${page.date}</div>`;
    if (page.type === 'sai-baba') {
      // Image is included directly in the page content; no extra container needed.
    }
    if (page.type === 'confession') {
      content += `<div class="confession-glow" id="confession-text"></div>`;
      if (page.content) content += `<p class="confession-final">${page.content}</p>`;
      content += `<button class="confession-replay" id="confession-replay" style="display:none">Replay Confession</button>`;
    } else {
      content += page.content;
    }
    content += `</div>`;
    // Page corner for turning
    content += `<div class="diary-page-corner" tabindex="0" aria-label="Turn page"></div>`;
    pageEl.innerHTML = content;
    bookPages.appendChild(pageEl);
  }
}

// --- Page Navigation ---
function showPage(idx, instant = false) {
  currentPage = Math.max(0, Math.min(diaryPages.length - 1, idx));
  const pages = bookPages.querySelectorAll('.diary-page');
  pages.forEach((p, i) => {
    p.classList.toggle('active', i === currentPage);
    p.classList.toggle('turned', i < currentPage);
    p.style.zIndex = diaryPages.length - Math.abs(currentPage - i);
  });
  // Special page logic
  handleSpecialPages();
  // Arrow visibility
  navPrev.style.visibility = currentPage === 0 ? 'hidden' : 'visible';
  navNext.style.visibility = currentPage === diaryPages.length - 1 ? 'hidden' : 'visible';
}
navPrev.onclick = () => showPage(currentPage - 1);
navNext.onclick = () => showPage(currentPage + 1);
let swipeStart = null;
diaryBook.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'touch' || e.target.closest('.nav-arrow, button, a')) return;
  swipeStart = { x: e.clientX, y: e.clientY, pointerId: e.pointerId };
  diaryBook.setPointerCapture(e.pointerId);
});
diaryBook.addEventListener('pointerup', e => {
  if (!swipeStart || swipeStart.pointerId !== e.pointerId) return;
  const deltaX = e.clientX - swipeStart.x;
  const deltaY = e.clientY - swipeStart.y;
  swipeStart = null;
  if (Math.abs(deltaX) < 50 || Math.abs(deltaX) <= Math.abs(deltaY)) return;
  showPage(currentPage + (deltaX < 0 ? 1 : -1));
});
diaryBook.addEventListener('pointercancel', () => {
  swipeStart = null;
});
// Keyboard navigation
window.addEventListener('keydown', e => {
  if (opening && !opening.hidden) return;
  if (e.key === 'ArrowRight') showPage(currentPage + 1);
  if (e.key === 'ArrowLeft') showPage(currentPage - 1);
});
// Page corner click/keyboard
bookPages.addEventListener('click', e => {
  if (e.target.classList.contains('diary-page-corner')) {
    const idx = +e.target.closest('.diary-page').dataset.index;
    if (idx === currentPage && idx < diaryPages.length - 1) showPage(idx + 1);
    else if (idx === currentPage && idx > 0) showPage(idx - 1);
  }
});
bookPages.addEventListener('keydown', e => {
  if (e.target.classList.contains('diary-page-corner') && (e.key === 'Enter' || e.key === ' ')) {
    e.target.click();
  }
});

// --- Special Pages Logic ---
function handleSpecialPages() {
  // Sai Baba page: animate background
  bookPages.querySelectorAll('.sai-baba-bg').forEach(bg => {
    if (diaryPages[currentPage].type === 'sai-baba') {
      bg.style.animationPlayState = 'running';
    } else {
      bg.style.animationPlayState = 'paused';
    }
  });
  // Confession page: audio/text sync
  if (diaryPages[currentPage].type === 'confession') {
    playConfession();
  } else {
    stopConfession();
  }
}

// --- Confession Audio/Text Sync ---
function playConfession() {
  const page = diaryPages[currentPage];
  const textEl = document.getElementById('confession-text');
  confessionReplayBtn = document.getElementById('confession-replay');
  textEl.innerHTML = '';
  confessionReplayBtn.style.display = 'none';
  let i = 0;
  function showWord() {
    if (i >= page.confessionWords.length) return;
    const span = document.createElement('span');
    span.textContent = page.confessionWords[i] + ' ';
    span.className = 'confession-glow show';
    textEl.appendChild(span);
    i++;
  }
  stopConfession();
  confessionAudio.currentTime = 0;
  confessionAudio.play().catch(() => {});
  confessionTimer = [];
  for (let w = 0; w < page.confessionWords.length; w++) {
    confessionTimer.push(setTimeout(showWord, (3 + (page.confessionTimings[w] || 0)) * 1000));
  }
  confessionAudio.onended = () => {
    confessionReplayBtn.style.display = 'block';
  };
  confessionReplayBtn.onclick = () => {
    showPage(currentPage, true);
  };
}
function stopConfession() {
  if (confessionTimer) confessionTimer.forEach(t => clearTimeout(t));
  confessionAudio.pause();
  confessionAudio.currentTime = 0;
  if (confessionReplayBtn) confessionReplayBtn.style.display = 'none';
}

// --- Asset Fallbacks ---
window.addEventListener('error', function(e) {
  if (e.target.tagName === 'IMG' || e.target.tagName === 'AUDIO') {
    e.target.style.display = 'none';
  }
}, true);

// --- Responsive: fit to viewport ---
function fitDiary() {
  const vh = window.innerHeight;
  const vw = window.innerWidth;
  diaryBook.style.height = Math.min(vh * 0.92, 620) + 'px';
  diaryBook.style.width = Math.min(vw * 0.98, 420) + 'px';
}
window.addEventListener('resize', fitDiary);
fitDiary();

// --- Start ---
// If assets missing, site should not crash
try { renderPages(); } catch (e) {}
showPage(0, true);
