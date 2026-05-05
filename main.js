const personas = [
  {
    id: "student",
    label: "الطالب",
    title: "الطالب يتحول من متدرب إلى موهبة مطلوبة قبل التخرج",
    description:
      "WorkVault يمنح الطالب خزنة موثقة، تقييمًا عمليًا، وتوجيهًا مهنيًا مستمرًا حتى يصبح جاهزًا لعقد حقيقي بدل الاكتفاء بشهادة محفوظة في درج.",
    stats: [
      { title: "الدخول للسوق", text: "من خلال تحديات ومهام وتدريب حقيقي مع شركات." },
      { title: "إثبات المهارة", text: "VR/AR، Job Simulation، وSkill Radar بدل الكلام النظري." },
      { title: "فرص مضمونة", text: "Sponsored Seat، تدريب صيفي، ومكافآت تعليمية داخل المنصة." }
    ],
    benefits: [
      {
        label: "Career Pathing",
        text: "الذكاء الاصطناعي يحدد المسار الأقرب لقدراتك ويقترح ما ينقصك للوصول لوظيفة أحلامك."
      },
      {
        label: "Junior Academy",
        text: "اكتشاف الموهوبين مبكرًا وإدخالهم إلى معسكرات تدريب على مشروعات من شركات حقيقية."
      },
      {
        label: "Talent Equity",
        text: "حل مهام وتحديات مقابل مكافآت مخصصة للتعليم والأدوات بدل الضياع في المصاريف اليومية."
      },
      {
        label: "Circular Learning",
        text: "بعد التوظيف يعود الخريج كمرشد للأصغر منه، فيرتفع أثر المنصة عامًا بعد عام."
      }
    ]
  },
  {
    id: "worker",
    label: "العامل",
    title: "العامل يعرض نفسه باحتراف ويحصل على فرصة عادلة بدون سمسار",
    description:
      "المنصة تزيل مشكلة التقديم غير المنظم ورسوم الوسطاء العالية، وتستبدلها بملف رقمي، تقييمات عملية، ومقابلات ذكية تقربه من الشركة المناسبة مباشرة.",
    stats: [
      { title: "خزنة مهنية", text: "كل الشهادات والوثائق والإنجازات في مكان آمن واحد." },
      { title: "وصول أسرع", text: "مطابقة ذكية مع الوظائف المتاحة حسب الموقع والمهارة والمتطلبات." },
      { title: "حماية مالية", text: "Escrow Wallet يضمن استلام مستحقاته بعد إنهاء المهمة أو العمل." }
    ],
    benefits: [
      {
        label: "Voice Hotline",
        text: "إمكانية التسجيل والبحث والاستفسار بالصوت فقط لمن لا يفضل استخدام التطبيقات المعقدة."
      },
      {
        label: "AI Interview",
        text: "مقابلة أولية تقيّم اللغة والثبات وتمنحه فرصة عادلة قبل المقابلة الرسمية."
      },
      {
        label: "Skill Gap Filling",
        text: "ترشيح دورات أو شهادات يحتاجها لرفع فرص قبوله في الوظيفة المستهدفة."
      },
      {
        label: "Verified Badges",
        text: "توثيق الشهادات تلقائيًا من جهات تدريب معروفة لزيادة الثقة أمام أصحاب الأعمال."
      }
    ]
  },
  {
    id: "school",
    label: "المدرسة",
    title: "المدرسة الفنية تتحول إلى مصدر مواهب موثوق للشركات",
    description:
      "بدل أن ينتهي دور المدرسة عند الشهادة، تصبح المدرسة شريكًا في التدريب، التقييم، والربط المبكر مع الشركات الباحثة عن مواهب جاهزة.",
    stats: [
      { title: "ربط مباشر", text: "فتح قناة اتصال وتوظيف وتدريب بين المدرسة والشركات المسجلة." },
      { title: "مهام حقيقية", text: "Academic Micro-Internships داخل المدرسة تضيف خبرة فعلية للطالب." },
      { title: "سمعة أقوى", text: "كل تعيين ناجح يرفع من قيمة المدرسة وشبكة خريجيها." }
    ],
    benefits: [
      {
        label: "Company Pipeline",
        text: "الشركات تبحث مباشرة في قاعدة بيانات الطلاب الموهوبين داخل المدارس المرتبطة بالمنصة."
      },
      {
        label: "Summer Training",
        text: "فرص تدريب عملي وصيفي موثقة للطلاب مع حفظ تقييم الأداء داخل WorkVault."
      },
      {
        label: "Expert Mentorship",
        text: "خبراء من الشركات أو الصناعة يوجّهون الطلاب ويتركون توصيات موثقة ترفع قيمتهم التوظيفية."
      },
      {
        label: "School Analytics",
        text: "تقارير عن التخصصات المطلوبة ونقاط الضعف والفرص القادمة حتى تطور المدرسة برامجها."
      }
    ]
  },
  {
    id: "company",
    label: "الشركة",
    title: "الشركة لا تبحث طويلًا بل تصل مباشرة إلى المرشح القادر فعليًا",
    description:
      "منصة واحدة للبحث، التحقق، التواصل، التقييم، والرعاية المبكرة للمواهب. هذا يقلل التكلفة والزمن ويرفع جودة الاختيار النهائي.",
    stats: [
      { title: "خفض التكاليف", text: "تقليل المصروفات الناتجة عن الإعلانات والفرز والمكاتب الوسيطة." },
      { title: "تقييم أدق", text: "Skill Radar وJob Simulation وLive Tournaments تعطي دليلًا عمليًا واضحًا." },
      { title: "خط مواهب", text: "الوصول المبكر إلى طلاب المدارس الفنية المتفوقين ورعايتهم قبل المنافسين." }
    ],
    benefits: [
      {
        label: "Direct Hiring",
        text: "البحث في المرشحين والتواصل المباشر دون عوائق أو أوراق غير موثقة."
      },
      {
        label: "Sponsored Seat",
        text: "رعاية طالب موهوب مقابل انضمامه للشركة بعد التخرج مع مسار تدريب مضبوط."
      },
      {
        label: "Escrow Wallet",
        text: "حماية المدفوعات وضمان إنجاز العمل قبل تحويل المستحقات، وهو عنصر ثقة كبير للشركات."
      },
      {
        label: "Demand Forecast",
        text: "توقع الاحتياجات القادمة حسب السوق والتخصصات لتجهيز فرق العمل مسبقًا."
      }
    ]
  }
];

