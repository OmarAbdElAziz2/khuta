/* خطة — content + English dictionary.
   Arabic lives in the markup and in the objects below; English lives here only. */
window.KHUTA = (function () {
  'use strict';

  const services = [
    {
      id: 'strategy', icon: 'i-compass',
      ar: { title: 'استراتيجية العلامة', desc: 'نحدد موقعك، ومن تنافس، ولماذا يختارك العميل — قبل أي تصميم.', tags: ['تحديد الموقع', 'الجمهور', 'الرسائل'] },
      en: { title: 'Brand strategy', desc: 'We define where you stand, who you compete with, and why clients pick you — before any design.', tags: ['Positioning', 'Audience', 'Messaging'] }
    },
    {
      id: 'identity', icon: 'i-shapes',
      ar: { title: 'الهوية البصرية', desc: 'شعار ونظام بصري كامل: طباعة، ألوان، شبكة، ودليل استخدام يمنع الفوضى.', tags: ['شعار', 'نظام بصري', 'دليل'] },
      en: { title: 'Visual identity', desc: 'A logo and a full visual system: type, colour, grid, and a guide that keeps it consistent.', tags: ['Logo', 'System', 'Guidelines'] }
    },
    {
      id: 'content', icon: 'i-pen',
      ar: { title: 'المحتوى والإنتاج', desc: 'كتابة، تصوير، وأفلام قصيرة تحمل صوت العلامة وتُنتج بمعيار واحد.', tags: ['كتابة', 'تصوير', 'فيديو'] },
      en: { title: 'Content & production', desc: 'Copy, photography and short films that carry the brand voice at one consistent standard.', tags: ['Copy', 'Photo', 'Video'] }
    },
    {
      id: 'performance', icon: 'i-chart',
      ar: { title: 'الأداء والإعلانات', desc: 'إعلانات مدفوعة تُدار يوميًا، بميزانية واضحة وعائد مقيس بالأرقام.', tags: ['ميتا', 'جوجل', 'تحليلات'] },
      en: { title: 'Performance & media', desc: 'Paid campaigns managed daily, with a clear budget and a return you can read in numbers.', tags: ['Meta', 'Google', 'Analytics'] }
    },
    {
      id: 'social', icon: 'i-chat',
      ar: { title: 'السوشيال ميديا', desc: 'حضور ثابت على المنصات، بمحتوى يبني مجتمعًا حول العلامة لا أرقامًا فقط.', tags: ['خطة محتوى', 'مجتمع', 'تعاونات'] },
      en: { title: 'Social media', desc: 'A steady presence on the platforms, with content that builds a community, not just reach.', tags: ['Calendar', 'Community', 'Creators'] }
    },
    {
      id: 'digital', icon: 'i-screen',
      ar: { title: 'المواقع والتجربة', desc: 'مواقع ومتاجر وتجارب استخدام سريعة، تعمل بسلاسة على أي جهاز.', tags: ['تصميم', 'تطوير', 'تجربة'] },
      en: { title: 'Digital product', desc: 'Sites, stores and product experiences that are fast and feel right on any device.', tags: ['Design', 'Build', 'UX'] }
    }
  ];

  const work = [
    {
      slug: 'noor', client: 'نور', clientEn: 'Noor', category: 'identity', year: '2025',
      pattern: 'orb', c1: '#e9dfd0', c2: '#b49a72',
      img: 'noor', altAr: 'أنبوب كريم عناية بالبشرة على قماش أخضر داكن', altEn: 'A skincare tube on dark green fabric',
      ar: {
        title: 'هوية نور للعناية بالبشرة',
        sum: 'علامة عناية بالبشرة تستحق رفوفًا أرقى من الرف الذي كانت عليه.',
        brief: 'منتج جيد جدًا، وتغليف يختفي بين المنافسين. المشكلة لم تكن في التركيبة، بل في أن العلامة لم تقل شيئًا عن نفسها.',
        approach: 'نظام هوية هادئ بطباعة عربية معاصرة، لوحة ألوان واحدة، وتغليف قابل للتوسّع مع كل إصدار جديد — من غير إعادة تصميم كل مرة.',
        results: [{ v: '+38%', l: 'معدل تكرار الشراء' }, { v: '12', l: 'منتجًا أُعيد تصميمه' }, { v: '3', l: 'أسواق جديدة' }],
        tags: ['استراتيجية', 'هوية', 'تغليف', 'دليل علامة']
      },
      en: {
        title: 'Noor skincare identity',
        sum: 'A skincare brand that deserved better shelves than the one it was sitting on.',
        brief: 'A very good product behind packaging that disappeared next to competitors. The formula was never the problem; the brand simply said nothing about itself.',
        approach: 'A quiet identity system: contemporary Arabic type, one palette, and packaging that extends with every new release instead of being redesigned each time.',
        results: [{ v: '+38%', l: 'Repeat purchase rate' }, { v: '12', l: 'Products redesigned' }, { v: '3', l: 'New markets' }],
        tags: ['Strategy', 'Identity', 'Packaging', 'Guidelines']
      }
    },
    {
      slug: 'rewaq', client: 'رواق', clientEn: 'Rewaq', category: 'campaign', year: '2025',
      pattern: 'frame', c1: '#cfd8c9', c2: '#7d8f74',
      img: 'rewaq', altAr: 'واجهة مبنى سكني حديث بشرفات زجاجية', altEn: 'A modern residential building facade with glass balconies',
      ar: {
        title: 'إطلاق رواق السكني',
        sum: 'مشروع سكني في سوق مزدحم، وميزانية إعلانات أقل من نصف المنافسين.',
        brief: 'سوق مليء بإعلانات «موقع مميز ومساحات واسعة». المشتري لم يعد يصدّق أي منها، وكان لازم نقول شيئًا آخر.',
        approach: 'حوّلنا الحملة من وحدات إلى حياة: فيلم قصير عن يوم كامل في المشروع، ثم صفحة هبوط واحدة واضحة وحملة موجّهة لكل شريحة.',
        results: [{ v: '4,120', l: 'عميل محتمل مؤهل' }, { v: '18%', l: 'معدل التحويل' }, { v: '6', l: 'أسابيع حتى الإطلاق' }],
        tags: ['استراتيجية', 'حملة', 'فيلم', 'صفحة هبوط']
      },
      en: {
        title: 'Rewaq residential launch',
        sum: 'A residential project in a crowded market, on less than half the competitors’ media budget.',
        brief: 'A market full of “prime location, generous space” ads. Buyers had stopped believing any of it, and we needed to say something else.',
        approach: 'We moved the campaign from units to life: a short film about one full day on site, a single clear landing page, and targeting split by buyer segment.',
        results: [{ v: '4,120', l: 'Qualified leads' }, { v: '18%', l: 'Conversion rate' }, { v: '6', l: 'Weeks to launch' }],
        tags: ['Strategy', 'Campaign', 'Film', 'Landing page']
      }
    },
    {
      slug: 'halawa', client: 'حلاوة', clientEn: 'Halawa', category: 'identity', year: '2024',
      pattern: 'stripes', c1: '#f0d9a8', c2: '#b07b3a',
      img: 'halawa', altAr: 'طبق حلويات شرقية بالفستق والقطر', altEn: 'A platter of Middle Eastern sweets with pistachios',
      ar: {
        title: 'حلاوة: أربعون سنة بلغة جديدة',
        sum: 'علامة حلويات عمرها أربعون عامًا، ومحتاجة تدخل السوق بلغة اليوم من غير ما تفقد تاريخها.',
        brief: 'الاسم معروف، والتغليف قديم، والعميل الأصغر كان يشتري من مكان تاني. الخطر كان في التحديث الكامل الذي يمسح الذاكرة.',
        approach: 'أبقينا الاسم والوصفة، وغيّرنا كل شيء حولهما: نظام تغليف للهدايا، طباعة عربية دافئة، وصور منتج واحدة موحّدة لكل الفروع.',
        results: [{ v: '+64%', l: 'مبيعات موسم العيد' }, { v: '9', l: 'محلات جديدة' }, { v: '2', l: 'جائزة تصميم' }],
        tags: ['إعادة تسمية بصرية', 'تغليف', 'تصوير', 'متجر']
      },
      en: {
        title: 'Halawa: forty years, a new language',
        sum: 'A forty-year-old sweets brand that needed to enter today’s market without losing its history.',
        brief: 'The name was known, the packaging was old, and younger buyers were shopping elsewhere. The real risk was a full refresh that erased the memory.',
        approach: 'We kept the name and the recipe and changed everything around them: a gifting packaging system, warm Arabic type, and one product photography standard for every branch.',
        results: [{ v: '+64%', l: 'Eid season sales' }, { v: '9', l: 'New stores' }, { v: '2', l: 'Design awards' }],
        tags: ['Visual rebrand', 'Packaging', 'Photography', 'Retail']
      }
    },
    {
      slug: 'mada', client: 'مدى', clientEn: 'Mada', category: 'digital', year: '2026',
      pattern: 'grid', c1: '#bcd4ff', c2: '#5a7fd6',
      img: 'mada', altAr: 'هاتف يعرض شاشة دفع إلكتروني على خلفية خضراء', altEn: 'A phone showing a payment screen on a green background',
      ar: {
        title: 'مدى: تجربة دفع أوضح',
        sum: 'تطبيق دفع كان يشرح نفسه أكثر من اللازم، ويفقد المستخدم في كل خطوة زايدة.',
        brief: 'أربعون شاشة وسبع خطوات لتحويل واحد. المستخدم يبدأ ويسيب في النص، والفريق يظن أن المشكلة في التسويق.',
        approach: 'قلّلنا الخطوات من سبع إلى أربع، بنينا نظام تصميم واحد، وأعدنا كتابة كل رسالة خطأ بلغة يقولها إنسان.',
        results: [{ v: '4.8', l: 'تقييم المتجر' }, { v: '-41%', l: 'خطوات الدفع' }, { v: '120k', l: 'مستخدم' }],
        tags: ['تجربة استخدام', 'نظام تصميم', 'كتابة واجهات', 'تطوير']
      },
      en: {
        title: 'Mada: a clearer checkout',
        sum: 'A payments app that explained itself too much and lost users at every extra step.',
        brief: 'Forty screens and seven steps for one transfer. Users started and dropped halfway, while the team assumed it was a marketing problem.',
        approach: 'We cut seven steps to four, built one design system, and rewrote every error message in language a person would actually say.',
        results: [{ v: '4.8', l: 'Store rating' }, { v: '-41%', l: 'Checkout steps' }, { v: '120k', l: 'Users' }],
        tags: ['UX', 'Design system', 'UI copy', 'Build']
      }
    },
    {
      slug: 'oud', client: 'عود', clientEn: 'Oud', category: 'content', year: '2024',
      pattern: 'wave', c1: '#d9c3a5', c2: '#8a5f3c',
      img: 'oud', altAr: 'قارورة عطر بملصق فارغ جاهز للتصميم', altEn: 'A perfume bottle with a blank label ready for design',
      ar: {
        title: 'عود: إطلاق أول إصدار',
        sum: 'عطور شرقية بمعايير عالمية، ومحتاج حملة إطلاق تحمل الثقل ده في أول عشر ثواني.',
        brief: 'منتج فاخر بلا قصة. في سوق العطور، القصة هي الفرق بين زجاجة وهدية.',
        approach: 'هوية سينمائية، ثلاث أفلام قصيرة عن المكوّنات، وصور منتج على خلفيات حقيقية بدل الخلفيات البيضاء.',
        results: [{ v: '11', l: 'يومًا حتى نفاد الإصدار' }, { v: '2.3M', l: 'مشاهدة' }, { v: '6', l: 'قطع محتوى' }],
        tags: ['هوية', 'محتوى', 'تصوير', 'حملة']
      },
      en: {
        title: 'Oud: first release',
        sum: 'Eastern perfumery at an international standard, needing a launch that carries that weight in the first ten seconds.',
        brief: 'A luxury product with no story. In fragrance, the story is the difference between a bottle and a gift.',
        approach: 'A cinematic identity, three short films about the ingredients, and product photography on real surfaces instead of white backgrounds.',
        results: [{ v: '11', l: 'Days to sell out' }, { v: '2.3M', l: 'Views' }, { v: '6', l: 'Content pieces' }],
        tags: ['Identity', 'Content', 'Photography', 'Campaign']
      }
    },
    {
      slug: 'sekka', client: 'سكة', clientEn: 'Sekka', category: 'campaign', year: '2026',
      pattern: 'lines', c1: '#c6ff4f', c2: '#2f7d4a',
      img: 'sekka', altAr: 'سائق توصيل داخل شاحنته أثناء جولة العمل', altEn: 'A delivery driver at the wheel of his van',
      ar: {
        title: 'سكة: من سمعة إلى عملاء',
        sum: 'شركة لوجستيك معروفة في السوق، لكنها لم تكن تصل لأصحاب القرار في الشركات.',
        brief: 'اسم يعرفه التجار، ولا يعرفه مدير سلسلة التوريد. المحتوى كان يتكلم عن الشاحنات، والعميل يبحث عن الالتزام والمواعيد.',
        approach: 'حملة أداء موجّهة بالقطاع، مع ثلاث حالات عميل مكتوبة كأرقام، وصفحة تسعير شفافة بدل «تواصل معنا».',
        results: [{ v: '-27%', l: 'تكلفة العميل' }, { v: '310', l: 'عميلًا جديدًا' }, { v: '5.1×', l: 'عائد الإنفاق' }],
        tags: ['أداء', 'محتوى', 'تسعير', 'صفحة هبوط']
      },
      en: {
        title: 'Sekka: from reputation to pipeline',
        sum: 'A logistics company everyone in the trade knew, and no supply chain director had heard of.',
        brief: 'A name traders knew and procurement teams did not. The content talked about trucks while buyers were looking for commitment and delivery dates.',
        approach: 'Sector-targeted performance campaigns, three client stories written as numbers, and a transparent pricing page instead of a contact form.',
        results: [{ v: '-27%', l: 'Cost per lead' }, { v: '310', l: 'New clients' }, { v: '5.1×', l: 'Return on spend' }],
        tags: ['Performance', 'Content', 'Pricing', 'Landing page']
      }
    }
  ];

  const categories = [
    { id: 'all', ar: 'الكل', en: 'All' },
    { id: 'identity', ar: 'هوية', en: 'Identity' },
    { id: 'campaign', ar: 'حملات', en: 'Campaigns' },
    { id: 'digital', ar: 'رقمي', en: 'Digital' },
    { id: 'content', ar: 'محتوى', en: 'Content' }
  ];

  const process = [
    { no: '01', ar: { t: 'استكشاف', d: 'نقرأ السوق والمنافس والعميل، ونخرج بتشخيص مكتوب توافق عليه.' }, en: { t: 'Discover', d: 'We read the market, the competitors and the customer, and come out with a written diagnosis you sign off on.' } },
    { no: '02', ar: { t: 'استراتيجية', d: 'نحدد الموقع والوعد والرسائل، ونثبّت مؤشرات النجاح قبل التنفيذ.' }, en: { t: 'Strategy', d: 'We set the position, the promise and the messages, and fix the success metrics before any execution.' } },
    { no: '03', ar: { t: 'إبداع', d: 'نترجم الاستراتيجية إلى هوية ونظام بصري ومحتوى، بلا زخرفة بلا سبب.' }, en: { t: 'Create', d: 'We translate the strategy into identity, visual system and content. No decoration without a reason.' } },
    { no: '04', ar: { t: 'تنفيذ', d: 'إنتاج وإطلاق بجدول واضح ومسؤوليات واضحة من الطرفين.' }, en: { t: 'Deliver', d: 'Production and launch on a clear schedule, with responsibilities spelled out on both sides.' } },
    { no: '05', ar: { t: 'قياس', d: 'نقيس، نعدّل، ونكرّر ما ينجح. تقرير كل شهر بالأرقام لا بالانطباعات.' }, en: { t: 'Measure', d: 'We measure, adjust, and repeat what works. A monthly report in numbers, not impressions.' } }
  ];

  const stats = [
    { v: 128, suffix: '', ar: 'مشروعًا منجزًا', en: 'Projects delivered' },
    { v: 46, suffix: '', ar: 'علامة تجارية', en: 'Brands built' },
    { v: 9, suffix: '', ar: 'سنوات خبرة', en: 'Years in practice' },
    { v: 3.4, suffix: '×', ar: 'متوسط النمو', en: 'Average growth' }
  ];

  const why = [
    { ar: { t: 'فريق واحد', d: 'استراتيجي ومدير فني وكاتب ومطوّر في نفس الغرفة، لا أربع جهات تتنقل بينها.' }, en: { t: 'One team', d: 'Strategist, art director, writer and developer in the same room, not four vendors passing you around.' } },
    { ar: { t: 'قرارات بالأرقام', d: 'كل توصية لها سبب ومؤشر، وتقدر تسألنا عن أي رقم في التقرير.' }, en: { t: 'Decisions in numbers', d: 'Every recommendation has a reason and a metric, and you can question any figure in the report.' } },
    { ar: { t: 'تسليم في الموعد', d: 'جدول زمني متفق عليه من اليوم الأول، وتحديث أسبوعي بدون ما تسأل.' }, en: { t: 'On time', d: 'A schedule agreed on day one and a weekly update before you have to ask.' } },
    { ar: { t: 'ملكية كاملة', d: 'كل الأصول والملفات والحسابات ملكك، مسلّمة ومنظمة، بلا قيود.' }, en: { t: 'You own everything', d: 'All assets, files and accounts are yours, delivered organised, with no strings.' } }
  ];

  const quotes = [
    { ar: { q: 'أول مرة نشوف استراتيجية مكتوبة قبل التصميم. الفرق بان في المبيعات بعد شهرين.', n: 'سارة منصور', r: 'مؤسِّسة نور' }, en: { q: 'First time we saw a written strategy before a single design. The difference showed in sales two months later.', n: 'Sara Mansour', r: 'Founder, Noor' } },
    { ar: { q: 'فريق يفهم السوق المصري، وينفّذ بمعايير عالمية. الالتزام بالمواعيد كان مفاجأة سارة.', n: 'كريم عبد الله', r: 'مدير تسويق، رواق' }, en: { q: 'A team that understands the Egyptian market and executes to an international standard. Hitting the dates was the pleasant surprise.', n: 'Karim Abdallah', r: 'Marketing director, Rewaq' } },
    { ar: { q: 'التقرير الشهري وحده يستاهل. عرفنا لأول مرة فين بيروح كل جنيه.', n: 'مي حسن', r: 'شريكة، حلاوة' }, en: { q: 'The monthly report alone is worth it. For the first time we knew where every pound went.', n: 'Mai Hassan', r: 'Partner, Halawa' } }
  ];

  const clients = ['نور', 'رواق', 'حلاوة', 'مدى', 'عود', 'سكة', 'بيت الحكمة', 'أرض', 'كرم', 'فينيسيا'];

  const budgets = [
    { value: 'under-50k', ar: 'أقل من 50 ألف ج.م', en: 'Under EGP 50k' },
    { value: '50-150k', ar: '50 – 150 ألف ج.م', en: 'EGP 50 – 150k' },
    { value: '150-400k', ar: '150 – 400 ألف ج.م', en: 'EGP 150 – 400k' },
    { value: 'over-400k', ar: 'أكثر من 400 ألف ج.م', en: 'EGP 400k+' },
    { value: 'unsure', ar: 'مش متأكد بعد', en: 'Not sure yet' }
  ];

  /* English strings for the static markup. */
  const en = {
    'a11y.skip': 'Skip to content',
    'a11y.scroll': 'Scroll down',
    'a11y.close': 'Close',
    'nav.label': 'Main navigation',
    'nav.menu': 'Menu',
    'nav.services': 'Services',
    'nav.work': 'Work',
    'nav.about': 'About',
    'nav.process': 'Process',
    'nav.contact': 'Contact',
    'cta.start': 'Start a project',
    'cta.work': 'See our work',

    'hero.eyebrow': 'Brand & marketing agency · Cairo',
    'hero.t1': 'A brand you see.',
    'hero.t2': 'Growth you measure.',
    'hero.lead': 'We build brands from the ground up: a strategy that puts you in the right place, an identity recognised at a glance, and content that turns attention into clients.',
    'facts.brands': 'Brands built',
    'facts.projects': 'Projects delivered',
    'facts.years': 'Years in practice',

    'services.title': 'From strategy to the last pixel.',
    'services.lead': 'Six services that work as one system. Take what you need, or the whole journey from start to finish.',

    'work.title': 'Work that speaks in numbers.',
    'work.lead': 'Selected identities, campaigns and digital products. Open any case to read the whole story.',

    'about.title': 'Khuta. A plan, literally.',
    'about.lead': 'We started with a simple idea: most brands do not need more ideas, they need clearer decisions. We work as one team with the client, from the first discovery session to the last performance report.',
    'about.vision.t': 'Vision',
    'about.vision.p': 'That the brands we build become the reference point in their market, not just another name on a shelf.',
    'about.mission.t': 'Mission',
    'about.mission.p': 'To turn ambition into a clear brand system: a strategy that holds, an identity you can see, and content that moves people.',

    'process.title': 'Five steps. No surprises.',
    'process.lead': 'Every step has a written deliverable and a review with you. You always know where we are and what comes next.',

    'quotes.kicker': 'What clients say',
    'quotes.title': 'Numbers alone are not enough.',

    'contact.title': 'Got a project? Let’s plan it.',
    'contact.lead': 'Send us two lines about the project. You will hear back within one working day with a first plan and a short call.',
    'contact.email': 'Email',
    'contact.where': 'Studio',
    'contact.where.v': 'New Cairo, Egypt',
    'contact.hours': 'Hours',
    'contact.hours.v': 'Sunday – Thursday, 10am – 6pm',

    'form.name': 'Name',
    'form.name.ph': 'Your full name',
    'form.email': 'Email',
    'form.phone': 'Phone (optional)',
    'form.optional': '(optional)',
    'form.company': 'Company (optional)',
    'form.company.ph': 'Company or brand name',
    'form.service': 'Service needed',
    'form.budget': 'Estimated budget',
    'form.message': 'Project details',
    'form.message.ph': 'What is the project, and what do you need from us?',
    'form.consent': 'I agree to my details being used to reply to this enquiry only.',
    'form.submit': 'Send request',
    'form.note': 'Your details are used to answer your enquiry only, and are never shared.',
    'form.done.t': 'We have your request.',
    'form.done.p': 'We will review the details and reply within one working day.',
    'form.queued.t': 'Saved on your device.',
    'form.queued.p': 'The service is unavailable right now, so your request is stored here. We will send it automatically when the connection returns, or email us directly.',
    'form.queued.mail': 'Email it instead',

    'foot.tagline': 'Brands you see, growth you measure. A brand and marketing agency in Cairo.',
    'foot.rights': 'Khuta. All rights reserved.',
    'foot.made': 'Made carefully in Cairo.',

    'case.brief': 'The challenge',
    'case.approach': 'The approach',
    'case.cta': 'Got a project like this?',
    'case.open': 'Open case',
    'case.results': 'Results',

    'form.err.name': 'Please write your name.',
    'form.err.email': 'Please enter a valid email address.',
    'form.err.phone': 'Please enter a valid phone number.',
    'form.err.service': 'Please choose a service.',
    'form.err.budget': 'Please choose a budget range.',
    'form.err.message': 'Tell us a little more about the project.',
    'form.err.consent': 'Please agree before sending.',
    'form.err.generic': 'Something went wrong. Please try again.',
    'form.sending': 'Sending…',
    'toast.lang': 'Language switched to English.'
  };

  return { services, work, categories, process, stats, why, quotes, clients, budgets, en };
})();
