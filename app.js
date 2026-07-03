// ===== 登录 =====
const CORRECT_USER = 'chenjingyuan';
const CORRECT_PASS = '703';

const VISIBLE_COUNT = 12;
const AUTOPLAY_MS = 1800;

// ===== 页面导航 =====
let bgmEnabled = true;

function navigateTo(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const page = document.getElementById('page-' + pageId);
  const btn = document.querySelector(`.nav-btn[data-page="${pageId}"]`);
  if (page) page.classList.add('active');
  if (btn) btn.classList.add('active');
  handleBgm(pageId);
}

function updateMusicBtn(state) {
  const toggle = document.getElementById('music-toggle');
  if (!toggle) return;
  if (state === 'playing') {
    toggle.textContent = '🎵 播放中';
    toggle.classList.add('playing');
  } else if (state === 'missing') {
    toggle.textContent = '⚠️ 请添加音乐';
    toggle.classList.remove('playing');
    toggle.title = '请将 qifengle.mp3 与网页文件放在同一目录';
  } else if (state === 'tap') {
    toggle.textContent = '🎵 点击播放';
    toggle.classList.remove('playing');
  } else {
    toggle.textContent = '🎵 起风了';
    toggle.classList.remove('playing');
  }
}

function playBgm() {
  const bgm = document.getElementById('photos-bgm');
  if (!bgm || bgm.dataset.missing === '1') return;
  bgm.play().then(() => {
    updateMusicBtn('playing');
  }).catch(() => {
    updateMusicBtn('tap');
  });
}

function handleBgm(pageId) {
  const bgm = document.getElementById('photos-bgm');
  if (!bgm) return;
  if (pageId === 'photos') {
    if (bgmEnabled && bgm.dataset.missing !== '1') playBgm();
  } else {
    bgm.pause();
  }
}

function initBgm() {
  const bgm = document.getElementById('photos-bgm');
  const toggle = document.getElementById('music-toggle');
  if (!bgm || !toggle) return;

  bgm.volume = 0.6;

  bgm.addEventListener('error', () => {
    bgm.dataset.missing = '1';
    toggle.classList.add('missing');
    updateMusicBtn('missing');
  });

  bgm.addEventListener('canplaythrough', () => {
    bgm.dataset.missing = '0';
  });

  toggle.addEventListener('click', () => {
    if (bgm.dataset.missing === '1') {
      alert('还没有音乐文件哦！\n\n请把 qifengle.mp3 上传到仓库根目录（和 index.html 同级）\n\n上传后刷新页面即可。');
      return;
    }
    bgmEnabled = !bgmEnabled;
    if (bgmEnabled) playBgm();
    else {
      bgm.pause();
      updateMusicBtn('idle');
    }
  });

  if (bgm.readyState >= 2) bgm.dataset.missing = '0';
  else bgm.load();
}

function initNavigation() {
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.page));
  });
  document.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', () => navigateTo(el.dataset.goto));
  });
}

document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const user = document.getElementById('username').value.trim();
  const pass = document.getElementById('password').value.trim();
  const errorEl = document.getElementById('login-error');

  if (user === CORRECT_USER && pass === CORRECT_PASS) {
    document.getElementById('login-screen').classList.remove('active');
    document.getElementById('main-screen').classList.add('active');
    initNavigation();
    initBgm();
    initCarousel();
    initQuiz();
    initRewards();
    initEggs();
    initLetterDecor();
    createFloatingHearts();
    errorEl.textContent = '';
  } else {
    errorEl.textContent = '账号或密码不对哦，再试试吧～';
  }
});

