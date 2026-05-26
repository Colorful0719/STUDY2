const items = [
  {
    id: "froebel-1",
    group: "froebel",
    title: "第一恩物：毛線球",
    hint: "柔軟彩球，用來觀察顏色、方向與動作。",
    image: giftOne(),
  },
  {
    id: "froebel-2",
    group: "froebel",
    title: "第二恩物：球、立方體、圓柱",
    hint: "比較滾動、平面、邊角與形體差異。",
    image: giftTwo(),
  },
  {
    id: "froebel-3",
    group: "froebel",
    title: "第三恩物：八個小立方體",
    hint: "把大立方體拆解為八個相同小方塊。",
    image: giftThree(),
  },
  {
    id: "froebel-4",
    group: "froebel",
    title: "第四恩物：長方體積木",
    hint: "用長方體探索比例、排列與建構。",
    image: giftFour(),
  },
  {
    id: "froebel-5",
    group: "froebel",
    title: "第五恩物：立方體與三角柱",
    hint: "加入斜面與三角形，延伸建構變化。",
    image: giftFive(),
  },
  {
    id: "froebel-6",
    group: "froebel",
    title: "第六恩物：多比例長方體",
    hint: "以柱狀與扁平積木做更精細的組合。",
    image: giftSix(),
  },
  {
    id: "froebel-7",
    group: "froebel",
    title: "第七恩物：平面片",
    hint: "方形、三角形等薄片，用來組合平面圖案。",
    image: flatTablets(),
  },
  {
    id: "froebel-8",
    group: "froebel",
    title: "第八恩物：直線棒",
    hint: "以長短不同的棒探索線條、角度與圖形。",
    image: sticksGift(),
  },
  {
    id: "froebel-9",
    group: "froebel",
    title: "第九恩物：圓環與半圓環",
    hint: "用圓弧、圓環創作曲線與對稱圖案。",
    image: ringsGift(),
  },
  {
    id: "froebel-10",
    group: "froebel",
    title: "第十恩物：點",
    hint: "以小點呈現位置、數量、排列與圖案。",
    image: pointsGift(),
  },
  {
    id: "montessori-1",
    group: "montessori",
    title: "粉紅塔",
    hint: "十個粉紅立方體，辨識大小與序列。",
    image: pinkTower(),
  },
  {
    id: "montessori-2",
    group: "montessori",
    title: "棕色梯",
    hint: "粗細遞減的長方柱，練習視覺辨別。",
    image: brownStair(),
  },
  {
    id: "montessori-3",
    group: "montessori",
    title: "紅棒",
    hint: "長度遞增的紅色長棒，感受長短差異。",
    image: redRods(),
  },
  {
    id: "montessori-4",
    group: "montessori",
    title: "帶柄圓柱體",
    hint: "配對圓柱與洞座，訓練尺寸辨識。",
    image: knobbedCylinders(),
  },
  {
    id: "montessori-5",
    group: "montessori",
    title: "色板",
    hint: "用成對色板進行顏色配對與分類。",
    image: colorTablets(),
  },
  {
    id: "montessori-6",
    group: "montessori",
    title: "金色串珠",
    hint: "以個、十、百、千理解十進位。",
    image: goldenBeads(),
  },
  {
    id: "montessori-7",
    group: "montessori",
    title: "幾何嵌板櫃",
    hint: "認識圓形、多邊形、曲線形與幾何分類。",
    image: materialImage("geometry"),
  },
  {
    id: "montessori-8",
    group: "montessori",
    title: "幾何立體",
    hint: "觸摸球體、立方體、錐體等立體形狀。",
    image: materialImage("solids"),
  },
  {
    id: "montessori-9",
    group: "montessori",
    title: "二項式立方體",
    hint: "以顏色與形體間接預備代數概念。",
    image: materialImage("binomial"),
  },
  {
    id: "montessori-10",
    group: "montessori",
    title: "三項式立方體",
    hint: "透過彩色立方體與長方體建立空間組合。",
    image: materialImage("trinomial"),
  },
  {
    id: "montessori-11",
    group: "montessori",
    title: "音筒",
    hint: "搖動成對音筒，辨識聲音強弱與配對。",
    image: materialImage("sound"),
  },
  {
    id: "montessori-12",
    group: "montessori",
    title: "嗅覺瓶",
    hint: "用氣味配對與分類訓練嗅覺辨別。",
    image: materialImage("smell"),
  },
  {
    id: "montessori-13",
    group: "montessori",
    title: "味覺瓶",
    hint: "分辨甜、鹹、酸、苦等味覺特徵。",
    image: materialImage("taste"),
  },
  {
    id: "montessori-14",
    group: "montessori",
    title: "觸覺板",
    hint: "比較粗糙與光滑，精緻化觸覺。",
    image: materialImage("touch"),
  },
  {
    id: "montessori-15",
    group: "montessori",
    title: "溫覺板",
    hint: "辨識不同材質帶來的冷熱感受。",
    image: materialImage("thermal"),
  },
  {
    id: "montessori-16",
    group: "montessori",
    title: "重量板",
    hint: "比較不同木板的重量差異。",
    image: materialImage("baric"),
  },
  {
    id: "montessori-17",
    group: "montessori",
    title: "數棒",
    hint: "用紅藍相間長棒建立 1 到 10 的量感。",
    image: materialImage("number-rods"),
  },
  {
    id: "montessori-18",
    group: "montessori",
    title: "砂紙數字",
    hint: "以觸覺描摹數字符號與筆順。",
    image: materialImage("sandpaper-number"),
  },
  {
    id: "montessori-19",
    group: "montessori",
    title: "紡錘棒箱",
    hint: "把數量放入 0 到 9 的格中，理解零的概念。",
    image: materialImage("spindle"),
  },
  {
    id: "montessori-20",
    group: "montessori",
    title: "數字與籌碼",
    hint: "以籌碼排列認識奇數與偶數。",
    image: materialImage("cards-counters"),
  },
  {
    id: "montessori-21",
    group: "montessori",
    title: "塞根板",
    hint: "用十位板與數字卡建立 11 到 99 的概念。",
    image: materialImage("seguin"),
  },
  {
    id: "montessori-22",
    group: "montessori",
    title: "郵票遊戲",
    hint: "用不同位值的方片練習四則運算。",
    image: materialImage("stamp"),
  },
  {
    id: "montessori-23",
    group: "montessori",
    title: "加法蛇",
    hint: "用彩色珠串探索十的組合與加法。",
    image: materialImage("snake"),
  },
  {
    id: "montessori-24",
    group: "montessori",
    title: "乘法板",
    hint: "以珠子排列理解乘法的重複加法。",
    image: materialImage("multiplication"),
  },
  {
    id: "montessori-25",
    group: "montessori",
    title: "除法板",
    hint: "把珠子平均分配，建立除法概念。",
    image: materialImage("division"),
  },
  {
    id: "montessori-26",
    group: "montessori",
    title: "分數嵌板",
    hint: "透過圓形分割片理解部分與整體。",
    image: materialImage("fraction"),
  },
  {
    id: "montessori-27",
    group: "montessori",
    title: "砂紙字母",
    hint: "以觸覺描摹字母，連結聲音與書寫動作。",
    image: materialImage("sandpaper-letter"),
  },
  {
    id: "montessori-28",
    group: "montessori",
    title: "可移動字母",
    hint: "用字母片拼出單字，預備書寫與閱讀。",
    image: materialImage("alphabet"),
  },
  {
    id: "montessori-29",
    group: "montessori",
    title: "金屬嵌圖",
    hint: "描繪幾何外框，練習握筆與線條控制。",
    image: materialImage("metal-insets"),
  },
  {
    id: "montessori-30",
    group: "montessori",
    title: "三段卡",
    hint: "用圖片卡、名稱卡、控制卡進行詞彙配對。",
    image: materialImage("three-part"),
  },
  {
    id: "montessori-31",
    group: "montessori",
    title: "文法符號",
    hint: "以形狀與顏色標記名詞、動詞等詞性。",
    image: materialImage("grammar"),
  },
  {
    id: "montessori-32",
    group: "montessori",
    title: "倒水工作",
    hint: "練習手眼協調、控制動作與獨立生活能力。",
    image: materialImage("pouring"),
  },
  {
    id: "montessori-33",
    group: "montessori",
    title: "舀豆工作",
    hint: "用湯匙轉移豆子，訓練小肌肉與專注。",
    image: materialImage("spooning"),
  },
  {
    id: "montessori-34",
    group: "montessori",
    title: "衣飾框",
    hint: "練習鈕扣、拉鍊、扣環與綁帶。",
    image: materialImage("dressing"),
  },
  {
    id: "montessori-35",
    group: "montessori",
    title: "洗桌工作",
    hint: "透過完整流程建立秩序感與照顧環境。",
    image: materialImage("washing"),
  },
  {
    id: "montessori-36",
    group: "montessori",
    title: "擦亮工作",
    hint: "照顧物品並練習循序操作。",
    image: materialImage("polishing"),
  },
  {
    id: "montessori-37",
    group: "montessori",
    title: "地球儀",
    hint: "認識陸地、海洋與地球的整體形象。",
    image: materialImage("globe"),
  },
  {
    id: "montessori-38",
    group: "montessori",
    title: "世界拼圖地圖",
    hint: "用拼圖認識洲、國家或地理位置。",
    image: materialImage("map"),
  },
  {
    id: "montessori-39",
    group: "montessori",
    title: "地形模型",
    hint: "比較島、湖、半島、海灣等地理形態。",
    image: materialImage("landform"),
  },
  {
    id: "montessori-40",
    group: "montessori",
    title: "植物拼圖",
    hint: "認識葉、根、莖、花等植物部位。",
    image: materialImage("botany"),
  },
  {
    id: "montessori-41",
    group: "montessori",
    title: "動物拼圖",
    hint: "辨識動物身體部位與分類特徵。",
    image: materialImage("zoology"),
  },
  {
    id: "montessori-42",
    group: "montessori",
    title: "時間線",
    hint: "以長條圖像理解時間順序與歷史概念。",
    image: materialImage("timeline"),
  },
];

