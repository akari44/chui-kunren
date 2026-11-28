// DEV_MODE: true にすると各ステージ30秒→5秒に短縮してテストできる
// （音源は90秒のままなので、本番の回数チェックは DEV_MODE=false で）
const DEV_MODE = false;
const STEP_DURATION = DEV_MODE ? 5 : 30; // 秒（1ステージ）

// 【確認用スイッチ】true にすると、トレーニング（音を聞く時間）を飛ばして
// いきなりクイズから始まる。確認が終わったら false に戻すこと。
const SKIP_TRAINING = false;

// ===== 聞き分け音（表示名＋擬音）=====
// 表示名は小学3年生までに習う漢字のみ
const SOUNDS = {
  dog:     { name: '犬の鳴き声',   mim: 'ワンワン' },
  cat:     { name: 'ねこの鳴き声', mim: 'ニャー' },
  sparrow: { name: 'スズメの鳴き声', mim: 'ピチュピチュ' },
  cricket: { name: 'コオロギの鳴き声', mim: 'ジーッジーッジーッ' },
  cow:     { name: '牛の鳴き声',   mim: 'モー' },
  horse:   { name: '馬の鳴き声',   mim: 'ヒヒーン' },
  goat:    { name: 'ヤギの鳴き声', mim: 'メェー' },
  sheep:   { name: '羊の鳴き声',   mim: 'ベェェ' },
  trumpet: { name: 'ラッパの音',   mim: 'プーッ' },
  water:   { name: '水が落ちる音', mim: 'バシャン' },
  bell:    { name: 'ベルの音',     mim: 'チーン' },
  knock:   { name: 'ノックの音',   mim: 'コンコンコンコン' },
  clap:    { name: 'はく手',       mim: 'パンパンパンパン' },
  keys:    { name: 'カギが落ちる音', mim: 'チャリン' },
  pistol:  { name: 'ピストルの音', mim: 'パーン' },
};

// ===== 問題セット（音源1ファイル＝90秒／ステージ1→2→3の順）=====
const SETS = [
  { audio: 'audio/test1.wav', stages: [['dog', 5], ['bell', 7], ['water', 4]] },
  { audio: 'audio/test2.wav', stages: [['cat', 6], ['knock', 4], ['sparrow', 7]] },
  { audio: 'audio/test3.wav', stages: [['cow', 4], ['clap', 6], ['cricket', 5]] },
  { audio: 'audio/test4.wav', stages: [['horse', 7], ['keys', 5], ['goat', 4]] },
  { audio: 'audio/test5.wav', stages: [['sheep', 5], ['pistol', 4], ['trumpet', 6]] },
  { audio: 'audio/test6.wav', stages: [['dog', 6], ['cat', 5], ['trumpet', 7]] },
  { audio: 'audio/test7.wav', stages: [['sparrow', 4], ['water', 6], ['keys', 5]] },
  { audio: 'audio/test8.wav', stages: [['bell', 5], ['cricket', 7], ['knock', 6]] },
];

// ===== ごほうびの宝石（漢字はふりがな付き）=====
const REWARDS = [
  { img: 'images/01_coal.webp', name: '石炭', reading: 'せきたん' },
  { img: 'images/02_copper.webp', name: '銅', reading: 'どう' },
  { img: 'images/03_iron.webp', name: '鉄', reading: 'てつ' },
  { img: 'images/04_gold.webp', name: '金', reading: 'きん' },
  { img: 'images/05_silver.webp', name: '銀', reading: 'ぎん' },
  { img: 'images/06_diamond.webp', name: 'ダイヤモンド' },
  { img: 'images/07_emerald.webp', name: 'エメラルド' },
  { img: 'images/08_lapis_lazuli.webp', name: 'ラピスラズリ' },
  { img: 'images/09_platinum.webp', name: 'プラチナ' },
  { img: 'images/10_amethyst.webp', name: 'アメジスト' },
  { img: 'images/11_quartz.webp', name: '水晶', reading: 'すいしょう' },
  { img: 'images/12_rose_quartz.webp', name: 'ローズクォーツ' },
  { img: 'images/13_smoky_quartz.webp', name: 'スモーキークォーツ' },
  { img: 'images/14_ruby.webp', name: 'ルビー' },
  { img: 'images/15_sapphire.webp', name: 'サファイア' },
  { img: 'images/16_topaz.webp', name: 'トパーズ' },
  { img: 'images/17_aquamarine.webp', name: 'アクアマリン' },
  { img: 'images/18_opal.webp', name: 'オパール' },
  { img: 'images/19_garnet.webp', name: 'ガーネット' },
  { img: 'images/20_peridot.webp', name: 'ペリドット' },
  { img: 'images/21_tourmaline.webp', name: 'トルマリン' },
  { img: 'images/22_turquoise.webp', name: 'ターコイズ' },
  { img: 'images/23_jade.webp', name: 'ヒスイ' },
  { img: 'images/24_moonstone.webp', name: 'ムーンストーン' },
  { img: 'images/25_sunstone.webp', name: 'サンストーン' },
  { img: 'images/26_tiger_eye.webp', name: 'タイガーアイ' },
  { img: 'images/27_fluorite.webp', name: 'フローライト' },
  { img: 'images/28_obsidian.webp', name: '黒曜石', reading: 'こくようせき' },
  { img: 'images/29_pyrite.webp', name: '黄鉄鉱', reading: 'おうてっこう' },
  { img: 'images/30_amber.webp', name: '琥珀', reading: 'こはく' },
];

