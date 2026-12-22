// ================= إعدادات الصفوف (4 - 12) والشعب =================
const gradeConfig = {
  "4":  { label: "الصف 4 (الرابعة ابتدائي)", cycle: "primary" },
  "5":  { label: "الصف 5 (الخامسة ابتدائي)", cycle: "primary" },
  "6":  { label: "الصف 6 (الأولى متوسط)", cycle: "middle" },
  "7":  { label: "الصف 7 (الثانية متوسط)", cycle: "middle" },
  "8":  { label: "الصف 8 (الثالثة متوسط)", cycle: "middle" },
  "9":  { label: "الصف 9 (الرابعة متوسط)", cycle: "middle" },
  "10": { label: "الصف 10 (الأولى ثانوي)", cycle: "secondary1" },
  "11": { label: "الصف 11 (الثانية ثانوي)", cycle: "secondary23" },
  "12": { label: "الصف 12 (الثالثة ثانوي)", cycle: "secondary23" }
};

const branchesByGrade = {
  "10": [
    { value: "science_tech", label: "علوم وتكنولوجيا" },
    { value: "arts", label: "آداب" }
  ],
  "11": [
    { value: "exp_sciences", label: "علوم تجريبية" },
    { value: "math", label: "رياضيات" },
    { value: "tech_math", label: "تقني رياضي" },
    { value: "management_econ", label: "تسيير واقتصاد" },
    { value: "arts_philosophy", label: "آداب وفلسفة" },
    { value: "foreign_languages", label: "لغات أجنبية" }
  ],
  "12": [
    { value: "exp_sciences", label: "علوم تجريبية" },
    { value: "math", label: "رياضيات" },
    { value: "tech_math", label: "تقني رياضي" },
    { value: "management_econ", label: "تسيير واقتصاد" },
    { value: "arts_philosophy", label: "آداب وفلسفة" },
    { value: "foreign_languages", label: "لغات أجنبية" }
  ]
};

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
    icon: "📚",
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
    name: "الكيمياء",
    icon: "🧪",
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
    name: "علم الفلك",
    icon: "🔭",
    desc: "فصول، وحدات، ودروس علم الفلك",
    trimesters: buildDefaultTrimesters("علم الفلك", "المجموعة الشمسية والنجوم")
  }
];

// ================= حالة التطبيق =================
let currentUser = null;
let quizHistory = [];

// مسار الاختبار (فصل -> وحدة -> درس)
let currentSubject = null;
let currentTrimester = null;
let currentUnit = null;
let currentLesson = null;
let activeQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answeredCurrent = false;

// مسار التمارين PDF (فصل -> وحدة -> درس)
let exSubject = null;
let exTrimester = null;
let exUnit = null;
let exLesson = null;

// كوكي البريد فقط
function setEmailCookie(email) {
  document.cookie = `knowli_email=${encodeURIComponent(email)}; path=/; max-age=2592000; SameSite=Lax`;
}

function getEmailCookie() {
  const match = document.cookie.match(/(?:^|;\s*)knowli_email=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : "";
}

function clearEmailCookie() {
  document.cookie = "knowli_email=; path=/; max-age=0; SameSite=Lax";
}

// ================= تهيئة الصفحة =================
document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  setupNavigation();
  setupGradeBranchDropdown();
  updateAccountUI();
  renderSubjects();
  renderExerciseSubjects();
  renderHistory();

  const savedEmail = getEmailCookie();
  if (savedEmail) {
    await restoreCloudSession(savedEmail);
  }
});

function setupGradeBranchDropdown() {
  const gradeSelect = document.getElementById("grade");
  const branchGroup = document.getElementById("branch-group");
  const branchSelect = document.getElementById("branch");
  if (!gradeSelect || !branchGroup || !branchSelect) return;

  const syncBranches = () => {
    const g = gradeSelect.value;
    const branches = branchesByGrade[g];
    if (branches && branches.length > 0) {
      branchSelect.innerHTML = branches
        .map(b => `<option value="${b.value}">${b.label}</option>`)
        .join("");
      branchSelect.required = true;
      branchGroup.classList.remove("hidden");
    } else {
      branchSelect.innerHTML = "";
      branchSelect.required = false;
      branchGroup.classList.add("hidden");
    }
  };

  gradeSelect.addEventListener("change", syncBranches);
  syncBranches();
}