const state = {
  mode: "all",
  currentItems: [],
  selectedImage: null,
  selectedText: null,
  matched: new Set(),
  attempts: 0,
  score: 0,
};

const imageBoard = document.querySelector("#image-board");
const textBoard = document.querySelector("#text-board");
const scoreEl = document.querySelector("#score");
const matchesEl = document.querySelector("#matches");
const attemptsEl = document.querySelector("#attempts");
const feedbackEl = document.querySelector("#feedback");
const dialog = document.querySelector("#win-dialog");
const winSummary = document.querySelector("#win-summary");

document.querySelectorAll(".mode-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".mode-button.is-active").classList.remove("is-active");
    button.classList.add("is-active");
    state.mode = button.dataset.mode;
    startGame();
  });
});

document.querySelector("#reset").addEventListener("click", startGame);
document.querySelector("#play-again").addEventListener("click", () => {
  dialog.close();
  startGame();
});

startGame();

function startGame() {
  const pool = state.mode === "all" ? items : items.filter((item) => item.group === state.mode);
  state.currentItems = shuffle(pool);
  state.selectedImage = null;
  state.selectedText = null;
  state.matched = new Set();
  state.attempts = 0;
  state.score = 0;
  render();
  setFeedback("請選擇一張圖片卡與一張文字卡。");
}