const app = document.getElementById('app');
let state = {
  screen: 'home',
  set: null,
  stepIndex: 0,
  timeLeft: STEP_DURATION,
  timer: null,
  audio: null,
  quiz: null,      // [{sound, correct, options}]
  quizIndex: 0,
  score: 0,
  reward: null,
  craftChoice: 0,
};

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// ===== 図鑑・クラフト用ヘルパー =====
// 宝石のスラッグ（例: images/06_diamond.webp → '06_diamond'）
function gemSlug(r) {
  return r.img.replace('images/', '').replace('.webp', '');
}
// content.js から図鑑データを取り出す（無ければ null）
function gemContent(r) {
  return (typeof GEM_CONTENT !== 'undefined') ? GEM_CONTENT[gemSlug(r)] : null;
}
// ★☆の文字列（n個ぶん塗る）
function stars(n) {
  n = Math.max(0, Math.min(5, n || 0));
  return '★'.repeat(n) + '☆'.repeat(5 - n);
}
// クラフト画像のパス（images/craft/06_diamond_1.webp）
function craftImg(r, i) {
  return `images/craft/${gemSlug(r)}_${i + 1}.webp`;
}

// 小3で習わない漢字（4年生以上）にふりがなをふる。
// ・本文の「漢字（かな）」は自動でルビに変換（カッコは消える）
// ・それ以外は content.js の FURIGANA 辞書を使う
let _furiRe = null;
function applyFurigana(text) {
  if (!text || typeof FURIGANA === 'undefined') return text;
  if (!_furiRe) {
    const keys = Object.keys(FURIGANA).sort((a, b) => b.length - a.length);
    const alt = keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
    _furiRe = new RegExp('([一-龯々]+)（([ぁ-ゖー]+)）|(' + alt + ')', 'g');
  }
  _furiRe.lastIndex = 0;
  return text.replace(_furiRe, (m, k, kana, word) =>
    k ? `<ruby>${k}<rt>${kana}</rt></ruby>` : `<ruby>${word}<rt>${FURIGANA[word]}</rt></ruby>`);
}

function setBodyStage(stage) {
  // stage: null(ホーム等) / 0 / 1 / 2
  const colors = ['#eaf4ff', '#fef1e6', '#eafbf0'];
  document.body.style.background = stage === null ? '#f0f7ff' : colors[stage];
}

function render() {
  if (state.screen === 'home') renderHome();
  if (state.screen === 'training') renderTraining();
  if (state.screen === 'quiz') renderQuiz();
  if (state.screen === 'reward') renderReward();
  if (state.screen === 'dex') renderDex();
  if (state.screen === 'craft') renderCraft();
  if (state.screen === 'craftResult') renderCraftResult();
}

// ========== HOME ==========
function renderHome() {
  setBodyStage(null);
  if (!state.set) state.set = pickRandom(SETS);
  const s = state.set;

  app.innerHTML = `
    <div class="screen-home">
      <div class="home-title">注意トレーニング</div>
      <div class="home-sub">ひとつのことに「注意」を向ける力</div>
      <div class="today-card">
        <div class="today-label">今日の音</div>
        <div class="today-sounds">
          ${s.stages.map(([key]) => {
            const snd = SOUNDS[key];
            return `<span class="sound-badge">${snd.name}<small>（${snd.mim}で1回）</small></span>`;
          }).join('')}
        </div>
      </div>
      <button class="btn-start" id="btnStart">スタート</button>
    </div>
  `;

  document.getElementById('btnStart').addEventListener('click', startTraining);
}

