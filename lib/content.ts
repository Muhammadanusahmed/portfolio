// All site text lives here. Every string has an English (en) and Urdu (ur) version.
// Edit this file to change wording; the layout picks it up automatically.

export type Lang = "en" | "ur";
export type T = { en: string; ur: string };

export const site = {
  name: { en: "M. Anus Ahmed", ur: "ایم۔ انس احمد" },
  email: "muhammadanusahmedon@gmail.com",
  phone: "+92-318-2418267",
  whatsapp: "https://wa.me/923182418267",
  linkedin: "https://www.linkedin.com/in/muhammad-anus-ahmed/",
  github: "https://github.com/Muhammadanusahmed",
  // Resume file lives at public/resume.pdf. Set to "" to hide all resume buttons.
  resume: "/resume.pdf",
};

export const nav: { id: string; label: T }[] = [
  { id: "about", label: { en: "About", ur: "تعارف" } },
  { id: "skills", label: { en: "Skills", ur: "مہارتیں" } },
  { id: "projects", label: { en: "Projects", ur: "پروجیکٹس" } },
  { id: "experience", label: { en: "Experience", ur: "تجربہ" } },
  { id: "services", label: { en: "Services", ur: "سروسز" } },
  { id: "education", label: { en: "Education", ur: "تعلیم" } },
  { id: "contact", label: { en: "Contact", ur: "رابطہ" } },
];

export const ui = {
  resume: { en: "Download Resume", ur: "ریزیومے ڈاؤن لوڈ کریں" },
  viewProjects: { en: "View Projects", ur: "پروجیکٹس دیکھیں" },
  contactMe: { en: "Contact Me", ur: "رابطہ کریں" },
  live: { en: "Live Demo", ur: "لائیو دیکھیں" },
  code: { en: "GitHub", ur: "GitHub" },
  problem: { en: "Problem", ur: "مسئلہ" },
  solution: { en: "What I built", ur: "میں نے کیا بنایا" },
  myRole: { en: "My role", ur: "میرا کردار" },
  privateClient: { en: "Private client project", ur: "نجی کلائنٹ پروجیکٹ" },
  present: { en: "Present", ur: "تاحال" },
  menu: { en: "Menu", ur: "مینو" },
  available: { en: "Available for work", ur: "کام کے لیے دستیاب" },
  theme: { en: "Toggle light / dark mode", ur: "لائٹ / ڈارک موڈ" },
  rights: { en: "All rights reserved.", ur: "جملہ حقوق محفوظ ہیں۔" },
  builtWith: { en: "Built with Next.js · Hosted on Vercel", ur: "Next.js سے تیار کردہ · Vercel پر ہوسٹڈ" },
};

export const hero = {
  eyebrow: {
    en: "Karachi, Pakistan · Open to on-site & remote roles",
    ur: "کراچی، پاکستان · آن سائٹ اور ریموٹ مواقع کے لیے دستیاب",
  },
  headline: { en: "AI Automation & App Builder", ur: "AI آٹومیشن اور ایپ بلڈر" },
  pitch: {
    en: "I build working AI systems, automation pipelines and web apps on free-tier cloud and modest hardware, backed by more than five years of hands-on operations, inventory and customer experience.",
    ur: "میں فری ٹیئر کلاؤڈ اور عام ہارڈویئر پر چلنے والے AI سسٹمز، آٹومیشن پائپ لائنز اور ویب ایپس بناتا ہوں، اور اس کے پیچھے آپریشنز، انوینٹری اور کسٹمر سروس کا پانچ سال سے زیادہ کا عملی تجربہ ہے۔",
  },
  stats: [
    { value: "5", label: { en: "Projects & client work", ur: "پروجیکٹس اور کلائنٹ ورک" } },
    { value: "5+", label: { en: "Years of work experience", ur: "سال کا عملی تجربہ" } },
    { value: "~86%", label: { en: "GIAIC, 2nd semester", ur: "GIAIC، دوسرا سمسٹر" } },
    { value: "1", label: { en: "School client deal closed", ur: "اسکول کلائنٹ ڈیل مکمل کی" } },
  ],
};

