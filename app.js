const STORAGE_KEYS = {
  session: "workvault.session.v2",
  users: "workvault.users.v2"
};

const ROLE_LABELS = {
  student: "طالب",
  worker: "عامل",
  company: "شركة",
  school: "مدرسة"
};

const VIEW_META = {
  overview: {
    eyebrow: "Command Center",
    title: "لوحة القيادة",
    description: "مركز متابعة سريع يعرض الجاهزية والفرص والرسائل والخطوة التالية بوضوح."
  },
  jobs: {
    eyebrow: "Opportunities",
    title: "الفرص والوظائف",
    description: "فرص موصى بها حسب الدور والمهارات مع إجراءات سريعة للحفظ والتقديم أو المتابعة."
  },
  messages: {
    eyebrow: "Messages",
    title: "الرسائل والمتابعة",
    description: "محادثات داخلية تجمع الشركة والمدرسة والمرشح والمرشد في مكان واحد."
  },
  academy: {
    eyebrow: "Academy",
    title: "الأكاديمية",
    description: "مسارات قصيرة تغلق فجوة المهارات وتحوّل الخطوة القادمة إلى خطة قابلة للتنفيذ."
  },
  vault: {
    eyebrow: "Verified Vault",
    title: "الخزنة المهنية",
    description: "مستنداتك ومشروعاتك واعتماداتك في عرض مرتب وقابل للمراجعة بسرعة."
  },
  network: {
    eyebrow: "Network",
    title: "المجتمع المهني",
    description: "منشورات وفرص وشراكات داخلية تجعل WorkVault حيًا وليس مجرد صفحة وظائف."
  }
};

const NAV_ITEMS = [
  { id: "overview", label: "لوحة القيادة", hint: "Overview" },
  { id: "jobs", label: "الفرص", hint: "Jobs" },
  { id: "messages", label: "الرسائل", hint: "Messages" },
  { id: "academy", label: "الأكاديمية", hint: "Academy" },
  { id: "vault", label: "الخزنة", hint: "Vault" },
  { id: "network", label: "المجتمع", hint: "Network" }
];

const JOBS = [
  {
    id: 1,
    title: "Network Support Trainee",
    company: "Timmerman Industries",
    city: "القاهرة",
    mode: "ميداني",
    type: "تدريب مدفوع",
    salary: "6K - 8K EGP",
    skills: ["Cisco", "Routing", "Support"],
    description: "تدريب عملي داخل بيئة تشغيل حقيقية مع تقييم يضاف مباشرة إلى الخزنة المهنية.",
    fit: { student: 96, worker: 78, company: 65, school: 82 }
  },
  {
    id: 2,
    title: "AutoCAD Site Draftsman",
    company: "Nile Habitat",
    city: "الإسكندرية",
    mode: "هجين",
    type: "دوام كامل",
    salary: "14K - 18K EGP",
    skills: ["AutoCAD", "Site Coordination", "Drawings"],
    description: "فرصة مناسبة لمرشح يمتلك أعمالًا موثقة وقدرة على التحويل من الدراسة إلى التنفيذ.",
    fit: { student: 84, worker: 88, company: 71, school: 74 }
  },
  {
    id: 3,
    title: "Electrical Maintenance Internship",
    company: "Delta Power Systems",
    city: "المنصورة",
    mode: "ميداني",
    type: "تدريب صيفي",
    salary: "5K - 6K EGP",
    skills: ["Panels", "Maintenance", "Safety"],
    description: "تدريب صيفي موثق لطلاب التعليم الفني مع مشرف ميداني وتقييم نهائي.",
    fit: { student: 91, worker: 76, company: 62, school: 93 }
  },
  {
    id: 4,
    title: "AI Operations Assistant",
    company: "Atlas Logic",
    city: "القاهرة الجديدة",
    mode: "هجين",
    type: "دوام كامل",
    salary: "20K - 27K EGP",
    skills: ["Prompting", "Research", "Documentation", "Analysis"],
    description: "دور تشغيلي يجمع بين التحليل واستخدام أدوات الذكاء الاصطناعي والتوثيق الاحترافي.",
    fit: { student: 94, worker: 83, company: 77, school: 68 }
  },
  {
    id: 5,
    title: "Industrial Welding Specialist",
    company: "RedSteel Fabrication",
    city: "العاشر من رمضان",
    mode: "ميداني",
    type: "دوام كامل",
    salary: "16K - 19K EGP",
    skills: ["Welding", "Safety", "Blueprint"],
    description: "وظيفة لمن لديه أداء ثابت في الاختبارات العملية وشهادات سلامة موثقة.",
    fit: { student: 72, worker: 95, company: 66, school: 78 }
  },
  {
    id: 6,
    title: "School-Industry Training Partnership",
    company: "Bright Orbit Studio",
    city: "الجيزة",
    mode: "شراكة",
    type: "برنامج مشترك",
    salary: "حسب البرنامج",
    skills: ["Training", "Design", "Mentoring"],
    description: "برنامج يربط الطلاب الموهوبين بمشروعات واقعية مع دعم إشرافي وتقييم مستمر.",
    fit: { student: 88, worker: 74, company: 86, school: 95 }
  }
];

const COURSES = [
  {
    id: 1,
    title: "Network Rush Sprint",
    tag: "Cisco + Simulation",
    duration: "10 أيام",
    outcome: "رفع الجاهزية للوظائف التقنية بنسبة واضحة مع محاكاة عملية قصيرة.",
    roles: ["student", "worker"]
  },
  {
    id: 2,
    title: "AI Research Operations",
    tag: "Prompting + Documentation",
    duration: "7 أيام",
    outcome: "تهيئة المسار المناسب لوظائف التشغيل والتحليل المعتمدة على الذكاء الاصطناعي.",
    roles: ["student", "worker", "company"]
  },
  {
    id: 3,
    title: "School Partnership Builder",
    tag: "Placement + Sponsorship",
    duration: "5 أيام",
    outcome: "بناء خط واضح يربط المدرسة بالشركة وبالتدريب الصيفي والرعاية المبكرة.",
    roles: ["school", "company"]
  },
  {
    id: 4,
    title: "Verified Portfolio Lab",
    tag: "Vault + Public Profile",
    duration: "4 أيام",
    outcome: "تحويل المستندات والمشروعات إلى ملف مقنع وسهل المشاركة داخل المنصة.",
    roles: ["student", "worker", "school", "company"]
  }
];

const FEED_POSTS = [
  {
    id: 1,
    author: "Timmerman Industries",
    role: "Hiring Partner",
    title: "فتح مسار تدريب مدفوع لفنيي الشبكات",
    body: "أفضل المشاركين في التحدي العملي هذا الأسبوع سيحصلون على مقابلات فورية وتوصيات موثقة.",
    stats: "312 مشاهدة • 24 تفاعل • 8 تعليقات"
  },
  {
    id: 2,
    author: "WorkVault Academy",
    role: "Learning Hub",
    title: "إطلاق Sprint جديد لسد فجوة AutoCAD",
    body: "المسار الجديد قصير ومباشر ومصمم ليرفع جاهزية المرشح للوظائف التنفيذية خلال أيام.",
    stats: "221 مشاهدة • 19 حفظ • 5 مشاركات"
  },
  {
    id: 3,
    author: "مدرسة النيل الفنية",
    role: "School Partner",
    title: "ترشيح دفعة جديدة لبرنامج التدريب الصيفي",
    body: "تم تجهيز قائمة مختصرة من الطلاب الأعلى التزامًا لبدء المقابلات الميدانية مع الشركاء.",
    stats: "264 مشاهدة • 12 تفاعل • 3 طلبات تواصل"
  }
];