// ========== TRAINING ==========
function startTraining() {
  // 確認用：トレーニングを飛ばしてクイズへ
  if (SKIP_TRAINING) {
    startQuiz();
    return;
  }
  state.screen = 'training';
  state.stepIndex = 0;
  state.timeLeft = STEP_DURATION;
  render();
  playAudio();
  startTimer();
}

function playAudio() {
  if (state.audio) {
    state.audio.pause();
    state.audio = null;
  }
  const audio = new Audio(state.set.audio);
  audio.play().catch(() => { });
  state.audio = audio;
}

function stopAudio() {
  if (state.audio) {
    state.audio.pause();
    state.audio = null;
  }
}

function startTimer() {
  clearInterval(state.timer);
  state.timer = setInterval(() => {
    state.timeLeft--;
    if (state.timeLeft <= 0) {
      state.stepIndex++;
      if (state.stepIndex >= state.set.stages.length) {
        clearInterval(state.timer);
        startQuiz();
        return;
      }
      state.timeLeft = STEP_DURATION;
    }
    renderTraining();
  }, 1000);
}

function renderTraining() {
  const s = state.set;
  setBodyStage(state.stepIndex);
  const [key] = s.stages[state.stepIndex];
  const snd = SOUNDS[key];
  const mins = Math.floor(state.timeLeft / 60);
  const secs = state.timeLeft % 60;
  const timeStr = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  app.innerHTML = `
    <div class="screen-training stage-${state.stepIndex}">
      <div class="training-step">ステージ ${state.stepIndex + 1} / ${s.stages.length}</div>
      <div class="instruction-card">
        <div class="instruction-label">今、注意を向ける音</div>
        <div class="instruction-sound">${snd.name}</div>
        <div class="instruction-mim">（${snd.mim}で1回）</div>
        <div class="instruction-sub">何回 聞こえるかな？</div>
      </div>
      <div class="timer-wrap">
        <div class="timer-display">${timeStr}</div>
        <div class="timer-label">のこり時間</div>
      </div>
      <div class="progress-dots">
        ${s.stages.map((_, i) => {
          let cls = 'dot';
          if (i < state.stepIndex) cls += ' done';
          if (i === state.stepIndex) cls += ' active';
          return `<div class="${cls}"></div>`;
        }).join('')}
      </div>
      ${DEV_MODE ? '<div class="dummy-note">⚠️ テストモード：1ステージ5秒</div>' : ''}
    </div>
  `;
}

// ========== QUIZ ==========
function makeOptions(correct) {
  // ダミーは正解±2。マイナスになる場合は+2側。左右はランダム。
  let delta = Math.random() < 0.5 ? -2 : 2;
  let dummy = correct + delta;
  if (dummy < 0) dummy = correct + 2;
  if (dummy === correct) dummy = correct + 2;
  const opts = [correct, dummy];
  if (Math.random() < 0.5) opts.reverse();
  return opts;
}

function startQuiz() {
  stopAudio();
  setBodyStage(null);
  state.quiz = state.set.stages.map(([key, count]) => ({
    type: 'count',
    key,
    correct: count,
    options: makeOptions(count),
  }));
  // 最後の問題：3つを合わせて「一番多く聞こえた音は？」（どれを選んでも正解）
  state.quiz.push({
    type: 'most',
    keys: state.set.stages.map(([key]) => key),
  });
  state.screen = 'quiz';
  state.quizIndex = 0;
  state.score = 0;
  render();
}

function renderQuiz() {
  const q = state.quiz[state.quizIndex];
  if (q.type === 'most') {
    renderMostQuestion(q);
    return;
  }

  const snd = SOUNDS[q.key];
  app.innerHTML = `
    <div class="screen-quiz">
      <div class="quiz-progress">問題 ${state.quizIndex + 1} / ${state.quiz.length}</div>
      <div class="question-card">
        <div class="question-text">${snd.name}（${snd.mim}で1回）は<br>何回 聞こえましたか？</div>
      </div>
      <div class="answer-buttons">
        ${q.options.map(opt => `
          <button class="btn-answer" data-answer="${opt}">
            <span class="btn-label">${opt}回</span>
            <span class="btn-mark"></span>
          </button>
        `).join('')}
      </div>
      <button class="btn-next" id="btnNext">次へ</button>
    </div>
  `;

  document.querySelectorAll('.btn-answer').forEach(btn => {
    btn.addEventListener('click', () => handleAnswer(btn, q.correct));
  });
  document.getElementById('btnNext').addEventListener('click', nextQuestion);
}