export const about = {
  title: { en: "About", ur: "تعارف" },
  heading: {
    en: "Operations experience, turned into automation.",
    ur: "آپریشنز کا تجربہ، اب آٹومیشن کی صورت میں۔",
  },
  paragraphs: [
    {
      en: "My career started in operations: running a retail shop's purchasing, stock and customers, then controlling fabric inventory and training production staff. That work showed me exactly where time and accuracy get lost, and it is the reason I build automation today.",
      ur: "میرے کیریئر کا آغاز آپریشنز سے ہوا: ایک ریٹیل دکان کی خریداری، اسٹاک اور کسٹمرز سنبھالنا، پھر فیبرک انوینٹری کنٹرول کرنا اور پروڈکشن اسٹاف کو ٹریننگ دینا۔ اسی کام سے مجھے سمجھ آیا کہ وقت اور درستگی کہاں ضائع ہوتی ہے، اور یہی وجہ ہے کہ آج میں آٹومیشن بناتا ہوں۔",
    },
    {
      en: "Through the Governor House IT Initiative (GIAIC) and my own projects, I build with Next.js, Python, Gemini APIs and local LLMs. Most of my systems run on free-tier cloud services or an i5 6th-gen laptop with 8 GB RAM, so I design for efficiency from day one.",
      ur: "گورنر ہاؤس IT انیشیٹو (GIAIC) اور اپنے پروجیکٹس کے ذریعے میں Next.js، Python، Gemini APIs اور لوکل LLMs کے ساتھ کام کرتا ہوں۔ میرے زیادہ تر سسٹمز فری ٹیئر کلاؤڈ یا 8 GB RAM والے i5 چھٹی جنریشن لیپ ٹاپ پر چلتے ہیں، اس لیے میں پہلے دن سے کارکردگی کو مدنظر رکھ کر ڈیزائن کرتا ہوں۔",
    },
  ],
  highlights: [
    {
      title: { en: "Efficient by design", ur: "کم وسائل، بہتر نتائج" },
      text: {
        en: "Runs real systems on free-tier cloud and low-spec hardware.",
        ur: "فری ٹیئر کلاؤڈ اور عام ہارڈویئر پر حقیقی سسٹمز چلاتا ہوں۔",
      },
    },
    {
      title: { en: "Operations + AI", ur: "آپریشنز + AI" },
      text: {
        en: "Understands the business process before automating it.",
        ur: "آٹومیٹ کرنے سے پہلے کاروباری عمل کو سمجھتا ہوں۔",
      },
    },
    {
      title: { en: "Self-driven learner", ur: "خود سیکھنے والا" },
      text: {
        en: "Learns by shipping projects with AI tools and GitHub.",
        ur: "AI ٹولز اور GitHub کے ساتھ پروجیکٹس بنا کر سیکھتا ہوں۔",
      },
    },
    {
      title: { en: "Trains new staff", ur: "نئے اسٹاف کی ٹریننگ" },
      text: {
        en: "Trains and onboards new team members.",
        ur: "نئے ٹیم ممبرز کو ٹریننگ دیتا ہوں۔",
      },
    },
  ],
};

export const skills = {
  title: { en: "Skills", ur: "مہارتیں" },
  heading: { en: "Tools I work with.", ur: "جن ٹولز کے ساتھ میں کام کرتا ہوں۔" },
  groups: [
    {
      name: { en: "AI & Automation", ur: "AI اور آٹومیشن" },
      items: [
        "AI-assisted app building",
        "Prompt engineering",
        "Gemini API",
        "Custom chatbots",
        "Workflow automation",
        "Scheduled jobs",
        "llama.cpp",
        "Ollama",
        "Qwen / Gemma (local LLMs)",
      ],
    },
    {
      name: { en: "Web & Coding", ur: "ویب اور کوڈنگ" },
      items: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "TypeScript", "Next.js", "Python", "Git & GitHub"],
    },
    {
      name: { en: "Cloud & DevOps", ur: "کلاؤڈ اور DevOps" },
      items: ["Vercel", "Supabase", "Oracle Cloud", "Docker (basics)", "Linux (Ubuntu)", "SSH", "Tailscale"],
    },
    {
      name: { en: "Data & Office", ur: "ڈیٹا اور آفس" },
      items: [
        "MS Excel",
        "LOOKUP / VLOOKUP / INDEX-MATCH",
        "Google Sheets",
        "Stock reconciliation",
        "Daily & discrepancy reports",
        "MS Word & PowerPoint",
        "Business documents",
      ],
    },
    {
      name: { en: "Design", ur: "ڈیزائن" },
      items: ["Adobe Illustrator (basic)", "Document layout design", "Visual & media assets"],
    },
    {
      name: { en: "AI Tools I Build With", ur: "AI ٹولز جن سے میں بناتا ہوں" },
      items: ["Claude", "ChatGPT", "Gemini", "v0.app", "Bolt.new", "Seedream (ByteDance)", "Google Flow"],
    },
  ],
};

