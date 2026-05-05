const navItems = [
  {
    id: "overview",
    label: "لوحة القيادة",
    caption: "Overview",
    title: "منصة احترافية تربط التوظيف بالتعلم وبناء السمعة المهنية",
    description:
      "هذا ليس مجرد Job Board. هنا تظهر القيمة الكاملة لـ WorkVault: شبكة علاقات، فرص عمل، تحليلات ذكاء اصطناعي، خزنة موثقة، وتعاون مباشر بين المدارس والشركات."
  },
  {
    id: "jobs",
    label: "الوظائف",
    caption: "Jobs",
    title: "لوحة وظائف ذكية تتفوق على البحث التقليدي",
    description:
      "فلترة دقيقة، مطابقة بالمهارات، حالة التوثيق، وقراءة فورية لمدى جاهزية المرشح لكل وظيفة بدل التقديم العشوائي."
  },
  {
    id: "talent",
    label: "المواهب",
    caption: "Talent",
    title: "اكتشاف المواهب من المدارس والخريجين والعمال في شاشة واحدة",
    description:
      "الشركة أو المدرسة ترى المواهب الجاهزة والتوصيات والمهارات المثبتة عمليًا مع نسب جاهزية واضحة ومباشرة."
  },
  {
    id: "network",
    label: "الشبكة",
    caption: "Network",
    title: "شبكة علاقات مهنية بمحتوى ومتابعة وتوصيات",
    description:
      "تجربة أقرب لمنصات العلاقات المهنية الكبرى، لكن مرتبطة بالتوظيف الفعلي، التدريب، والتوجيه المباشر داخل نفس النظام."
  },
  {
    id: "messages",
    label: "الرسائل",
    caption: "Messages",
    title: "مراسلات داخلية سريعة بين الطالب والعامل والشركة والمرشد",
    description:
      "تنسيق المقابلات والتدريب والمهام والتوجيه المهني يتم داخليًا بدون فقدان السياق أو الخروج من المنصة."
  },
  {
    id: "academy",
    label: "الأكاديمية",
    caption: "Academy",
    title: "مسارات تطوير مهني ذكية مبنية على الفجوات الحقيقية",
    description:
      "منصة تعلم تربط مباشرة بين الوظائف المطلوبة والمهارات الناقصة والشهادات الموثقة والمعسكرات التطبيقية."
  },
  {
    id: "vault",
    label: "الخزنة",
    caption: "Vault",
    title: "خزنة مهنية رقمية تثبت الوثائق والمشاريع والاعتمادات",
    description:
      "WorkVault هنا يصبح الملف المهني الأذكى: شهادات، مشاريع، تقييمات، مؤشرات جاهزية، وتوأم رقمي مهني."
  },
  {
    id: "ecosystem",
    label: "المنظومة",
    caption: "Ecosystem",
    title: "شراكة فعلية بين المدارس الفنية والشركات عبر خط توظيف مستمر",
    description:
      "التدريب الصيفي، Sponsored Seats، البطولات، المهام المصغرة، وكل أدوات بناء المواهب في شبكة واحدة."
  }
];

const overviewStats = [
  { label: "فرص نشطة", value: "128", note: "وظائف، تدريبات، ومقاعد ممولة" },
  { label: "شركات موثقة", value: "41", note: "مع خطوط توظيف مباشرة" },
  { label: "طلاب وعمال", value: "3.4K", note: "ملفات مهنية قابلة للبحث" },
  { label: "اعتمادات موثقة", value: "8.1K", note: "شهادات، مهام، وتوصيات" }
];

const jobs = [
  {
    id: 1,
    title: "Senior Network Technician",
    company: "Timmerman Industries",
    city: "القاهرة",
    type: "دوام كامل",
    mode: "ميداني",
    domain: "الشبكات",
    fit: 96,
    salary: "18K - 23K EGP",
    skills: ["Cisco", "Routing", "Troubleshooting", "Team Lead"],
    description: "وظيفة لشخص قادر على إدارة شبكات صناعية وتدريب فنيين جدد داخل الموقع.",
    saved: true
  },
  {
    id: 2,
    title: "AutoCAD Site Draftsman",
    company: "Nile Habitat",
    city: "الإسكندرية",
    type: "هجين",
    mode: "موقع + مكتب",
    domain: "الإنشاءات",
    fit: 91,
    salary: "14K - 18K EGP",
    skills: ["AutoCAD", "Shop Drawings", "Site Coordination"],
    description: "فرصة لخريج أو طالب متقدم مع مهارات رسم هندسي قوية ومشروعات مثبتة.",
    saved: false
  },
  {
    id: 3,
    title: "Industrial Welding Specialist",
    company: "RedSteel Fabrication",
    city: "العاشر من رمضان",
    type: "دوام كامل",
    mode: "ميداني",
    domain: "التصنيع",
    fit: 89,
    salary: "16K - 19K EGP",
    skills: ["Welding", "Safety", "Blueprint Reading"],
    description: "مطلوب فني لحام بمستوى أداء ثابت مع قابلية للمشاركة في بطولة توظيف مباشرة.",
    saved: false
  },
  {
    id: 4,
    title: "UI Branding Designer",
    company: "Bright Orbit Studio",
    city: "الجيزة",
    type: "عن بعد",
    mode: "Remote",
    domain: "التصميم",
    fit: 87,
    salary: "12K - 17K EGP",
    skills: ["Figma", "Brand Systems", "Motion Basics"],
    description: "وظيفة لمرشح لديه ملف أعمال قوي ومهام موثقة داخل WorkVault.",
    saved: true
  },
  {
    id: 5,
    title: "AI Support Operations Analyst",
    company: "Atlas Logic",
    city: "القاهرة الجديدة",
    type: "دوام كامل",
    mode: "هجين",
    domain: "الذكاء الاصطناعي",
    fit: 94,
    salary: "20K - 27K EGP",
    skills: ["Prompting", "Analysis", "Documentation", "Operations"],
    description: "دور يجمع بين التحليل، تشغيل أدوات AI، وبناء قواعد تشغيل معيارية للشركة.",
    saved: false
  },
  {
    id: 6,
    title: "Electrical Maintenance Intern",
    company: "ElDelta Power Systems",
    city: "المنصورة",
    type: "تدريب صيفي",
    mode: "ميداني",
    domain: "الكهرباء",
    fit: 84,
    salary: "6K - 8K EGP",
    skills: ["Panels", "Maintenance", "Safety"],
    description: "تدريب صيفي موثق لطلاب المدارس الفنية مع تقييم نهائي يضاف مباشرة للخزنة.",
    saved: false
  }
];