function render() {
  imageBoard.innerHTML = "";
  textBoard.innerHTML = "";

  shuffle(state.currentItems).forEach((item) => imageBoard.appendChild(createImageCard(item)));
  shuffle(state.currentItems).forEach((item) => textBoard.appendChild(createTextCard(item)));
  updateStats();
}

function createImageCard(item) {
  const button = document.createElement("button");
  button.className = "card image-card";
  button.type = "button";
  button.dataset.id = item.id;
  button.dataset.kind = "image";
  button.ariaLabel = `圖片卡：${item.title}`;
  button.innerHTML = `
    <span class="badge ${item.group}">${groupName(item.group)}</span>
    <img src="${item.image}" alt="${item.title}">
  `;
  button.addEventListener("click", () => selectCard(item.id, "image", button));
  return button;
}

function createTextCard(item) {
  const button = document.createElement("button");
  button.className = "card text-card";
  button.type = "button";
  button.dataset.id = item.id;
  button.dataset.kind = "text";
  button.innerHTML = `
    <span class="badge ${item.group}">${groupName(item.group)}</span>
    <strong>${item.title}</strong>
    <span>${item.hint}</span>
  `;
  button.addEventListener("click", () => selectCard(item.id, "text", button));
  return button;
}

function selectCard(id, kind, card) {
  if (state.matched.has(id)) return;

  clearWrong();
  document.querySelectorAll(`.${kind}-card.is-selected`).forEach((el) => el.classList.remove("is-selected"));
  card.classList.add("is-selected");

  if (kind === "image") state.selectedImage = id;
  if (kind === "text") state.selectedText = id;

  if (state.selectedImage && state.selectedText) {
    checkMatch();
  } else {
    setFeedback(kind === "image" ? "已選圖片卡，請選一張文字卡。" : "已選文字卡，請選一張圖片卡。");
  }
}

function checkMatch() {
  state.attempts += 1;

  if (state.selectedImage === state.selectedText) {
    state.score += 10;
    state.matched.add(state.selectedImage);
    markMatched(state.selectedImage);
    const item = items.find((entry) => entry.id === state.selectedImage);
    setFeedback(`配對成功：${item.title}`);
  } else {
    state.score = Math.max(0, state.score - 2);
    markWrong(state.selectedImage, state.selectedText);
    setFeedback("這組還不是同一個教具，再試一次。");
  }

  state.selectedImage = null;
  state.selectedText = null;
  updateStats();

  if (state.matched.size === state.currentItems.length) {
    window.setTimeout(showWin, 280);
  }
}

function markMatched(id) {
  document.querySelectorAll(`[data-id="${id}"]`).forEach((card) => {
    card.classList.remove("is-selected", "is-wrong");
    card.classList.add("is-matched");
  });
}