// ===== 照片数据 =====
const photos = [
  { src: 'photo01.jpg', caption: '故事的开始，从这里说起 📖' },
  { src: 'photo02.jpg', caption: '每一张模糊的照片，都是清晰的喜欢 💕' },
  { src: 'photo03.jpg', caption: '军训的夜晚，迷彩服下的青春比星星还亮 ⭐' },
  { src: 'photo04.jpg', caption: '2024 · 09 · 04 — 九月的风，九月的你 🍃' },
  { src: 'photo05.jpg', caption: '那些一起走过的日子，我都记得 🌙' },
  { src: 'photo06.jpg', caption: '十月的阳光，落在你脸上刚刚好 ☀️' },
  { src: 'photo07.jpg', caption: '宿舍上铺的你，比那盏暖灯还温柔 🏠' },
  { src: 'photo08.jpg', caption: '十一月，我们又多了很多故事 📸' },
  { src: 'photo09.jpg', caption: '深夜的聊天，天亮也不想结束 🌃' },
  { src: 'photo10.jpg', caption: '透过眼镜看世界，有你在旁边才看得清 👓' },
  { src: 'photo11.jpg', caption: '2025 · 04 · 04 — 春天来了，你也来了 🌸' },
  { src: 'photo12.jpg', caption: '地标前的亲亲预览 — 高分奖励提前剧透 💋' },
  { src: 'photo13.jpg', caption: '2025 · 05 · 09 — 出发！今天也要开心 🚗' },
  { src: 'photo14.jpg', caption: '路上的风景一般，但旁边是你就不一般 ✨' },
  { src: 'photo15.jpg', caption: '笑到停不下来的某个瞬间 😆' },
  { src: 'photo16.jpg', caption: '「书信和电话都没有意义，明天见」— 但见到你，今天就有意义了 📞' },
  { src: 'photo17.jpg', caption: '南昌的玫瑰墙，配南昌的你 🌹' },
  { src: 'photo18.jpg', caption: '辫子、眼镜、和一颗永远年轻的心 💫' },
  { src: 'photo19.jpg', caption: '花海里的我们，比展览还好看 🌺' },
  { src: 'photo20.jpg', caption: '托腮笑的样子，我可以看一辈子 🥰' },
  { src: 'photo21.jpg', caption: '风再大，头发再乱，也要一起自拍 🌬️' },
  { src: 'photo22.jpg', caption: '傍晚的光，落在两个开心的人身上 🌅' },
  { src: 'photo23.jpg', caption: '五月十号，属于我们的小宇宙 🪐' },
  { src: 'photo24.jpg', caption: '摩天轮下的约定 — 一人一票，一路同行 🎡' },
  { src: 'photo25.jpg', caption: '灯串亮起来的夜晚，你比灯还亮 💡' },
  { src: 'photo26.jpg', caption: '那些说不出口的话，都在照片里了 🤫' },
  { src: 'photo27.jpg', caption: '路灯下，比耶的靖圆最好看 ✌️' },
  { src: 'photo28.jpg', caption: '糊了也好看 — 因为是你 🌃' },
  { src: 'photo29.jpg', caption: '2025 · 03 · 06 — 四个人的快乐，刚刚好 👭' },
  { src: 'photo30.jpg', caption: '你发的「编故事」，我认真看了好多遍 📝' },
  { src: 'photo31.jpg', caption: '2025 · 11 — 新的篇章，从这里开始 📖' },
  { src: 'photo32.jpg', caption: '十一月的风，吹不散我们的笑 🍂' },
  { src: 'photo33.jpg', caption: '每一张都值得被好好收藏 💝' },
  { src: 'photo34.jpg', caption: '镜头里的你，永远比滤镜好看 ✨' },
  { src: 'photo35.jpg', caption: '高铁上的三人行 — 平板里是我们的小世界 🚄' },
  { src: 'photo36.jpg', caption: '一个气鼓鼓一个笑 — 旅途里的小打小闹 😤😊' },
  { src: 'photo37.jpg', caption: '安静的路上，充电宝和你在 🔋' },
  { src: 'photo38.jpg', caption: '仰拍三人组 — 蓝天为证，亲亲预订 💋' },
  { src: 'photo39.jpg', caption: '大树下的我们，比景点还好看 🌳' },
  { src: 'photo40.jpg', caption: '木栈道上的三人自拍，笑到见牙不见眼 😄' },
  { src: 'photo41.jpg', caption: '三个人的头靠在一起，就是最安全的地方 🤗' },
  { src: 'photo42.jpg', caption: '2025 · 11 · 15 — 球场边的夜晚，聊到天亮 🏀' },
  { src: 'photo43.jpg', caption: '绿丝带双马尾，剧场里的公主 👸' },
  { src: 'photo44.jpg', caption: '2025 · 11 · 28 — 又是值得纪念的一天 📅' },
  { src: 'photo45.jpg', caption: '岳阳 · 2025.11.29 — 用手框住最珍贵的你 🤲' },
  { src: 'photo46.jpg', caption: '从下往上看，三个人的天空都是蓝的 ☁️' },
  { src: 'photo47.jpg', caption: '午后金色的光，落在你侧脸上 ☀️' },
  { src: 'photo48.jpg', caption: '白衣配湖光，风景不如你 🏞️' },
  { src: 'photo49.jpg', caption: '比心心 — 灯海里的你，比灯还亮 🤟' },
  { src: 'photo50.jpg', caption: '举着黄色小心的靖圆，全世界最可爱 💛' },
  { src: 'photo51.jpg', caption: '截图里的每一帧，都是想你的证据 📱' },
  { src: 'photo52.jpg', caption: '2026 · 04 — 新的春天，新的故事 🌸' },
  { src: 'photo53.jpg', caption: '云雾山间的可爱鬼，嘟嘴也要拍 📸' },
  { src: 'photo54.jpg', caption: '三人行的夜晚，树影和笑声 🌙' },
  { src: 'photo55.jpg', caption: '夜宵散步零食局 — 比耶和薯片 🍿' },
  { src: 'photo56.jpg', caption: '手机屏幕照亮你的脸 — 最美的夜光 ✨' },
  { src: 'photo57.jpg', caption: '四月的光，落在你发梢上 🌤️' },
  { src: 'photo58.jpg', caption: '某个普通的日子，因为你在而不普通 💫' },
  { src: 'photo59.jpg', caption: '仙人洞前 — 比风景还抢镜的靖圆 🏔️' },
  { src: 'photo60.jpg', caption: '肩并肩的四月，风都是甜的 🍃' },
  { src: 'photo61.jpg', caption: '那些没说出口的喜欢，都在眼神里 👀' },
  { src: 'photo62.jpg', caption: '2026 · 04 · 24 — 高铁三人座，下一站是开心 🚄' },
  { src: 'photo63.jpg', caption: '旅途中的自拍，比目的地更重要 🗺️' },
  { src: 'photo64.jpg', caption: '窗外的风景在动，你在就好 🪟' },
  { src: 'photo65.jpg', caption: '睡觉卡实锤 — 三个人挤一张床的快乐 🛏️' },
  { src: 'photo66.jpg', caption: '2026 · 04 · 25 — 又多了好多故事 📖' },
  { src: 'photo67.jpg', caption: '深夜的四月，聊到天亮也不想睡 🌃' },
  { src: 'photo68.jpg', caption: '2026 · 04 · 27 — 江边的拥抱，比风景长久 🤗' },
  { src: 'photo69.jpg', caption: '城市天际线下的我们，渺小但闪亮 🌆' },
  { src: 'photo70.jpg', caption: '每一张新照片，都是新的喜欢 💕' },
  { src: 'photo71.jpg', caption: '二十岁的靖圆，镜头永远偏向你 🎂' },
  { src: 'photo72.jpg', caption: '故事还在继续，下一章还是我们 ➡️' },
  { src: 'photo73.jpg', caption: '所有的日常，拼起来就是最好的礼物 🎁' },
  { src: 'photo74.jpg', caption: '最后一张 — 但我们的照片，永远不会是最后一张 ♾️' },
];

