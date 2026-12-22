const TRIMESTERS = [
  { id: "t1", name: "الفصل الأول" },
  { id: "t2", name: "الفصل الثاني" },
  { id: "t3", name: "الفصل الثالث" }
];

// ================= كتالوج ملفات PDF للتمارين (للمطور فقط - بدون رفع من المستخدم) =================
// ضع ملفاتك داخل مجلد /pdfs/exercises/... في المستودع
const pdfCatalog = {
  // مثال مفتاح: `${subjectId}|${grade}|${branchOrAll}|${trimesterId}|${unitId}|${lessonId}`
  "maths|6|all|t1|u1|l1": [
    { title: "سلسلة تمارين الأعداد الطبيعية والعشرية", url: "/pdfs/exercises/maths/g6/t1/u1-l1.pdf" }
  ],
  "physics|10|science_tech|t1|u1|l1": [
    { title: "تمارين تطبيقية: القوى والحركة المستقيمة", url: "/pdfs/exercises/physics/g10/sc/t1/u1-l1.pdf" }
  ]
};

function getLessonPdfs(subjectId, grade, branch, trimesterId, unitId, lessonId) {
  const g = grade || "6";
  const b = hasBranchForGrade(g) ? (branch || "all") : "all";
  const exactKey = `${subjectId}|${g}|${b}|${trimesterId}|${unitId}|${lessonId}`;
  const fallbackKey = `${subjectId}|${g}|all|${trimesterId}|${unitId}|${lessonId}`;
  return pdfCatalog[exactKey] || pdfCatalog[fallbackKey] || [];
}

function hasBranchForGrade(grade) {
  return grade === "10" || grade === "11" || grade === "12";
}

function getBranchLabel(grade, branchValue) {
  const list = branchesByGrade[grade] || [];
  const found = list.find(b => b.value === branchValue);
  return found ? found.label : "";
}

function makeQuestion(q, options, answer) {
  return { q, options, answer };
}

// ================= قاعدة البيانات: مواد -> فصول -> وحدات -> دروس -> أسئلة الدرس فقط =================
function buildDefaultTrimesters(subjectName, defaultLessonTitle) {
  return TRIMESTERS.map((t, tIdx) => ({
    id: t.id,
    name: t.name,
    units: [
      {
        id: `u${tIdx + 1}-1`,
        name: `الوحدة 1 (${t.name})`,
        lessons: [
          {
            id: `l${tIdx + 1}-1`,
            name: defaultLessonTitle || `الدرس 1 - ${subjectName}`,
            questions: [
              makeQuestion(
                `سؤال تدريبي خاص بدرس "${defaultLessonTitle || `الدرس 1 - ${subjectName}`}" في ${t.name}: ما الهدف الأساسي من هذا الدرس؟`,
                ["فهم المفاهيم الأساسية للدرس", "تجاوز المنهج", "لا شيء مما سبق", "حفظ عشوائي"],
                0
              )
            ]
          },
          {
            id: `l${tIdx + 1}-2`,
            name: `الدرس 2 - تطبيقات ${t.name}`,
            questions: [
              makeQuestion(
                `اختبار خاص بالدرس 2 فقط (${subjectName} - ${t.name}): أي خيار يمثل تطبيقاً صحيحاً؟`,
                ["التطبيق الأول", "التطبيق الثاني", "التطبيق الثالث", "التطبيق الرابع"],
                0
              )
            ]
          }
        ]
      }
    ]
  }));
}

const quizDatabase = [
  {
    id: "english",
    name: "اللغة الإنجليزية",
    icon: "🇬🇧",
    desc: "فصول، وحدات، ودروس اللغة الإنجليزية",
    trimesters: buildDefaultTrimesters("اللغة الإنجليزية", "Reading & Vocabulary")
  },
  {
    id: "maths",
    name: "الرياضيات",
    icon: "📐",
    desc: "فصول، وحدات، ودروس الرياضيات",
    trimesters: [
      {
        id: "t1",
        name: "الفصل الأول",
        units: [
          {
            id: "u1",
            name: "الوحدة 1: الأعداد والحساب",
            lessons: [
              {
                id: "l1",
                name: "الدرس 1: العمليات على الأعداد",
                questions: [
                  makeQuestion("في درس العمليات على الأعداد: ما ناتج 24 + 18؟", ["42", "32", "52", "44"], 0),
                  makeQuestion("ما ناتج 15 ÷ 3؟", ["3", "5", "6", "12"], 1)
                ]
              },
              {
                id: "l2",
                name: "الدرس 2: المعادلات البسيطة",
                questions: [
                  makeQuestion("إذا كان 3x + 5 = 20، فما قيمة x؟", ["3", "5", "15", "7"], 1)
                ]
              }
            ]
          }
        ]
      },
      ...TRIMESTERS.slice(1).map((t, i) => ({
        id: t.id,
        name: t.name,
        units: buildDefaultTrimesters("الرياضيات", `درس ${t.name} في الرياضيات`)[i + 1].units
      }))
    ]
  },
  {
    id: "physics",
    name: "الفيزياء",
    icon: "⚡",
    desc: "فصول، وحدات، ودروس الفيزياء",
    trimesters: buildDefaultTrimesters("الفيزياء", "القوى والحركة")
  },
  {
    id: "chemistry",
    name: "الفرنسية",
    icon: "🇫🇷",
    desc: "فصول، وحدات، ودروس الكيمياء",
    trimesters: buildDefaultTrimesters("الكيمياء", "الذرة والتفاعلات")
  },
  {
    id: "geography",
    name: "الجغرافيا",
    icon: "🌍",
    desc: "فصول، وحدات، ودروس الجغرافيا",
    trimesters: buildDefaultTrimesters("الجغرافيا", "التضاريس والمناخ")
  },
  {
    id: "history",
    name: "التاريخ",
    icon: "🏛️",
    desc: "فصول، وحدات، ودروس التاريخ",
    trimesters: buildDefaultTrimesters("التاريخ", "الحضارات والوثائق")
  },
  {
    id: "science",
    name: "العلوم العامة والأحياء",
    icon: "🧬",
    desc: "فصول، وحدات، ودروس العلوم والأحياء",
    trimesters: buildDefaultTrimesters("العلوم العامة والأحياء", "الخلية والوظائف الحيوية")
  },
  {
    id: "astronomy",
    name: "الأدب العربي",
    icon: "📜",
    desc: "فصول، وحدات، ودروس الأدب العربي",
    trimesters: buildDefaultTrimesters("الأدب العربي", "المجموعة الشمسية والنجوم")
  }
];