const featureCategories = [
  { id: "all", label: "الكل" },
  { id: "core", label: "التوظيف الأساسي" },
  { id: "education", label: "التعليم والتطوير" },
  { id: "ai", label: "الذكاء الاصطناعي" },
  { id: "trust", label: "الثقة والحماية" },
  { id: "experience", label: "إثبات المهارة" }
];

const features = [
  {
    category: "core",
    label: "Direct Hiring",
    title: "التوظيف المباشر من المدرسة أو الخزنة",
    tag: "Schools + Companies",
    description:
      "الشركة تدخل إلى قاعدة بيانات المواهب الموثقة وتبحث عن الطلاب أو العمال المناسبين دون المرور بوسطاء يرفعون التكلفة."
  },
  {
    category: "core",
    label: "Direct Connection",
    title: "اتصال مباشر بين الشركات والمرشحين",
    tag: "Communication",
    description:
      "قنوات تواصل فورية داخل المنصة تساعد على الاستفسار، ترتيب المقابلات، وتقديم الإرشاد المهني أو فرص العمل بسرعة."
  },
  {
    category: "core",
    label: "Summer Internships",
    title: "ربط المدارس الفنية بفرص التدريب الصيفي",
    tag: "Pipeline",
    description:
      "توفير تدريب عملي حقيقي للطلاب داخل الشركات المسجلة مع تقييم موثق يضاف تلقائيًا إلى ملفهم."
  },
  {
    category: "core",
    label: "Sponsored Seat",
    title: "المقعد الممول لضمان وظيفة قبل التخرج",
    tag: "Pre-Contract",
    description:
      "يمكن للشركة رعاية الطالب المتفوق ودعم تدريبه أو منحه مكافأة شهرية مقابل التحاقه بها بعد التخرج."
  },
  {
    category: "core",
    label: "Micro-Internships",
    title: "سوق المهام المدرسية المصغرة",
    tag: "Early Experience",
    description:
      "مهام واقعية صغيرة من الشركات تمنح الطالب خبرة موثقة مبكرًا وتكسر حاجز طلب الخبرة من الخريجين الجدد."
  },
  {
    category: "education",
    label: "AI Career Pathing",
    title: "التطوير المهني الذكي",
    tag: "Guidance",
    description:
      "تحليل ذكي لنقص المهارات ثم اقتراح مسار واضح من دورات وشهادات وخطوات تجعل المستخدم أقرب لوظيفة محددة."
  },
  {
    category: "education",
    label: "Skill Gap Filling",
    title: "التعلم لسد فجوة المهارات",
    tag: "Courses",
    description:
      "عندما تنقص العامل أو الطالب مهارة معينة تطلبها الوظيفة، تقترح المنصة برامج تعليمية مناسبة تلقائيًا."
  },
  {
    category: "education",
    label: "Verified Badges",
    title: "الشهادات الموثقة داخل WorkVault",
    tag: "Certification",
    description:
      "ربط المنصة بمراكز تدريب مثل Cisco أو IBM لإضافة الشهادات تلقائيًا في الخزنة بشكل موثوق وقابل للتحقق."
  },
  {
    category: "education",
    label: "Junior Academy",
    title: "أكاديمية الناشئين لاكتشاف المواهب مبكرًا",
    tag: "Talent Acceleration",
    description:
      "برامج تدريبية عملية على مشروعات حقيقية تجعل الطالب يتخرج وهو أقرب لمستوى المحترف الجاهز للسوق."
  },
  {
    category: "education",
    label: "Circular Learning",
    title: "نظام التعلم مدى الحياة",
    tag: "Alumni Network",
    description:
      "الخريج الذي يتوظف عبر المنصة يعود ليكون Mentor لطلاب المدرسة، فتتكون دائرة معرفة واستدامة قوية."
  },
  {
    category: "education",
    label: "Talent Equity",
    title: "محفظة الاستثمار في المواهب",
    tag: "Education Funding",
    description:
      "حل تحديات تقنية أو عملية مقابل مكافآت مالية تحفظ في المحفظة لاستخدامها في التعليم أو الأدوات أو الرسوم."
  },
  {
    category: "ai",
    label: "AI Video Interview",
    title: "مقابلة افتراضية أولية بالذكاء الاصطناعي",
    tag: "Pre-Screening",
    description:
      "الذكاء الاصطناعي يقيّم اللغة والثبات والوضوح قبل وصول المرشح إلى المقابلة الحقيقية، مما يسرّع الفرز للشركات."
  },
  {
    category: "ai",
    label: "Market Demand Forecast",
    title: "التنبؤ باحتياج السوق",
    tag: "Forecasting",
    description:
      "إشعارات ذكية تخبر المستخدم بالتخصصات المطلوبة قريبًا حتى يبدأ التعلم أو التقديم قبل الآخرين."
  },
  {
    category: "ai",
    label: "Digital Vocational Twin",
    title: "التوأم الرقمي المهني",
    tag: "Predictive Guidance",
    description:
      "تحليل مشاريع الطالب ووثائقه لإنشاء توقع لمساره المهني مع تحديد النسبة الحالية وما ينقصه للوصول للجاهزية الكاملة."
  },
  {
    category: "ai",
    label: "Soft Skills Bio-Metric",
    title: "التوظيف بالذكاء العاطفي",
    tag: "Soft Skills",
    description:
      "تحليل الكلام والفيديو لقياس الإقناع والثبات الانفعالي والذكاء العاطفي بموافقة المستخدم أثناء العروض أو المقابلات."
  },
  {
    category: "ai",
    label: "Voice Hotline",
    title: "المساعد الصوتي الذكي",
    tag: "Accessibility",
    description:
      "خط هاتفي قصير يسمح بالتسجيل والبحث عن وظائف وحل المشكلات بالصوت فقط، وهو مهم جدًا لسهولة الوصول."
  },
  {
    category: "trust",
    label: "Escrow Wallet",
    title: "المحفظة الضامنة لحماية الطرفين",
    tag: "Payments",
    description:
      "تجميد الأموال من الشركة ثم تحويلها للعامل مباشرة عند إتمام العمل، لمنع النصب وضمان الجدية والثقة."
  },
  {
    category: "trust",
    label: "Scam-Free Listings",
    title: "إعلانات موثقة وخالية من الاحتيال",
    tag: "Verified Listings",
    description:
      "كل إعلان وظيفة مرتبط بشركة موثقة، مع تقييمات ودلائل ثقة تمنع الوظائف الوهمية التي تضر المستخدمين."
  },
  {
    category: "trust",
    label: "Ratings & Reviews",
    title: "نظام تقييمات متبادل لبناء الثقة",
    tag: "Reputation",
    description:
      "الشركات والمرشحون يقيمون بعضهم البعض بعد التدريب أو العمل أو المقابلة، ما يخلق سمعة رقمية تراكمية قوية."
  },
  {
    category: "trust",
    label: "Expert Mentorship",
    title: "نظام الأسطى الرقمي",
    tag: "Mentorship",
    description:
      "ربط الطالب أو العامل بمعلم خبير يشرف على مهام حقيقية ويترك توصية موثقة ترفع فرصه في الحصول على وظيفة قوية."
  },
  {
    category: "experience",
    label: "Live Tournament",
    title: "تحدي التوظيف المباشر",
    tag: "Competition Hiring",
    description:
      "مسابقة عملية مباشرة تراقبها المنصة بالذكاء الاصطناعي، والفائز يحصل على عقد توظيف فوري داخل الخزنة."
  },
  {
    category: "experience",
    label: "VR/AR Skills Lab",
    title: "محاكي المهنة الافتراضي",
    tag: "Simulation",
    description:
      "بيئات عملية عبر المتصفح أو الهاتف تتيح للطالب إثبات مهارته في مهام فنية مثل الإصلاح أو التوصيل أو التركيب."
  },
  {
    category: "experience",
    label: "Job Simulation",
    title: "المحاكاة الوظيفية قبل توقيع العقد",
    tag: "Real Tasks",
    description:
      "الشركة تطرح مهمة حقيقية والمرشح ينفذها ضمن وقت محدد لتتأكد الشركة أنه قادر فعليًا على العمل المطلوب."
  },
  {
    category: "experience",
    label: "Skill Radar",
    title: "رادار المهارة بدل الـ CV الورقي",
    tag: "Practical Scoring",
    description:
      "تحويل المهارات العملية والإنجازات والمشاريع إلى بصمة تقنية قابلة للعرض في رسم واضح يقيس الإتقان."
  },
  {
    category: "experience",
    label: "Platform Chat",
    title: "دردشة داخلية بين كل الأطراف",
    tag: "Future Plan",
    description:
      "منصة مراسلة داخلية لتنسيق التدريب والمقابلات والمهام والإرشاد المهني بدون مغادرة النظام."
  }
];