let currentSlide = 0;
let autoPlayTimer = null;
let isPaused = false;

function getSlotClass(offset) {
  if (offset === 0) return 'center';
  if (Math.abs(offset) <= 2) return 'near';
  return 'side';
}

function wrapIndex(i) {
  return ((i % photos.length) + photos.length) % photos.length;
}

function renderCarousel() {
  const stage = document.getElementById('photos-stage');
  stage.innerHTML = '';
  const centerOffset = Math.floor(VISIBLE_COUNT / 2);

  for (let i = 0; i < VISIBLE_COUNT; i++) {
    const o = i - centerOffset;
    const idx = wrapIndex(currentSlide + o);
    const slot = document.createElement('div');
    slot.className = `photo-slot ${getSlotClass(o)}`;
    slot.innerHTML = `<img src="${photos[idx].src}" alt="回忆 ${idx + 1}" loading="lazy">`;
    slot.addEventListener('click', () => {
      if (o !== 0) goToSlide(idx);
    });
    stage.appendChild(slot);
  }

  document.getElementById('carousel-caption').innerHTML =
    `<strong>回忆 ${currentSlide + 1}</strong> — ${photos[currentSlide].caption}`;
  document.getElementById('photo-counter').textContent =
    `${currentSlide + 1} / ${photos.length}`;
}