export type Project = {
  title: T;
  status: T;
  statusKind: "live" | "deployed" | "progress" | "practice";
  problem: T;
  solution: T;
  bullets: T[];
  tags: string[];
  live?: string;
  repo?: string;
  privateNote?: boolean;
  roleLabel?: boolean;
};

export const projects = {
  title: { en: "Projects", ur: "پروجیکٹس" },
  heading: { en: "Projects & client work.", ur: "پروجیکٹس اور کلائنٹ ورک۔" },
  items: [
    {
      title: { en: "Automated YouTube Shorts System", ur: "خودکار YouTube Shorts سسٹم" },
      status: { en: "Live", ur: "لائیو" },
      statusKind: "live",
      problem: {
        en: "Making Shorts by hand every day takes hours of scripting, editing and uploading.",
        ur: "روزانہ ہاتھ سے Shorts بنانے میں اسکرپٹ، ایڈیٹنگ اور اپ لوڈنگ پر گھنٹوں لگ جاتے ہیں۔",
      },
      solution: {
        en: "A cloud pipeline that writes the script, renders the video with AI images, edits, schedules and uploads to YouTube on its own. I only monitor performance and guide topics.",
        ur: "ایک کلاؤڈ پائپ لائن جو خود اسکرپٹ لکھتی ہے، AI امیجز سے ویڈیو رینڈر کرتی ہے، ایڈٹ اور شیڈول کر کے YouTube پر اپ لوڈ کرتی ہے۔ میں صرف کارکردگی دیکھتا ہوں اور ٹاپکس طے کرتا ہوں۔",
      },
      bullets: [
        {
          en: "Next.js studio on Vercel with Supabase as the database",
          ur: "Vercel پر Next.js اسٹوڈیو، اور ڈیٹابیس کے لیے Supabase",
        },
        {
          en: "Gemini API for scripts, Lumen Cloud for rendering, Google Cloud OAuth for uploads",
          ur: "اسکرپٹ کے لیے Gemini API، رینڈرنگ کے لیے Lumen Cloud، اور اپ لوڈ کے لیے Google Cloud OAuth",
        },
        {
          en: "Extended an open-source base into my own system; runs end to end on free tiers",
          ur: "ایک اوپن سورس بنیاد کو اپنا مکمل سسٹم بنایا؛ پورا عمل فری ٹیئر پر چلتا ہے",
        },
      ],
      tags: ["Next.js", "Vercel", "Supabase", "Gemini API", "Google Cloud OAuth", "Lumen Cloud"],
      live: "https://youtube-automation-system-cloud.vercel.app",
      repo: "https://github.com/Muhammadanusahmed/youtube-automation-system",
    },
    {
      title: { en: "Crypto Trading Bot", ur: "کرپٹو ٹریڈنگ بوٹ" },
      status: { en: "Deployed on cloud", ur: "کلاؤڈ پر ڈیپلائڈ" },
      statusKind: "deployed",
      problem: {
        en: "Watching crypto markets around the clock is not possible by hand.",
        ur: "کرپٹو مارکیٹ کو چوبیس گھنٹے ہاتھ سے دیکھنا ممکن نہیں۔",
      },
      solution: {
        en: "A custom automated trading bot I built from scratch and deployed on a Linux cloud server.",
        ur: "ایک کسٹم خودکار ٹریڈنگ بوٹ جو میں نے شروع سے خود بنایا اور لینکس کلاؤڈ سرور پر ڈیپلائے کیا۔",
      },
      bullets: [
        {
          en: "Oracle Cloud free-tier server (Ubuntu, ARM A1) managed over SSH",
          ur: "Oracle Cloud فری ٹیئر سرور (Ubuntu، ARM A1) جسے SSH سے سنبھالا",
        },
        {
          en: "Tailscale for private, secure access to the bot dashboard",
          ur: "بوٹ ڈیش بورڈ تک محفوظ رسائی کے لیے Tailscale",
        },
        {
          en: "Designed for market analysis, risk management, stop loss and alerts",
          ur: "مارکیٹ اینالیسس، رسک مینجمنٹ، اسٹاپ لاس اور الرٹس کے لیے ڈیزائن کیا گیا",
        },
      ],
      tags: ["Python", "Oracle Cloud", "Ubuntu", "Linux", "SSH", "Tailscale"],
      repo: "https://github.com/Muhammadanusahmed/trading_bot",
    },
    {
      title: { en: "School Management System: Client Deal", ur: "اسکول مینجمنٹ سسٹم: کلائنٹ ڈیل" },
      status: { en: "Sold to a real school", ur: "حقیقی اسکول کو فروخت" },
      statusKind: "live",
      problem: {
        en: "A school needed a ready web-based system to manage its work.",
        ur: "ایک اسکول کو اپنا کام سنبھالنے کے لیے تیار ویب سسٹم کی ضرورت تھی۔",
      },
      solution: {
        en: "Worked with a developer friend on his Next.js school management system and closed the sale with a real school client.",
        ur: "ایک ڈیولپر دوست کے Next.js اسکول مینجمنٹ سسٹم پر ساتھ کام کیا اور ایک حقیقی اسکول کلائنٹ کے ساتھ ڈیل مکمل کی۔",
      },
      bullets: [
        {
          en: "Discussed requirements and suggested feature updates that were added before delivery",
          ur: "ضروریات پر بات کی اور فیچر اپ ڈیٹس تجویز کیں جو ڈیلیوری سے پہلے شامل کی گئیں",
        },
        {
          en: "Handled the client side of the deal, from conversation to closing the sale",
          ur: "ڈیل کا کلائنٹ والا حصہ سنبھالا، بات چیت سے لے کر سیل مکمل ہونے تک",
        },
      ],
      tags: ["Next.js", "Client Handling", "Sales"],
      privateNote: true,
      roleLabel: true,
    },
    {
      title: { en: "Local AI Assistant", ur: "لوکل AI اسسٹنٹ" },
      status: { en: "Working prototype", ur: "ورکنگ پروٹوٹائپ" },
      statusKind: "progress",
      problem: {
        en: "Cloud AI assistants need the internet and send data off the device.",
        ur: "کلاؤڈ AI اسسٹنٹس کو انٹرنیٹ چاہیے اور ڈیٹا ڈیوائس سے باہر جاتا ہے۔",
      },
      solution: {
        en: "My own Claude-style offline assistant that runs a 2B model at usable speed on an old laptop with no GPU. Chat works today; more features are in development.",
        ur: "میرا اپنا Claude جیسا آف لائن اسسٹنٹ، جو بغیر GPU کے پرانے لیپ ٹاپ پر 2B ماڈل اچھی رفتار سے چلاتا ہے۔ چیٹ ابھی کام کرتی ہے؛ باقی فیچرز پر کام جاری ہے۔",
      },
      bullets: [
        {
          en: "Switched from Ollama to llama.cpp on Ubuntu, so Qwen3.5 2B now runs at usable speed on the old laptop",
          ur: "Ollama سے Ubuntu پر llama.cpp پر منتقل کیا، جس سے Qwen3.5 2B اب پرانے لیپ ٹاپ پر اچھی رفتار سے چلتا ہے",
        },
        {
          en: "Web UI with streaming, stop, message edit, light/dark mode, model switcher and saved feedback",
          ur: "ویب UI میں اسٹریمنگ، اسٹاپ، میسج ایڈٹ، لائٹ/ڈارک موڈ، ماڈل سوئچر اور فیڈبیک محفوظ کرنے کی سہولت",
        },
        {
          en: "In development: image reading, offline text-to-speech, mic control and folder access with confirmation",
          ur: "زیرِ تکمیل: تصویر پڑھنا، آف لائن آواز، مائیک کنٹرول اور اجازت کے ساتھ فولڈر تک رسائی",
        },
      ],
      tags: ["Python", "llama.cpp", "Qwen", "Ollama", "Ubuntu", "Local LLM"],
    },
    {
      title: { en: "Client Website Services Workflow", ur: "کلائنٹ ویب سائٹ سروسز ورک فلو" },
      status: { en: "Business system", ur: "کاروباری سسٹم" },
      statusKind: "deployed",
      problem: {
        en: "Website projects go wrong without clear pricing, scope and agreements.",
        ur: "واضح قیمت، اسکوپ اور معاہدے کے بغیر ویب سائٹ پروجیکٹس خراب ہو جاتے ہیں۔",
      },
      solution: {
        en: "A complete client workflow for Karachi businesses, from the first enquiry to final handover.",
        ur: "کراچی کے کاروباروں کے لیے مکمل کلائنٹ ورک فلو، پہلی بات چیت سے لے کر حوالگی تک۔",
      },
      bullets: [
        {
          en: "Pricing sheet with Starter, Business and Premium packages, add-ons and care plans",
          ur: "Starter، Business اور Premium پیکجز، ایڈ آنز اور کیئر پلانز کے ساتھ پرائسنگ شیٹ",
        },
        {
          en: "Requirement form, line-item agreement, signature page and Terms & Conditions",
          ur: "ریکوائرمنٹ فارم، ہر سروس کی الگ لائن والا معاہدہ، دستخطی صفحہ اور شرائط و ضوابط",
        },
        {
          en: "Reviewed and corrected an existing price list after finding errors",
          ur: "ایک موجودہ پرائس لسٹ کا جائزہ لے کر اس کی غلطیاں درست کیں",
        },
      ],
      tags: ["Google Sheets", "Next.js", "Process Design", "Business Docs"],
    },
  ] as Project[],
};

