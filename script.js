const levelConfig = {
  primary: {
    label: "المرحلة الابتدائية",
    bannerText: "🌟 وضع المرحلة الابتدائية مفعّل",
    perkText: "المحتوى الخاص بالمرحلة الابتدائية نشط!"
  },
  middle: {
    label: "المرحلة المتوسطة",
    bannerText: "📘 وضع المرحلة المتوسطة مفعّل",
    perkText: "المحتوى الخاص بالمرحلة المتوسطة نشط!"
  },
  secondary: {
    label: "المرحلة الثانوية",
    bannerText: "🎓 وضع المرحلة الثانوية مفعّل",
    perkText: "المحتوى الخاص بالمرحلة الثانوية نشط!"
  }
};

function makeQuestion(level, q, options, answer) {
  return { level, q, options, answer };
}

const quizDatabase = [
  {
    id: "english",
    name: "اللغة الإنجليزية",
    icon: "📚",
    desc: "الأدب، الكتابة، القواعد، والمفردات",
    subtopics: [
      {
        id: "literature",
        name: "الأدب الإنجليزي (Literature)",
        questions: [
          makeQuestion("primary", "ما معنى كلمة 'Story' في اللغة الإنجليزية؟", ["قصة", "مدرسة", "مدينة", "كتاب"], 0),
          makeQuestion("middle", "من هو مؤلف مسرحية 'هاملت' (Hamlet) الشهيرة؟", ["تشارلز ديكنز", "ويليام شكسبير", "جين أوستن", "مارك توين"], 1),
          makeQuestion("secondary", "ما هو النوع الأدبي لرواية '1984' لجورج أورويل؟", ["خيال علمي ديستوبي", "شعر رومانسي", "سيرة ذاتية", "مسرح كوميدي"], 0),
          makeQuestion("secondary", "ماذا يُطلق على التشبيه غير المباشر دون استخدام 'like' أو 'as'؟", ["Metaphor", "Simile", "Alliteration", "Onomatopoeia"], 0)
        ]
      },
      {
        id: "writing",
        name: "مهارات الكتابة (Writing)",
        questions: [
          makeQuestion("primary", "بأي حرف كبير يجب أن تبدأ الجملة الإنجليزية دائماً؟", ["Capital Letter", "Small Letter", "Number", "Comma"], 0),
          makeQuestion("middle", "ما هي الجملة التي تلخص الفكرة الرئيسية في الفقرة الإنجليزية؟", ["Closing Sentence", "Topic Sentence", "Hook", "Transition"], 1),
          makeQuestion("secondary", "أي علامة ترقيم تُستخدم لربط جملتين مستقلتين مرتبطتين وثيقاً بدون أداة ربط؟", ["الفاصلة (,)", "الفاصلة المنقوطة (;)", "علامة الاستفهام (?)", "النقطتان (:)"], 1)
        ]
      },
      {
        id: "grammar",
        name: "القواعد (Grammar)",
        questions: [
          makeQuestion("primary", "اختر الضمير الصحيح مع المفرد المذكر: ____ is a boy.", ["He", "She", "They", "We"], 0),
          makeQuestion("middle", "اختر الفعل الصحيح: She ____ to school every day.", ["go", "goes", "going", "gone"], 1),
          makeQuestion("secondary", "اختر الصيغة الصحيحة: If I ____ enough time, I would travel.", ["have", "had", "has", "having"], 1)
        ]
      },
      {
        id: "vocabulary",
        name: "المفردات (Vocabulary)",
        questions: [
          makeQuestion("primary", "ما معنى كلمة 'Apple'؟", ["تفاحة", "موزة", "برتقالة", "عنب"], 0),
          makeQuestion("middle", "ما هو مرادف كلمة 'Enormous'؟", ["صغير جداً", "ضخم جداً", "سريع", "قديم"], 1),
          makeQuestion("secondary", "ما هو عكس كلمة 'Ephemeral' (سريع الزوال)؟", ["Permanent", "Brief", "Fragile", "Temporary"], 0)
        ]
      }
    ]
  },
  {
    id: "maths",
    name: "الرياضيات",
    icon: "📐",
    desc: "الجبر، الهندسة، التفاضل، والإحصاء",
    subtopics: [
      {
        id: "algebra",
        name: "الجبر والمعادلات",
        questions: [
          makeQuestion("primary", "ما هو ناتج جمع 24 + 18؟", ["42", "32", "52", "44"], 0),
          makeQuestion("middle", "إذا كان 3x + 5 = 20، فما هي قيمة x؟", ["3", "5", "15", "7"], 1),
          makeQuestion("secondary", "ما هو ناتج تحليل العبارة التربيعية: x² - 9؟", ["(x-3)(x-3)", "(x+3)(x+3)", "(x-3)(x+3)", "(x-9)(x+1)"], 2)
        ]
      },
      {
        id: "geometry",
        name: "الهندسة المستوية",
        questions: [
          makeQuestion("primary", "كم عدد أضلاع الشكل المربع؟", ["3 أضلاع", "4 أضلاع", "5 أضلاع", "6 أضلاع"], 1),
          makeQuestion("middle", "كم يبلغ مجموع قياسات الزوايا الداخلية للمثلث؟", ["90 درجة", "180 درجة", "270 درجة", "360 درجة"], 1),
          makeQuestion("secondary", "في مثلث قائم الزاوية طول ضلعيه 6 سم و8 سم، ما طول الوتر؟", ["10 سم", "14 سم", "12 سم", "48 سم"], 0)
        ]
      },
      {
        id: "calculus",
        name: "التفاضل والتكامل",
        questions: [
          makeQuestion("primary", "إذا كان لدينا 15 تفاحة وقسمناها على 3 أطفال بالتساوي، فكم يأخذ كل طفل؟", ["3", "5", "6", "12"], 1),
          makeQuestion("middle", "ما هي قيمة 2³ (2 أس 3)؟", ["6", "8", "9", "5"], 1),
          makeQuestion("secondary", "ما هي مشتقة الدالة f(x) = x³ بالنسبة إلى x؟", ["3x", "x²", "3x²", "3x³"], 2)
        ]
      }
    ]
  },
  {
    id: "physics",
    name: "الفيزياء",
    icon: "⚡",
    desc: "الميكانيكا، الكهرباء، البصريات، والطاقة",
    subtopics: [
      {
        id: "mechanics",
        name: "الميكانيكا والحركة",
        questions: [
          makeQuestion("primary", "ما الذي يسبب سقوط الأجسام نحو الأرض؟", ["الجاذبية الأرضية", "الرياح", "الضوء", "الصوت"], 0),
          makeQuestion("middle", "ما هي وحدة قياس القوة في النظام الدولي؟", ["الجول", "النيوتن", "الواط", "الباسكال"], 1),
          makeQuestion("secondary", "ينص قانون نيوتن الثاني على أن محصلة القوى المؤثرة في جسم تساوي:", ["الكتلة × التسارع", "الكتلة ÷ السرعة", "الوزن ÷ الكتلة", "السرعة × الزمن"], 0)
        ]
      },
      {
        id: "electricity",
        name: "الكهرباء والمغناطيسية",
        questions: [
          makeQuestion("primary", "أي مادة من التالية توصل الكهرباء بشكل أفضل؟", ["النحاس", "الخشب", "البلاستيك", "المطاط"], 0),
          makeQuestion("middle", "ما هو الجهاز المستخدم لقياس شدة التيار الكهربائي؟", ["الفولتميتر", "الأميتر", "الأوميتر", "الباروميتر"], 1),
          makeQuestion("secondary", "حسب قانون أوم، الجهد الكهربائي (V) يساوي:", ["I × R", "I / R", "R / I", "I + R"], 0)
        ]
      }
    ]
  },
  {
    id: "chemistry",
    name: "الكيمياء",
    icon: "🧪",
    desc: "الجدول الدوري، التفاعلات، والكيمياء العضوية",
    subtopics: [
      {
        id: "periodic",
        name: "الجدول الدوري والعناصر",
        questions: [
          makeQuestion("primary", "ما هي حالات المادة الثلاث الشائعة؟", ["الصلبة والسائلة والغازية", "الحرارة والبرودة والضوء", "الحديد والماء والهواء", "الذرة والجزيء والخلية"], 0),
          makeQuestion("middle", "ما هو الرمز الكيميائي لعنصر الذهب؟", ["Ag", "Fe", "Au", "Gd"], 2),
          makeQuestion("secondary", "ما هو العدد الذري للأكسجين؟", ["6", "7", "8", "16"], 2)
        ]
      },
      {
        id: "acids",
        name: "الأحماض والقواعد",
        questions: [
          makeQuestion("primary", "أي من المواد التالية طعمها حامض عادةً؟", ["عصير الليمون", "السكر", "الماء النقي", "الملح"], 0),
          makeQuestion("middle", "ما هي قيمة الرقم الهيدروجيني (pH) للماء النقي المتعادل؟", ["0", "5", "7", "14"], 2),
          makeQuestion("secondary", "تُحول الأحماض لون ورقة عباد الشمس الزرقاء إلى اللون:", ["الأخضر", "الأحمر", "الأصفر", "الأسود"], 1)
        ]
      }
    ]
  },
  {
    id: "geography",
    name: "الجغرافيا",
    icon: "🌍",
    desc: "التضاريس، المناخ، والقارات",
    subtopics: [
      {
        id: "landforms",
        name: "التضاريس والقارات",
        questions: [
          makeQuestion("primary", "كم عدد القارات في العالم؟", ["5 قارات", "7 قارات", "6 قارات", "8 قارات"], 1),
          makeQuestion("middle", "ما هو أطول نهر في العالم؟", ["نهر الأمازون", "نهر النيل", "نهر المسيسيبي", "نهر اليانغتسي"], 1),
          makeQuestion("secondary", "في أي قارة تقع جبال الأنديز؟", ["آسيا", "أوروبا", "أمريكا الجنوبية", "أفريقيا"], 2)
        ]
      },
      {
        id: "climate",
        name: "المناخ والطقس",
        questions: [
          makeQuestion("primary", "ما هو الفصل الذي تتساقط فيه أوراق الأشجار عادةً؟", ["الخريف", "الصيف", "الربيع", "الشتاء"], 0),
          makeQuestion("middle", "ما هو الخط الوهمي الذي يقسم الأرض إلى نصفين شمالي وجنوبي؟", ["خط غرينتش", "خط الاستواء", "مدار السرطان", "مدار الجدي"], 1),
          makeQuestion("secondary", "أي طبقة من الغلاف الجوي تحتوي على أعلى تركيز لطبقة الأوزون؟", ["التروبوسفير", "الستراتوسفير", "الميزوسفير", "الإكسوسفير"], 1)
        ]
      }
    ]
  },
  {
    id: "history",
    name: "التاريخ",
    icon: "🏛️",
    desc: "الحضارات القديمة، التاريخ الإسلامي، والحديث",
    subtopics: [
      {
        id: "ancient",
        name: "الحضارات القديمة",
        questions: [
          makeQuestion("primary", "أين توجد الأهرامات الشهيرة؟", ["مصر", "اليابان", "البرازيل", "كندا"], 0),
          makeQuestion("middle", "أين نشأت حضارة بلاد الرافدين (سومر وبابل)؟", ["مصر", "العراق", "اليونان", "الصين"], 1),
          makeQuestion("secondary", "ما اسم الكتابة القديمة التي استخدمها المصريون القدماء؟", ["المسمارية", "الهيروغليفية", "الفينيقية", "اللاتينية"], 1)
        ]
      },
      {
        id: "islamic",
        name: "التاريخ الإسلامي",
        questions: [
          makeQuestion("primary", "في أي مدينة وُلد النبي محمد ﷺ؟", ["المدينة المنورة", "مكة المكرمة", "الطائف", "القدس"], 1),
          makeQuestion("middle", "من هو الخليفة الذي أمر بجمع القرآن الكريم في مصحف واحد لأول مرة؟", ["عمر بن الخطاب", "أبو بكر الصديق", "عثمان بن عفان", "علي بن أبي طالب"], 1),
          makeQuestion("secondary", "في أي مدينة تأسس بيت الحكمة الشهير في العصر العباسي؟", ["دمشق", "بغداد", "القاهرة", "قرطبة"], 1)
        ]
      }
    ]
  },
  {
    id: "science",
    name: "العلوم العامة والأحياء",
    icon: "🧬",
    desc: "الخلية، جسم الإنسان، والبيئة",
    subtopics: [
      {
        id: "biology",
        name: "علم الأحياء والخلية",
        questions: [
          makeQuestion("primary", "أي جزء من النبات يمتص الماء من التربة؟", ["الجذور", "الأوراق", "الزهرة", "الثمرة"], 0),
          makeQuestion("middle", "ما هو الجزء المسؤول عن إنتاج الطاقة في الخلية؟", ["النواة", "الميتوكوندريا", "الريبوسوم", "الغشاء البلازمي"], 1),
          makeQuestion("secondary", "ما هي العملية التي تحول فيها النباتات الطاقة الضوئية إلى طاقة كيميائية؟", ["التنفس الخلوي", "البناء الضوئي", "النتح", "التخمر"], 1)
        ]
      },
      {
        id: "humanbody",
        name: "أجهزة جسم الإنسان",
        questions: [
          makeQuestion("primary", "ما هو العضو المسؤول عن حاسة البصر؟", ["الأذن", "العين", "الأنف", "اللسان"], 1),
          makeQuestion("middle", "ما هو أكبر عضو في جسم الإنسان؟", ["الكبد", "الجلد", "الدماغ", "الرئتان"], 1),
          makeQuestion("secondary", "كم عدد حجرات القلب في جسم الإنسان؟", ["حجرتان", "3 حجرات", "4 حجرات", "5 حجرات"], 2)
        ]
      }
    ]
  },
  {
    id: "astronomy",
    name: "علم الفلك",
    icon: "🔭",
    desc: "المجموعة الشمسية، النجوم، والمجرات",
    subtopics: [
      {
        id: "solarsystem",
        name: "المجموعة الشمسية",
        questions: [
          makeQuestion("primary", "ما هو الجرم السماوي الذي يضيء نهارنا ويعطينا الدفء؟", ["القمر", "الشمس", "المريخ", "زحل"], 1),
          makeQuestion("middle", "ما هو أكبر كوكب في مجموعتنا الشمسية؟", ["زحل", "المشتري", "أورانوس", "الأرض"], 1),
          makeQuestion("secondary", "أي كوكب يُعرف باسم 'الكوكب الأحمر' بسبب أكسيد الحديد على سطحه؟", ["الزهرة", "المريخ", "عطارد", "نبتون"], 1)
        ]
      },
      {
        id: "galaxies",
        name: "النجوم والمجرات",
        questions: [
          makeQuestion("primary", "متى نرى النجوم في السماء بشكل أوضح؟", ["في الليل", "في الظهيرة", "وقت الشروق", "وقت الغروب"], 0),
          makeQuestion("middle", "ما اسم المجرة التي تقع فيها مجموعتنا الشمسية؟", ["المرأة المسلسلة", "درب التبانة", "سحابة ماجلان", "المجرة البيضاوية"], 1),
          makeQuestion("secondary", "ما هو أقرب نجم إلى كوكب الأرض؟", ["الشعرى اليمانية", "الشمس", "نجم الشمال", "قنطورس"], 1)
        ]
      }
    ]
  }
];