function goToSlide(index) {
  currentSlide = wrapIndex(index);
  renderCarousel();
}

function startAutoPlay() {
  clearInterval(autoPlayTimer);
  if (isPaused) return;
  autoPlayTimer = setInterval(() => {
    goToSlide(currentSlide + 1);
  }, AUTOPLAY_MS);
}

function initCarousel() {
  currentSlide = 0;
  isPaused = false;
  initStars();
  renderCarousel();
  startAutoPlay();

  document.getElementById('carousel-prev').addEventListener('click', () => {
    goToSlide(currentSlide - 1);
    startAutoPlay();
  });

  document.getElementById('carousel-next').addEventListener('click', () => {
    goToSlide(currentSlide + 1);
    startAutoPlay();
  });

  document.getElementById('carousel-pause').addEventListener('click', function () {
    isPaused = !isPaused;
    this.textContent = isPaused ? '▶ 播放' : '⏸ 暂停';
    if (isPaused) clearInterval(autoPlayTimer);
    else startAutoPlay();
  });
}

// ===== 答题（10 题）=====
const questions = [
  { type: 'choice', category: '经济学', q: '「稀缺性」是经济学研究的基本前提，意思是？', options: ['资源有限而欲望无限', '钱不够用', '商品太少', '价格太高'], answer: 0 },
  { type: 'choice', category: '经济学', q: '当商品价格上升，通常需求量会？', options: ['增加', '减少', '不变', '随机变化'], answer: 1 },
  { type: 'choice', category: '经济学', q: 'GDP 指的是？', options: ['个人收入', '国内生产总值', '政府支出', '进出口总额'], answer: 1 },
  { type: 'choice', category: '经济学', q: '「机会成本」是指？', options: ['买东西花的钱', '做了某选择而放弃的其他选择的价值', '交易手续费', '时间成本'], answer: 1 },
  { type: 'choice', category: '经济学', q: '通货膨胀是指？', options: ['物价普遍持续上涨', '物价下跌', '货币消失', '工资降低'], answer: 0 },
  { type: 'choice', category: '管理学', q: '管理学的「四大职能」通常是指？', options: ['计划、组织、领导、控制', '招聘、培训、考核、解雇', '生产、销售、财务、人事', '战略、执行、评估、改进'], answer: 0 },
  { type: 'choice', category: '管理学', q: '「SWOT分析」中的 S 代表？', options: ['速度 Speed', '优势 Strengths', '策略 Strategy', '系统 System'], answer: 1 },
  { type: 'choice', category: '管理学', q: '马斯洛需求层次理论中，最底层的需求是？', options: ['尊重需求', '自我实现', '生理需求', '社交需求'], answer: 2 },
  { type: 'birthday', category: '专属题', q: '李美慧的生日是什么时候？', placeholder: '请输入日期' },
  { type: 'open', category: '专属题', q: '你最喜欢李美慧什么？', placeholder: '写下你的答案…' },
];

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