// 最後の問題：どれを選んでも正解。「全体を聞く力」を意識させる。
function renderMostQuestion(q) {
  app.innerHTML = `
    <div class="screen-quiz">
      <div class="quiz-progress">問題 ${state.quizIndex + 1} / ${state.quiz.length}</div>
      <div class="question-card">
        <div class="question-text">3つ ぜんぶ 合わせて<br>一番多く 聞こえたのは どれ？</div>
        <div class="question-sub">じぶんが そう思ったものでOK</div>
      </div>
      <div class="answer-buttons answer-buttons--sounds">
        ${q.keys.map((key, i) => {
          const snd = SOUNDS[key];
          return `
          <button class="btn-answer btn-answer--sound" data-i="${i}">
            <span class="btn-label">${snd.name}<small>（${snd.mim}）</small></span>
            <span class="btn-mark"></span>
          </button>`;
        }).join('')}
      </div>
      <div class="most-feedback" id="mostFeedback"></div>
      <button class="btn-next" id="btnNext">次へ</button>
    </div>
  `;

  document.querySelectorAll('.btn-answer').forEach(btn => {
    btn.addEventListener('click', () => handleMost(btn));
  });
  document.getElementById('btnNext').addEventListener('click', nextQuestion);
}

function handleMost(btn) {
  document.querySelectorAll('.btn-answer').forEach(b => b.disabled = true);
  btn.classList.add('correct');
  btn.querySelector('.btn-mark').textContent = '○';
  const fb = document.getElementById('mostFeedback');
  if (fb) {
    fb.textContent = 'どれも正かい！ ぜんぶに 耳を むけられたね◎';
    fb.classList.add('show');
  }
  document.getElementById('btnNext').classList.add('visible');
}

function handleAnswer(btn, correct) {
  document.querySelectorAll('.btn-answer').forEach(b => b.disabled = true);
  const nextBtn = document.getElementById('btnNext');
  const mark = btn.querySelector('.btn-mark');

  if (Number(btn.dataset.answer) === correct) {
    btn.classList.add('correct');
    mark.textContent = '○';
    state.score++;
  } else {
    btn.classList.add('wrong');
    mark.textContent = '×';
    // 正解のボタンも教える
    document.querySelectorAll('.btn-answer').forEach(b => {
      if (Number(b.dataset.answer) === correct) {
        b.classList.add('correct');
        b.querySelector('.btn-mark').textContent = '○';
      }
    });
  }
  nextBtn.classList.add('visible');
}

function nextQuestion() {
  state.quizIndex++;
  if (state.quizIndex >= state.quiz.length) {
    startReward();
  } else {
    renderQuiz();
  }
}

// ========== REWARD（結果＋ごほうび）==========
function startReward() {
  state.reward = pickRandom(REWARDS);
  state.screen = 'reward';
  render();
}

function gemLabel(r) {
  return r.reading
    ? `<ruby>${r.name}<rt>${r.reading}</rt></ruby>`
    : r.name;
}

function renderReward() {
  setBodyStage(null);
  const total = state.quiz.filter(q => q.type === 'count').length;
  const score = state.score;
  const r = state.reward;
  const c = gemContent(r);

  // 図鑑の中身（原石の名前の下に、そのまま表示）
  const dexHtml = c ? `
      <div class="dex-en">${c.en}</div>
      <div class="dex-table">
        ${dexRow('正体', c.type)}
        ${dexRow('レア度', `<span class="stars">${stars(c.rarity)}</span>`)}
        ${dexRow('硬度', `<span class="stars">${stars(c.hardness)}</span><span class="mohs">（モース硬度 ${c.mohs}）</span>`)}
        ${dexRow('主な産地', c.origin)}
        ${dexRow('特徴と使い道', c.feature)}
        ${dexRow('石言葉', c.words)}
        ${dexRow('豆知識', c.trivia)}
      </div>` : '';

  // クラフトの3択（図鑑の下に、そのまま表示）
  const craftHtml = c ? `
      <div class="craft-heading">これで何か作る</div>
      <div class="craft-options">
        ${c.crafts.map((cr, i) => `
          <button class="craft-option" data-i="${i}">
            <span class="craft-thumb">
              <img src="${craftImg(r, i)}" alt="${cr.name}" onerror="this.parentNode.classList.add('noimg')">
            </span>
            <span class="craft-opt-name">${applyFurigana(cr.name)}</span>
          </button>
        `).join('')}
      </div>` : '';

  app.innerHTML = `
    <div class="screen-reward">
      <div class="reward-score">${total}問中 ${score}問 正かい</div>
      <div class="reward-get">ごほうびをゲット！！</div>
      <div class="gem-wrap">
        <div class="sparkles">
          <span>✨</span><span>✨</span><span>✨</span>
          <span>✨</span><span>✨</span><span>✨</span>
        </div>
        <img class="gem-img" src="${r.img}" alt="${r.name}">
      </div>
      <div class="gem-name">${gemLabel(r)}</div>
      ${dexHtml}
      ${craftHtml}
    </div>
  `;

  document.querySelectorAll('.craft-option').forEach(btn => {
    btn.addEventListener('click', () => {
      state.craftChoice = Number(btn.dataset.i);
      state.screen = 'craftResult';
      render();
    });
  });
}