const talents = [
  {
    id: 1,
    name: "Mariam Adel",
    role: "Network Student Specialist",
    source: "طالب",
    city: "القاهرة",
    readiness: 93,
    badges: ["Cisco Intro", "Lab Verified", "Mentor Endorsed"],
    summary: "نفذت ثلاث محاكيات شبكات ومهمة ميدانية داخل شركة شريكة.",
    status: "جاهزة للتدريب المدفوع"
  },
  {
    id: 2,
    name: "Omar Hossam",
    role: "AutoCAD & Site Coordination",
    source: "خريج",
    city: "الإسكندرية",
    readiness: 90,
    badges: ["AutoCAD", "Micro-Internship", "Digital Twin 88%"],
    summary: "يمتلك أعمالًا مدرسية وشهادات موثقة وتقييمًا مرتفعًا في التنسيق الموقعي.",
    status: "مؤهل للتوظيف"
  },
  {
    id: 3,
    name: "Hager Sameh",
    role: "Industrial Welding Operator",
    source: "عامل",
    city: "العاشر",
    readiness: 92,
    badges: ["Safety Verified", "Tournament Finalist"],
    summary: "أداء ثابت في اختبارات اللحام المباشرة وتوصية قوية من خبير صناعي.",
    status: "متاحة فورًا"
  },
  {
    id: 4,
    name: "Youssef Tamer",
    role: "AI Operations Trainee",
    source: "طالب",
    city: "الجيزة",
    readiness: 88,
    badges: ["Prompt Foundations", "Research Sprint"],
    summary: "لديه قدرة قوية على التنظيم والتحليل وإنشاء توثيق تشغيلي احترافي.",
    status: "يحتاج اعتمادًا واحدًا"
  },
  {
    id: 5,
    name: "Salma Nabil",
    role: "Electrical Maintenance Junior",
    source: "طالبة",
    city: "المنصورة",
    readiness: 86,
    badges: ["Simulation Verified", "Escrow Completed Task"],
    summary: "أنهت مهمة مصغرة موثقة في صيانة لوحة كهربائية داخل المنصة.",
    status: "مرشحة للتدريب الصيفي"
  },
  {
    id: 6,
    name: "Ahmed Essam",
    role: "Visual Systems Designer",
    source: "خريج",
    city: "القاهرة",
    readiness: 89,
    badges: ["Brand Systems", "Motion Basic", "Client Project"],
    summary: "ملف أعمال مميز مع قدرة على الربط بين التصميم والهوية الرقمية.",
    status: "جاهز لعروض العمل"
  }
];

const posts = [
  {
    id: 1,
    author: "Timmerman Industries",
    role: "Hiring Partner",
    title: "فتح تحدي توظيف مباشر لفنيي الشبكات",
    body: "اليوم الساعة 4 مساءً يبدأ التحدي العملي الجديد. أفضل 3 مشاركين سيحصلون على مقابلات فورية مع فريق العمليات.",
    stats: "420 مشاهدة • 38 تفاعل • 12 تعليق"
  },
  {
    id: 2,
    author: "Mariam Adel",
    role: "Student Candidate",
    title: "انتهيت من أول Job Simulation داخل WorkVault",
    body: "أجمل شيء أن الأداء العملي تحوّل إلى Skill Radar واضح بدل ما أشرح مهاراتي بالكلام فقط.",
    stats: "220 مشاهدة • 27 إعجاب • 5 توصيات"
  },
  {
    id: 3,
    author: "WorkVault Academy",
    role: "Learning Hub",
    title: "مسار جديد لسد فجوة مهارات AutoCAD",
    body: "تم إطلاق مسار قصير يجمع بين الفيديو والتحدي العملي والاعتماد النهائي داخل الخزنة.",
    stats: "301 مشاهدة • 31 تفاعل • 7 حفظ"
  },
  {
    id: 4,
    author: "Nile Habitat",
    role: "Company Partner",
    title: "بدء برنامج Sponsored Seat لطلاب المدارس الفنية",
    body: "سندعم 8 طلاب في مجال الرسم الهندسي مقابل التزامهم بمسار تدريبي معنا قبل التوظيف الرسمي.",
    stats: "510 مشاهدة • 48 تفاعل • 14 طلب"
  }
];

const conversations = [
  {
    id: 1,
    name: "HR • Timmerman Industries",
    role: "وظيفة الشبكات",
    preview: "أرسلنا لك رابط المقابلة الافتراضية الأولى.",
    messages: [
      { author: "HR", self: false, text: "أرسلنا لك رابط المقابلة الافتراضية الأولى. هل يناسبك غدًا 11 صباحًا؟", time: "10:20" },
      { author: "You", self: true, text: "ممتاز، الموعد مناسب جدًا. هل المطلوب تجهيز أي ملفات إضافية؟", time: "10:31" },
      { author: "HR", self: false, text: "يكفي WorkVault الحالي، وسنراجع Skill Radar قبل المقابلة.", time: "10:35" }
    ]
  },
  {
    id: 2,
    name: "Mentor • Eng. Salma",
    role: "إرشاد مهني",
    preview: "الفجوة المتبقية في مسارك صغيرة جدًا.",
    messages: [
      { author: "Mentor", self: false, text: "الفجوة المتبقية في مسارك صغيرة جدًا. أنصحك بإنهاء اعتماد الشبكات المتقدم.", time: "Yesterday" },
      { author: "You", self: true, text: "تمام، هل أبدأ بالكورس أم بالمحاكاة العملية أولًا؟", time: "Yesterday" },
      { author: "Mentor", self: false, text: "المحاكاة أولًا ثم الكورس، لأننا نريد دليلًا عمليًا سريعًا.", time: "Yesterday" }
    ]
  },
  {
    id: 3,
    name: "School Coordinator",
    role: "تدريب صيفي",
    preview: "تم فتح 12 مقعدًا لطلاب الصف الثاني.",
    messages: [
      { author: "Coordinator", self: false, text: "تم فتح 12 مقعدًا لطلاب الصف الثاني في برنامج التدريب الصيفي.", time: "08:42" },
      { author: "You", self: true, text: "هل التقديم مفتوح لطلاب الشبكات فقط أم الكهرباء أيضًا؟", time: "08:50" },
      { author: "Coordinator", self: false, text: "حاليًا للشبكات والكهرباء، وسيظهر كل مسار في لوحة المدرسة.", time: "08:56" }
    ]
  }
];