function checkBirthdayAnswer(text) {
  const s = text.replace(/\s/g, '').replace(/[年月日号\/\-]/g, '.').toLowerCase();
  if (/11\.16|1116/.test(s)) return true;
  if (/11/.test(s) && /16/.test(s)) return true;
  return false;
}

function initQuiz() {
  quizIndex = 0;
  quizScore = 0;
  quizAnswered = false;
  document.getElementById('quiz-card').style.display = 'block';
  document.getElementById('quiz-result').classList.add('hidden');
  rewards.forEach((_, i) => {
    const card = document.getElementById(`reward-${i}`);
    if (card) {
      card.classList.add('locked');
      card.classList.remove('unlocked');
    }
  });
  showQuestion();
}

function showQuestion() {
  const q = questions[quizIndex];
  document.getElementById('quiz-category').textContent = q.category;
  document.getElementById('quiz-question').textContent = q.q;
  document.getElementById('quiz-counter').textContent = `${quizIndex + 1} / ${questions.length}`;
  document.getElementById('progress-fill').style.width = `${((quizIndex + 1) / questions.length) * 100}%`;

  const optionsEl = document.getElementById('quiz-options');
  optionsEl.innerHTML = '';
  quizAnswered = false;

  if (q.type === 'choice') {
    q.options.forEach((opt, i) => {
      const btn = document.createElement('div');
      btn.className = 'quiz-option';
      btn.textContent = `${String.fromCharCode(65 + i)}. ${opt}`;
      btn.addEventListener('click', () => selectAnswer(i, btn));
      optionsEl.appendChild(btn);
    });
  } else if (q.type === 'birthday') {
    optionsEl.innerHTML = `
      <div class="quiz-input-wrap">
        <input type="text" class="quiz-text-input" id="quiz-text-input" placeholder="${q.placeholder}" autocomplete="off">
        <button type="button" class="quiz-submit-btn" id="quiz-submit">提交答案</button>
        <p class="quiz-feedback" id="quiz-feedback"></p>
      </div>
    `;
    const input = document.getElementById('quiz-text-input');
    const submit = () => submitBirthday(input.value.trim());
    document.getElementById('quiz-submit').addEventListener('click', submit);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') submit(); });
    input.focus();
  } else if (q.type === 'open') {
    optionsEl.innerHTML = `
      <div class="quiz-input-wrap">
        <textarea class="quiz-textarea" id="quiz-textarea" placeholder="${q.placeholder}"></textarea>
        <button type="button" class="quiz-submit-btn" id="quiz-submit">提交答案</button>
        <p class="quiz-feedback" id="quiz-feedback"></p>
      </div>
    `;
    document.getElementById('quiz-submit').addEventListener('click', () => {
      submitOpen(document.getElementById('quiz-textarea').value.trim());
    });
    document.getElementById('quiz-textarea').focus();
  }
}

function selectAnswer(index, btn) {
  if (quizAnswered) return;
  quizAnswered = true;
  const q = questions[quizIndex];
  const options = document.querySelectorAll('.quiz-option');
  options.forEach(o => o.classList.add('disabled'));

  if (index === q.answer) {
    btn.classList.add('correct');
    quizScore++;
  } else {
    btn.classList.add('wrong');
    options[q.answer].classList.add('correct');
  }

  setTimeout(nextQuestion, 1000);
}

function submitBirthday(text) {
  if (quizAnswered) return;
  if (!text) return;
  quizAnswered = true;
  const feedback = document.getElementById('quiz-feedback');
  const correct = checkBirthdayAnswer(text);
  if (correct) {
    quizScore++;
    feedback.textContent = '答对啦！💕';
    feedback.className = 'quiz-feedback ok';
  } else {
    feedback.textContent = '不对哦，再想想～';
    feedback.className = 'quiz-feedback no';
  }
  document.getElementById('quiz-submit').disabled = true;
  document.getElementById('quiz-text-input').disabled = true;
  setTimeout(nextQuestion, 1200);
}