function markWrong(imageId, textId) {
  document.querySelector(`[data-kind="image"][data-id="${imageId}"]`)?.classList.add("is-wrong");
  document.querySelector(`[data-kind="text"][data-id="${textId}"]`)?.classList.add("is-wrong");
  window.setTimeout(() => {
    clearWrong();
    document.querySelectorAll(".is-selected").forEach((card) => card.classList.remove("is-selected"));
  }, 520);
}

function clearWrong() {
  document.querySelectorAll(".is-wrong").forEach((card) => card.classList.remove("is-wrong"));
}

function updateStats() {
  scoreEl.textContent = state.score;
  matchesEl.textContent = `${state.matched.size}/${state.currentItems.length}`;
  attemptsEl.textContent = state.attempts;
}

function setFeedback(message) {
  feedbackEl.textContent = message;
}

function showWin() {
  winSummary.textContent = `你用了 ${state.attempts} 次嘗試完成 ${state.currentItems.length} 組配對，總分 ${state.score} 分。`;
  dialog.showModal();
}

function shuffle(list) {
  return [...list].sort(() => Math.random() - 0.5);
}

function groupName(group) {
  return group === "froebel" ? "恩物" : "教具";
}

function svg(markup) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(markup)}`;
}

function frame(content) {
  return svg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180" role="img">
      <rect width="180" height="180" rx="18" fill="#f8f4ea"/>
      <rect x="18" y="132" width="144" height="14" rx="7" fill="#d8d0bf"/>
      ${content}
    </svg>
  `);
}