const courses = [
  {
    id: 1,
    title: "Cisco Routing Fast Track",
    gap: "سد فجوة الشبكات",
    progress: 68,
    outcome: "يرفع جاهزيتك إلى 96% لوظائف الدعم الشبكي."
  },
  {
    id: 2,
    title: "AutoCAD for Site Execution",
    gap: "رسم هندسي + تنسيق موقع",
    progress: 52,
    outcome: "يضيف اعتمادًا موثقًا ومهمة مصغرة لشركات المقاولات."
  },
  {
    id: 3,
    title: "Industrial Safety & Welding Accuracy",
    gap: "سلامة صناعية",
    progress: 81,
    outcome: "يزيد فرص الدخول إلى Live Hiring Tournament في قطاع التصنيع."
  },
  {
    id: 4,
    title: "AI Operations & Prompt Excellence",
    gap: "تشغيل الذكاء الاصطناعي",
    progress: 39,
    outcome: "يبني مسارًا حديثًا لوظائف AI Support وOperations."
  }
];

const vaultDocuments = [
  { title: "بطاقة الهوية", status: "موثقة", note: "تم التحقق عبر المنصة" },
  { title: "شهادة Cisco Intro", status: "Verified Badge", note: "من مصدر تدريبي مباشر" },
  { title: "مشروع محاكاة شبكة", status: "عملي", note: "Skill Radar linked" },
  { title: "توصية Mentor", status: "موثقة", note: "Expert endorsement" },
  { title: "نتيجة AI Interview", status: "جاهزة", note: "Language + Confidence score" }
];

const ecosystemPartners = {
  schools: [
    {
      name: "القاهرة الصناعية المتقدمة",
      focus: "شبكات + كهرباء",
      note: "29 طالبًا داخل خط التوظيف المبكر"
    },
    {
      name: "مدرسة الدلتا الفنية",
      focus: "تصنيع + لحام",
      note: "بطولة توظيف نصف شهرية"
    },
    {
      name: "Alex Technical Academy",
      focus: "رسم هندسي + أوتوكاد",
      note: "11 مقعدًا ممولًا مع شركات بناء"
    }
  ],
  companies: [
    {
      name: "Timmerman Industries",
      focus: "شبكات صناعية",
      note: "AI Interviews + Summer Training"
    },
    {
      name: "Nile Habitat",
      focus: "إنشاءات",
      note: "Sponsored Seats + AutoCAD micro-projects"
    },
    {
      name: "RedSteel Fabrication",
      focus: "تصنيع",
      note: "Live tournament hiring + Safety verification"
    }
  ]
};

const alertsByView = {
  overview: [
    "3 شركات جديدة فعّلت التوظيف المباشر من المدرسة.",
    "زيادة 18% في الطلب على تخصصات الشبكات هذا الشهر.",
    "تم توثيق 41 شهادة جديدة خلال آخر 24 ساعة."
  ],
  jobs: [
    "5 وظائف جديدة تطابق مهاراتك بنسبة أعلى من 90%.",
    "هناك شركتان تفضلان المرشحين أصحاب Skill Radar موثق.",
    "فرصة تدريب صيفي جديدة متاحة لطلاب الكهرباء."
  ],
  talent: [
    "7 مرشحين متاحون للمقابلات هذا الأسبوع.",
    "أعلى جاهزية اليوم في مجال الشبكات واللحام الصناعي.",
    "مرشحان أكملا التوأم الرقمي المهني بنجاح."
  ],
  network: [
    "منشور Sponsored Seat حقق تفاعلًا مرتفعًا اليوم.",
    "3 خبراء جدد متاحون للإرشاد المهني.",
    "زيادة في الطلب على التوصيات الموثقة من المرشدين."
  ],
  messages: [
    "تمت جدولة مقابلتين افتراضيتين اليوم.",
    "منسق المدرسة أرسل تحديثًا عن التدريب الصيفي.",
    "مرشدك أضاف ملاحظة جديدة لمسارك المهني."
  ],
  academy: [
    "يوصى بإكمال مسار الشبكات السريع خلال 6 أيام.",
    "اعتماد جديد جاهز للإضافة عند إنهاء المحاكاة.",
    "هناك تحدي تعلم مدفوع داخل Junior Academy."
  ],
  vault: [
    "نتيجة AI Interview جاهزة للمراجعة.",
    "شهادة موثقة جديدة وصلت إلى الخزنة.",
    "التوأم الرقمي المهني ارتفع من 88% إلى 91%."
  ],
  ecosystem: [
    "شركة جديدة طلبت 6 مقاعد ممولة في مجال البناء.",
    "بدء معسكر صيفي جديد داخل مدرسة الدلتا الفنية.",
    "تم ربط 3 تحديات مصغرة ببرامج التدريب المدرسية."
  ]
};

const radarData = [
  { label: "Skill Proof", value: 94 },
  { label: "Verified Docs", value: 89 },
  { label: "Communication", value: 86 },
  { label: "Hiring Readiness", value: 92 }
];

const tickerItems = [
  "زيادة مرتقبة في الطلب على فنيي الشبكات ومشرفي المواقع خلال الأسابيع القادمة.",
  "شركات البناء بدأت توسع في برامج Sponsored Seat لخريجي الرسم الهندسي.",
  "بطولات التوظيف المباشر رفعت سرعة الفرز الأولي بنسبة واضحة داخل النظام.",
  "عدد المهام المدرسية المصغرة ارتفع هذا الأسبوع في مجالات التصميم والصيانة."
];

