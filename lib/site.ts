// All site text lives here, in Persian (fa) and English (en). Edit this file to change content.

export type Lang = "fa" | "en";

export const site = {
  name: "Dorreh Taleghani – AI Consulting",
  url: "https://dorreh-ai-consulting.vercel.app",
  // TODO: replace with real email and links
  email: "hello@example.com",
  linkedin: "https://www.linkedin.com/",
  instagram: "https://www.instagram.com/",
};

const fa = {
  lang: "fa" as Lang,
  dir: "rtl",
  digits: ["۱", "۲", "۳", "۴"],
  switchLabel: "English",
  switchHref: "/",
  nav: { services: "خدمات", about: "درباره‌ی من", contact: "تماس" },
  brand: "مشاور هوش مصنوعی – دُرّه طالقانی",
  person: "دُرّه طالقانی",
  location: "ونکوور، بریتیش کلمبیا",
  tagline: "وقت تیمتان را برای کارهای مهم‌تر آزاد کنید.",
  metaDescription:
    "مشاوره‌ی هوش مصنوعی برای کسب‌وکارهای کوچک: از مسئله‌ی واقعی شروع می‌کنیم، با عدد می‌سنجیم و به تیم شما تحویل می‌دهیم.",
  eyebrow: "مشاوره‌ی هوش مصنوعی برای کسب‌وکارهای کوچک",
  ctaPrimary: "درخواست مشاوره",
  ctaSecondary: "ببینید چه کار می‌کنم",
  heroCard: {
    label: "یک روز در پذیرش کلینیک",
    flow: [
      "پیام بیمار: «فردا ساعت چند نوبت دارم؟»",
      "ایجنت جواب می‌دهد و نوبت را یادآوری می‌کند",
      "پذیرش وقت دارد با بیمار روبه‌رو حرف بزند",
    ],
    tag: "وقت آزادشده = وقت برای بیمار",
  },
  mission:
    "به کسب‌وکارهای کوچک و متوسط کمک می‌کنم جاهایی را پیدا کنند که هوش مصنوعی واقعاً وقت و هزینه‌شان را کم می‌کند، آن را پیاده کنند، و تیمشان یاد بگیرد بدون من ادامه دهد.",
  usp: [
    "پیاده‌سازی AI بدون وابستگی: هر چه می‌سازم، به تیم شما تحویل می‌دهم و یادش می‌دهم.",
    "AI که واقعاً به کار می‌آید: از مسئله‌ی واقعی شروع می‌شود، با عدد سنجیده می‌شود، و تیم بعد از پروژه خودش ادامه می‌دهد.",
  ],
  problemsTitle: "آشنا به نظر می‌رسد؟",
  problemsSub: "این‌ها دغدغه‌هایی است که صاحبان کسب‌وکارهای خدماتی بیشتر از همه می‌گویند.",
  problems: [
    { title: "تلفن‌هایی که بی‌جواب می‌مانند", text: "پذیرش نصف روز پشت تلفن و پیام است و کارهای دیگر عقب می‌افتد." },
    { title: "نوبت‌های فراموش‌شده", text: "بیمار یا مشتری نوبتش را فراموش می‌کند، دیر کنسل می‌کند و صندلی خالی می‌ماند." },
    { title: "وقت برای یادگرفتن نیست", text: "می‌دانید AI به کارتان می‌آید، ولی کسی در تیم وقت ندارد از صفر شروعش کند." },
    { title: "نگرانی امنیت اطلاعات", text: "نمی‌خواهید اطلاعات مشتری یا بیمار دست ابزاری بیفتد که نمی‌شناسید." },
  ],
  servicesTitle: "خدمات",
  services: [
    { title: "ارزیابی آمادگی AI", text: "با شما و کاربران واقعی حرف می‌زنم، کارهای تکراری را پیدا می‌کنم و مشخص می‌کنم کجا AI واقعاً وقت آزاد می‌کند — و کجا نه.", out: "خروجی: فهرست اولویت‌دار فرصت‌ها و یک قدم اول مشخص" },
    { title: "خودکارسازی و ایجنت‌ها", text: "«ایجنت» یعنی دستیاری که یک کار تکراری را خودش انجام می‌دهد؛ مثلاً یادآوری نوبت یا جواب به سؤال‌های تکراری. ساده و امن می‌سازمش.", out: "خروجی: یک ایجنت کوچک که روی کار واقعی تیم اجرا می‌شود" },
    { title: "تحلیل بازخورد مشتری با AI", text: "نظرها، پیام‌ها و نظرسنجی‌ها را مرتب می‌کنم تا ببینید مشتری‌ها واقعاً از چه چیزی راضی یا ناراضی‌اند.", out: "خروجی: گزارش ساده با چند الگوی تکرارشونده و پیشنهاد عملی" },
    { title: "آموزش تیم", text: "هر چه می‌سازم را به تیم یاد می‌دهم، با مستندات کامل، تا بعد از پروژه بدون من ادامه دهند.", out: "خروجی: تیمی که خودش ابزار را اداره می‌کند" },
  ],
  stepsTitle: "چطور کار می‌کنیم",
  stepsSub: "از مسئله شروع می‌کنیم، نه از ابزار.",
  steps: [
    { title: "گفت‌وگوی کوتاه", text: "۳۰ دقیقه درباره‌ی کار روزمره‌تان؛ نه درباره‌ی ابزار." },
    { title: "پیدا کردن مسئله", text: "یک کار تکراری که بیشترین وقت را می‌گیرد انتخاب می‌کنیم." },
    { title: "شروع کوچک", text: "یک راه‌حل ساده و قابل‌سنجش پیاده می‌کنیم و عدد قبل و بعد را می‌بینیم." },
    { title: "تحویل و آموزش", text: "همه‌چیز را به تیم تحویل می‌دهم و یادشان می‌دهم." },
  ],
  aboutTitle: "درباره‌ی من",
  valuesTitle: "ارزش‌هایی که به آن پایبندم",
  values: [
    { title: "صداقت با عدد", text: "اگر AI راه‌حل درستی نباشد، صریح می‌گویم. وعده‌ای نمی‌دهم که نتوانم با عدد نشان بدهم." },
    { title: "شروع از مسئله، نه از ابزار", text: "پیش از هر پیشنهادی، با کاربران واقعی حرف می‌زنم و مسئله را می‌فهمم. ابزار گران نمی‌فروشم وقتی راه ساده‌تری هست." },
    { title: "استقلال مشتری", text: "دانش، مستندات و آموزش را کامل تحویل می‌دهم تا تیم به من وابسته نماند." },
    { title: "هوش مصنوعی مسئولانه", text: "از داده و حریم خصوصی مشتری و کاربرانش محافظت می‌کنم. اگر کاری از نظر اخلاقی یا امنیتی درست نباشد، انجامش نمی‌دهم." },
    { title: "انسان و داده در امان", text: "هوش مصنوعی برای توانمندتر کردن آدم‌هاست نه برای حذفشان." },
  ],
  beliefsTitle: "چیزهایی که به آن باور دارم",
  keyMessages: [
    "AI فقط برای شرکت‌های بزرگ نیست؛ کوچک‌ترین کارهای تکراری بیشترین وقت را آزاد می‌کنند.",
    "از مسئله شروع می‌کنیم، نه از ابزار.",
    "AI قرار نیست جای تیم شما را بگیرد؛ قرار است وقتشان را برای مشتری آزاد کند.",
    "اگر نتیجه‌اش با عدد سنجیده نشود، فقط نمایش است.",
    "بهترین پروژه‌ی AI بعد از رفتن مشاور هم کار می‌کند.",
  ],
  about: {
    pitch: "من دُرّه طالقانی هستم. ۱۵ سال در صنعت نرم‌افزار کار کرده‌ام؛ از برنامه‌نویسی و تست نرم‌افزار تا مدیریت محصول. حالا در ونکوور به کسب‌وکارهای کوچک و متوسط کمک می‌کنم هوش مصنوعی را ساده و امن در کار روزانه‌شان به کار بگیرند، تا تیمشان وقت بیشتری برای مشتری‌ها و کارهای مهم‌تر داشته باشد.",
    positioning: "بیشتر مشاوران AI یا فقط استراتژی می‌دهند یا فقط ابزار می‌فروشند. من ۱۵ سال نرم‌افزار ساخته‌ام؛ برای همین هم زبان کسب‌وکار را می‌فهمم و هم می‌دانم یک راه‌حل در عمل کجا خراب می‌شود.",
    facts: ["برنامه‌نویسی نرم‌افزار", "مهندسی کیفیت نرم‌افزار", "مدیریت محصول B2B SaaS", "فارسی و انگلیسی"],
  },
  contactTitle: "یک گفت‌وگوی کوتاه داشته باشیم",
  contactText: "اگر فکر می‌کنید بخشی از کارتان تکراری است، خوشحال می‌شوم ۳۰ دقیقه درباره‌اش حرف بزنیم. بدون تعهد، به فارسی یا انگلیسی.",
  emailCta: "ایمیل بزنید",
  emailSubject: "درخواست مشاوره",
  footerNote: "از داده و حریم خصوصی شما محافظت می‌کنیم.",
  chat: {
    welcome: "سلام! من دستیار دُرّه هستم. درباره‌ی خدمات، اینکه AI کجای کارتان وقت آزاد می‌کند، یا رزرو یک گفت‌وگوی کوتاه بپرسید.",
    suggestions: ["AI به کار کلینیک من می‌آید؟", "ایجنت یعنی چه؟", "همکاری چطور شروع می‌شود؟"],
    name: "دستیار دُرّه",
    status: "معمولاً در چند ثانیه جواب می‌دهد",
    placeholder: "سؤالتان را بنویسید…",
    send: "ارسال",
    note: "لطفاً اطلاعات شخصی یا اطلاعات بیمار را اینجا ننویسید.",
    open: "سؤالی دارید؟",
    close: "بستن گفت‌وگو",
    error: "متأسفم، الان نتوانستم جواب بدهم. لطفاً کمی بعد دوباره امتحان کنید یا از بخش تماس ایمیل بزنید.",
    notReady: "چت‌بات هنوز راه‌اندازی نشده است. لطفاً از بخش تماس ایمیل بزنید.",
  },
};