// ========== 図鑑（ずかん）==========
function dexRow(label, value) {
  return `
    <div class="dex-row">
      <div class="dex-label">${applyFurigana(label)}</div>
      <div class="dex-value">${applyFurigana(value)}</div>
    </div>`;
}

function renderDex() {
  setBodyStage(null);
  const r = state.reward;
  const c = gemContent(r);

  // 図鑑データが無い宝石は、そのままクラフトへ
  if (!c) {
    state.screen = 'craft';
    render();
    return;
  }

  app.innerHTML = `
    <div class="screen-dex">
      <div class="dex-head">
        <img class="dex-gem" src="${r.img}" alt="${r.name}">
        <div class="dex-head-text">
          <div class="dex-name">${gemLabel(r)}</div>
          <div class="dex-en">${c.en}</div>
        </div>
      </div>
      <div class="dex-table">
        ${dexRow('正体', c.type)}
        ${dexRow('レア度', `<span class="stars">${stars(c.rarity)}</span>`)}
        ${dexRow('硬度', `<span class="stars">${stars(c.hardness)}</span><span class="mohs">（モース硬度 ${c.mohs}）</span>`)}
        ${dexRow('主な産地', c.origin)}
        ${dexRow('特徴と使い道', c.feature)}
        ${dexRow('石言葉', c.words)}
        ${dexRow('豆知識', c.trivia)}
      </div>
      <button class="btn-start" id="btnToCraft">これで何か作る →</button>
    </div>
  `;

  document.getElementById('btnToCraft').addEventListener('click', () => {
    state.screen = 'craft';
    render();
  });
}

// ========== クラフト（何を作る？）==========
function renderCraft() {
  setBodyStage(null);
  const r = state.reward;
  const c = gemContent(r);

  app.innerHTML = `
    <div class="screen-craft">
      <div class="craft-heading">さあ、何を作る？</div>
      <div class="craft-sub">${r.name} で作れるもの</div>
      <div class="craft-options">
        ${c.crafts.map((cr, i) => `
          <button class="craft-option" data-i="${i}">
            <span class="craft-thumb">
              <img src="${craftImg(r, i)}" alt="${cr.name}" onerror="this.parentNode.classList.add('noimg')">
            </span>
            <span class="craft-opt-name">${applyFurigana(cr.name)}</span>
          </button>
        `).join('')}
      </div>
    </div>
  `;

  document.querySelectorAll('.craft-option').forEach(btn => {
    btn.addEventListener('click', () => {
      state.craftChoice = Number(btn.dataset.i);
      state.screen = 'craftResult';
      render();
    });
  });
}

// ========== クラフト成功 ==========
function renderCraftResult() {
  setBodyStage(null);
  const r = state.reward;
  const c = gemContent(r);
  const cr = c.crafts[state.craftChoice];

  app.innerHTML = `
    <div class="screen-craft-result">
      <div class="craft-success">クラフト${applyFurigana('成功')}！</div>
      <div class="craft-result-img">
        <img src="${craftImg(r, state.craftChoice)}" alt="${cr.name}" onerror="this.parentNode.classList.add('noimg')">
      </div>
      <div class="craft-result-name">${applyFurigana(cr.name)}</div>
      <div class="craft-result-comment">${applyFurigana(cr.comment)}</div>
      <button class="btn-again" id="btnAgain">もう一度</button>
    </div>
  `;

  document.getElementById('btnAgain').addEventListener('click', () => {
    state.set = pickRandom(SETS);
    state.screen = 'home';
    render();
  });
}

// 初期表示
render();