const state = {
  view: "overview",
  search: "",
  jobFilter: "all",
  talentFilter: "all",
  conversationId: conversations[0].id,
  tickerIndex: 0
};

const sideNavElement = document.getElementById("sideNav");
const viewTitleElement = document.getElementById("viewTitle");
const viewDescriptionElement = document.getElementById("viewDescription");
const viewRootElement = document.getElementById("viewRoot");
const alertListElement = document.getElementById("alertList");
const radarBarsElement = document.getElementById("radarBars");
const radarSummaryElement = document.getElementById("radarSummary");
const globalSearchElement = document.getElementById("globalSearch");
const tickerTitleElement = document.getElementById("tickerTitle");
const tickerBodyElement = document.getElementById("tickerBody");
const runAiButtonElement = document.getElementById("runAiButton");
const toastElement = document.getElementById("commandToast");

function getViewMeta() {
  return navItems.find((item) => item.id === state.view) || navItems[0];
}

function renderSideNav() {
  sideNavElement.innerHTML = "";

  navItems.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `side-button${item.id === state.view ? " is-active" : ""}`;
    button.innerHTML = `
      <div>
        <strong>${item.label}</strong>
        <small>${item.caption}</small>
      </div>
      <span>${String(item.id).slice(0, 1).toUpperCase()}</span>
    `;
    button.addEventListener("click", () => {
      state.view = item.id;
      renderApp();
    });
    sideNavElement.appendChild(button);
  });
}

function renderHeader() {
  const meta = getViewMeta();
  viewTitleElement.textContent = meta.title;
  viewDescriptionElement.textContent = meta.description;
}

function renderRadar() {
  radarBarsElement.innerHTML = radarData
    .map(
      (item) => `
        <div class="bar-row">
          <span>${item.label}</span>
          <div class="bar-track">
            <div class="bar-fill" style="width: ${item.value}%"></div>
          </div>
        </div>
      `
    )
    .join("");

  const summaries = {
    overview: "المشهد العام متوازن جدًا: توثيق، مهارات، وشبكة علاقات جاهزة للعرض.",
    jobs: "كلما ارتفع Skill Proof وHiring Readiness تحسن ترتيب المرشح في نتائج الوظائف.",
    talent: "هذه المؤشرات تساعد الشركات على الفرز السريع قبل المقابلات الميدانية.",
    network: "قوة الشبكة والتوصيات الموثقة ترفع ظهور المرشح وتبني الثقة حوله.",
    messages: "سرعة الرد وثبات التواصل المهني أصبحت جزءًا من تقييم الحضور المهني.",
    academy: "كل مسار تدريبي مكتمل يرفع مكونات الرادار بشكل مباشر وقابل للقياس.",
    vault: "الخزنة الموثقة هي العمود الأساسي الذي يغذي التقييمات والفرص داخل المنصة.",
    ecosystem: "كل شراكة جديدة بين مدرسة وشركة تضيف فرصًا وبيانات أغنى للتطابق."
  };

  radarSummaryElement.textContent = summaries[state.view];
}

function renderAlerts() {
  const alerts = alertsByView[state.view] || [];
  alertListElement.innerHTML = alerts
    .map(
      (alert) => `
        <article class="alert-item">
          <strong>Live Alert</strong>
          <p>${alert}</p>
        </article>
      `
    )
    .join("");
}

function createStatsMarkup() {
  return overviewStats
    .map(
      (stat) => `
        <article class="stat-card">
          <span class="section-kicker">${stat.label}</span>
          <strong>${stat.value}</strong>
          <p>${stat.note}</p>
        </article>
      `
    )
    .join("");
}

function matchesSearch(parts) {
  if (!state.search.trim()) {
    return true;
  }

  const searchValue = state.search.trim().toLowerCase();
  return parts.some((part) => String(part).toLowerCase().includes(searchValue));
}

function getFilteredJobs() {
  return jobs.filter((job) => {
    const filterMatch = state.jobFilter === "all" || job.domain === state.jobFilter;
    const searchMatch = matchesSearch([job.title, job.company, job.city, job.domain, job.skills.join(" ")]);
    return filterMatch && searchMatch;
  });
}

function getFilteredTalents() {
  return talents.filter((talent) => {
    const filterMatch = state.talentFilter === "all" || talent.source === state.talentFilter;
    const searchMatch = matchesSearch([talent.name, talent.role, talent.city, talent.badges.join(" ")]);
    return filterMatch && searchMatch;
  });
}

function getFilteredPosts() {
  return posts.filter((post) => matchesSearch([post.author, post.title, post.body]));
}

function getFilteredCourses() {
  return courses.filter((course) => matchesSearch([course.title, course.gap, course.outcome]));
}