// متغيرات حالة الاختبار
let currentUser = null;
let quizHistory = [];
let currentSubject = null;
let currentSubtopic = null;
let activeQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answeredCurrent = false;

// كوكي خفيفة لحفظ البريد فقط (بدون localStorage) لإعادة التحميل من السحابة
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

// عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", async () => {
  initTheme();
  setupNavigation();
  updateAccountUI();
  renderSubjects();
  renderHistory();

  const savedEmail = getEmailCookie();
  if (savedEmail) {
    await restoreCloudSession(savedEmail);
  }
});

// ================= الحصول على أسئلة الفرع حسب المرحلة =================
function getQuestionsForUserLevel(subtopic) {
  if (!currentUser || !currentUser.grade) {
    return subtopic.questions;
  }
  const filtered = subtopic.questions.filter(q => q.level === currentUser.grade);
  return filtered.length > 0 ? filtered : subtopic.questions;
}

// ================= 1. إدارة المظهر (الليلي والنهاري) =================
function initTheme() {
  const themeBtn = document.getElementById("theme-toggle");
  if (!themeBtn) return;

  themeBtn.addEventListener("click", async () => {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    const theme = isDark ? "dark" : "light";
    themeBtn.textContent = isDark ? "☀️" : "🌙";

    if (currentUser && currentUser.email) {
      try {
        await fetch(`/api/user/${encodeURIComponent(currentUser.email)}/theme`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ theme })
        });
      } catch (err) {
        console.error("Theme sync failed:", err);
      }
    }
  });
}