const ROLE_GUIDANCE = {
  student: [
    "ركّز على رفع الجاهزية العملية بملفين موثقين على الأقل داخل الخزنة.",
    "أفضل فرصة لك الآن هي تدريب مدفوع أو محاكاة قصيرة تفتح باب التوظيف المبكر.",
    "حسّن ملفك بإضافة مهاراتك كسطور منفصلة بدل تركها داخل النبذة فقط."
  ],
  worker: [
    "أقوى خطوة الآن هي توثيق آخر تجربة عملية وربطها بالشهادات أو تقييمات السلامة.",
    "الوظائف الأعلى مناسبة لك هي التي تعتمد على الأداء الميداني الواضح لا مجرد السيرة الذاتية.",
    "استخدم الرسائل لمتابعة أصحاب العمل مباشرة بدل انتظار الرد الخارجي."
  ],
  company: [
    "افتح مسار رعاية أو تدريب بدل الاكتفاء بإعلان وظيفة لتبني خط مواهب أقوى.",
    "أفضل المرشحين لديك هم أصحاب الوثائق الموثقة والتقييم العملي المرتفع داخل المنصة.",
    "جرّب نشر تحديث واضح يطلب مهارة محددة لجذب المرشحين المناسبين بسرعة."
  ],
  school: [
    "اربط الطلاب الأقوى مباشرة بالشركات بدل انتظار موسم التخرج فقط.",
    "كل تقييم موثق تضيفه الآن يرفع قيمة المدرسة ويزيد ثقة الشركاء الصناعيين.",
    "المسار الأسرع هو تجهيز قائمة مختصرة من الطلاب الجاهزين للتدريب الصيفي."
  ]
};

const ROLE_FORECASTS = {
  student: [
    "الطلب يرتفع على أدوار الدعم الفني والشبكات خلال الأسابيع القادمة.",
    "إضافة ملف مشروع واحد الآن قد ترفع ظهورك داخل النتائج الموصى بها.",
    "المقابلات الأولى تميل أكثر إلى المرشحين أصحاب التقييم العملي الموثق."
  ],
  worker: [
    "الوظائف الميدانية ذات التوثيق العالي تتحرك أسرع من الإعلانات العامة.",
    "وجود شهادة سلامة أو تقييم إنجاز يرفع ثقة الشركة بشكل مباشر.",
    "المرشحون الذين يردون سريعًا داخل الرسائل يحافظون على فرصهم أكثر."
  ],
  company: [
    "أفضل قنواتك الحالية هي التدريب المدفوع القصير ثم التحويل إلى تعيين.",
    "المواهب المبكرة من المدارس الفنية تقلل وقت التوظيف مقارنة بالبحث المتأخر.",
    "كلما حددت المهارة المطلوبة بوضوح زادت دقة المرشحين الداخلين إلى المسار."
  ],
  school: [
    "التدريب الصيفي الموثق هو أسرع طريق لرفع سمعة المدرسة المهنيّة.",
    "قائمة طلاب مختصرة ومحددة التخصص تقنع الشركات أكثر من ترشيحات واسعة.",
    "التقييمات القصيرة المنتظمة أفضل من تقرير واحد متأخر في نهاية البرنامج."
  ]
};

const authShellElement = document.getElementById("authShell");
const appShellElement = document.getElementById("appShell");
const loginFormElement = document.getElementById("loginForm");
const registerFormElement = document.getElementById("registerForm");
const authStatusElement = document.getElementById("authStatus");
const sidebarProfileElement = document.getElementById("sidebarProfile");
const sidebarNavElement = document.getElementById("sidebarNav");
const viewEyebrowElement = document.getElementById("viewEyebrow");
const viewTitleElement = document.getElementById("viewTitle");
const viewDescriptionElement = document.getElementById("viewDescription");
const contentRootElement = document.getElementById("contentRoot");
const railStatsElement = document.getElementById("railStats");
const railAiElement = document.getElementById("railAi");
const railForecastElement = document.getElementById("railForecast");
const logoutButtonElement = document.getElementById("logoutButton");
const globalSearchElement = document.getElementById("globalSearch");
const aiRefreshButtonElement = document.getElementById("aiRefreshButton");
const toastElement = document.getElementById("toast");