function renderOverviewView() {
  const featuredJobs = jobs.slice(0, 3);
  const featuredTalents = talents.slice(0, 3);

  return `
    <section class="overview-hero">
      <span class="section-kicker">WorkVault OS</span>
      <h2>تجربة متكاملة تبدو كأنها منتج ناضج وليست مجرد فكرة تخرج</h2>
      <p>
        ربطت هنا بين ما يقدمه LinkedIn من ملف مهني، وظائف، شبكة علاقات ورسائل، وبين ما يميز WorkVault:
        الخزنة الموثقة، التقييم العملي، بطولات التوظيف، الربط المدرسي، والمسار المهني الذكي.
      </p>
    </section>

    <section class="grid-four">
      ${createStatsMarkup()}
    </section>

    <section class="grid-two">
      <article class="app-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Priority Flow</span>
            <h2>التحرك الأذكى داخل المنصة</h2>
          </div>
          <span class="saved-tag">AI Guided</span>
        </div>
        <div class="timeline-steps">
          <div class="timeline-step">
            <strong>1. Build Vault</strong>
            <p>رفع الوثائق والمشاريع والشهادات في خزنة مهنية قابلة للتحقق.</p>
          </div>
          <div class="timeline-step">
            <strong>2. Prove Skill</strong>
            <p>Skill Radar + Job Simulation + توصية Mentor في سجل موحد.</p>
          </div>
          <div class="timeline-step">
            <strong>3. Match & Hire</strong>
            <p>مطابقة فورية، مقابلات AI، ورسائل مباشرة مع الشركات.</p>
          </div>
          <div class="timeline-step">
            <strong>4. Learn & Return</strong>
            <p>استكمال الفجوات ثم العودة كمرشد للأجيال الجديدة عبر المنصة.</p>
          </div>
        </div>
      </article>

      <article class="app-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Spotlight</span>
            <h2>ما الذي يجعل المنصة مختلفة فعلًا؟</h2>
          </div>
        </div>
        <div class="activity-list">
          <article class="activity-item">
            <strong>Direct Hiring Tournament</strong>
            <p>التوظيف في ميدان المهارة، لا على الورق فقط.</p>
          </article>
          <article class="activity-item">
            <strong>Sponsored Seat</strong>
            <p>الشركة ترعى الطالب الموهوب قبل التخرج وتضمن خط مواهب خاصًا بها.</p>
          </article>
          <article class="activity-item">
            <strong>Escrow Wallet</strong>
            <p>ضمان مالي يحمي العامل والشركة ويمنع النصب أو ضياع الحقوق.</p>
          </article>
          <article class="activity-item">
            <strong>School Pipeline</strong>
            <p>المدرسة الفنية تتحول من جهة تعليم إلى مورد مواهب موثوق.</p>
          </article>
        </div>
      </article>
    </section>

    <section class="grid-two">
      <article class="app-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Recommended Jobs</span>
            <h2>أفضل الفرص المطابقة الآن</h2>
          </div>
        </div>
        <div class="stack">${featuredJobs.map(renderJobCompactCard).join("")}</div>
      </article>

      <article class="app-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Top Talent</span>
            <h2>مرشحون جاهزون للانطلاق</h2>
          </div>
        </div>
        <div class="stack">${featuredTalents.map(renderTalentCompactCard).join("")}</div>
      </article>
    </section>
  `;
}

function renderJobCompactCard(job) {
  return `
    <article class="job-card">
      <div class="card-top">
        <div>
          <strong class="section-kicker">${job.company}</strong>
          <h3>${job.title}</h3>
        </div>
        <span class="label-pill">${job.fit}% match</span>
      </div>
      <div class="meta-row">
        <span>${job.city}</span>
        <span>${job.type}</span>
        <span>${job.salary}</span>
      </div>
      <p>${job.description}</p>
    </article>
  `;
}

function renderTalentCompactCard(talent) {
  return `
    <article class="talent-card">
      <div class="card-top">
        <div>
          <strong class="section-kicker">${talent.source}</strong>
          <h3>${talent.name}</h3>
        </div>
        <span class="label-pill">${talent.readiness}% ready</span>
      </div>
      <p>${talent.role} • ${talent.city}</p>
      <div class="skill-tags">
        ${talent.badges.map((badge) => `<span>${badge}</span>`).join("")}
      </div>
    </article>
  `;
}