function materialImage(type) {
  const drawings = {
    geometry: `
      <rect x="36" y="46" width="108" height="80" rx="6" fill="#e4dac8" stroke="#9d8d76" stroke-width="3"/>
      <circle cx="64" cy="76" r="16" fill="#2f6690"/>
      <rect x="94" y="60" width="30" height="30" fill="#c9922f"/>
      <path d="M62 112l18-28 18 28z" fill="#2f7d61"/>
    `,
    solids: `
      <circle cx="50" cy="94" r="22" fill="#d94d48"/>
      <rect x="78" y="70" width="38" height="38" fill="#2f6690"/>
      <path d="M128 110l18-56 18 56z" fill="#c9922f"/>
    `,
    binomial: cubeMosaic(["#d94d48", "#2f6690", "#2f6690", "#111111"]),
    trinomial: cubeMosaic(["#d94d48", "#2f6690", "#c9922f", "#111111", "#2f7d61", "#8f6243"]),
    sound: `
      <rect x="44" y="58" width="28" height="58" rx="8" fill="#d94d48"/>
      <rect x="108" y="58" width="28" height="58" rx="8" fill="#2f6690"/>
      <path d="M78 72c12 8 12 22 0 30M102 72c-12 8-12 22 0 30" fill="none" stroke="#20231f" stroke-width="4"/>
    `,
    smell: bottleSet("#2f7d61"),
    taste: bottleSet("#c9922f"),
    touch: `
      <rect x="38" y="52" width="44" height="70" rx="6" fill="#d8d0bf"/>
      <rect x="98" y="52" width="44" height="70" rx="6" fill="#8f6243"/>
      <path d="M45 68h30M45 84h30M45 100h30M106 62l28 52M134 62l-28 52" stroke="#fff" stroke-width="4" opacity=".6"/>
    `,
    thermal: boardSet(["#b8c6cc", "#d8b58b", "#aab098"]),
    baric: boardSet(["#d9c7a7", "#b88955", "#704a32"]),
    "number-rods": `
      <rect x="36" y="46" width="96" height="12" fill="#b4463a"/>
      <rect x="36" y="64" width="84" height="12" fill="#2f6690"/>
      <rect x="36" y="82" width="72" height="12" fill="#b4463a"/>
      <rect x="36" y="100" width="60" height="12" fill="#2f6690"/>
    `,
    "sandpaper-number": sandpaperCard("1 2 3"),
    spindle: `
      <rect x="34" y="74" width="112" height="48" rx="4" fill="#c9922f"/>
      <path d="M56 74v48M78 74v48M100 74v48M122 74v48" stroke="#79552d" stroke-width="3"/>
      <path d="M48 60v56M68 54v62M88 62v54M108 56v60M128 64v52" stroke="#2f6690" stroke-width="4"/>
    `,
    "cards-counters": `
      <rect x="40" y="48" width="30" height="38" rx="4" fill="#fff" stroke="#2f6690" stroke-width="3"/>
      <text x="55" y="74" text-anchor="middle" font-size="22" font-family="Arial" fill="#2f6690">5</text>
      <circle cx="91" cy="58" r="7" fill="#b4463a"/><circle cx="115" cy="58" r="7" fill="#b4463a"/>
      <circle cx="91" cy="82" r="7" fill="#b4463a"/><circle cx="115" cy="82" r="7" fill="#b4463a"/><circle cx="103" cy="106" r="7" fill="#b4463a"/>
    `,
    seguin: `
      <rect x="42" y="48" width="42" height="72" fill="#f4efe3" stroke="#9d8d76" stroke-width="3"/>
      <text x="63" y="78" text-anchor="middle" font-size="22" font-family="Arial" fill="#20231f">10</text>
      <rect x="94" y="58" width="32" height="32" fill="#2f6690"/>
      <text x="110" y="82" text-anchor="middle" font-size="20" font-family="Arial" fill="#fff">7</text>
    `,
    stamp: `
      <rect x="38" y="52" width="26" height="26" fill="#2f7d61"/><rect x="70" y="52" width="26" height="26" fill="#2f6690"/>
      <rect x="102" y="52" width="26" height="26" fill="#b4463a"/><rect x="54" y="86" width="26" height="26" fill="#2f7d61"/>
      <rect x="86" y="86" width="26" height="26" fill="#2f6690"/><rect x="118" y="86" width="26" height="26" fill="#b4463a"/>
    `,
    snake: `
      <path d="M38 96c18-34 42 24 62-8s34-28 48 4" fill="none" stroke="#c9922f" stroke-width="10" stroke-linecap="round"/>
      <circle cx="38" cy="96" r="6" fill="#d94d48"/><circle cx="64" cy="84" r="6" fill="#2f6690"/>
      <circle cx="96" cy="90" r="6" fill="#2f7d61"/><circle cx="126" cy="64" r="6" fill="#d94d48"/>
    `,
    multiplication: pegBoard("#b4463a"),
    division: pegBoard("#2f6690"),
    fraction: `
      <circle cx="90" cy="84" r="38" fill="#f4efe3" stroke="#2f6690" stroke-width="3"/>
      <path d="M90 84V46A38 38 0 0 1 128 84z" fill="#2f6690"/>
      <path d="M90 84h38A38 38 0 0 1 90 122z" fill="#c9922f"/>
      <path d="M90 84v38A38 38 0 0 1 52 84z" fill="#2f7d61"/>
    `,
    "sandpaper-letter": sandpaperCard("a b c"),
    alphabet: `
      <rect x="38" y="50" width="30" height="30" rx="4" fill="#b4463a"/><text x="53" y="73" text-anchor="middle" font-size="23" font-family="Arial" fill="#fff">m</text>
      <rect x="75" y="72" width="30" height="30" rx="4" fill="#2f6690"/><text x="90" y="95" text-anchor="middle" font-size="23" font-family="Arial" fill="#fff">a</text>
      <rect x="112" y="50" width="30" height="30" rx="4" fill="#b4463a"/><text x="127" y="73" text-anchor="middle" font-size="23" font-family="Arial" fill="#fff">t</text>
    `,
    "metal-insets": `
      <rect x="46" y="48" width="88" height="76" rx="4" fill="#2f6690"/>
      <circle cx="90" cy="86" r="25" fill="#f8f4ea"/>
      <circle cx="90" cy="86" r="18" fill="none" stroke="#b4463a" stroke-width="3" stroke-dasharray="5 4"/>
    `,
    "three-part": `
      <rect x="34" y="50" width="34" height="48" rx="3" fill="#fff" stroke="#2f6690" stroke-width="3"/>
      <rect x="74" y="50" width="34" height="48" rx="3" fill="#fff" stroke="#2f7d61" stroke-width="3"/>
      <rect x="114" y="50" width="34" height="48" rx="3" fill="#fff" stroke="#c9922f" stroke-width="3"/>
      <circle cx="51" cy="70" r="10" fill="#d94d48"/><path d="M82 78h18M82 68h18M122 78h18M122 68h18" stroke="#20231f" stroke-width="3"/>
    `,
    grammar: `
      <circle cx="48" cy="84" r="17" fill="#111"/>
      <path d="M78 104l18-40 18 40z" fill="#b4463a"/>
      <rect x="126" y="68" width="32" height="32" rx="3" fill="#2f6690"/>
    `,
    pouring: `
      <path d="M48 60h34l-6 58H54z" fill="#78a9c6" opacity=".8"/>
      <path d="M102 64h34l-6 54h-22z" fill="#d8d0bf"/>
      <path d="M82 72c18 0 14 18 32 18" fill="none" stroke="#2f6690" stroke-width="5"/>
    `,
    spooning: `
      <ellipse cx="70" cy="88" rx="30" ry="18" fill="#d8d0bf"/>
      <path d="M95 82l44-24" stroke="#8f6243" stroke-width="7" stroke-linecap="round"/>
      <circle cx="58" cy="84" r="5" fill="#8f6243"/><circle cx="74" cy="90" r="5" fill="#8f6243"/><circle cx="88" cy="82" r="5" fill="#8f6243"/>
    `,
    dressing: `
      <rect x="46" y="44" width="88" height="86" rx="6" fill="#d8d0bf" stroke="#8f6243" stroke-width="4"/>
      <path d="M90 48v78" stroke="#8f6243" stroke-width="3"/>
      <circle cx="78" cy="70" r="5" fill="#2f6690"/><circle cx="78" cy="92" r="5" fill="#2f6690"/><path d="M96 68h20M96 92h20" stroke="#b4463a" stroke-width="5"/>
    `,
    washing: `
      <rect x="46" y="78" width="86" height="38" rx="5" fill="#8f6243"/>
      <circle cx="66" cy="68" r="10" fill="#78a9c6"/><circle cx="84" cy="62" r="7" fill="#78a9c6"/><circle cx="104" cy="70" r="11" fill="#78a9c6"/>
      <path d="M60 88h56" stroke="#fff" stroke-width="4" opacity=".55"/>
    `,
    polishing: `
      <circle cx="72" cy="86" r="28" fill="#c9922f"/>
      <path d="M96 62l30-18 10 18-32 18z" fill="#d8d0bf"/>
      <path d="M58 84c12 10 26 10 38 0" fill="none" stroke="#fff" stroke-width="4" opacity=".65"/>
    `,
    globe: `
      <circle cx="90" cy="76" r="35" fill="#2f6690"/>
      <path d="M78 48c-14 14-14 42 0 56M102 48c14 14 14 42 0 56M56 76h68" stroke="#fff" stroke-width="3" opacity=".75"/>
      <path d="M70 70l16-8 14 10 18-4-4 18-26 8-20-10z" fill="#2f7d61"/>
      <path d="M90 111v17M66 128h48" stroke="#20231f" stroke-width="5" stroke-linecap="round"/>
    `,
    map: `
      <rect x="38" y="48" width="104" height="72" rx="5" fill="#78a9c6"/>
      <path d="M52 70l18-12 20 10-8 20-22 8zM104 62l24 10-10 24-24-6z" fill="#2f7d61"/>
      <path d="M82 102l16-8 16 12-18 8z" fill="#c9922f"/>
    `,
    landform: `
      <rect x="40" y="52" width="100" height="68" rx="8" fill="#2f6690"/>
      <path d="M62 84c8-24 48-24 56 0-7 24-49 24-56 0z" fill="#2f7d61"/>
      <circle cx="90" cy="84" r="14" fill="#2f6690"/>
    `,
    botany: `
      <path d="M90 120V70" stroke="#2f7d61" stroke-width="6"/>
      <path d="M88 74c-32-22-44 10-16 22 12 5 21-4 16-22zM94 78c34-18 42 16 12 24-12 3-20-7-12-24z" fill="#2f7d61"/>
      <circle cx="90" cy="58" r="15" fill="#d94d48"/>
    `,
    zoology: `
      <ellipse cx="86" cy="86" rx="38" ry="24" fill="#c9922f"/>
      <circle cx="124" cy="80" r="16" fill="#c9922f"/>
      <path d="M48 88l-16-12v24z" fill="#2f6690"/>
      <circle cx="129" cy="76" r="3" fill="#20231f"/>
    `,
    timeline: `
      <path d="M36 92h108" stroke="#2f6690" stroke-width="6" stroke-linecap="round"/>
      <circle cx="52" cy="92" r="9" fill="#b4463a"/><circle cx="84" cy="92" r="9" fill="#c9922f"/><circle cx="116" cy="92" r="9" fill="#2f7d61"/>
      <path d="M52 74v36M84 68v42M116 74v36" stroke="#20231f" stroke-width="3"/>
    `,
  };

  return frame(drawings[type] || drawings.geometry);
}