function submitOpen(text) {
  if (quizAnswered) return;
  if (!text) return;
  quizAnswered = true;
  const points = Math.min(text.length, 100) / 100;
  quizScore += points;
  const feedback = document.getElementById('quiz-feedback');
  feedback.textContent = '收到啦，谢谢你写的这些 💕';
  feedback.className = 'quiz-feedback ok';
  document.getElementById('quiz-submit').disabled = true;
  document.getElementById('quiz-textarea').disabled = true;
  setTimeout(nextQuestion, 1200);
}

function nextQuestion() {
  quizIndex++;
  if (quizIndex < questions.length) showQuestion();
  else finishQuiz();
}

function finishQuiz() {
  document.getElementById('quiz-card').style.display = 'none';
  document.getElementById('quiz-result').classList.remove('hidden');
  const displayScore = Math.round(quizScore * 10) / 10;
  document.getElementById('result-score').textContent = `${displayScore} / 10`;
  const pct = quizScore / 10;
  let msg = '';
  if (pct >= 0.9) msg = '太厉害了！几乎全部答对，礼物全部解锁 🎉';
  else if (pct >= 0.7) msg = '很不错哦！大部分礼物已经到手啦 🎁';
  else if (pct >= 0.5) msg = '及格啦！继续加油解锁更多礼物 💪';
  else msg = '没关系～礼物还是你的，高分有更多惊喜哦 😊';
  document.getElementById('result-message').textContent = msg;
  unlockRewards(quizScore);
}

document.getElementById('retry-quiz').addEventListener('click', initQuiz);

// ===== 礼物解锁（答题）=====
const rewards = [
  { icon: '🧋', title: '请喝奶茶', desc: '李美慧请你喝一杯奶茶，口味你定', minScore: 0 },
  { icon: '🍫', title: '7 个巧克力', desc: '七块任意口味巧克力，慢慢吃', minScore: 2 },
  { icon: '🍽️', title: '和李美慧吃饭', desc: '约一次饭局，地点和时间你说了算', minScore: 4 },
  { icon: '💑', title: '和李美慧约会 ×2', desc: '两次正式约会券，想去哪都行', minScore: 6 },
  { icon: '💋', title: '和李美慧亲亲', desc: '特别奖励：亲亲券一张（认真的）', minScore: 8 },
  { icon: '🛏️', title: '和李美慧睡觉 ×1', desc: '终极奖励：一起睡觉卡（需提前预约 😴）', minScore: 9 },
];

function initRewards() {
  const grid = document.getElementById('rewards-grid');
  grid.innerHTML = '';
  rewards.forEach((r, i) => {
    const card = document.createElement('div');
    card.className = 'reward-card locked';
    card.id = `reward-${i}`;
    card.innerHTML = `
      <div class="reward-lock">🔒</div>
      <div class="reward-icon">${r.icon}</div>
      <h3>${r.title}</h3>
      <p>${r.desc}</p>
      <span class="reward-score-tag">需得分 ≥ ${r.minScore}</span>
    `;
    grid.appendChild(card);
  });
}

function unlockRewards(score) {
  rewards.forEach((r, i) => {
    const card = document.getElementById(`reward-${i}`);
    if (card && score >= r.minScore) {
      card.classList.remove('locked');
      card.classList.add('unlocked');
    }
  });
}

function initStars() {
  const container = document.getElementById('stars-bg');
  if (!container || container.childElementCount > 0) return;
  const types = ['shine', 'bright', 'spark'];
  for (let i = 0; i < 80; i++) {
    const star = document.createElement('div');
    star.className = 'star ' + types[i % 3];
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.setProperty('--dur', (2 + Math.random() * 3) + 's');
    star.style.setProperty('--delay', (Math.random() * 3) + 's');
    container.appendChild(star);
  }
}