function renderJobsView() {
  const domains = ["all", ...new Set(jobs.map((job) => job.domain))];
  const filteredJobs = getFilteredJobs();

  return `
    <section class="app-card">
      <div class="section-head">
        <div>
          <span class="section-kicker">Smart Filters</span>
          <h2>فلترة مهنية حسب المجال والبحث</h2>
        </div>
        <p class="section-note">${filteredJobs.length} نتيجة مطابقة الآن</p>
      </div>
      <div class="filter-row" id="jobFilters">
        ${domains
          .map(
            (domain) => `
              <button type="button" class="chip-btn${state.jobFilter === domain ? " is-active" : ""}" data-job-filter="${domain}">
                ${domain === "all" ? "الكل" : domain}
              </button>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="grid-two">
      ${filteredJobs.map(renderJobCard).join("")}
    </section>
  `;
}

function renderJobCard(job) {
  return `
    <article class="job-card">
      <div class="card-top">
        <div>
          <strong class="section-kicker">${job.company}</strong>
          <h3>${job.title}</h3>
        </div>
        <span class="label-pill">${job.fit}% جاهزية</span>
      </div>
      <div class="meta-row">
        <span>${job.city}</span>
        <span>${job.type}</span>
        <span>${job.mode}</span>
        <span>${job.salary}</span>
      </div>
      <p>${job.description}</p>
      <div class="skill-tags">
        ${job.skills.map((skill) => `<span>${skill}</span>`).join("")}
      </div>
      <div class="card-actions">
        <button type="button" class="action-btn" data-apply-id="${job.id}">تقديم فوري</button>
        <button type="button" class="action-btn${job.saved ? " is-active" : ""}" data-save-id="${job.id}">
          ${job.saved ? "محفوظة" : "حفظ الوظيفة"}
        </button>
      </div>
    </article>
  `;
}

function renderTalentView() {
  const sources = ["all", ...new Set(talents.map((talent) => talent.source))];
  const filteredTalents = getFilteredTalents();

  return `
    <section class="app-card">
      <div class="section-head">
        <div>
          <span class="section-kicker">Talent Discovery</span>
          <h2>فلترة المواهب بحسب المصدر والجاهزية</h2>
        </div>
        <p class="section-note">${filteredTalents.length} ملفًا مهنيًا ظاهرًا</p>
      </div>
      <div class="filter-row" id="talentFilters">
        ${sources
          .map(
            (source) => `
              <button type="button" class="chip-btn${state.talentFilter === source ? " is-active" : ""}" data-talent-filter="${source}">
                ${source === "all" ? "الكل" : source}
              </button>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="grid-two">
      ${filteredTalents.map(renderTalentCard).join("")}
    </section>
  `;
}

function renderTalentCard(talent) {
  return `
    <article class="talent-card">
      <div class="card-top">
        <div>
          <strong class="section-kicker">${talent.source}</strong>
          <h3>${talent.name}</h3>
        </div>
        <span class="label-pill">${talent.readiness}% ready</span>
      </div>
      <p>${talent.role} • ${talent.city}</p>
      <p>${talent.summary}</p>
      <div class="skill-tags">
        ${talent.badges.map((badge) => `<span>${badge}</span>`).join("")}
      </div>
      <div class="card-actions">
        <button type="button" class="action-btn" data-message-person="${talent.name}">مراسلة مباشرة</button>
        <button type="button" class="action-btn" data-shortlist-person="${talent.name}">إضافة للقائمة</button>
      </div>
      <div class="feed-meta">
        <span>${talent.status}</span>
      </div>
    </article>
  `;
}

function renderNetworkView() {
  const filteredPosts = getFilteredPosts();

  return `
    <section class="app-card composer">
      <div class="section-head">
        <div>
          <span class="section-kicker">Professional Feed</span>
          <h2>شارك إنجازًا، فرصة، أو معلومة مهنية</h2>
        </div>
      </div>
      <textarea placeholder="اكتب منشورًا يبرز إنجازك أو اطلب دعمًا أو فرصة تدريب..."></textarea>
      <div class="card-actions">
        <button type="button" class="primary-btn" id="publishPost">نشر الآن</button>
        <button type="button" class="secondary-btn">إرفاق ملف من الخزنة</button>
      </div>
    </section>

    <section class="grid-two">
      <div class="stack">
        ${filteredPosts.map(renderPostCard).join("")}
      </div>

      <article class="app-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Recommended Connections</span>
            <h2>شبكة علاقات مقترحة</h2>
          </div>
        </div>
        <div class="connection-list">
          ${talents
            .slice(0, 4)
            .map(
              (talent) => `
                <article class="connection-item">
                  <div>
                    <strong>${talent.name}</strong>
                    <p>${talent.role}</p>
                  </div>
                  <div class="card-actions">
                    <span class="connection-score">${talent.readiness}% match</span>
                    <button type="button" class="mini-cta" data-connect-name="${talent.name}">اتصال</button>
                  </div>
                </article>
              `
            )
            .join("")}
        </div>
      </article>
    </section>
  `;
}

function renderPostCard(post) {
  return `
    <article class="feed-card">
      <div class="card-top">
        <div>
          <strong class="section-kicker">${post.author}</strong>
          <h3>${post.title}</h3>
        </div>
        <span class="label-pill">${post.role}</span>
      </div>
      <p>${post.body}</p>
      <div class="feed-meta">
        <span>${post.stats}</span>
      </div>
      <div class="card-actions">
        <button type="button" class="action-btn" data-like-post="${post.id}">إعجاب</button>
        <button type="button" class="action-btn" data-comment-post="${post.id}">تعليق</button>
        <button type="button" class="action-btn" data-share-post="${post.id}">مشاركة</button>
      </div>
    </article>
  `;
}

function renderMessagesView() {
  const currentConversation =
    conversations.find((conversation) => conversation.id === state.conversationId) || conversations[0];

  return `
    <section class="message-layout">
      <article class="app-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Inbox</span>
            <h2>المحادثات النشطة</h2>
          </div>
        </div>
        <div class="message-list">
          ${conversations
            .filter((conversation) => matchesSearch([conversation.name, conversation.role, conversation.preview]))
            .map(
              (conversation) => `
                <button
                  type="button"
                  class="message-item${conversation.id === currentConversation.id ? " is-active" : ""}"
                  data-conversation-id="${conversation.id}"
                >
                  <strong>${conversation.name}</strong>
                  <p>${conversation.role}</p>
                  <span class="message-preview">${conversation.preview}</span>
                </button>
              `
            )
            .join("")}
        </div>
      </article>

      <article class="thread-shell">
        <div class="thread-header">
          <div>
            <span class="section-kicker">Direct Thread</span>
            <h2 class="thread-title">${currentConversation.name}</h2>
          </div>
          <span class="label-pill">${currentConversation.role}</span>
        </div>

        <div class="thread-list">
          ${currentConversation.messages
            .map(
              (message) => `
                <article class="thread-bubble${message.self ? " is-self" : ""}">
                  <strong>${message.author}</strong>
                  <p>${message.text}</p>
                  <small>${message.time}</small>
                </article>
              `
            )
            .join("")}
        </div>

        <div class="thread-reply">
          <input type="text" value="شكراً، سأجهز المطلوب وأتابع معكم خلال اليوم." aria-label="Reply draft">
          <button type="button" class="primary-btn" data-send-reply="${currentConversation.id}">إرسال</button>
        </div>
      </article>
    </section>
  `;
}

function renderAcademyView() {
  const filteredCourses = getFilteredCourses();

  return `
    <section class="grid-two">
      ${filteredCourses
        .map(
          (course) => `
            <article class="academy-card">
              <div class="card-top">
                <div>
                  <strong class="section-kicker">${course.gap}</strong>
                  <h3>${course.title}</h3>
                </div>
                <span class="label-pill">${course.progress}% progress</span>
              </div>
              <p>${course.outcome}</p>
              <div class="progress-track">
                <div class="progress-fill" style="width: ${course.progress}%"></div>
              </div>
              <div class="card-actions">
                <button type="button" class="action-btn" data-course-id="${course.id}">إكمال المسار</button>
                <button type="button" class="action-btn">عرض الشهادة</button>
              </div>
            </article>
          `
        )
        .join("")}
    </section>

    <section class="grid-two">
      <article class="app-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Skill Gap Filling</span>
            <h2>الفجوات الأهم الآن</h2>
          </div>
        </div>
        <div class="activity-list">
          <article class="activity-item">
            <strong>شبكات متقدمة</strong>
            <p>المطلوب لرفع الجاهزية من 91% إلى 96%: اعتماد قصير + محاكاة ميدانية.</p>
          </article>
          <article class="activity-item">
            <strong>رسم هندسي تنفيذي</strong>
            <p>تحتاج مشروعًا صغيرًا موثقًا ليصبح ملفك قابلًا للمنافسة على Sponsored Seats.</p>
          </article>
          <article class="activity-item">
            <strong>Soft Skills</strong>
            <p>مستوى الإقناع جيد، لكن الثبات أمام المقابلات الافتراضية يحتاج تمرينًا جديدًا.</p>
          </article>
        </div>
      </article>

      <article class="app-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Junior Academy</span>
            <h2>معسكرات تدريب حيّة</h2>
          </div>
        </div>
        <div class="course-steps">
          <article class="timeline-step">
            <strong>Camp 01</strong>
            <p>Network Rush: إعداد لبطولات التوظيف المباشر لشركات الاتصالات والتشغيل.</p>
          </article>
          <article class="timeline-step">
            <strong>Camp 02</strong>
            <p>Build Smart: تدريب تنفيذي لطلاب الرسم الهندسي والإنشاءات.</p>
          </article>
          <article class="timeline-step">
            <strong>Camp 03</strong>
            <p>Industrial Edge: محاكيات ومشروعات لحام وصيانة وسلامة صناعية.</p>
          </article>
        </div>
      </article>
    </section>
  `;
}

function renderVaultView() {
  return `
    <section class="grid-two">
      <article class="vault-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Verified WorkVault</span>
            <h2>ملف مهني موثق وجاهز للعرض</h2>
          </div>
          <span class="label-pill">Public-ready</span>
        </div>
        <p>
          هذه الخزنة تجمع كل ما يحتاجه صاحب العمل أو الجهة الراعية: وثائق، مشاريع، توصيات، مقابلات،
          وتقييمات عملية في مساحة واحدة نظيفة ومقنعة.
        </p>
        <div class="vault-grid">
          ${vaultDocuments
            .map(
              (document) => `
                <article class="doc-item">
                  <div>
                    <strong>${document.title}</strong>
                    <p>${document.note}</p>
                  </div>
                  <span class="label-pill">${document.status}</span>
                </article>
              `
            )
            .join("")}
        </div>
      </article>

      <article class="vault-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Digital Twin</span>
            <h2>التوأم الرقمي المهني</h2>
          </div>
        </div>
        <div class="score-ring">
          <strong>91%</strong>
        </div>
        <p>
          استنادًا إلى المشاريع والشهادات والاختبارات، المنصة ترى أن هذا المستخدم مناسب جدًا لمسار
          الشبكات والدعم الفني المتقدم، وينقصه اعتماد واحد للوصول إلى أعلى مستوى جاهزية.
        </p>
        <div class="card-actions">
          <button type="button" class="action-btn">عرض المسار المقترح</button>
          <button type="button" class="action-btn">تصدير الملف المهني</button>
        </div>
      </article>
    </section>

    <section class="grid-two">
      <article class="app-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Verified Badges</span>
            <h2>شارات الثقة</h2>
          </div>
        </div>
        <div class="badge-strip">
          <span class="badge-pill">Cisco Intro</span>
          <span class="badge-pill">AI Interview Passed</span>
          <span class="badge-pill">Mentor Endorsed</span>
          <span class="badge-pill">Simulation Verified</span>
          <span class="badge-pill">Escrow Task Completed</span>
        </div>
      </article>

      <article class="app-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Portfolio Snapshot</span>
            <h2>مشروعات مثبتة</h2>
          </div>
        </div>
        <div class="activity-list">
          <article class="activity-item">
            <strong>Network Configuration Lab</strong>
            <p>مشروع محاكاة كامل لربط شبكة متعددة الموجهات مع تقرير أداء مرفق.</p>
          </article>
          <article class="activity-item">
            <strong>Electrical Panel Simulation</strong>
            <p>اختبار عملي على لوحة كهربائية افتراضية سجلته المنصة كمهارة موثقة.</p>
          </article>
          <article class="activity-item">
            <strong>Micro Internship Output</strong>
            <p>مهمة مصغرة حقيقية لصالح شركة شريكة مع تقييم تنفيذي محفوظ داخل الخزنة.</p>
          </article>
        </div>
      </article>
    </section>
  `;
}

function renderEcosystemView() {
  return `
    <section class="grid-two">
      <article class="ecosystem-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Partner Schools</span>
            <h2>مدارس فنية مرتبطة بالمنصة</h2>
          </div>
        </div>
        <div class="partner-list">
          ${ecosystemPartners.schools
            .map(
              (school) => `
                <article class="partner-item">
                  <div>
                    <strong>${school.name}</strong>
                    <p>${school.focus}</p>
                  </div>
                  <span>${school.note}</span>
                </article>
              `
            )
            .join("")}
        </div>
      </article>

      <article class="ecosystem-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Hiring Companies</span>
            <h2>شركات تبني خط مواهب مستمر</h2>
          </div>
        </div>
        <div class="partner-list">
          ${ecosystemPartners.companies
            .map(
              (company) => `
                <article class="partner-item">
                  <div>
                    <strong>${company.name}</strong>
                    <p>${company.focus}</p>
                  </div>
                  <span>${company.note}</span>
                </article>
              `
            )
            .join("")}
        </div>
      </article>
    </section>

    <section class="grid-two">
      <article class="app-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Program Stack</span>
            <h2>كيف تعمل الشراكة؟</h2>
          </div>
        </div>
        <div class="timeline-steps">
          <div class="timeline-step">
            <strong>School Discovery</strong>
            <p>تحديد الطلاب الموهوبين مبكرًا وتحليل نقاط القوة لكل تخصص.</p>
          </div>
          <div class="timeline-step">
            <strong>Summer Training</strong>
            <p>تجربة ميدانية حقيقية أو مصغرة داخل الشركة مع تقييم موثق.</p>
          </div>
          <div class="timeline-step">
            <strong>Sponsored Seat</strong>
            <p>رعاية مالية أو تدريبية مقابل التزام مهني مستقبلي واضح.</p>
          </div>
          <div class="timeline-step">
            <strong>Direct Hiring</strong>
            <p>التعاقد السريع مع مرشحين تم اختبارهم فعليًا داخل المنظومة.</p>
          </div>
        </div>
      </article>

      <article class="app-card">
        <div class="section-head">
          <div>
            <span class="section-kicker">Why This Wins</span>
            <h2>التميز الحقيقي</h2>
          </div>
        </div>
        <div class="activity-list">
          <article class="activity-item">
            <strong>أسرع من التوظيف التقليدي</strong>
            <p>لأن الفرز، التقييم، والاتصال يحدثون داخل نظام واحد.</p>
          </article>
          <article class="activity-item">
            <strong>أذكى من CV منصات التوظيف</strong>
            <p>لأن المنصة تقيس الأداء العملي، لا الكلام المكتوب فقط.</p>
          </article>
          <article class="activity-item">
            <strong>أعمق من الشبكات الاجتماعية المهنية</strong>
            <p>لأنها تربط التعلم، التوثيق، الشركات، والمدارس في دورة مكتملة.</p>
          </article>
        </div>
      </article>
    </section>
  `;
}

function renderViewRoot() {
  switch (state.view) {
    case "jobs":
      viewRootElement.innerHTML = renderJobsView();
      break;
    case "talent":
      viewRootElement.innerHTML = renderTalentView();
      break;
    case "network":
      viewRootElement.innerHTML = renderNetworkView();
      break;
    case "messages":
      viewRootElement.innerHTML = renderMessagesView();
      break;
    case "academy":
      viewRootElement.innerHTML = renderAcademyView();
      break;
    case "vault":
      viewRootElement.innerHTML = renderVaultView();
      break;
    case "ecosystem":
      viewRootElement.innerHTML = renderEcosystemView();
      break;
    case "overview":
    default:
      viewRootElement.innerHTML = renderOverviewView();
      break;
  }

  bindViewActions();
}

function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.remove("hidden");
  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toastElement.classList.add("hidden");
  }, 2600);
}