// ================= المظهر =================
function initTheme() {
  const themeBtn = document.getElementById("theme-toggle");
  if (!themeBtn) return;

  themeBtn.addEventListener("click", async () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    themeBtn.textContent = isDark ? "☀️" : "🌙";

    if (currentUser && currentUser.email) {
      try {
        await fetch(`/api/user/${encodeURIComponent(currentUser.email)}/theme`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ theme: isDark ? "dark" : "light" })
        });
      } catch (err) {
        console.error("Theme sync failed:", err);
      }
    }
  });
}

// ================= التنقل =================
function setupNavigation() {
  const navBtns = document.querySelectorAll(".nav-btn");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const navLinks = document.getElementById("nav-links");

  navBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-target");
      showView(target);
      if (navLinks) navLinks.classList.remove("open");
    });
  });

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }
}

function showView(viewId) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  const targetEl = document.getElementById(viewId);
  if (targetEl) targetEl.classList.add("active");

  const navMap = {
    "home-view": "home-view",
    "trimesters-view": "home-view",
    "units-view": "home-view",
    "lessons-view": "home-view",
    "quiz-view": "home-view",
    "result-view": "home-view",
    "exercises-view": "exercises-view",
    "exercises-trimesters-view": "exercises-view",
    "exercises-units-view": "exercises-view",
    "exercises-lessons-view": "exercises-view",
    "exercises-pdf-view": "exercises-view",
    "stats-view": "stats-view",
    "account-view": "account-view"
  };
  const activeNav = navMap[viewId] || "home-view";

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-target") === activeNav);
  });

  if (viewId === "home-view") renderSubjects();
  if (viewId === "exercises-view") renderExerciseSubjects();
  if (viewId === "stats-view") fetchAndRenderHistory();
  if (viewId === "account-view") updateAccountUI();
}

function getUserContextLabel() {
  if (!currentUser || !gradeConfig[currentUser.grade]) return "جميع الصفوف";
  const gLabel = gradeConfig[currentUser.grade].label;
  const bLabel = getBranchLabel(currentUser.grade, currentUser.branch);
  return bLabel ? `${gLabel} • ${bLabel}` : gLabel;
}