const state = {
  view: "overview",
  search: "",
  jobsFilter: "all",
  conversationId: null,
  aiIndex: 0
};

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    };

    return entities[character] || character;
  });
}

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function readJson(key, fallbackValue) {
  try {
    const rawValue = localStorage.getItem(key);
    return rawValue ? JSON.parse(rawValue) : fallbackValue;
  } catch (error) {
    return fallbackValue;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function createId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function formatRole(role) {
  return ROLE_LABELS[role] || "مستخدم";
}

function formatSkills(skills) {
  if (Array.isArray(skills)) {
    return skills.filter(Boolean);
  }

  return String(skills || "")
    .split(/[،,]/)
    .map((skill) => skill.trim())
    .filter(Boolean);
}

function formatDateStamp(dateValue = new Date()) {
  return new Intl.DateTimeFormat("ar-EG", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(dateValue);
}

function seedUsers() {
  const existingUsers = readJson(STORAGE_KEYS.users, null);

  if (Array.isArray(existingUsers)) {
    return existingUsers;
  }

  writeJson(STORAGE_KEYS.users, []);
  return [];
}

function getUsers() {
  return readJson(STORAGE_KEYS.users, []) || [];
}

function saveUsers(users) {
  writeJson(STORAGE_KEYS.users, users);
}

function getSessionEmail() {
  const session = readJson(STORAGE_KEYS.session, null);
  return session?.email ? normalizeEmail(session.email) : null;
}

function setSession(email) {
  writeJson(STORAGE_KEYS.session, {
    email: normalizeEmail(email),
    updatedAt: new Date().toISOString()
  });
}

function clearSession() {
  localStorage.removeItem(STORAGE_KEYS.session);
}

function getCurrentUser() {
  const sessionEmail = getSessionEmail();

  if (!sessionEmail) {
    return null;
  }

  return getUsers().find((user) => normalizeEmail(user.email) === sessionEmail) || null;
}

function getWorkspaceKey(email) {
  return `workvault.workspace.${normalizeEmail(email)}`;
}

function buildStarterDocuments(user) {
  const baseDocuments = [
    {
      id: createId("doc"),
      title: "الملف المهني الأساسي",
      note: "تم إنشاؤه تلقائيًا لبدء استخدام WorkVault بسرعة.",
      status: "جاهز للمراجعة",
      addedAt: formatDateStamp()
    }
  ];

  if (user.role === "student") {
    return baseDocuments.concat([
      {
        id: createId("doc"),
        title: "مشروع محاكاة شبكات",
        note: "ملف عملي موثق لعرض الجاهزية التقنية.",
        status: "موصى به",
        addedAt: formatDateStamp()
      }
    ]);
  }

  if (user.role === "worker") {
    return baseDocuments.concat([
      {
        id: createId("doc"),
        title: "شهادة خبرة ميدانية",
        note: "توثيق خبرة عملية يدعم فرص القبول السريع.",
        status: "موثق",
        addedAt: formatDateStamp()
      }
    ]);
  }

  if (user.role === "company") {
    return baseDocuments.concat([
      {
        id: createId("doc"),
        title: "ملف الشركة التعريفي",
        note: "عرض مختصر للبيئة والفرص والتخصصات المطلوبة.",
        status: "منشور",
        addedAt: formatDateStamp()
      }
    ]);
  }

  return baseDocuments.concat([
    {
      id: createId("doc"),
      title: "قائمة طلاب جاهزين للتدريب",
      note: "قائمة مبدئية قابلة للمشاركة مع الشركاء الصناعيين.",
      status: "قيد التحديث",
      addedAt: formatDateStamp()
    }
  ]);
}

function buildStarterConversations(user) {
  const sharedIntro = {
    id: createId("msg"),
    author: "WorkVault AI",
    self: false,
    text: "جهزنا لك نسخة أولية من الخطوة التالية حسب دورك الحالي داخل المنصة.",
    time: "09:10"
  };

  if (user.role === "company") {
    return [
      {
        id: 1,
        name: "School Coordinator",
        role: "خط تدريب صيفي",
        preview: "يمكننا ترشيح 12 طالبًا هذا الأسبوع.",
        messages: [
          sharedIntro,
          {
            id: createId("msg"),
            author: "School Coordinator",
            self: false,
            text: "يمكننا ترشيح 12 طالبًا من تخصص الشبكات هذا الأسبوع إذا تم تحديد المهارات المطلوبة بدقة.",
            time: "10:20"
          }
        ]
      },
      {
        id: 2,
        name: "Hiring Ops",
        role: "إعلان جديد",
        preview: "الإعلان جاهز للنشر بعد مراجعة نطاق الراتب.",
        messages: [
          sharedIntro,
          {
            id: createId("msg"),
            author: "Hiring Ops",
            self: false,
            text: "الإعلان جاهز للنشر، ونحتاج فقط اعتماد نطاق الراتب وموعد المقابلات الأولى.",
            time: "Yesterday"
          }
        ]
      }
    ];
  }

  if (user.role === "school") {
    return [
      {
        id: 1,
        name: "شركة Timmerman Industries",
        role: "تدريب صيفي",
        preview: "نحتاج قائمة مختصرة من الطلاب الجاهزين.",
        messages: [
          sharedIntro,
          {
            id: createId("msg"),
            author: "HR",
            self: false,
            text: "نحتاج قائمة مختصرة من الطلاب الأعلى جاهزية لبدء المقابلات الميدانية الأسبوع القادم.",
            time: "11:30"
          }
        ]
      },
      {
        id: 2,
        name: "مرشد التوظيف",
        role: "تقييمات الطلاب",
        preview: "أضفوا تقييمين عمليين إضافيين لرفع الثقة.",
        messages: [
          sharedIntro,
          {
            id: createId("msg"),
            author: "Mentor",
            self: false,
            text: "إضافة تقييمين عمليين قصيرين للطلاب سترفع ثقة الشركات بشكل واضح في الترشيحات القادمة.",
            time: "Yesterday"
          }
        ]
      }
    ];
  }

  return [
    {
      id: 1,
      name: "HR • Timmerman Industries",
      role: "Network Support Trainee",
      preview: "الموعد المقترح للمقابلة غدًا الساعة 11 صباحًا.",
      messages: [
        sharedIntro,
        {
          id: createId("msg"),
          author: "HR",
          self: false,
          text: "اطلعنا على ملفك العملي. هل يناسبك غدًا الساعة 11 صباحًا للمقابلة الأولى؟",
          time: "10:20"
        },
        {
          id: createId("msg"),
          author: user.name,
          self: true,
          text: "نعم يناسبني جدًا. هل تحتاجون أي ملفات إضافية قبل الموعد؟",
          time: "10:31"
        }
      ]
    },
    {
      id: 2,
      name: "WorkVault Mentor",
      role: "خطة تطوير سريعة",
      preview: "المسار الأقرب لك الآن هو Sprint الشبكات.",
      messages: [
        sharedIntro,
        {
          id: createId("msg"),
          author: "Mentor",
          self: false,
          text: "المسار الأقرب لك الآن هو Sprint الشبكات، لأنه يغلق أهم فجوة قبل التقديم النهائي.",
          time: "Yesterday"
        }
      ]
    }
  ];
}

function getRecommendedJobIdsForRole(role) {
  const mapping = {
    student: [1, 3, 4, 6],
    worker: [5, 2, 4],
    company: [1, 4, 6],
    school: [3, 6, 1]
  };

  return mapping[role] || [1, 4];
}

function buildWorkspace(user) {
  const defaultSaved = user.role === "student" ? [1, 4] : user.role === "worker" ? [5] : [];
  const defaultApplied = user.role === "student" ? [1] : user.role === "worker" ? [5] : [];

  return {
    savedJobs: defaultSaved,
    appliedJobs: defaultApplied,
    documents: buildStarterDocuments(user),
    conversations: buildStarterConversations(user),
    posts: [],
    createdAt: new Date().toISOString()
  };
}

function ensureWorkspace(user) {
  const workspaceKey = getWorkspaceKey(user.email);
  const existingWorkspace = readJson(workspaceKey, null);

  if (existingWorkspace) {
    return existingWorkspace;
  }

  const freshWorkspace = buildWorkspace(user);
  writeJson(workspaceKey, freshWorkspace);
  return freshWorkspace;
}

function getWorkspace(user = getCurrentUser()) {
  if (!user) {
    return null;
  }

  return ensureWorkspace(user);
}

function saveWorkspace(email, workspace) {
  writeJson(getWorkspaceKey(email), workspace);
}

function updateWorkspace(mutator) {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    return null;
  }

  const currentWorkspace = getWorkspace(currentUser);
  const nextWorkspace = cloneData(currentWorkspace);
  mutator(nextWorkspace, currentUser);
  saveWorkspace(currentUser.email, nextWorkspace);
  return nextWorkspace;
}

function matchesSearch(values) {
  const query = state.search.trim().toLowerCase();

  if (!query) {
    return true;
  }

  return values.some((value) => String(value || "").toLowerCase().includes(query));
}

function getCurrentRoleGuidance(user) {
  const roleTips = ROLE_GUIDANCE[user.role] || ROLE_GUIDANCE.student;
  const tip = roleTips[state.aiIndex % roleTips.length];

  return {
    title: "تحليل AI",
    body: tip,
    meta: `${formatRole(user.role)} • تحديث ${state.aiIndex + 1}`
  };
}

function getCurrentForecasts(user) {
  return ROLE_FORECASTS[user.role] || ROLE_FORECASTS.student;
}

function getFeedItems(user, workspace) {
  const userPosts = workspace.posts.map((post) => ({
    ...post,
    author: user.name,
    role: formatRole(user.role)
  }));

  return userPosts.concat(FEED_POSTS);
}

function getVisibleJobs(user, workspace) {
  const recommendedIds = getRecommendedJobIdsForRole(user.role);

  return JOBS.filter((job) => {
    const isSaved = workspace.savedJobs.includes(job.id);
    const isApplied = workspace.appliedJobs.includes(job.id);

    if (state.jobsFilter === "saved" && !isSaved) {
      return false;
    }

    if (state.jobsFilter === "applied" && !isApplied) {
      return false;
    }

    if (state.jobsFilter === "recommended" && !recommendedIds.includes(job.id)) {
      return false;
    }

    return matchesSearch([
      job.title,
      job.company,
      job.city,
      job.mode,
      job.type,
      job.description,
      job.skills.join(" ")
    ]);
  });
}

function getReadinessScore(user, workspace) {
  const skillCount = formatSkills(user.skills).length;
  const baseScore = 58;
  const documentsScore = workspace.documents.length * 7;
  const activityScore = workspace.appliedJobs.length * 6 + workspace.savedJobs.length * 3;
  const skillsScore = skillCount * 4;

  return Math.min(98, baseScore + documentsScore + activityScore + skillsScore);
}

function getOpportunitiesCount(user, workspace) {
  return getVisibleJobs(user, workspace).length;
}

function getPrimaryActionLabels(user, jobId, workspace) {
  const isSaved = workspace.savedJobs.includes(jobId);
  const isApplied = workspace.appliedJobs.includes(jobId);

  if (user.role === "company") {
    return {
      save: isSaved ? "تمت المتابعة" : "متابعة الفرصة",
      apply: "فتح خط توظيف"
    };
  }

  if (user.role === "school") {
    return {
      save: isSaved ? "تم تجهيزها" : "تجهيز للطلاب",
      apply: "ترشيح طلاب"
    };
  }

  return {
    save: isSaved ? "محفوظة" : "حفظ الوظيفة",
    apply: isApplied ? "تم التقديم" : "قدّم الآن"
  };
}

function showToast(message) {
  toastElement.textContent = message;
  toastElement.classList.remove("hidden");

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toastElement.classList.add("hidden");
  }, 2600);
}