function bindViewActions() {
  document.querySelectorAll("[data-job-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.jobFilter = button.getAttribute("data-job-filter");
      renderViewRoot();
    });
  });

  document.querySelectorAll("[data-talent-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.talentFilter = button.getAttribute("data-talent-filter");
      renderViewRoot();
    });
  });

  document.querySelectorAll("[data-save-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const jobId = Number(button.getAttribute("data-save-id"));
      const job = jobs.find((item) => item.id === jobId);
      if (job) {
        job.saved = !job.saved;
        renderViewRoot();
        showToast(job.saved ? "تم حفظ الوظيفة داخل قائمتك." : "تمت إزالة الوظيفة من المحفوظات.");
      }
    });
  });

  document.querySelectorAll("[data-apply-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const job = jobs.find((item) => item.id === Number(button.getAttribute("data-apply-id")));
      if (job) {
        showToast(`تم فتح مسار تقديم سريع لوظيفة ${job.title}.`);
      }
    });
  });

  document.querySelectorAll("[data-message-person]").forEach((button) => {
    button.addEventListener("click", () => {
      showToast(`تم فتح مراسلة مباشرة مع ${button.getAttribute("data-message-person")}.`);
    });
  });

  document.querySelectorAll("[data-shortlist-person]").forEach((button) => {
    button.addEventListener("click", () => {
      showToast(`تمت إضافة ${button.getAttribute("data-shortlist-person")} إلى قائمة الاختيار.`);
    });
  });

  document.querySelectorAll("[data-connect-name]").forEach((button) => {
    button.addEventListener("click", () => {
      showToast(`تم إرسال طلب اتصال إلى ${button.getAttribute("data-connect-name")}.`);
    });
  });

  document.querySelectorAll("[data-like-post], [data-comment-post], [data-share-post]").forEach((button) => {
    button.addEventListener("click", () => {
      showToast("تم تنفيذ التفاعل داخل الشبكة المهنية.");
    });
  });

  document.getElementById("publishPost")?.addEventListener("click", () => {
    showToast("تم إنشاء منشور تجريبي داخل Feed المنصة.");
  });

  document.querySelectorAll("[data-conversation-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.conversationId = Number(button.getAttribute("data-conversation-id"));
      renderViewRoot();
    });
  });

  document.querySelectorAll("[data-send-reply]").forEach((button) => {
    button.addEventListener("click", () => {
      showToast("تم إرسال الرسالة داخل المحادثة.");
    });
  });

  document.querySelectorAll("[data-course-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const course = courses.find((item) => item.id === Number(button.getAttribute("data-course-id")));
      if (course) {
        showToast(`تم فتح المسار: ${course.title}.`);
      }
    });
  });
}