// ================= مسار الاختبارات: مواد -> فصول -> وحدات -> دروس -> أسئلة الدرس فقط =================
function renderSubjects() {
  const grid = document.getElementById("subjects-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const ctxBadge = currentUser && gradeConfig[currentUser.grade]
    ? `<span class="badge" style="margin-top:0.75rem;">${getUserContextLabel()}</span>`
    : "";

  quizDatabase.forEach(subject => {
    const card = document.createElement("div");
    card.className = "subject-card";
    card.innerHTML = `
      <span class="subject-icon">${subject.icon}</span>
      <h3>${subject.name}</h3>
      <p>${subject.desc}</p>
      ${ctxBadge}
    `;
    card.onclick = () => openTrimesters(subject);
    grid.appendChild(card);
  });
}

function openTrimesters(subject) {
  currentSubject = subject;
  document.getElementById("trimester-subject-title").textContent = `${subject.icon} ${subject.name}`;
  document.getElementById("trimester-context-note").textContent = `اختر الفصل الدراسي (${getUserContextLabel()}):`;

  const grid = document.getElementById("trimesters-grid");
  grid.innerHTML = "";

  subject.trimesters.forEach(trim => {
    const card = document.createElement("div");
    card.className = "info-card";
    card.innerHTML = `
      <h3>${trim.name}</h3>
      <p>${trim.units.length} وحدات دراسية</p>
    `;
    card.onclick = () => openUnits(trim);
    grid.appendChild(card);
  });

  showView("trimesters-view");
}

function openUnits(trimester) {
  currentTrimester = trimester;
  document.getElementById("units-title").textContent = `${currentSubject.name} • ${trimester.name}`;
  document.getElementById("units-note").textContent = `اختر الوحدة (${getUserContextLabel()}):`;

  const grid = document.getElementById("units-grid");
  grid.innerHTML = "";

  trimester.units.forEach(unit => {
    const card = document.createElement("div");
    card.className = "info-card";
    card.innerHTML = `
      <h3>${unit.name}</h3>
      <p>${unit.lessons.length} دروس</p>
    `;
    card.onclick = () => openLessons(unit);
    grid.appendChild(card);
  });

  showView("units-view");
}

function openLessons(unit) {
  currentUnit = unit;
  document.getElementById("lessons-title").textContent = `${unit.name}`;
  document.getElementById("lessons-note").textContent = "اختر درساً واحداً — الأسئلة ستكون خاصة بهذا الدرس فقط:";

  const grid = document.getElementById("lessons-grid");
  grid.innerHTML = "";

  unit.lessons.forEach(lesson => {
    const qCount = Array.isArray(lesson.questions) ? lesson.questions.length : 0;
    const card = document.createElement("div");
    card.className = "info-card";
    card.innerHTML = `
      <h3>${lesson.name}</h3>
      <p>${qCount} أسئلة خاصة بهذا الدرس</p>
      <button class="primary-btn" style="margin-top:0.9rem;">ابدأ اختبار الدرس ⬅</button>
    `;
    card.onclick = () => startLessonQuiz(lesson);
    grid.appendChild(card);
  });

  showView("lessons-view");
}

// ================= منطق الاختبار (الدرس المحدد فقط) =================
function startLessonQuiz(lesson) {
  currentLesson = lesson;
  // فلترة صارمة للأسئلة التابعة لهذا الدرس فقط
  activeQuestions = Array.isArray(lesson.questions) ? [...lesson.questions] : [];
  currentQuestionIndex = 0;
  score = 0;

  if (activeQuestions.length === 0) {
    showToast("لا توجد أسئلة مضافة لهذا الدرس بعد.");
    return;
  }

  showView("quiz-view");
  loadQuestion();
}

function loadQuestion() {
  answeredCurrent = false;
  const qData = activeQuestions[currentQuestionIndex];
  const total = activeQuestions.length;

  document.getElementById("quiz-topic-badge").textContent =
    `${currentSubject.name} • ${currentTrimester.name} • ${currentUnit.name} • ${currentLesson.name}`;
  document.getElementById("question-counter").textContent = `السؤال ${currentQuestionIndex + 1} من ${total}`;
  document.getElementById("progress-bar-fill").style.width = `${(currentQuestionIndex / total) * 100}%`;
  document.getElementById("question-text").textContent = qData.q;

  const optionsContainer = document.getElementById("options-container");
  optionsContainer.innerHTML = "";

  document.getElementById("feedback-box").classList.add("hidden");
  document.getElementById("next-question-btn").classList.add("hidden");

  const letters = ["أ", "ب", "ج", "د"];
  qData.options.forEach((optText, index) => {
    const btn = document.createElement("button");
    btn.className = "answer-option";
    btn.innerHTML = `
      <span><strong>${letters[index]}.</strong> ${optText}</span>
      <span class="status-icon"></span>
    `;
    btn.onclick = () => selectAnswer(index, btn);
    optionsContainer.appendChild(btn);
  });
}

function selectAnswer(selectedIndex, btnElement) {
  if (answeredCurrent) return;
  answeredCurrent = true;

  const qData = activeQuestions[currentQuestionIndex];
  const allButtons = document.querySelectorAll(".answer-option");
  const feedbackBox = document.getElementById("feedback-box");

  allButtons.forEach(b => (b.disabled = true));

  if (selectedIndex === qData.answer) {
    score++;
    btnElement.classList.add("correct");
    btnElement.querySelector(".status-icon").textContent = "✔️";
    feedbackBox.textContent = "إجابة صحيحة! أحسنت صنعاً 🎉";
    feedbackBox.className = "feedback-box success";
  } else {
    btnElement.classList.add("wrong");
    btnElement.querySelector(".status-icon").textContent = "❌";
    allButtons[qData.answer].classList.add("correct");
    allButtons[qData.answer].querySelector(".status-icon").textContent = "✔️";
    feedbackBox.textContent = `إجابة خاطئة! الإجابة الصحيحة هي: ${qData.options[qData.answer]}`;
    feedbackBox.className = "feedback-box error";
  }

  feedbackBox.classList.remove("hidden");
  const nextBtn = document.getElementById("next-question-btn");
  nextBtn.textContent = (currentQuestionIndex === activeQuestions.length - 1)
    ? "عرض النتيجة النهائية 🏆"
    : "السؤال التالي ⬅";
  nextBtn.classList.remove("hidden");
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < activeQuestions.length) {
    loadQuestion();
  } else {
    finishQuiz();
  }
}

