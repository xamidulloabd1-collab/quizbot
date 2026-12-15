import { db, Question } from "./schema";

export async function seedMoreQuestions() {
  const count = await db.questions.count();
  if (count >= 50) return;

  const now = Date.now();
  const qs: Omit<Question, "id">[] = [];

  // Matematika (30 ta)
  const mathQ = [
    ["5 + 7 = ?", 12], ["15 - 8 = ?", 7], ["9 × 4 = ?", 36], ["81 ÷ 9 = ?", 9],
    ["12 × 12 = ?", 144], ["25 + 75 = ?", 100], ["100 - 37 = ?", 63], ["8 × 7 = ?", 56],
    ["144 ÷ 12 = ?", 12], ["√144 = ?", 12], ["√64 = ?", 8], ["2³ = ?", 8],
    ["3² = ?", 9], ["5² = ?", 25], ["10² = ?", 100], ["2⁴ = ?", 16],
    ["15% of 200 = ?", 30], ["20% of 150 = ?", 30], ["50% of 80 = ?", 40], ["25% of 400 = ?", 100],
  ];
  mathQ.forEach(([t, c], i) => qs.push({
    type: "numeric", content: { text: t, correct: c, tolerance: 0 },
    explanation: `Javob: ${c}`,
    categoryId: "math", difficulty: i < 7 ? "easy" : i < 14 ? "medium" : "hard",
    tags: ["math"], points: 1000, timeLimit: 20, version: 1, createdAt: now, updatedAt: now, archived: false
  }));

  // Geografiya (30 ta)
  const geoQ = [
    ["Yer yuzidagi eng katta okean?", ["Tinch okeani","Atlantika","Hind","Shimoliy Muz"], "Tinch okeani"],
    ["Eng uzun daryo?", ["Amazon","Nil","Yangtze","Mississippi"], "Nil"],
    ["Eng baland cho'qqi?", ["Everest","K2","Kangchenjunga","Lhotse"], "Everest"],
    ["Eng katta davlat?", ["Rossiya","Kanada","Xitoy","AQSh"], "Rossiya"],
    ["Eng katta cho'l?", ["Sahroi Kabir","Gobi","Kalahari","Atacama"], "Sahroi Kabir"],
    ["Qaysi qit'ada eng ko'p davlat?", ["Afrika","Yevropa","Osiyo","Amerika"], "Afrika"],
    ["O'zbekiston poytaxti?", ["Toshkent","Samarqand","Buxoro","Nukus"], "Toshkent"],
    ["Eng chuqur ko'l?", ["Baykal","Kaspiy","Viktoriya","Superior"], "Baykal"],
    ["Qaysi daryo O'zbekistondan oqadi?", ["Amudaryo","Nil","Volga","Dnepr"], "Amudaryo"],
    ["Eng katta orol?", ["Grenlandiya","Madagaskar","Borneo","Yangi Gvineya"], "Grenlandiya"],
  ];
  geoQ.forEach(([t, opts, correct], i) => {
    const options = (opts as string[]).map((text, idx) => ({ id: String.fromCharCode(97 + idx), text }));
    const correctId = options.find(o => o.text === correct)!.id;
    qs.push({
      type: "single-choice", content: { text: t, options, correctOptionId: correctId },
      explanation: `To'g'ri javob: ${correct}`,
      categoryId: "geo", difficulty: "easy", tags: ["geography"], points: 1000, timeLimit: 20,
      version: 1, createdAt: now, updatedAt: now, archived: false
    });
  });

  // Fan (20 ta)
  const sciQ = [
    "Yerning tabiiy yo'ldoshi — Oy",
    "Quyosh — yulduz",
    "Suvning kimyoviy formulasi H2O",
    "Yorug'lik tezligi 300,000 km/s",
    "Eng kichik hujayra — bakteriya",
    "Fotosintez o'simliklarda bo'ladi",
    "Yurak 4 kameradan iborat",
    "Atom yadrosida proton va neytron bor",
    "Temirning kimyoviy belgisi Fe",
    "Kislorodning belgisi O",
  ];
  sciQ.forEach((stmt, i) => qs.push({
    type: "true-false", content: { statement: stmt, correct: true },
    explanation: "Bu to'g'ri.",
    categoryId: "sci", difficulty: i < 5 ? "easy" : "medium",
    tags: ["science"], points: 1000, timeLimit: 15,
    version: 1, createdAt: now, updatedAt: now, archived: false
  }));

  // IT (20 ta)
  const itQ = [
    ["HTML nima uchun ishlatiladi?", ["Veb sahifa tuzish","Ma'lumotlar bazasi","Dasturlash","Rasm"], "Veb sahifa tuzish"],
    ["CSS nima?", ["Uslublar","Dasturlash tili","Ma'lumotlar bazasi","Server"], "Uslublar"],
    ["JavaScript qaysi turdagi til?", ["Dasturlash","Belgilash","Uslub","Ma'lumot"], "Dasturlash"],
    ["Eng keng tarqalgan brauzer?", ["Chrome","Firefox","Safari","Edge"], "Chrome"],
    ["HTTP nimani anglatadi?", ["HyperText Transfer Protocol","High Tech","Home Transfer","None"], "HyperText Transfer Protocol"],
    ["SQL nima?", ["Ma'lumotlar bazasi tili","Dasturlash","Uslub","Server"], "Ma'lumotlar bazasi tili"],
    ["Git nima?", ["Versiya nazorati","OS","Brauzer","Tahrir"], "Versiya nazorati"],
    ["Python nima?", ["Dasturlash tili","OS","Brauzer","Tahrir"], "Dasturlash tili"],
    ["RAM nimani anglatadi?", ["Random Access Memory","Read Access Memory","Run Access Memory","None"], "Random Access Memory"],
    ["CPU nimani anglatadi?", ["Central Processing Unit","Computer Personal Unit","Central Print Unit","None"], "Central Processing Unit"],
  ];
  itQ.forEach(([t, opts, correct], i) => {
    const options = (opts as string[]).map((text, idx) => ({ id: String.fromCharCode(97 + idx), text }));
    const correctId = options.find(o => o.text === correct)!.id;
    qs.push({
      type: "single-choice", content: { text: t, options, correctOptionId: correctId },
      explanation: `To'g'ri: ${correct}`,
      categoryId: "it", difficulty: "easy", tags: ["it"], points: 1000, timeLimit: 20,
      version: 1, createdAt: now, updatedAt: now, archived: false
    });
  });

  // Ingliz tili (20 ta short text)
  const engWords = [
    ["Apple", "Olma"], ["Book", "Kitob"], ["Water", "Suv"], ["Sun", "Quyosh"],
    ["Moon", "Oy"], ["House", "Uy"], ["Cat", "Mushuk"], ["Dog", "It"],
    ["Tree", "Daraxt"], ["Flower", "Gul"],
  ];
  engWords.forEach(([en, uz]) => qs.push({
    type: "short-text",
    content: { text: `"${en}" so'zining o'zbekcha tarjimasi?`, acceptedAnswers: [uz], caseSensitive: false },
    explanation: `${en} = ${uz}`,
    categoryId: "eng", difficulty: "easy", tags: ["vocabulary"], points: 1000, timeLimit: 25,
    version: 1, createdAt: now, updatedAt: now, archived: false
  }));

  // Tarix (20 ta)
  const histQ = [
    "Amir Temur 1336 yilda tug'ilgan",
    "O'zbekiston 1991 yilda mustaqil bo'ldi",
    "Buyuk Ipak yo'li Osiyo va Yevropani bog'lagan",
    "Samarqand Registon maydoni bilan mashhur",
    "Buxoro qadimiy shahar",
    "Xiva Ichan Qal'a bilan mashhur",
    "Toshkent O'zbekiston poytaxti",
    "Mirzo Ulug'bek astronom bo'lgan",
    "Al-Xorazmiy matematik bo'lgan",
    "Ibn Sino tibbiyot olimi bo'lgan",
  ];
  histQ.forEach((stmt, i) => qs.push({
    type: "true-false", content: { statement: stmt, correct: true },
    explanation: "Bu tarixiy fakt.",
    categoryId: "hist", difficulty: "medium", tags: ["history"], points: 1000, timeLimit: 20,
    version: 1, createdAt: now, updatedAt: now, archived: false
  }));

  // Har biriga unikal ID
  const withIds = qs.map((q, i) => ({ ...q, id: `q-seed-${Date.now()}-${i}` } as Question));
  await db.questions.bulkAdd(withIds);
  console.log(`✅ ${withIds.length} ta qo'shimcha savol qo'shildi`);
}