function flatTablets() {
  return frame(`
    <rect x="42" y="54" width="36" height="36" fill="#2f6690"/>
    <path d="M98 54l38 36H60z" fill="#c9922f"/>
    <path d="M76 104l24-26 24 26-24 20z" fill="#2f7d61"/>
  `);
}

function sticksGift() {
  return frame(`
    <path d="M42 112l86-66M48 52l82 64M34 86h112M90 42v84" stroke="#b4463a" stroke-width="7" stroke-linecap="round"/>
    <circle cx="90" cy="86" r="7" fill="#2f6690"/>
  `);
}

function ringsGift() {
  return frame(`
    <circle cx="66" cy="84" r="26" fill="none" stroke="#c9922f" stroke-width="8"/>
    <path d="M98 58a26 26 0 1 1 0 52" fill="none" stroke="#2f6690" stroke-width="8" stroke-linecap="round"/>
    <circle cx="116" cy="84" r="26" fill="none" stroke="#2f7d61" stroke-width="8"/>
  `);
}

function pointsGift() {
  const dots = Array.from({ length: 25 }, (_, index) => {
    const x = 54 + (index % 5) * 18;
    const y = 48 + Math.floor(index / 5) * 18;
    const colors = ["#b4463a", "#2f6690", "#2f7d61", "#c9922f"];
    return `<circle cx="${x}" cy="${y}" r="5" fill="${colors[index % colors.length]}"/>`;
  }).join("");
  return frame(dots);
}