async function finishQuiz() {
  document.getElementById("progress-bar-fill").style.width = "100%";
  const total = activeQuestions.length;
  const percentage = Math.round((score / total) * 100);
  const ctxLabel = getUserContextLabel();

  document.getElementById("result-subtitle").textContent =
    `${currentSubject.name} • ${currentTrimester.name} • ${currentLesson.name} (${ctxLabel})`;
  document.getElementById("final-score-text").textContent = `${score} / ${total}`;
  document.getElementById("final-percentage").textContent = `${percentage}%`;

  if (currentUser && currentUser.email) {
    const resultObj = {
      userEmail: currentUser.email,
      subject: currentSubject.name,
      subtopic: `${currentTrimester.name} - ${currentUnit.name} - ${currentLesson.name}`,
      level: ctxLabel,
      score,
      total,
      percentage,
      date: new Date().toLocaleDateString("ar-EG")
    };
    try {
      const res = await fetch("/api/history", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(resultObj)
      });
      if (res.ok) {
        await fetchAndRenderHistory();
        showToast("تم حفظ نتيجة الدرس!");
      }
    } catch (err) {
      console.error("Save history failed:", err);
    }
  }

  showView("result-view");
  if (typeof confetti === "function") {
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
  }
}

function restartQuiz() {
  startLessonQuiz(currentLesson);
}

// ================= مسار التمارين PDF (نفس التسلسل: مادة -> فصل -> وحدة -> درس -> PDF للتحميل فقط) =================
function renderExerciseSubjects() {
  const grid = document.getElementById("exercises-subjects-grid");
  if (!grid) return;
  grid.innerHTML = "";

  quizDatabase.forEach(subject => {
    const card = document.createElement("div");
    card.className = "subject-card";
    card.innerHTML = `
      <span class="subject-icon">${subject.icon}</span>
      <h3>${subject.name}</h3>
      <p>تمارين PDF حسب الفصول والدروس</p>
    `;
    card.onclick = () => openExerciseTrimesters(subject);
    grid.appendChild(card);
  });
}

function openExerciseTrimesters(subject) {
  exSubject = subject;
  document.getElementById("ex-trimester-title").textContent = `تمارين ${subject.name} — الفصول`;
  const grid = document.getElementById("ex-trimesters-grid");
  grid.innerHTML = "";

  subject.trimesters.forEach(trim => {
    const card = document.createElement("div");
    card.className = "info-card";
    card.innerHTML = `<h3>${trim.name}</h3><p>${trim.units.length} وحدات</p>`;
    card.onclick = () => openExerciseUnits(trim);
    grid.appendChild(card);
  });

  showView("exercises-trimesters-view");
}

function openExerciseUnits(trimester) {
  exTrimester = trimester;
  document.getElementById("ex-units-title").textContent = `${exSubject.name} • ${trimester.name} — الوحدات`;
  const grid = document.getElementById("ex-units-grid");
  grid.innerHTML = "";

  trimester.units.forEach(unit => {
    const card = document.createElement("div");
    card.className = "info-card";
    card.innerHTML = `<h3>${unit.name}</h3><p>${unit.lessons.length} دروس</p>`;
    card.onclick = () => openExerciseLessons(unit);
    grid.appendChild(card);
  });

  showView("exercises-units-view");
}

function openExerciseLessons(unit) {
  exUnit = unit;
  document.getElementById("ex-lessons-title").textContent = `${unit.name} — الدروس`;
  const grid = document.getElementById("ex-lessons-grid");
  grid.innerHTML = "";

  unit.lessons.forEach(lesson => {
    const card = document.createElement("div");
    card.className = "info-card";
    card.innerHTML = `
      <h3>${lesson.name}</h3>
      <p>عرض وتحميل ملفات PDF الخاصة بالدرس</p>
    `;
    card.onclick = () => openLessonPdfs(lesson);
    grid.appendChild(card);
  });

  showView("exercises-lessons-view");
}