const signals = [
  {
    title: "Market Demand Forecast",
    body: "السوق محتاج خبراء شبكات الشهر القادم. ابدأ الآن مسار Cisco + محاكاة عملية لرفع جاهزيتك.",
    meta: "AI Insight • Forecasting"
  },
  {
    title: "Sponsored Seat Alert",
    body: "شركة في قطاع البناء تبحث عن طلاب صنايع متفوقين في الصف الثاني لرعايتهم مبكرًا.",
    meta: "Opportunity • School Pipeline"
  },
  {
    title: "Escrow Protection",
    body: "تم تجميد دفعة مشروع بنجاح. سيتم التحويل للعامل فور اعتماد إنجاز المهمة من الشركة.",
    meta: "Trust Layer • Payment Safety"
  },
  {
    title: "Direct Hiring Tournament",
    body: "تحدي مباشر لأفضل تركيب شبكة اليوم الساعة 4 مساءً. الفائز يحصل على عقد أولي وتوصية موثقة.",
    meta: "Live Event • Hiring Fast"
  }
];

const personaTabsElement = document.getElementById("personaTabs");
const personaPanelElement = document.getElementById("personaPanel");
const featureFiltersElement = document.getElementById("featureFilters");
const featureGridElement = document.getElementById("featureGrid");
const footerYearElement = document.getElementById("footerYear");
const signalCardElement = document.getElementById("signalCard");
const signalTitleElement = document.getElementById("signalTitle");
const signalBodyElement = document.getElementById("signalBody");
const signalMetaElement = document.getElementById("signalMeta");