// ================= 2. التنقل والقائمة =================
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

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.toggle("active", btn.getAttribute("data-target") === viewId);
  });

  if (viewId === "home-view") renderSubjects();
  if (viewId === "stats-view") fetchAndRenderHistory();
  if (viewId === "account-view") updateAccountUI();
}

// ================= 3. عرض المواد والفروع =================
function renderSubjects() {
  const grid = document.getElementById("subjects-grid");
  if (!grid) return;
  grid.innerHTML = "";

  quizDatabase.forEach(subject => {
    const card = document.createElement("div");
    card.className = "subject-card";
    const levelBadge = currentUser && levelConfig[currentUser.grade]
      ? `<span class="badge" style="margin-top: 0.75rem;">${levelConfig[currentUser.grade].label}</span>`
      : "";

    card.innerHTML = `
      <span class="subject-icon">${subject.icon}</span>
      <h3>${subject.name}</h3>
      <p>${subject.desc}</p>
      ${levelBadge}
    `;
    card.onclick = () => openSubtopics(subject);
    grid.appendChild(card);
  });
}

function openSubtopics(subject) {
  currentSubject = subject;
  const levelInfo = currentUser && levelConfig[currentUser.grade] ? levelConfig[currentUser.grade] : null;

  document.getElementById("selected-subject-title").textContent = `${subject.icon} ${subject.name}`;
  document.getElementById("subtopic-level-note").textContent = levelInfo
    ? `اختر الفرع الذي ترغب في التدرب عليه (أسئلة ${levelInfo.label}):`
    : "اختر الفرع الذي ترغب في التدرب عليه:";

  const grid = document.getElementById("subtopics-grid");
  grid.innerHTML = "";

  subject.subtopics.forEach(sub => {
    const levelQuestions = getQuestionsForUserLevel(sub);
    const card = document.createElement("div");
    card.className = "subtopic-card";
    card.innerHTML = `
      <h3>${sub.name}</h3>
      <p>${levelQuestions.length} أسئلة تفاعلية${levelInfo ? ` • ${levelInfo.label}` : ""}</p>
      <button class="primary-btn" style="margin-top: 1rem;">ابدأ التدريب ⬅</button>
    `;
    card.onclick = () => startQuiz(sub);
    grid.appendChild(card);
  });

  showView("subtopics-view");
}