export type Content = typeof fa;

const en: Content = {
  lang: "en",
  dir: "ltr",
  digits: ["1", "2", "3", "4"],
  switchLabel: "فارسی",
  switchHref: "/fa",
  nav: { services: "Services", about: "About", contact: "Contact" },
  brand: "AI Consulting – Dorreh Taleghani",
  person: "Dorreh Taleghani",
  location: "Vancouver, British Columbia",
  tagline: "Free up your team's time for the work that matters.",
  metaDescription:
    "AI consulting for small businesses: we start from a real problem, measure it with numbers, and hand it over to your team.",
  eyebrow: "AI consulting for small businesses",
  ctaPrimary: "Book a consultation",
  ctaSecondary: "See what I do",
  heroCard: {
    label: "A day at a clinic front desk",
    flow: [
      "Patient message: “What time is my appointment tomorrow?”",
      "An agent answers and sends a reminder",
      "Reception has time to talk with the patient in front of them",
    ],
    tag: "Time freed up = time for patients",
  },
  mission:
    "I help small and mid-sized businesses find where AI actually saves them time and money, put it in place, and make sure their team can keep it running without me.",
  usp: [
    "AI without lock-in: everything I build, I hand over to your team and teach them to run.",
    "AI that's actually useful: it starts from a real problem, it's measured with numbers, and your team carries it on after the project.",
  ],
  problemsTitle: "Sound familiar?",
  problemsSub: "These are the concerns service-business owners tell me about most.",
  problems: [
    { title: "Calls that go unanswered", text: "Reception spends half the day on phones and messages, and everything else falls behind." },
    { title: "Forgotten appointments", text: "Clients forget, cancel late, and the chair sits empty." },
    { title: "No time to learn", text: "You know AI could help, but nobody on the team has time to start from scratch." },
    { title: "Worried about data security", text: "You don't want client or patient data going into a tool you don't know." },
  ],
  servicesTitle: "Services",
  services: [
    { title: "AI readiness assessment", text: "I talk with you and your real users, find the repetitive work, and show where AI actually frees up time — and where it doesn't.", out: "You get: a prioritized list of opportunities and one clear first step" },
    { title: "Automation & agents", text: "An “agent” is an assistant that handles one repetitive task on its own — like appointment reminders or answering common questions. I build it simple and secure.", out: "You get: a small agent running on your team's real work" },
    { title: "AI customer-feedback analysis", text: "I organize reviews, messages and surveys so you can see what customers are actually happy or unhappy about.", out: "You get: a simple report with recurring patterns and practical suggestions" },
    { title: "Team training", text: "I teach your team everything I build, with full documentation, so they can keep going after the project.", out: "You get: a team that runs the tools themselves" },
  ],
  stepsTitle: "How we work",
  stepsSub: "We start from the problem, not the tool.",
  steps: [
    { title: "A short conversation", text: "30 minutes about your day-to-day work — not about tools." },
    { title: "Find the problem", text: "We pick the one repetitive task that takes the most time." },
    { title: "Start small", text: "We put a simple, measurable solution in place and compare the before and after numbers." },
    { title: "Hand over & train", text: "I hand everything over to your team and teach them how it works." },
  ],
  aboutTitle: "About me",
  valuesTitle: "The values I stand by",
  values: [
    { title: "Honest with numbers", text: "If AI isn't the right answer, I'll say so. I don't promise what I can't show with numbers." },
    { title: "Problem first, not tools", text: "Before any recommendation, I talk with real users and understand the problem. I won't sell an expensive tool when a simpler way exists." },
    { title: "Client independence", text: "I hand over knowledge, documentation and training in full, so your team doesn't depend on me." },
    { title: "Responsible AI", text: "I protect my clients' and their users' data and privacy. If something isn't ethical or secure, I won't do it." },
    { title: "People and data stay safe", text: "AI is there to make people more capable, not to replace them." },
  ],
  beliefsTitle: "What I believe",
  keyMessages: [
    "AI isn't just for big companies — the smallest repetitive tasks free up the most time.",
    "We start from the problem, not the tool.",
    "AI isn't here to replace your team; it's here to free up their time for customers.",
    "If the result isn't measured with numbers, it's just a demo.",
    "The best AI project keeps working after the consultant leaves.",
  ],
  about: {
    pitch: "I've spent 15 years in software — from development and testing to product management. Now I help small businesses put AI to work in their day-to-day.",
    positioning: "Most AI consultants either only give strategy or only sell tools. I've built software for 15 years, so I understand the language of business and I know where a solution breaks in practice.",
    facts: ["Software development", "Software quality engineering", "B2B SaaS product management", "English & Persian"],
  },
  contactTitle: "Let's have a short conversation",
  contactText: "If part of your work feels repetitive, I'd be happy to spend 30 minutes talking about it. No commitment, in English or Persian.",
  emailCta: "Send an email",
  emailSubject: "Consultation request",
  footerNote: "We protect your data and privacy.",
  chat: {
    welcome: "Hi! I'm Dorreh's assistant. Ask me about her services, where AI could free up time in your business, or booking a short call.",
    suggestions: ["Could AI help my clinic?", "What is an agent?", "How does working together start?"],
    name: "Dorreh's assistant",
    status: "Usually replies in a few seconds",
    placeholder: "Type your question…",
    send: "Send",
    note: "Please don't share personal or patient information here.",
    open: "Have a question?",
    close: "Close chat",
    error: "Sorry, I couldn't answer just now. Please try again shortly or email us from the contact section.",
    notReady: "The chat assistant isn't set up yet. Please email us from the contact section.",
  },
};

export const content = { fa, en };