function cubeMosaic(colors) {
  return `
    <g transform="translate(46 46)">
      ${colors.map((color, index) => {
        const x = (index % 3) * 30;
        const y = Math.floor(index / 3) * 30;
        return `<rect x="${x}" y="${y}" width="30" height="30" fill="${color}" stroke="#f8f4ea" stroke-width="3"/>`;
      }).join("")}
    </g>
  `;
}

function bottleSet(color) {
  return `
    <rect x="44" y="58" width="26" height="58" rx="7" fill="${color}"/>
    <rect x="78" y="50" width="26" height="66" rx="7" fill="${color}" opacity=".82"/>
    <rect x="112" y="58" width="26" height="58" rx="7" fill="${color}"/>
    <rect x="50" y="46" width="14" height="14" fill="#8f6243"/>
    <rect x="84" y="38" width="14" height="14" fill="#8f6243"/>
    <rect x="118" y="46" width="14" height="14" fill="#8f6243"/>
  `;
}

function boardSet(colors) {
  return `
    <rect x="42" y="56" width="28" height="62" rx="4" fill="${colors[0]}"/>
    <rect x="76" y="50" width="28" height="68" rx="4" fill="${colors[1]}"/>
    <rect x="110" y="44" width="28" height="74" rx="4" fill="${colors[2]}"/>
  `;
}

function sandpaperCard(text) {
  return `
    <rect x="42" y="48" width="96" height="74" rx="6" fill="#2f6690"/>
    <rect x="52" y="58" width="76" height="54" rx="4" fill="#f4efe3"/>
    <text x="90" y="91" text-anchor="middle" font-size="22" font-family="Arial" fill="#b4463a">${text}</text>
  `;
}

function pegBoard(color) {
  const pegs = Array.from({ length: 24 }, (_, index) => {
    const x = 52 + (index % 6) * 15;
    const y = 58 + Math.floor(index / 6) * 15;
    return `<circle cx="${x}" cy="${y}" r="4" fill="${color}"/>`;
  }).join("");
  return `
    <rect x="40" y="46" width="100" height="82" rx="6" fill="#f4efe3" stroke="#9d8d76" stroke-width="3"/>
    ${pegs}
  `;
}

function giftOne() {
  return frame(`
    <circle cx="54" cy="76" r="24" fill="#d94d48"/>
    <circle cx="92" cy="58" r="24" fill="#2f7d61"/>
    <circle cx="124" cy="88" r="24" fill="#2f6690"/>
    <path d="M54 52c18 14 20 34 0 48M92 34c19 17 19 34 0 48M124 64c18 15 18 34 0 48" fill="none" stroke="#fff" stroke-width="4" opacity=".62"/>
  `);
}

function giftTwo() {
  return frame(`
    <circle cx="50" cy="91" r="25" fill="#d94d48"/>
    <rect x="79" y="62" width="48" height="48" rx="3" fill="#c9922f"/>
    <ellipse cx="142" cy="64" rx="18" ry="8" fill="#78a9c6"/>
    <rect x="124" y="64" width="36" height="48" fill="#2f6690"/>
    <ellipse cx="142" cy="112" rx="18" ry="8" fill="#265876"/>
  `);
}

function giftThree() {
  return frame(`
    <g transform="translate(52 48)">
      <rect x="0" y="0" width="36" height="36" fill="#c9922f"/>
      <rect x="38" y="0" width="36" height="36" fill="#d7a94f"/>
      <rect x="0" y="38" width="36" height="36" fill="#b9802c"/>
      <rect x="38" y="38" width="36" height="36" fill="#c9922f"/>
      <path d="M20 20h74v74H20z" fill="none" stroke="#79552d" stroke-width="3"/>
      <path d="M57 20v74M20 57h74" stroke="#79552d" stroke-width="3"/>
    </g>
  `);
}

function giftFour() {
  return frame(`
    <g fill="#2f6690" stroke="#1f4d70" stroke-width="2">
      <rect x="36" y="86" width="96" height="18" rx="2"/>
      <rect x="48" y="66" width="96" height="18" rx="2" fill="#4d86ad"/>
      <rect x="60" y="46" width="96" height="18" rx="2" fill="#75a7c2"/>
      <rect x="40" y="106" width="52" height="18" rx="2" fill="#2f7d61"/>
      <rect x="96" y="106" width="52" height="18" rx="2" fill="#2f7d61"/>
    </g>
  `);
}