// ================= 4. منطق الاختبار =================
function startQuiz(subtopic) {
  currentSubtopic = subtopic;
  activeQuestions = getQuestionsForUserLevel(subtopic);
  currentQuestionIndex = 0;
  score = 0;
  showView("quiz-view");
  loadQuestion();
}

function loadQuestion() {
  answeredCurrent = false;
  const qData = activeQuestions[currentQuestionIndex];
  const total = activeQuestions.length;
  const levelName = currentUser && levelConfig[currentUser.grade] ? ` • ${levelConfig[currentUser.grade].label}` : "";

  document.getElementById("quiz-topic-badge").textContent = `${currentSubject.name} • ${currentSubtopic.name}${levelName}`;
  document.getElementById("question-counter").textContent = `السؤال ${currentQuestionIndex + 1} من ${total}`;
  document.getElementById("progress-bar-fill").style.width = `${(currentQuestionIndex / total) * 100}%`;
  document.getElementById("question-text").textContent = qData.q;

  const optionsContainer = document.getElementById("options-container");
  optionsContainer.innerHTML = "";

  const feedbackBox = document.getElementById("feedback-box");
  feedbackBox.classList.add("hidden");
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
  const levelLabel = currentUser && levelConfig[currentUser.grade] ? levelConfig[currentUser.grade].label : "جميع المراحل";

  document.getElementById("result-subtitle").textContent = `${currentSubject.name} - ${currentSubtopic.name} (${levelLabel})`;
  document.getElementById("final-score-text").textContent = `${score} / ${total}`;
  document.getElementById("final-percentage").textContent = `${percentage}%`;

  if (currentUser && currentUser.email) {
    const resultObj = {
      userEmail: currentUser.email,
      subject: currentSubject.name,
      subtopic: currentSubtopic.name,
      level: levelLabel,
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
        showToast("تم حفظ نتيجة الاختبار!");
      } else {
        showToast("تعذر حفظ النتيجة");
      }
    } catch (err) {
      console.error("Save history failed:", err);
      showToast("تعذر الاتصال بالخادم لحفظ النتيجة");
    }
  } else {
    showToast("أنشئ حساباً لحفظ نتائجك");
  }

  showView("result-view");

  if (typeof confetti === "function") {
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
  }
}