// ===== 9 颗金蛋 =====
const eggGifts = [
  { icon: '🌟', title: '靖圆专属夸夸', desc: '陈靖圆是全世界最可爱的女孩，没有之一！' },
  { icon: '🍬', title: '糖果包', desc: '一包任意口味糖果，随时找李美慧兑换' },
  { icon: '🎵', title: '点歌券', desc: '你可以指定李美慧唱一首歌（跑调也算）' },
  { icon: '📸', title: '拍照特权', desc: '下次出门李美慧当你的专属摄影师' },
  { icon: '🧋', title: '奶茶加料卡', desc: '奶茶免费加一份小料，不限次数一次' },
  { icon: '💌', title: '手写情书', desc: '李美慧手写一封情书送给你' },
  { icon: '🤗', title: '抱抱一次', desc: '随时可用的拥抱券 ×1' },
  { icon: '💋', title: '亲亲券', desc: '特别奖励：亲亲券一张 💕' },
  { icon: '🛏️', title: '和李美慧睡觉卡', desc: '终极彩蛋：一起睡觉卡（需提前预约）' },
];

let crackedCount = 0;

function initEggs() {
  crackedCount = 0;
  const grid = document.getElementById('eggs-grid');
  grid.innerHTML = '';
  updateEggsHint();

  eggGifts.forEach((gift, i) => {
    const egg = document.createElement('div');
    egg.className = 'golden-egg';
    egg.dataset.index = i;
    egg.innerHTML = `
      <span class="egg-emoji">🥚</span>
      <div class="egg-inner">
        <span>${gift.icon}</span>
        <span>${gift.title}</span>
      </div>
    `;
    egg.addEventListener('click', () => smashEgg(egg, gift));
    grid.appendChild(egg);
  });

  document.getElementById('modal-close').addEventListener('click', () => {
    document.getElementById('gift-modal').classList.add('hidden');
  });
}

function smashEgg(egg, gift) {
  if (egg.classList.contains('cracked')) return;

  egg.classList.add('cracked');
  egg.querySelector('.egg-emoji').textContent = '';
  crackedCount++;
  updateEggsHint();

  setTimeout(() => {
    document.getElementById('modal-icon').textContent = gift.icon;
    document.getElementById('modal-title').textContent = gift.title;
    document.getElementById('modal-desc').textContent = gift.desc;
    document.getElementById('gift-modal').classList.remove('hidden');
  }, 400);
}

function updateEggsHint() {
  document.getElementById('eggs-hint').textContent =
    crackedCount >= 9 ? '🎉 全部砸开啦！生日快乐靖圆！' : `已砸开 ${crackedCount} / 9 颗`;
}

function createFloatingHearts() {
  const container = document.querySelector('.floating-hearts');
  if (!container) return;
  setInterval(() => {
    const heart = document.createElement('div');
    heart.className = 'flying-heart';
    heart.textContent = '💕';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = '100%';
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }, 2000);
}

// ===== 信页装饰：飘气球 =====
const BALLOON_EMOJIS = ['🎈', '🎈', '🎈', '🎊', '✨', '🎀'];

function spawnBalloon() {
  const decor = document.getElementById('letter-decor');
  if (!decor) return;
  const b = document.createElement('div');
  b.className = 'balloon';
  b.textContent = BALLOON_EMOJIS[Math.floor(Math.random() * BALLOON_EMOJIS.length)];
  b.style.left = Math.random() * 90 + 5 + '%';
  b.style.fontSize = (1.4 + Math.random() * 1.2) + 'rem';
  const dur = 8 + Math.random() * 8;
  b.style.animationDuration = dur + 's';
  decor.appendChild(b);
  setTimeout(() => b.remove(), dur * 1000);
}

function initLetterDecor() {
  for (let i = 0; i < 8; i++) {
    setTimeout(spawnBalloon, i * 600);
  }
  setInterval(() => {
    const letterPage = document.getElementById('page-letter');
    if (letterPage && letterPage.classList.contains('active')) {
      spawnBalloon();
    }
  }, 2500);
}