function renderApp() {
  renderSideNav();
  renderHeader();
  renderRadar();
  renderAlerts();
  tickerTitleElement.textContent = getViewMeta().caption;
  tickerBodyElement.textContent = tickerItems[state.tickerIndex];
  renderViewRoot();
}

function advanceTicker() {
  state.tickerIndex = (state.tickerIndex + 1) % tickerItems.length;
  tickerTitleElement.textContent = navItems.find((item) => item.id === state.view)?.caption || "WorkVault Pulse";
  tickerBodyElement.textContent = tickerItems[state.tickerIndex];
}

globalSearchElement.addEventListener("input", (event) => {
  state.search = event.target.value;
  renderViewRoot();
});

runAiButtonElement.addEventListener("click", () => {
  const messages = {
    overview: "AI Match: تم توليد لوحة موجزة لأفضل الفرص والمواهب الآن.",
    jobs: "AI Match: تم ترتيب الوظائف حسب أعلى جاهزية وأقوى توافق مهاري.",
    talent: "AI Match: تم فرز المواهب وفق الجاهزية العملية والتوثيق.",
    network: "AI Match: تم اقتراح اتصالات ومنشورات ذات صلة بتخصصك.",
    messages: "AI Match: تم تلخيص المحادثات ذات الأولوية وجدولة الردود.",
    academy: "AI Match: تم اقتراح أقصر مسار يغلق فجوتك الحالية.",
    vault: "AI Match: تم تحليل الخزنة وتحديد أهم ما يقوي الملف فورًا.",
    ecosystem: "AI Match: تم عرض أقوى شراكات مدرسة-شركة القابلة للتوسع."
  };

  showToast(messages[state.view]);
});

document.querySelectorAll("[data-jump]").forEach((button) => {
  button.addEventListener("click", () => {
    state.view = button.getAttribute("data-jump");
    renderApp();
  });
});

renderApp();
advanceTicker();
window.setInterval(advanceTicker, 4600);