function restartQuiz() {
  startQuiz(currentSubtopic);
}

// ================= 5. التخزين السحابي والحساب =================
async function fetchAndRenderHistory() {
  if (!currentUser || !currentUser.email) {
    quizHistory = [];
    renderHistory();
    updateAccountUI();
    return;
  }
  try {
    const res = await fetch(`/api/history/${encodeURIComponent(currentUser.email)}`);
    if (res.ok) {
      quizHistory = await res.json();
    }
  } catch (err) {
    console.error("Fetch history failed:", err);
  }
  renderHistory();
  updateAccountUI();
}

async function deleteQuizHistory() {
  if (!currentUser || !currentUser.email) {
    showToast("يرجى تسجيل الدخول أولاً");
    return;
  }
  if (quizHistory.length === 0) {
    showToast("سجل الاختبارات فارغ بالفعل");
    return;
  }

  if (confirm("هل أنت متأكد من حذف جميع نتائج الاختبارات نهائياً؟")) {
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
      showToast("حدث خطأ أثناء حذف السجل");
    }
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
  historyList.innerHTML = "";
  quizHistory.forEach(item => {
    const div = document.createElement("div");
    div.className = "history-item";
    div.innerHTML = `
      <div>
        <h4>${item.subject} - ${item.subtopic}</h4>
        <small style="color:var(--text-muted);">المرحلة: ${item.level || "عام"} • التاريخ: ${item.date}</small>
      </div>
      <div style="text-align:left;">
        <span class="badge">${item.score} / ${item.total} (${item.percentage}%)</span>
      </div>
    `;
    historyList.appendChild(div);
  });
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
  window.__toastTimer = setTimeout(() => {
    toast.style.display = "none";
  }, 3500);
}