function giftFive() {
  return frame(`
    <rect x="42" y="84" width="34" height="34" fill="#c9922f"/>
    <rect x="78" y="84" width="34" height="34" fill="#d7a94f"/>
    <path d="M114 118V84l34 34z" fill="#2f7d61"/>
    <path d="M52 82l24-34 24 34z" fill="#b4463a"/>
    <rect x="102" y="48" width="34" height="34" fill="#2f6690"/>
  `);
}

function giftSix() {
  return frame(`
    <g stroke="#6d512f" stroke-width="2">
      <rect x="36" y="98" width="108" height="16" fill="#c9922f"/>
      <rect x="48" y="78" width="84" height="16" fill="#d7a94f"/>
      <rect x="60" y="58" width="60" height="16" fill="#b9802c"/>
      <rect x="36" y="48" width="18" height="48" fill="#4d86ad"/>
      <rect x="126" y="48" width="18" height="48" fill="#4d86ad"/>
    </g>
  `);
}

function pinkTower() {
  return frame(`
    <g fill="#e58aa6" stroke="#bd5f80" stroke-width="2">
      <rect x="48" y="106" width="84" height="18"/>
      <rect x="56" y="88" width="68" height="18"/>
      <rect x="64" y="72" width="52" height="16"/>
      <rect x="72" y="58" width="36" height="14"/>
      <rect x="80" y="46" width="20" height="12"/>
    </g>
  `);
}

function brownStair() {
  return frame(`
    <g fill="#8f6243" stroke="#6a452f" stroke-width="2">
      <rect x="34" y="108" width="96" height="16"/>
      <rect x="46" y="90" width="84" height="18"/>
      <rect x="58" y="70" width="72" height="20"/>
      <rect x="70" y="48" width="60" height="22"/>
    </g>
  `);
}

function redRods() {
  return frame(`
    <g fill="#b4463a">
      <rect x="36" y="44" width="24" height="78" rx="4"/>
      <rect x="66" y="56" width="24" height="66" rx="4"/>
      <rect x="96" y="72" width="24" height="50" rx="4"/>
      <rect x="126" y="88" width="24" height="34" rx="4"/>
    </g>
  `);
}

function knobbedCylinders() {
  return frame(`
    <rect x="34" y="96" width="112" height="26" rx="5" fill="#b88b5e"/>
    <g>
      <ellipse cx="54" cy="90" rx="13" ry="6" fill="#8f6243"/>
      <rect x="41" y="64" width="26" height="26" fill="#a8774e"/>
      <circle cx="54" cy="59" r="5" fill="#5e402d"/>
      <ellipse cx="88" cy="90" rx="11" ry="6" fill="#8f6243"/>
      <rect x="77" y="70" width="22" height="20" fill="#a8774e"/>
      <circle cx="88" cy="65" r="5" fill="#5e402d"/>
      <ellipse cx="120" cy="90" rx="9" ry="6" fill="#8f6243"/>
      <rect x="111" y="76" width="18" height="14" fill="#a8774e"/>
      <circle cx="120" cy="71" r="5" fill="#5e402d"/>
    </g>
  `);
}

function colorTablets() {
  return frame(`
    <g stroke="#5b5d55" stroke-width="2">
      <rect x="42" y="50" width="30" height="52" rx="4" fill="#d94d48"/>
      <rect x="75" y="50" width="30" height="52" rx="4" fill="#2f6690"/>
      <rect x="108" y="50" width="30" height="52" rx="4" fill="#f0c64a"/>
      <rect x="50" y="58" width="14" height="36" fill="#fff" opacity=".24"/>
      <rect x="83" y="58" width="14" height="36" fill="#fff" opacity=".24"/>
      <rect x="116" y="58" width="14" height="36" fill="#fff" opacity=".24"/>
    </g>
  `);
}

function goldenBeads() {
  const beads = Array.from({ length: 10 }, (_, i) => `<circle cx="${46 + i * 8}" cy="94" r="4" fill="#d9a12f"/>`).join("");
  const square = Array.from({ length: 25 }, (_, i) => {
    const x = 52 + (i % 5) * 9;
    const y = 45 + Math.floor(i / 5) * 9;
    return `<circle cx="${x}" cy="${y}" r="3.5" fill="#d9a12f"/>`;
  }).join("");
  return frame(`
    <circle cx="38" cy="94" r="5" fill="#d9a12f"/>
    ${beads}
    <g>${square}</g>
    <rect x="112" y="52" width="32" height="42" fill="#c9922f" opacity=".82"/>
    <path d="M112 52l12-10h32l-12 10zM144 52l12-10v42l-12 10z" fill="#b9802c"/>
  `);
}