export type Job = {
  company: string;
  role: T;
  period: T;
  type?: T;
  bullets: T[];
};

export const experience = {
  title: { en: "Experience", ur: "تجربہ" },
  heading: { en: "Where I have worked.", ur: "جہاں میں نے کام کیا۔" },
  items: [
    {
      company: "Universal Brushware",
      role: { en: "Quality Control & Production Associate", ur: "کوالٹی کنٹرول اور پروڈکشن ایسوسی ایٹ" },
      period: { en: "Oct 2025 – Present", ur: "اکتوبر 2025 – تاحال" },
      bullets: [
        {
          en: "Trained and onboarded 5 new operators on machine handling and SOPs",
          ur: "5 نئے آپریٹرز کو مشین ہینڈلنگ اور SOPs کی ٹریننگ دی",
        },
        {
          en: "Inspected finished goods for shade, colour and quality before dispatch packing",
          ur: "ڈسپیچ پیکنگ سے پہلے تیار مال کا شیڈ، رنگ اور کوالٹی چیک کی",
        },
      ],
    },
    {
      company: "The Ridgeline",
      role: { en: "Lead Generation Agent", ur: "لیڈ جنریشن ایجنٹ" },
      period: { en: "Jul 2025", ur: "جولائی 2025" },
      type: { en: "Contract", ur: "کنٹریکٹ" },
      bullets: [
        {
          en: "Spoke with prospects on calls and identified interested leads",
          ur: "کالز پر ممکنہ کسٹمرز سے بات کی اور دلچسپی رکھنے والی لیڈز نکالیں",
        },
        {
          en: "Handed qualified leads over live to senior agents to close",
          ur: "تیار لیڈز کو ڈیل مکمل کرنے کے لیے فوراً سینئر ایجنٹس کے حوالے کیا",
        },
      ],
    },
    {
      company: "Dressline Fabrics",
      role: { en: "Inventory Controller", ur: "انوینٹری کنٹرولر" },
      period: { en: "Sep 2024 – Jun 2025", ur: "ستمبر 2024 – جون 2025" },
      bullets: [
        {
          en: "Tracked daily stock movement across multiple fabric categories",
          ur: "مختلف فیبرک کیٹیگریز میں روزانہ اسٹاک کی نقل و حرکت ٹریک کی",
        },
        {
          en: "Counted physical stock and matched it against system records, resolving discrepancies",
          ur: "فزیکل اسٹاک گن کر سسٹم ریکارڈ سے ملایا اور فرق دور کیے",
        },
        {
          en: "Prepared daily MS Excel reports on stock levels and movement",
          ur: "اسٹاک اور اس کی نقل و حرکت پر روزانہ MS Excel رپورٹس تیار کیں",
        },
        {
          en: "Designed the company's official experience certificate layout",
          ur: "کمپنی کے سرکاری تجربہ سرٹیفکیٹ کا لے آؤٹ ڈیزائن کیا",
        },
      ],
    },
    {
      company: "Iflogics",
      role: { en: "Lead Generation Agent", ur: "لیڈ جنریشن ایجنٹ" },
      period: { en: "Dec 2023 – Jan 2024", ur: "دسمبر 2023 – جنوری 2024" },
      type: { en: "Contract", ur: "کنٹریکٹ" },
      bullets: [
        {
          en: "Made calls to potential customers with clear, professional communication",
          ur: "ممکنہ کسٹمرز کو واضح اور پیشہ ورانہ انداز میں کالز کیں",
        },
        {
          en: "Qualified interested leads and transferred them to senior agents for closing",
          ur: "دلچسپی رکھنے والی لیڈز کو پرکھا اور ڈیل کے لیے سینئر ایجنٹس کو منتقل کیا",
        },
      ],
    },
    {
      company: "Electric Accessories Shop",
      role: { en: "Business Manager", ur: "بزنس مینیجر" },
      period: { en: "Apr 2020 – Nov 2023", ur: "اپریل 2020 – نومبر 2023" },
      bullets: [
        {
          en: "Managed inventory, purchasing and financial tracking for the business",
          ur: "کاروبار کی انوینٹری، خریداری اور مالی حساب کتاب سنبھالا",
        },
        {
          en: "Improved shop layout and visual merchandising to attract more customers",
          ur: "مزید کسٹمرز کے لیے دکان کا لے آؤٹ اور ڈسپلے بہتر بنایا",
        },
        {
          en: "Built lasting customer relationships that brought repeat business",
          ur: "کسٹمرز سے مضبوط تعلقات بنائے جس سے بار بار کاروبار ملا",
        },
      ],
    },
  ] as Job[],
};