function setAuthStatus() {
  const isServerMode = window.location.protocol.startsWith("http");
  authStatusElement.textContent = isServerMode
    ? `حالة الاتصال: الخادم المحلي يعمل على ${window.location.host} ويمكن لأي مستخدم التسجيل الآن.`
    : "حالة الاتصال: يفضّل تشغيل الصفحة عبر npm start، لكن التسجيل المحلي سيظل يعمل على نفس المتصفح.";
}

function switchAuthMode(mode) {
  state.authMode = mode;

  document.querySelectorAll(".auth-tab").forEach((button) => {
    const isActive = button.getAttribute("data-auth-mode") === mode;
    button.classList.toggle("is-active", isActive);
  });

  loginFormElement.classList.toggle("hidden", mode !== "login");
  registerFormElement.classList.toggle("hidden", mode !== "register");
}

function showAuth() {
  appShellElement.classList.add("hidden");
  authShellElement.classList.remove("hidden");
}

function showApp() {
  const currentUser = getCurrentUser();

  if (!currentUser) {
    showAuth();
    return;
  }

  authShellElement.classList.add("hidden");
  appShellElement.classList.remove("hidden");
  state.view = NAV_ITEMS.some((item) => item.id === location.hash.slice(1))
    ? location.hash.slice(1)
    : "overview";
  renderApp();
}

function loginWithCredentials(email, password) {
  const normalizedEmail = normalizeEmail(email);
  const users = getUsers();
  const foundUser = users.find(
    (user) => normalizeEmail(user.email) === normalizedEmail && user.password === password
  );

  if (!foundUser) {
    showToast("البريد أو كلمة المرور غير صحيحة.");
    return false;
  }

  ensureWorkspace(foundUser);
  setSession(foundUser.email);
  showToast(`أهلًا ${foundUser.name}، تم تسجيل الدخول بنجاح.`);
  showApp();
  return true;
}

function handleLoginSubmit(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  loginWithCredentials(email, password);
}