async function restoreCloudSession(email) {
  if (!email) return;
  try {
    const res = await fetch(`/api/user/${encodeURIComponent(email)}`);
    if (!res.ok) {
      clearEmailCookie();
      return;
    }
    currentUser = await res.json();
    const themeBtn = document.getElementById("theme-toggle");
    if (currentUser.theme === "dark") {
      document.body.classList.add("dark-mode");
      if (themeBtn) themeBtn.textContent = "☀️";
    } else {
      document.body.classList.remove("dark-mode");
      if (themeBtn) themeBtn.textContent = "🌙";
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
  const userData = {
    name: document.getElementById("username").value.trim(),
    email: document.getElementById("email").value.trim().toLowerCase(),
    grade: document.getElementById("grade").value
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
      showToast("تم حفظ حسابك وتخصيص الأسئلة! 🎉");
    } else {
      const errData = await res.json().catch(() => ({}));
      showToast(errData.error || "حدث خطأ أثناء التحميل، حاول مجدداً!");
    }
  } catch (err) {
    console.error("Signup failed:", err);
    showToast("تعذر الاتصال, حاول مجددا بعد قليل!");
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

  if (currentUser && levelConfig[currentUser.grade]) {
    const config = levelConfig[currentUser.grade];

    signupContainer.classList.add("hidden");
    profileContainer.classList.remove("hidden");

    document.getElementById("profile-name").textContent = currentUser.name;
    document.getElementById("profile-email").textContent = currentUser.email;
    document.getElementById("profile-grade").textContent = config.label;
    specialPerkBox.textContent = config.perkText;

    welcomeHeader.textContent = `أهلاً بك يا ${currentUser.name} في منصة نولي!`;
    welcomeSubtitle.textContent = `أنت تتصفح الآن الأسئلة الخاصة بـ${config.label}.`;
    specialBanner.textContent = config.bannerText;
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

    welcomeHeader.textContent = "أهلاً بك في منصة نولي!";
    welcomeSubtitle.textContent = "اختر المادة الدراسية ثم حدد الفرع لبدء الاختبار التفاعلي وحفظ تقدمك";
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

// حذف الحساب نهائياً (استخدمها فقط إذا أضفت زر حذف منفصل)
async function deleteAccount() {
  if (!currentUser) return;
  if (confirm("تحذير: سيتم حذف الحساب وجميع النتائج نهائياً. هل أنت متأكد؟")) {
    try {
      await fetch(`/api/user/${encodeURIComponent(currentUser.email)}`, { method: "DELETE" });
    } catch (err) {
      console.error("Delete account failed:", err);
    }
    clearEmailCookie();
    currentUser = null;
    quizHistory = [];
    document.body.classList.remove("dark-mode");
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.textContent = "🌙";
    updateAccountUI();
    renderSubjects();
    renderHistory();
    showToast("تم حذف الحساب");
  }
}