let activePersona = personas[0].id;
let activeCategory = "all";
let activeSignalIndex = 0;

function renderPersonaTabs() {
  personaTabsElement.innerHTML = "";

  personas.forEach((persona) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `persona-tab${persona.id === activePersona ? " is-active" : ""}`;
    button.textContent = persona.label;
    button.addEventListener("click", () => {
      activePersona = persona.id;
      renderPersonaTabs();
      renderPersonaPanel();
    });
    personaTabsElement.appendChild(button);
  });
}

function renderPersonaPanel() {
  const persona = personas.find((item) => item.id === activePersona);

  if (!persona) {
    return;
  }

  const statsMarkup = persona.stats
    .map(
      (stat) => `
        <article class="persona-stat">
          <strong>${stat.title}</strong>
          <p>${stat.text}</p>
        </article>
      `
    )
    .join("");

  const benefitsMarkup = persona.benefits
    .map(
      (benefit) => `
        <article class="benefit-card">
          <span>${benefit.label}</span>
          <p>${benefit.text}</p>
        </article>
      `
    )
    .join("");

  personaPanelElement.innerHTML = `
    <div class="persona-panel-head">
      <div>
        <span class="mini-label">${persona.label} Journey</span>
        <h3>${persona.title}</h3>
      </div>
      <p>${persona.description}</p>
    </div>
    <div class="persona-stats">${statsMarkup}</div>
    <div class="persona-benefits">${benefitsMarkup}</div>
  `;
}

