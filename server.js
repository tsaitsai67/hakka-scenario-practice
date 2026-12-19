const express = require("express");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

const scenarios = [
  {
    id: "market",
    title: "市場買菜",
    category: "生活情境",
    description: "練習在市場詢問價格、選購蔬菜與結帳。",
    level: "初級",
    turns: [
      { speaker: "店家", hakka: "你愛買麼个？", mandarin: "你想買什麼？", roman: "ngi oi mai ma ge?" },
      { speaker: "學習者", hakka: "𠊎愛買青菜。", mandarin: "我想買青菜。", roman: "ngai oi mai qing coi." },
      { speaker: "店家", hakka: "一斤幾多錢？", mandarin: "一斤多少錢？", roman: "id gin gi do qien?" },
      { speaker: "學習者", hakka: "幾多錢一斤？", mandarin: "一斤多少錢？", roman: "gi do qien id gin?" }
    ],
    vocabulary: ["買（mai）— 買", "青菜（qing coi）— 蔬菜", "幾多（gi do）— 多少", "錢（qien）— 金錢"]
  },
  {
    id: "food",
    title: "餐廳點餐",
    category: "生活情境",
    description: "學習點餐、詢問餐點與表達需求。",
    level: "初級",
    turns: [
      { speaker: "店員", hakka: "你愛食麼个？", mandarin: "你想吃什麼？", roman: "ngi oi si ma ge?" },
      { speaker: "學習者", hakka: "𠊎愛食粄條。", mandarin: "我想吃粄條。", roman: "ngai oi si ban tiau." },
      { speaker: "店員", hakka: "愛食辣無？", mandarin: "要吃辣嗎？", roman: "oi si lat mo?" },
      { speaker: "學習者", hakka: "毋使辣，承蒙你。", mandarin: "不用辣，謝謝你。", roman: "m si lat, siin mung ngi." }
    ],
    vocabulary: ["食（si）— 吃", "粄條（ban tiau）— 粄條", "毋使（m si）— 不用", "承蒙你（siin mung ngi）— 謝謝你"]
  },
  {
    id: "directions",
    title: "問路與交通",
    category: "外出交流",
    description: "練習詢問地點、方向與交通方式。",
    level: "初級",
    turns: [
      { speaker: "學習者", hakka: "請問火車站仰般行？", mandarin: "請問火車站怎麼走？", roman: "qi mun fo con zam ngiong ban hang?" },
      { speaker: "路人", hakka: "直直行，過一條街就到。", mandarin: "直直走，過一條街就到了。", roman: "chid chid hang, go id tiau gie qiu do." },
      { speaker: "學習者", hakka: "行路愛幾久？", mandarin: "走路要多久？", roman: "hang lu oi gi giu?" },
      { speaker: "路人", hakka: "大約十分鐘。", mandarin: "大約十分鐘。", roman: "tai iog si fun zung." }
    ],
    vocabulary: ["請問（qi mun）— 請問", "仰般（ngiong ban）— 怎麼", "直直（chid chid）— 直直地", "幾久（gi giu）— 多久"]
  },
  {
    id: "family",
    title: "家庭日常",
    category: "日常生活",
    description: "練習問候家人、談論日常活動。",
    level: "初級",
    turns: [
      { speaker: "家人", hakka: "今晡日你去哪位？", mandarin: "今天你去哪裡？", roman: "gim bu ngi ngi hi gai vi?" },
      { speaker: "學習者", hakka: "𠊎去學校上課。", mandarin: "我去學校上課。", roman: "ngai hi hog gau song ko." },
      { speaker: "家人", hakka: "幾點轉屋下？", mandarin: "幾點回家？", roman: "gi diam zon vug ha?" },
      { speaker: "學習者", hakka: "下晝五點轉屋下。", mandarin: "下午五點回家。", roman: "ha chiu ng diam zon vug ha." }
    ],
    vocabulary: ["今晡日（gim bu ngi）— 今天", "去哪位（hi gai vi）— 去哪裡", "屋下（vug ha）— 家", "下晝（ha chiu）— 下午"]
  }
];

const records = [];
const quizQuestions = [
  { q: "「𠊎愛買青菜」的華語意思是？", options: ["我想買青菜", "我正在煮飯", "我想去學校"], answer: 0 },
  { q: "「幾多」通常表示什麼？", options: ["什麼時候", "多少", "在哪裡"], answer: 1 },
  { q: "「毋使」的意思是？", options: ["需要", "不可以", "不用"], answer: 2 },
  { q: "「今晡日」是指？", options: ["昨天", "今天", "明天"], answer: 1 },
  { q: "「仰般」的意思是？", options: ["怎麼", "多少", "誰"], answer: 0 }
];

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.get("/api/scenarios", (_req, res) => res.json(scenarios));
app.get("/api/scenarios/:id", (req, res) => {
  const item = scenarios.find(s => s.id === req.params.id);
  if (!item) return res.status(404).json({ error: "找不到此情境" });
  res.json(item);
});

app.post("/api/records", (req, res) => {
  const { learner, scenarioId, transcript, score, mode } = req.body || {};
  if (!scenarioId || !scenarios.some(s => s.id === scenarioId)) {
    return res.status(400).json({ error: "請提供有效的情境編號" });
  }
  const record = {
    id: Date.now().toString(),
    learner: String(learner || "學習者").slice(0, 40),
    scenarioId,
    transcript: String(transcript || "").slice(0, 1000),
    score: Math.max(0, Math.min(100, Number(score) || 0)),
    mode: mode === "quiz" ? "quiz" : "speaking",
    createdAt: new Date().toISOString()
  };
  records.push(record);
  if (records.length > 500) records.shift();
  res.status(201).json(record);
});

app.get("/api/records", (_req, res) => {
  res.json(records.slice(-100).reverse());
});

app.get("/api/leaderboard", (_req, res) => {
  const totals = new Map();
  records.forEach(r => {
    const current = totals.get(r.learner) || { learner: r.learner, points: 0, practices: 0 };
    current.points += r.score;
    current.practices += 1;
    totals.set(r.learner, current);
  });
  res.json([...totals.values()].sort((a, b) => b.points - a.points).slice(0, 10));
});

app.get("/api/quiz", (_req, res) => {
  res.json(quizQuestions.map(({ q, options }, index) => ({ id: index, q, options })));
});

app.post("/api/quiz/submit", (req, res) => {
  const answers = Array.isArray(req.body?.answers) ? req.body.answers : [];
  const correct = quizQuestions.reduce((sum, q, i) => sum + (Number(answers[i]) === q.answer ? 1 : 0), 0);
  res.json({ total: quizQuestions.length, correct, score: Math.round(correct / quizQuestions.length * 100) });
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(PORT, HOST, () => {
  console.log(`客語情境對話練習網已啟動：http://${HOST}:${PORT}`);
});