export const services = {
  title: { en: "Services", ur: "سروسز" },
  heading: { en: "Websites for Karachi businesses.", ur: "کراچی کے کاروباروں کے لیے ویب سائٹس۔" },
  intro: {
    en: "Custom Next.js websites with a clear process, written agreement and support after launch. Prices in PKR, shared on request.",
    ur: "واضح طریقہ کار، تحریری معاہدے اور لانچ کے بعد سپورٹ کے ساتھ کسٹم Next.js ویب سائٹس۔ قیمتیں PKR میں، درخواست پر۔",
  },
  packages: [
    {
      name: "Starter",
      text: {
        en: "A clean, fast website for a business getting online for the first time.",
        ur: "پہلی بار آن لائن آنے والے کاروبار کے لیے صاف اور تیز ویب سائٹ۔",
      },
    },
    {
      name: "Business",
      text: {
        en: "A fuller website for growing businesses, with more pages and features.",
        ur: "بڑھتے ہوئے کاروبار کے لیے زیادہ صفحات اور فیچرز والی مکمل ویب سائٹ۔",
      },
    },
    {
      name: "Premium",
      text: {
        en: "A fully custom build with add-ons and an ongoing care plan.",
        ur: "ایڈ آنز اور مسلسل کیئر پلان کے ساتھ مکمل کسٹم ویب سائٹ۔",
      },
    },
  ],
  processTitle: { en: "How it works", ur: "طریقہ کار" },
  process: [
    { en: "Order & advance (25–30%)", ur: "آرڈر اور ایڈوانس (25–30%)" },
    { en: "Design approval", ur: "ڈیزائن کی منظوری" },
    { en: "Custom Next.js development", ur: "کسٹم Next.js ڈیولپمنٹ" },
    { en: "Domain, hosting & deploy", ur: "ڈومین، ہوسٹنگ اور ڈیپلائے" },
    { en: "Security testing", ur: "سیکیورٹی ٹیسٹنگ" },
    { en: "Go-live & handover", ur: "لانچ اور حوالگی" },
  ],
};