function renderFeatureFilters() {
  featureFiltersElement.innerHTML = "";

  featureCategories.forEach((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-btn${category.id === activeCategory ? " is-active" : ""}`;
    button.textContent = category.label;
    button.addEventListener("click", () => {
      activeCategory = category.id;
      renderFeatureFilters();
      renderFeatures();
    });
    featureFiltersElement.appendChild(button);
  });
}

function renderFeatures() {
  const filteredFeatures =
    activeCategory === "all"
      ? features
      : features.filter((feature) => feature.category === activeCategory);

  featureGridElement.innerHTML = filteredFeatures
    .map(
      (feature) => `
        <article class="feature-card reveal is-visible">
          <div class="feature-card-head">
            <strong>${feature.label}</strong>
            <span class="feature-tag">${feature.tag}</span>
          </div>
          <h3>${feature.title}</h3>
          <p>${feature.description}</p>
        </article>
      `
    )
    .join("");
}

function cycleSignals() {
  if (!signalCardElement || !signalTitleElement || !signalBodyElement || !signalMetaElement) {
    return;
  }

  signalCardElement.classList.add("is-swapping");

  window.setTimeout(() => {
    activeSignalIndex = (activeSignalIndex + 1) % signals.length;
    const signal = signals[activeSignalIndex];

    signalTitleElement.textContent = signal.title;
    signalBodyElement.textContent = signal.body;
    signalMetaElement.textContent = signal.meta;
    signalCardElement.classList.remove("is-swapping");
  }, 220);
}

function setupRevealAnimation() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16
    }
  );

  revealElements.forEach((element) => observer.observe(element));
}

function animateCounters() {
  const counters = document.querySelectorAll(".count-up");

  counters.forEach((counter) => {
    const target = Number(counter.dataset.target);

    if (Number.isNaN(target)) {
      return;
    }

    const isDecimal = String(counter.dataset.target).includes(".");
    const duration = 1400;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = target * progress;
      counter.textContent = isDecimal ? value.toFixed(1) : Math.round(value);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counter.textContent = isDecimal ? target.toFixed(1) : String(target);
      }
    }

    requestAnimationFrame(update);
  });
}

function setFooterYear() {
  if (!footerYearElement) {
    return;
  }

  footerYearElement.textContent = String(new Date().getFullYear());
}

renderPersonaTabs();
renderPersonaPanel();
renderFeatureFilters();
renderFeatures();
setupRevealAnimation();
animateCounters();
setFooterYear();

window.setInterval(cycleSignals, 4200);