function openLessonPdfs(lesson) {
  exLesson = lesson;
  const userGrade = currentUser ? currentUser.grade : "6";
  const userBranch = currentUser ? currentUser.branch : "all";
  const files = getLessonPdfs(exSubject.id, userGrade, userBranch, exTrimester.id, exUnit.id, lesson.id);

  document.getElementById("pdf-lesson-title").textContent = `📄 ${lesson.name}`;
  document.getElementById("pdf-lesson-meta").textContent =
    `${exSubject.name} • ${exTrimester.name} • ${exUnit.name} (${getUserContextLabel()})`;

  const container = document.getElementById("pdf-list-container");
  const viewerWrap = document.getElementById("pdf-viewer-frame-wrap");
  viewerWrap.classList.add("hidden");

  if (files.length === 0) {
    container.innerHTML = `
      <div class="pdf-item">
        <div>
          <h4>لا يوجد ملف PDF مرفوع لهذا الدرس حالياً</h4>
          <small style="color:var(--text-muted);">يتم إضافة ملفات التمارين مباشرة من قِبل إدارة المنصة.</small>
        </div>
      </div>
    `;
  } else {
    container.innerHTML = files.map((f, idx) => `
      <div class="pdf-item">
        <div>
          <h4>${f.title}</h4>
          <small style="color:var(--text-muted);">ملف PDF للتحميل فقط</small>
        </div>
        <div class="pdf-actions">
          <button class="secondary-btn" onclick="previewPdf(${idx})">👁 معاينة</button>
          <a class="primary-btn" href="${f.url}" download>⬇ تحميل PDF</a>
        </div>
      </div>
    `).join("");
  }

  window.__currentLessonPdfs = files;
  showView("exercises-pdf-view");
}

function previewPdf(index) {
  const files = window.__currentLessonPdfs || [];
  const file = files[index];
  if (!file) return;

  const wrap = document.getElementById("pdf-viewer-frame-wrap");
  const frame = document.getElementById("pdf-viewer-frame");
  const label = document.getElementById("pdf-viewer-label");
  const dl = document.getElementById("pdf-direct-download");

  label.textContent = file.title;
  frame.src = file.url;
  dl.href = file.url;
  wrap.classList.remove("hidden");
}

// ================= السحابة والحساب =================
async function fetchAndRenderHistory() {
  if (!currentUser || !currentUser.email) {
    quizHistory = [];
    renderHistory();
    updateAccountUI();
    return;
  }
  try {
    const res = await fetch(`/api/history/${encodeURIComponent(currentUser.email)}`);
    if (res.ok) quizHistory = await res.json();
  } catch (err) {
    console.error("Fetch history failed:", err);
  }
  renderHistory();
  updateAccountUI();
}

async function deleteQuizHistory() {
  if (!currentUser || !currentUser.email) return showToast("يرجى تسجيل الدخول أولاً");
  if (quizHistory.length === 0) return showToast("سجل الاختبارات فارغ بالفعل");
  if (!confirm("هل أنت متأكد من حذف جميع نتائج الاختبارات نهائياً؟")) return;

  try {
    const res = await fetch(`/api/history/${encodeURIComponent(currentUser.email)}`, { method: "DELETE" });
    if (res.ok) {
      quizHistory = [];
      renderHistory();
      updateAccountUI();
      showToast("تم حذف سجل الاختبارات نهائياً.");
    }
  } catch (err) {
    console.error("Delete history failed:", err);
  }
}

function renderHistory() {
  const historyList = document.getElementById("history-list");
  const deleteBtn = document.getElementById("delete-history-btn");
  if (!historyList) return;

  if (quizHistory.length === 0) {
    if (deleteBtn) deleteBtn.classList.add("hidden");
    historyList.innerHTML = `<p style="text-align:center; color:var(--text-muted);">لا توجد اختبارات مسجلة حتى الآن.</p>`;
    return;
  }

  if (deleteBtn) deleteBtn.classList.remove("hidden");
  historyList.innerHTML = quizHistory.map(item => `
    <div class="history-item">
      <div>
        <h4>${item.subject} - ${item.subtopic}</h4>
        <small style="color:var(--text-muted);">${item.level || ""} • التاريخ: ${item.date}</small>
      </div>
      <div><span class="badge">${item.score} / ${item.total} (${item.percentage}%)</span></div>
    </div>
  `).join("");
}

function showToast(message) {
  let toast = document.getElementById("cloud-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "cloud-toast";
    toast.style.cssText =
      "position:fixed;bottom:20px;left:20px;z-index:9999;background:#4f46e5;color:#fff;padding:12px 18px;border-radius:12px;font-weight:700;box-shadow:0 10px 25px rgba(0,0,0,.25);";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.display = "block";
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => { toast.style.display = "none"; }, 3500);
}

async function restoreCloudSession(email) {
  if (!email) return;
  try {
    const res = await fetch(`/api/user/${encodeURIComponent(email)}`);
    if (!res.ok) return clearEmailCookie();
    currentUser = await res.json();
    const themeBtn = document.getElementById("theme-toggle");
    if (currentUser.theme === "dark") {
      document.body.classList.add("dark-mode");
      if (themeBtn) themeBtn.textContent = "☀️";
    }
    await fetchAndRenderHistory();
    updateAccountUI();
    renderSubjects();
  } catch (err) {
    console.error("Restore session failed:", err);
  }
}