export const education = {
  title: { en: "Education", ur: "تعلیم" },
  heading: { en: "Learning, formal and self-driven.", ur: "باقاعدہ تعلیم اور خود سیکھنا۔" },
  items: [
    {
      title: {
        en: "Governor House IT Initiative (GIAIC)",
        ur: "گورنر ہاؤس IT انیشیٹو (GIAIC)",
      },
      detail: {
        en: "Completed two semesters of Web & AI coursework: HTML, CSS, JavaScript, TypeScript, Next.js, Python. Scored ~86% in the 2nd semester. This is where my coding journey began.",
        ur: "ویب اور AI کورس ورک کے دو سمسٹر مکمل کیے: HTML، CSS، JavaScript، TypeScript، Next.js، Python۔ دوسرے سمسٹر میں تقریباً 86% نمبر۔ میرے کوڈنگ کے سفر کا آغاز یہیں سے ہوا۔",
      },
      period: { en: "2024 · 2 semesters", ur: "2024 · 2 سمسٹر" },
    },
    {
      title: { en: "Intermediate of Commerce (I.Com)", ur: "انٹرمیڈیٹ آف کامرس (I.Com)" },
      detail: {
        en: "Govt. Degree Boys College, KMC Store, Karachi",
        ur: "گورنمنٹ ڈگری بوائز کالج، KMC اسٹور، کراچی",
      },
      period: { en: "2026 – 2027 (Expected)", ur: "2026 – 2027 (متوقع)" },
    },
    {
      title: { en: "Matriculation (Science, Pre-Medical)", ur: "میٹرک (سائنس، پری میڈیکل)" },
      detail: {
        en: "Govt. Boys Secondary School, Jacob Lines, Karachi",
        ur: "گورنمنٹ بوائز سیکنڈری اسکول، جیکب لائنز، کراچی",
      },
      period: { en: "2020 – 2022", ur: "2020 – 2022" },
    },
    {
      title: { en: "MS Office E-Learning Course", ur: "MS Office ای لرننگ کورس" },
      detail: {
        en: "Learn More Pro (instructor: Satish Dhawale). Advanced Excel (LOOKUP, VLOOKUP, INDEX/MATCH), Word, PowerPoint, Access and Outlook.",
        ur: "Learn More Pro (انسٹرکٹر: ستیش دھاولے)۔ ایڈوانس Excel (LOOKUP، VLOOKUP، INDEX/MATCH)، Word، PowerPoint، Access اور Outlook۔",
      },
      period: { en: "Certification", ur: "سرٹیفکیشن" },
    },
  ],
  languagesTitle: { en: "Languages", ur: "زبانیں" },
  languages: [
    { en: "Urdu — Native", ur: "اردو — مادری زبان" },
    { en: "English — Working proficiency", ur: "انگریزی — پیشہ ورانہ سطح" },
  ],
};

export const contact = {
  title: { en: "Contact", ur: "رابطہ" },
  heading: { en: "Let's work together.", ur: "آئیں مل کر کام کریں۔" },
  text: {
    en: "Open to AI & automation, Excel / data operations and customer & data support roles, on-site in Karachi or remote. Paid internships welcome.",
    ur: "AI اور آٹومیشن، Excel / ڈیٹا آپریشنز اور کسٹمر و ڈیٹا سپورٹ کے رولز کے لیے دستیاب ہوں، کراچی میں آن سائٹ یا ریموٹ۔ پیڈ انٹرن شپ بھی قبول ہے۔",
  },
  labels: {
    email: { en: "Email", ur: "ای میل" },
    phone: { en: "Phone / WhatsApp", ur: "فون / واٹس ایپ" },
    linkedin: { en: "LinkedIn", ur: "LinkedIn" },
    github: { en: "GitHub", ur: "GitHub" },
    location: { en: "Location", ur: "مقام" },
  },
  location: { en: "Karachi, Pakistan", ur: "کراچی، پاکستان" },
};