function handleRegisterSubmit(event) {
  event.preventDefault();

  const name = document.getElementById("registerName").value.trim();
  const role = document.getElementById("registerRole").value;
  const email = normalizeEmail(document.getElementById("registerEmail").value);
  const password = document.getElementById("registerPassword").value;
  const city = document.getElementById("registerCity").value.trim();
  const organization = document.getElementById("registerOrganization").value.trim();
  const headline = document.getElementById("registerHeadline").value.trim();
  const skills = formatSkills(document.getElementById("registerSkills").value);
  const bio = document.getElementById("registerBio").value.trim();

  if (!name || !email || !password) {
    showToast("من فضلك أكمل الحقول الأساسية قبل إنشاء الحساب.");
    return;
  }

  if (password.length < 6) {
    showToast("كلمة المرور يجب أن تكون 6 أحرف على الأقل.");
    return;
  }

  const users = getUsers();
  const alreadyExists = users.some((user) => normalizeEmail(user.email) === email);

  if (alreadyExists) {
    showToast("هذا البريد مسجل بالفعل. يمكنك الانتقال إلى تسجيل الدخول.");
    switchAuthMode("login");
    document.getElementById("loginEmail").value = email;
    return;
  }

  const newUser = {
    id: createId("user"),
    name,
    role,
    city,
    organization,
    headline: headline || `${formatRole(role)} داخل WorkVault`,
    skills,
    bio: bio || "تم إنشاء هذا الحساب حديثًا داخل المنصة.",
    email,
    password,
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  saveUsers(users);
  ensureWorkspace(newUser);
  setSession(newUser.email);
  registerFormElement.reset();
  showToast("تم إنشاء الحساب وتشغيل المنصة بنجاح.");
  showApp();
}

function handleLogout() {
  clearSession();
  globalSearchElement.value = "";
  state.search = "";
  showToast("تم تسجيل الخروج.");
  showAuth();
  switchAuthMode(getUsers().length ? "login" : "register");
}

function renderSidebarProfile(user, workspace) {
  const readiness = getReadinessScore(user, workspace);
  const skillsMarkup = formatSkills(user.skills)
    .slice(0, 3)
    .map((skill) => `<span class="badge">${escapeHtml(skill)}</span>`)
    .join("");

  sidebarProfileElement.innerHTML = `
    <span class="profile-pill">${escapeHtml(formatRole(user.role))}</span>
    <div>
      <strong>${escapeHtml(user.name)}</strong>
      <small>${escapeHtml(user.email)}</small>
    </div>
    <p>${escapeHtml(user.headline || user.organization || "ملف احترافي داخل WorkVault")}</p>
    <div class="skill-row">${skillsMarkup || '<span class="badge">جاهز للبداية</span>'}</div>
    <small>مستوى الجاهزية الحالي: ${readiness}%</small>
  `;
}

function renderSidebarNav() {
  sidebarNavElement.innerHTML = NAV_ITEMS.map((item) => `
    <button
      type="button"
      class="nav-button${item.id === state.view ? " is-active" : ""}"
      data-view="${item.id}"
    >
      <span>
        <strong>${escapeHtml(item.label)}</strong>
        <small>${escapeHtml(item.hint)}</small>
      </span>
      <span>${item.id === state.view ? "●" : "○"}</span>
    </button>
  `).join("");

  sidebarNavElement.querySelectorAll("[data-view]").forEach((button) => {
    button.addEventListener("click", () => {
      setView(button.getAttribute("data-view"));
    });
  });
}

function renderHeader() {
  const meta = VIEW_META[state.view] || VIEW_META.overview;
  viewEyebrowElement.textContent = meta.eyebrow;
  viewTitleElement.textContent = meta.title;
  viewDescriptionElement.textContent = meta.description;
}

function renderRailStats(user, workspace) {
  const readiness = getReadinessScore(user, workspace);
  const stats = [
    {
      label: "الجاهزية",
      value: `${readiness}%`,
      note: "محسوبة من المهارات والملفات والنشاط."
    },
    {
      label: "الفرص الحالية",
      value: String(getOpportunitiesCount(user, workspace)),
      note: "نتائج مرتبطة بالبحث الحالي والدور."
    },
    {
      label: "المحفوظات",
      value: String(workspace.savedJobs.length),
      note: "فرص أو مسارات تمت متابعتها."
    },
    {
      label: "الوثائق",
      value: String(workspace.documents.length),
      note: "عناصر داخل الخزنة المهنية."
    }
  ];

  railStatsElement.innerHTML = `
    <h2>إحصاءات سريعة</h2>
    <div class="mini-list">
      ${stats
        .map(
          (stat) => `
            <article class="mini-list-card">
              <strong>${escapeHtml(stat.value)}</strong>
              <p>${escapeHtml(stat.label)}</p>
              <span>${escapeHtml(stat.note)}</span>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function renderRailAi(user) {
  const guidance = getCurrentRoleGuidance(user);

  railAiElement.innerHTML = `
    <h2>${escapeHtml(guidance.title)}</h2>
    <p>${escapeHtml(guidance.body)}</p>
    <div class="card-actions">
      <span class="badge">${escapeHtml(guidance.meta)}</span>
      <button type="button" class="card-btn" data-go-view="academy">افتح المسار</button>
    </div>
  `;
}

function renderRailForecast(user) {
  const forecasts = getCurrentForecasts(user);

  railForecastElement.innerHTML = `
    <h2>توقعات السوق</h2>
    <div class="insight-list">
      ${forecasts
        .map(
          (forecast) => `
            <article class="empty-state">
              <span>Forecast</span>
              <p>${escapeHtml(forecast)}</p>
            </article>
          `
        )
        .join("")}
    </div>
  `;
}

function renderOverviewView(user, workspace) {
  const readiness = getReadinessScore(user, workspace);
  const recommendedJobs = getVisibleJobs(user, workspace).slice(0, 3);
  const recentDocuments = workspace.documents.slice(0, 3);
  const feedItems = getFeedItems(user, workspace).slice(0, 2);

  return `
    <section class="command-center">
      <div class="command-copy">
        <span class="section-kicker">Workspace Pulse</span>
        <h2>أهلًا ${escapeHtml(user.name)}، المنصة جاهزة لتحريك خطوتك التالية بثقة.</h2>
        <p>
          لديك الآن ${recommendedJobs.length} فرص قوية، و${workspace.documents.length} عناصر داخل الخزنة،
          ودرجة جاهزية تصل إلى ${readiness}% بناءً على نشاطك الحالي.
        </p>
        <div class="hero-badges">
          <span class="hero-badge">${escapeHtml(formatRole(user.role))}</span>
          <span class="hero-badge">${escapeHtml(user.city || "موقع غير محدد")}</span>
          <span class="hero-badge">${escapeHtml(user.organization || "بدون جهة مضافة")}</span>
        </div>
        <div class="command-actions">
          <button type="button" class="primary-btn" data-go-view="jobs">افتح الفرص الآن</button>
          <button type="button" class="secondary-btn" data-go-view="vault">راجع الخزنة</button>
        </div>
      </div>

      <div class="command-orb">
        <div class="score-orb">
          <div>
            <span>Readiness</span>
            <strong>${readiness}%</strong>
            <small>جاهز للخطوة التالية</small>
          </div>
        </div>
      </div>
    </section>

    <section class="stats-grid">
      <article class="stat-card">
        <p>المحفوظات</p>
        <strong>${workspace.savedJobs.length}</strong>
      </article>
      <article class="stat-card">
        <p>التقديمات أو المتابعات</p>
        <strong>${workspace.appliedJobs.length}</strong>
      </article>
      <article class="stat-card">
        <p>المحادثات</p>
        <strong>${workspace.conversations.length}</strong>
      </article>
      <article class="stat-card">
        <p>المهارات</p>
        <strong>${formatSkills(user.skills).length}</strong>
      </article>
    </section>

    <section class="dashboard-grid">
      <article class="card dashboard-card">
        <div class="card-head">
          <div>
            <span class="section-kicker">Top Opportunities</span>
            <h2>أفضل الفرص الآن</h2>
          </div>
          <button type="button" class="card-btn" data-go-view="jobs">عرض الكل</button>
        </div>
        <div class="dashboard-stack">
          ${recommendedJobs
            .map(
              (job) => `
                <article class="market-cell">
                  <strong>${escapeHtml(job.title)}</strong>
                  <p>${escapeHtml(job.company)} • ${escapeHtml(job.city)}</p>
                  <span class="badge">${job.fit[user.role] || 80}% توافق</span>
                </article>
              `
            )
            .join("")}
        </div>
      </article>

      <article class="card dashboard-card">
        <div class="card-head">
          <div>
            <span class="section-kicker">Next Actions</span>
            <h2>خطوات موصى بها</h2>
          </div>
        </div>
        <div class="dashboard-stack">
          ${(ROLE_GUIDANCE[user.role] || [])
            .slice(0, 3)
            .map(
              (tip) => `
                <article class="empty-state">
                  <span>AI Suggestion</span>
                  <p>${escapeHtml(tip)}</p>
                </article>
              `
            )
            .join("")}
        </div>
      </article>

      <article class="card dashboard-card">
        <div class="card-head">
          <div>
            <span class="section-kicker">Vault Snapshot</span>
            <h2>آخر ما تم توثيقه</h2>
          </div>
          <button type="button" class="card-btn" data-go-view="vault">افتح الخزنة</button>
        </div>
        <div class="document-list">
          ${recentDocuments
            .map(
              (document) => `
                <article class="doc-card">
                  <strong>${escapeHtml(document.title)}</strong>
                  <p>${escapeHtml(document.note)}</p>
                  <span class="badge">${escapeHtml(document.status)}</span>
                </article>
              `
            )
            .join("")}
        </div>
      </article>

      <article class="card dashboard-card">
        <div class="card-head">
          <div>
            <span class="section-kicker">Community Pulse</span>
            <h2>المجتمع المهني</h2>
          </div>
          <button type="button" class="card-btn" data-go-view="network">اذهب للمجتمع</button>
        </div>
        <div class="dashboard-stack">
          ${feedItems
            .map(
              (item) => `
                <article class="market-cell">
                  <strong>${escapeHtml(item.title)}</strong>
                  <p>${escapeHtml(item.body)}</p>
                  <span class="badge">${escapeHtml(item.author)}</span>
                </article>
              `
            )
            .join("")}
        </div>
      </article>
    </section>
  `;
}

function renderJobsView(user, workspace) {
  const jobs = getVisibleJobs(user, workspace);

  return `
    <section class="hero-card">
      <div class="card-head">
        <div>
          <span class="section-kicker">Role Matching</span>
          <h2>فرص مرتبة حسب الدور والمهارات</h2>
        </div>
        <span class="badge">${jobs.length} نتيجة</span>
      </div>
      <p>
        استخدم البحث العلوي لتصفية النتائج فورًا، ثم احفظ الفرصة أو افتح مسار التقديم أو المتابعة حسب دورك.
      </p>
      <div class="filter-row">
        <button type="button" class="filter-btn${state.jobsFilter === "all" ? " is-active" : ""}" data-job-filter="all">الكل</button>
        <button type="button" class="filter-btn${state.jobsFilter === "recommended" ? " is-active" : ""}" data-job-filter="recommended">موصى بها</button>
        <button type="button" class="filter-btn${state.jobsFilter === "saved" ? " is-active" : ""}" data-job-filter="saved">المحفوظة</button>
        <button type="button" class="filter-btn${state.jobsFilter === "applied" ? " is-active" : ""}" data-job-filter="applied">تمت متابعتها</button>
      </div>
    </section>

    ${
      jobs.length
        ? `
          <section class="job-grid">
            ${jobs
              .map((job) => {
                const labels = getPrimaryActionLabels(user, job.id, workspace);
                const isSaved = workspace.savedJobs.includes(job.id);
                const isApplied = workspace.appliedJobs.includes(job.id);

                return `
                  <article class="job-card">
                    <div class="job-head">
                      <div>
                        <span class="section-kicker">${escapeHtml(job.type)}</span>
                        <h3>${escapeHtml(job.title)}</h3>
                      </div>
                      <span class="status-pill ${isApplied ? "success" : "warning"}">${job.fit[user.role] || 80}% توافق</span>
                    </div>
                    <p>${escapeHtml(job.description)}</p>
                    <div class="meta-row">
                      <span class="badge">${escapeHtml(job.company)}</span>
                      <span class="badge">${escapeHtml(job.city)}</span>
                      <span class="badge">${escapeHtml(job.mode)}</span>
                      <span class="badge">${escapeHtml(job.salary)}</span>
                    </div>
                    <div class="skill-row">
                      ${job.skills.map((skill) => `<span>${escapeHtml(skill)}</span>`).join("")}
                    </div>
                    <div class="card-actions">
                      <button type="button" class="secondary-btn" data-job-save="${job.id}">${escapeHtml(labels.save)}</button>
                      <button type="button" class="primary-btn" data-job-apply="${job.id}">
                        ${escapeHtml(labels.apply)}
                      </button>
                      <button type="button" class="card-btn" data-message-company="${escapeHtml(job.company)}">مراسلة</button>
                    </div>
                    ${isSaved ? '<small>تمت إضافتها إلى قائمتك السريعة.</small>' : ""}
                  </article>
                `;
              })
              .join("")}
          </section>
        `
        : `
          <article class="empty-state">
            <span>لا توجد نتائج</span>
            <p>جرّب إزالة بعض كلمات البحث أو العودة إلى فلتر "الكل".</p>
          </article>
        `
    }
  `;
}

function renderMessagesView(user, workspace) {
  const visibleConversations = workspace.conversations.filter((conversation) =>
    matchesSearch([
      conversation.name,
      conversation.role,
      conversation.preview,
      conversation.messages.map((message) => message.text).join(" ")
    ])
  );

  if (!visibleConversations.length) {
    return `
      <article class="empty-state">
        <span>لا توجد محادثات مطابقة</span>
        <p>جرّب تغيير كلمات البحث أو ابدأ محادثة جديدة من صفحة الفرص.</p>
      </article>
    `;
  }

  const activeConversation =
    visibleConversations.find((conversation) => conversation.id === state.conversationId) ||
    visibleConversations[0];

  state.conversationId = activeConversation.id;

  return `
    <section class="card">
      <div class="card-head">
        <div>
          <span class="section-kicker">Internal Messaging</span>
          <h2>متابعة سريعة داخل المنصة</h2>
        </div>
        <span class="badge">${visibleConversations.length} محادثة</span>
      </div>

      <div class="message-layout">
        <div class="message-list">
          ${visibleConversations
            .map(
              (conversation) => `
                <button
                  type="button"
                  class="conversation-card${conversation.id === activeConversation.id ? " is-active" : ""}"
                  data-conversation-id="${conversation.id}"
                >
                  <div class="conversation-head">
                    <div>
                      <strong>${escapeHtml(conversation.name)}</strong>
                      <small>${escapeHtml(conversation.role)}</small>
                    </div>
                    <span class="badge">${conversation.messages.length}</span>
                  </div>
                  <p class="conversation-meta">${escapeHtml(conversation.preview)}</p>
                </button>
              `
            )
            .join("")}
        </div>

        <div class="thread-shell">
          <div class="thread-head">
            <div>
              <strong>${escapeHtml(activeConversation.name)}</strong>
              <small>${escapeHtml(activeConversation.role)}</small>
            </div>
            <button type="button" class="card-btn" data-quick-reply="1">رد ذكي سريع</button>
          </div>
          <div class="thread-list">
            ${activeConversation.messages
              .map(
                (message) => `
                  <article class="message-bubble${message.self ? " is-self" : ""}">
                    <strong>${escapeHtml(message.author)}</strong>
                    <p>${escapeHtml(message.text)}</p>
                    <small>${escapeHtml(message.time)}</small>
                  </article>
                `
              )
              .join("")}
          </div>

          <div class="reply-box">
            <input id="replyInput" type="text" placeholder="اكتب ردك هنا">
            <button type="button" class="primary-btn" data-send-reply="${activeConversation.id}">إرسال الرسالة</button>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderAcademyView(user) {
  const visibleCourses = COURSES.filter((course) => {
    const roleMatch = course.roles.includes(user.role);
    return roleMatch && matchesSearch([course.title, course.tag, course.outcome]);
  });

  return `
    <section class="hero-card">
      <div class="card-head">
        <div>
          <span class="section-kicker">Learning Paths</span>
          <h2>مسارات قصيرة تقفل الفجوة بسرعة</h2>
        </div>
        <button type="button" class="card-btn" data-ai-learning="1">اقتراح AI</button>
      </div>
      <p>
        المسارات هنا ليست نظرية فقط، بل مرتبطة بما تحتاجه في الفرص الحالية أو ما يرفع ثقة الشريك أو صاحب العمل.
      </p>
    </section>

    <section class="dashboard-grid">
      ${visibleCourses
        .map(
          (course) => `
            <article class="card dashboard-card">
              <span class="section-kicker">${escapeHtml(course.tag)}</span>
              <h2>${escapeHtml(course.title)}</h2>
              <p>${escapeHtml(course.outcome)}</p>
              <div class="meta-row">
                <span class="badge">${escapeHtml(course.duration)}</span>
                <span class="badge">${escapeHtml(formatRole(user.role))}</span>
              </div>
              <div class="card-actions">
                <button type="button" class="primary-btn" data-course-id="${course.id}">ابدأ المسار</button>
                <button type="button" class="secondary-btn" data-go-view="jobs">اربطه بالفرص</button>
              </div>
            </article>
          `
        )
        .join("")}
    </section>

    <section class="support-grid">
      <article class="mini-list-card">
        <strong>Skill Gap</strong>
        <p>${escapeHtml((ROLE_GUIDANCE[user.role] || ROLE_GUIDANCE.student)[0])}</p>
      </article>
      <article class="mini-list-card">
        <strong>Next Proof</strong>
        <p>أضف نتيجة عملية أو مشروعًا صغيرًا بعد إنهاء أي مسار لرفع الجاهزية أسرع.</p>
      </article>
    </section>
  `;
}

function renderVaultView(user, workspace) {
  const visibleDocuments = workspace.documents.filter((document) =>
    matchesSearch([document.title, document.note, document.status, document.addedAt])
  );

  return `
    <section class="dashboard-grid">
      <article class="card dashboard-card">
        <div class="card-head">
          <div>
            <span class="section-kicker">Upload Center</span>
            <h2>أضف عنصرًا جديدًا إلى الخزنة</h2>
          </div>
          <span class="status-pill success">محلي وآمن</span>
        </div>
        <p>
          في النسخة المحلية يتم حفظ بيانات الملف وعنوانه داخل المتصفح لتستطيع استعراض الخزنة بسرعة دون إعدادات معقدة.
        </p>
        <form id="uploadForm" class="upload-form">
          <label class="file-picker" for="vaultFile">اختر ملفًا</label>
          <input id="vaultFile" type="file">
          <div class="field-group">
            <label for="vaultTitle">عنوان المستند</label>
            <input id="vaultTitle" type="text" placeholder="مثال: شهادة أو مشروع أو تقرير">
          </div>
          <button type="submit" class="primary-btn">إضافة إلى الخزنة</button>
        </form>
      </article>

      <article class="card dashboard-card">
        <div class="card-head">
          <div>
            <span class="section-kicker">Public Snapshot</span>
            <h2>ملفك المعروض الآن</h2>
          </div>
        </div>
        <p>${escapeHtml(user.headline || user.organization || "ملف احترافي قابل للمشاركة")}</p>
        <div class="skill-row">
          ${formatSkills(user.skills).map((skill) => `<span>${escapeHtml(skill)}</span>`).join("")}
        </div>
        <div class="card-actions">
          <button type="button" class="secondary-btn" data-generate-profile="1">تجهيز ملف عام</button>
          <button type="button" class="card-btn" data-go-view="messages">طلب مراجعة</button>
        </div>
      </article>
    </section>

    ${
      visibleDocuments.length
        ? `
          <section class="document-list">
            ${visibleDocuments
              .map(
                (document) => `
                  <article class="doc-card">
                    <div class="card-head">
                      <div>
                        <strong>${escapeHtml(document.title)}</strong>
                        <p>${escapeHtml(document.note)}</p>
                      </div>
                      <span class="badge">${escapeHtml(document.status)}</span>
                    </div>
                    <small>أضيف في ${escapeHtml(document.addedAt)}</small>
                  </article>
                `
              )
              .join("")}
          </section>
        `
        : `
          <article class="empty-state">
            <span>الخزنة فارغة</span>
            <p>ابدأ بإضافة أول مستند أو مشروع أو شهادة لتقوية ملفك.</p>
          </article>
        `
    }
  `;
}

function renderNetworkView(user, workspace) {
  const visiblePosts = getFeedItems(user, workspace).filter((post) =>
    matchesSearch([post.author, post.role, post.title, post.body, post.stats])
  );

  return `
    <section class="card">
      <div class="card-head">
        <div>
          <span class="section-kicker">Professional Feed</span>
          <h2>انشر تحديثًا أو تابع ما يحدث</h2>
        </div>
      </div>
      <div class="field-group">
        <label for="postComposer">منشور جديد</label>
        <textarea id="postComposer" placeholder="اكتب تحديثًا قصيرًا عن فرصة أو إنجاز أو طلب شراكة"></textarea>
      </div>
      <div class="card-actions">
        <button type="button" class="primary-btn" id="publishPost">نشر التحديث</button>
        <button type="button" class="secondary-btn" data-go-view="messages">فتح الرسائل</button>
      </div>
    </section>

    <section class="support-grid">
      ${visiblePosts
        .map(
          (post) => `
            <article class="post-card">
              <div class="post-head">
                <div>
                  <span class="section-kicker">${escapeHtml(post.role)}</span>
                  <h3>${escapeHtml(post.title)}</h3>
                </div>
                <span class="badge">${escapeHtml(post.author)}</span>
              </div>
              <p>${escapeHtml(post.body)}</p>
              <small>${escapeHtml(post.stats)}</small>
              <div class="card-actions">
                <button type="button" class="card-btn" data-post-action="like">إعجاب</button>
                <button type="button" class="card-btn" data-post-action="comment">تعليق</button>
                <button type="button" class="card-btn" data-post-action="share">مشاركة</button>
              </div>
            </article>
          `
        )
        .join("")}
    </section>
  `;
}

function renderView() {
  const user = getCurrentUser();
  const workspace = getWorkspace(user);

  if (!user || !workspace) {
    showAuth();
    return;
  }

  switch (state.view) {
    case "jobs":
      contentRootElement.innerHTML = renderJobsView(user, workspace);
      break;
    case "messages":
      contentRootElement.innerHTML = renderMessagesView(user, workspace);
      break;
    case "academy":
      contentRootElement.innerHTML = renderAcademyView(user, workspace);
      break;
    case "vault":
      contentRootElement.innerHTML = renderVaultView(user, workspace);
      break;
    case "network":
      contentRootElement.innerHTML = renderNetworkView(user, workspace);
      break;
    case "overview":
    default:
      contentRootElement.innerHTML = renderOverviewView(user, workspace);
      break;
  }

  bindViewActions();
}

function setView(viewId) {
  if (!NAV_ITEMS.some((item) => item.id === viewId)) {
    return;
  }

  state.view = viewId;
  window.history.replaceState(null, "", `${window.location.pathname}#${viewId}`);
  renderApp();
}

function renderApp() {
  const user = getCurrentUser();
  const workspace = getWorkspace(user);

  if (!user || !workspace) {
    showAuth();
    return;
  }

  renderSidebarProfile(user, workspace);
  renderSidebarNav();
  renderHeader();
  renderRailStats(user, workspace);
  renderRailAi(user);
  renderRailForecast(user);
  renderView();
}

function toggleJobSave(jobId) {
  updateWorkspace((workspace) => {
    const alreadySaved = workspace.savedJobs.includes(jobId);
    workspace.savedJobs = alreadySaved
      ? workspace.savedJobs.filter((id) => id !== jobId)
      : workspace.savedJobs.concat(jobId);
  });

  renderApp();
}

function followJob(jobId) {
  const user = getCurrentUser();
  const job = JOBS.find((item) => item.id === jobId);

  if (!user || !job) {
    return;
  }

  updateWorkspace((workspace) => {
    if (!workspace.appliedJobs.includes(jobId)) {
      workspace.appliedJobs.push(jobId);
    }
  });

  renderApp();

  if (user.role === "company") {
    showToast(`تم فتح خط توظيف لفرصة ${job.title}.`);
    return;
  }

  if (user.role === "school") {
    showToast(`تم تجهيز مسار ترشيح طلاب لفرصة ${job.title}.`);
    return;
  }

  showToast(`تم بدء مسار التقديم أو المتابعة لفرصة ${job.title}.`);
}

function sendReply() {
  const replyInput = document.getElementById("replyInput");
  const text = replyInput?.value.trim();

  if (!text) {
    showToast("اكتب الرسالة أولًا.");
    return;
  }

  const user = getCurrentUser();

  updateWorkspace((workspace) => {
    const conversation = workspace.conversations.find((item) => item.id === state.conversationId);

    if (!conversation) {
      return;
    }

    conversation.messages.push({
      id: createId("msg"),
      author: user.name,
      self: true,
      text,
      time: "الآن"
    });
    conversation.preview = text;
  });

  renderApp();
  showToast("تم إرسال الرسالة.");
}

function publishPost() {
  const composer = document.getElementById("postComposer");
  const text = composer?.value.trim();

  if (!text) {
    showToast("اكتب منشورًا قصيرًا أولًا.");
    return;
  }

  updateWorkspace((workspace) => {
    workspace.posts.unshift({
      id: createId("post"),
      title: "تحديث جديد داخل WorkVault",
      body: text,
      stats: `نُشر في ${formatDateStamp()}`
    });
  });

  renderApp();
  showToast("تم نشر التحديث داخل المجتمع المهني.");
}

function addVaultDocument(event) {
  event.preventDefault();

  const fileInput = document.getElementById("vaultFile");
  const titleInput = document.getElementById("vaultTitle");
  const selectedFile = fileInput?.files?.[0] || null;
  const customTitle = titleInput?.value.trim() || "";

  if (!selectedFile && !customTitle) {
    showToast("اختر ملفًا أو اكتب عنوان المستند.");
    return;
  }

  const title = customTitle || selectedFile.name;
  const note = selectedFile
    ? `${selectedFile.type || "file"} • ${Math.max(1, Math.round(selectedFile.size / 1024))} KB`
    : "عنصر أضيف يدويًا من داخل التطبيق";

  updateWorkspace((workspace) => {
    workspace.documents.unshift({
      id: createId("doc"),
      title,
      note,
      status: "تمت الإضافة",
      addedAt: formatDateStamp()
    });
  });

  event.target.reset();
  renderApp();
  showToast("تمت إضافة العنصر إلى الخزنة.");
}

function advanceAiTip() {
  const user = getCurrentUser();
  const tips = ROLE_GUIDANCE[user?.role] || ROLE_GUIDANCE.student;
  state.aiIndex = (state.aiIndex + 1) % tips.length;
  renderApp();
  showToast("تم تحديث التحليل الذكي.");
}

function bindViewActions() {
  document.querySelectorAll("[data-go-view]").forEach((button) => {
    button.addEventListener("click", () => {
      setView(button.getAttribute("data-go-view"));
    });
  });

  document.querySelectorAll("[data-job-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.jobsFilter = button.getAttribute("data-job-filter");
      renderApp();
    });
  });

  document.querySelectorAll("[data-job-save]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleJobSave(Number(button.getAttribute("data-job-save")));
      showToast("تم تحديث قائمة المتابعة.");
    });
  });

  document.querySelectorAll("[data-job-apply]").forEach((button) => {
    button.addEventListener("click", () => {
      followJob(Number(button.getAttribute("data-job-apply")));
    });
  });

  document.querySelectorAll("[data-message-company]").forEach((button) => {
    button.addEventListener("click", () => {
      setView("messages");
      showToast(`تم فتح الرسائل للتواصل مع ${button.getAttribute("data-message-company")}.`);
    });
  });

  document.querySelectorAll("[data-conversation-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.conversationId = Number(button.getAttribute("data-conversation-id"));
      renderApp();
    });
  });

  document.querySelectorAll("[data-send-reply]").forEach((button) => {
    button.addEventListener("click", sendReply);
  });

  document.querySelectorAll("[data-quick-reply]").forEach((button) => {
    button.addEventListener("click", () => {
      const replyInput = document.getElementById("replyInput");
      if (replyInput) {
        replyInput.value = "شكرًا، مناسب جدًا. أرسلوا لي الخطوة التالية وسأتابع فورًا.";
        replyInput.focus();
      }
    });
  });

  document.querySelectorAll("[data-course-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const course = COURSES.find((item) => item.id === Number(button.getAttribute("data-course-id")));
      if (course) {
        showToast(`تم فتح المسار: ${course.title}.`);
      }
    });
  });

  document.querySelectorAll("[data-post-action]").forEach((button) => {
    button.addEventListener("click", () => {
      showToast("تم تنفيذ التفاعل داخل المجتمع المهني.");
    });
  });

  document.getElementById("publishPost")?.addEventListener("click", publishPost);
  document.getElementById("uploadForm")?.addEventListener("submit", addVaultDocument);
  document.querySelector("[data-generate-profile='1']")?.addEventListener("click", () => {
    showToast("تم تجهيز نسخة عرض مختصرة من الملف المهني.");
  });
  document.querySelector("[data-ai-learning='1']")?.addEventListener("click", () => {
    showToast("اقتراح AI: ابدأ بالمسار الأقرب للفرص الأعلى توافقًا لديك.");
  });
}

function bindAuthActions() {
  loginFormElement.addEventListener("submit", handleLoginSubmit);
  registerFormElement.addEventListener("submit", handleRegisterSubmit);
  logoutButtonElement.addEventListener("click", handleLogout);

  document.querySelectorAll("[data-auth-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      switchAuthMode(button.getAttribute("data-auth-mode"));
    });
  });
}

function bindGlobalActions() {
  globalSearchElement.addEventListener("input", (event) => {
    state.search = event.target.value;
    renderApp();
  });

  aiRefreshButtonElement.addEventListener("click", advanceAiTip);

  window.addEventListener("hashchange", () => {
    const nextView = location.hash.replace("#", "");
    if (nextView && NAV_ITEMS.some((item) => item.id === nextView)) {
      state.view = nextView;
      renderApp();
    }
  });
}

function init() {
  const users = seedUsers();
  setAuthStatus();
  bindAuthActions();
  bindGlobalActions();
  switchAuthMode(users.length ? "login" : "register");

  if (getCurrentUser()) {
    showApp();
  } else {
    showAuth();
  }
}

init();