document.getElementById("signup-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const grade = document.getElementById("grade").value;
  const branch = hasBranchForGrade(grade) ? document.getElementById("branch").value : "";

  const userData = {
    name: document.getElementById("username").value.trim(),
    email: document.getElementById("email").value.trim().toLowerCase(),
    grade,
    branch
  };

  try {
    const res = await fetch("/api/user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData)
    });
    if (res.ok) {
      currentUser = await res.json();
      setEmailCookie(currentUser.email);
      await fetchAndRenderHistory();
      updateAccountUI();
      renderSubjects();
      showToast("تم حفظ حسابك وتخصيص الصف والشعبة! 🎉");
    } else {
      const errData = await res.json().catch(() => ({}));
      showToast(errData.error || "حدث خطأ أثناء الحفظ!");
    }
  } catch (err) {
    console.error("Signup failed:", err);
    showToast("تعذر الاتصال بالخادم!");
  }
});

function updateAccountUI() {
  const signupContainer = document.getElementById("signup-container");
  const profileContainer = document.getElementById("profile-container");
  const welcomeHeader = document.getElementById("welcome-user");
  const welcomeSubtitle = document.getElementById("welcome-subtitle");
  const specialBanner = document.getElementById("special-level-banner");
  const specialPerkBox = document.getElementById("special-profile-perk");
  const navAccountBtn = document.getElementById("nav-account-btn");
  const branchBadge = document.getElementById("profile-branch");

  if (currentUser && gradeConfig[currentUser.grade]) {
    const gInfo = gradeConfig[currentUser.grade];
    const bLabel = getBranchLabel(currentUser.grade, currentUser.branch);

    signupContainer.classList.add("hidden");
    profileContainer.classList.remove("hidden");

    document.getElementById("profile-name").textContent = currentUser.name;
    document.getElementById("profile-email").textContent = currentUser.email;
    document.getElementById("profile-grade").textContent = gInfo.label;

    if (bLabel) {
      branchBadge.textContent = `الشعبة: ${bLabel}`;
      branchBadge.classList.remove("hidden");
    } else {
      branchBadge.classList.add("hidden");
    }

    specialPerkBox.textContent = `المحتوى النشط: ${getUserContextLabel()}`;
    welcomeHeader.textContent = `أهلاً بك يا ${currentUser.name} في منصة نولي!`;
    welcomeSubtitle.textContent = `أنت تتصفح الآن الدروس والتمارين الخاصة بـ${getUserContextLabel()}.`;
    specialBanner.textContent = `🌟 ${getUserContextLabel()}`;
    specialBanner.classList.remove("hidden");
    navAccountBtn.textContent = `👨🏻‍🎓 ${currentUser.name}`;

    document.getElementById("total-quizzes-taken").textContent = quizHistory.length;
    if (quizHistory.length > 0) {
      const avg = Math.round(quizHistory.reduce((acc, cur) => acc + cur.percentage, 0) / quizHistory.length);
      document.getElementById("average-score").textContent = `${avg}%`;
    } else {
      document.getElementById("average-score").textContent = "0%";
    }
  } else {
    signupContainer.classList.remove("hidden");
    profileContainer.classList.add("hidden");
    branchBadge.classList.add("hidden");
    welcomeHeader.textContent = "أهلاً بك في منصة نولي!";
    welcomeSubtitle.textContent = "اختر المادة الدراسية ثم حدد الفصل والوحدة والدرس لبدء الاختبار التفاعلي.";
    specialBanner.classList.add("hidden");
    navAccountBtn.textContent = "الحساب / تسجيل";
  }
}

// تسجيل الخروج فقط (يحفظ الحساب والنتائج في قاعدة البيانات)
function logoutUser() {
  if (!currentUser) return;
  if (confirm("هل أنت متأكد من تسجيل الخروج؟ ستبقى بياناتك ونتائجك محفوظة.")) {
    clearEmailCookie();
    currentUser = null;
    quizHistory = [];
    document.body.classList.remove("dark-mode");
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.textContent = "🌙";
    updateAccountUI();
    renderSubjects();
    renderHistory();
    showToast("تم تسجيل الخروج بنجاح");
  }
}