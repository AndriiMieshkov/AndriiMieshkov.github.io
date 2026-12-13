export type Lang = 'en' | 'pl';

export const profile = {
  email: 'andrii.mieshkov@gmail.com',
  github: 'https://github.com/AndriiMieshkov',
  githubLabel: 'github.com/AndriiMieshkov',
  linkedin: 'https://www.linkedin.com/in/andrii-mieshkov',
  linkedinLabel: 'linkedin.com/in/andrii-mieshkov',
  cv: './cv/Andrii_Mieshkov_CV.pdf',
  game: './play/card-duel/index.html',
} as const;

export interface Shot {
  id: string; // key in images.generated.json (for a video: its poster)
  caption: string;
  video?: string; // path under public/, played instead of the image
}

export interface ProjectLink {
  label: string;
  href: string;
  note?: string;
}

export interface Project {
  id: string;
  tab: string;
  tag: string;
  title: string;
  meta: string;
  summary: string;
  highlights: Highlight[];
  stack: string[];
  shotKind: 'phone' | 'wide';
  shots: Shot[];
  links?: ProjectLink[];
}

export interface StudyProject {
  title: string;
  year: string;
  tech: string;
}

export interface Highlight {
  title: string;
  text: string;
}

export interface Job {
  role: string;
  company: string;
  period: string;
  stack: string[];
  bullets: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
  note?: string;
  wide?: boolean;
}

export type InterestIcon = 'gamepad' | 'paw';

export interface Content {
  nav: { work: string; projects: string; experience: string; skills: string; university: string; about: string; contact: string; cv: string; menu: string };
  hero: {
    location: string;
    status: string;
    titleA: string;
    titleAccent: string;
    titleB: string;
    lead: string;
    ctaWork: string;
    ctaCv: string;
    facts: { value: string; label: string }[];
  };
  work: { eyebrow: string; title: string; lead: string };
  projects: { eyebrow: string; title: string; lead: string; prev: string; next: string; stackLabel: string; items: Project[] };
  university: {
    eyebrow: string;
    title: string;
    lead: string;
    areasTitle: string;
    areas: { title: string; items: string[] }[];
    projectsTitle: string;
    projects: StudyProject[];
    degrees: { degree: string; school: string; period: string }[];
  };
  vien: {
    tag: string;
    title: string;
    meta: string;
    summary: string;
    stackLabel: string;
    stack: string[];
    highlights: Highlight[];
    other: { title: string; lead: string; items: Highlight[]; stack: string[] };
    desktopTab: string;
    mobileTab: string;
    desktop: Shot[];
    mobile: Shot[];
    open: string;
  };
  duel: {
    tag: string;
    title: string;
    meta: string;
    context: string;
    process: Highlight[];
    summary: string;
    stackLabel: string;
    stack: string[];
    highlights: Highlight[];
    play: string;
    playHint: string;
    restart: string;
    fullscreen: string;
    soundOn: string;
    soundOff: string;
    loading: string;
    note: string;
    error: string;
  };
  experience: { eyebrow: string; title: string; jobs: Job[] };
  skills: { eyebrow: string; title: string; intro: string; groups: SkillGroup[] };
  languages: { title: string; items: { name: string; level: string; value: number }[] };
  about: {
    eyebrow: string;
    title: string;
    text: string[];
    interestsTitle: string;
    interests: { icon: InterestIcon; title: string; text: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    copy: string;
    copied: string;
    location: string;
  };
  footer: { built: string; source: string };
  a11y: {
    close: string;
    prev: string;
    next: string;
    lang: string;
    skip: string;
    home: string;
    mainNav: string;
    mobileNav: string;
    screenshots: string;
    carousel: string;
    slide: string;
    gamePoster: string;
    gameFrame: string;
    video: string;
  };
}

// Stack of the VIEN cabinet shown in the screenshots (from its package.json files).
const vienStack = [
  'Vue 3', 'Pinia', 'Vue Router', 'vue-i18n', 'Vite', 'JavaScript',
  'Node.js', 'Fastify', 'PostgreSQL', 'Redis', 'JWT', 'S3-compatible storage',
];
// Used on other VIEN projects that are not shown on this page.
const vienOtherStack = ['Next.js', 'React', 'WordPress', 'Gemini API'];

const thesisStack = ['Vue.js', 'NestJS', 'TypeScript', 'PostgreSQL', 'Firebase Auth', 'OpenAI API', 'WebRTC', 'Canvas API', 'JWT', 'bcrypt'];
const playStatsStack = [
  'Java 21', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'Flyway', 'Server-Sent Events', 'React', 'TypeScript',
  'Recharts', 'Micrometer · Prometheus', 'JUnit 5', 'Testcontainers', 'Vitest', 'Docker', 'GitHub Actions',
];
const playStatsLinks = (games: string, dashboard: string, api: string, apiNote: string): ProjectLink[] => [
  { label: games, href: 'https://playstats-games-one.vercel.app' },
  { label: dashboard, href: 'https://playstats-dashboard.vercel.app' },
  { label: api, href: 'https://playstats-api.onrender.com/swagger-ui.html', note: apiNote },
  { label: 'GitHub', href: 'https://github.com/AndriiMieshkov/PlayStats' },
];
const duelStack = ['JavaScript ES6+', 'PixiJS', 'WebGL / Canvas', 'OOP', 'Webpack', 'Babel', 'Tween.js', 'Spine', 'Howler.js'];

export const content: Record<Lang, Content> = {
  en: {
    nav: { work: 'Work', projects: 'Projects', experience: 'Experience', skills: 'Skills', university: 'University', about: 'About', contact: 'Contact', cv: 'Download CV', menu: 'Menu' },
    hero: {
      location: 'Kraków, Poland',
      status: 'Open to new opportunities',
      titleA: 'I build ',
      titleAccent: 'software end to end',
      titleB: ' — from the database to the interface.',
      lead:
        'Software Engineer with 1+ year of commercial experience: client dashboards, APIs and databases, and HTML5 games. Most of my work so far is full-stack web — TypeScript, Vue, React / Next.js, Node.js, PostgreSQL — and I’m just as happy building a Java backend or picking up a new stack.',
      ctaWork: 'See my work',
      ctaCv: 'Download CV',
      facts: [
        { value: '1+ yr', label: 'commercial experience' },
        { value: 'Full-stack', label: 'from DB schema to UI' },
        { value: 'C1 · B2', label: 'English · Polish' },
        { value: 'MSc', label: 'Software Engineering, 2026' },
      ],
    },
    work: {
      eyebrow: 'Selected work',
      title: 'Examples of what I build',
      lead: 'One project from each company: a secure, data-heavy client cabinet and a mobile game that has to fit inside an ad.',
    },
    projects: {
      eyebrow: 'Non-commercial projects',
      title: 'Built on my own',
      lead: 'My bachelor’s thesis and a pet project — each one built end to end, from requirements to deployment.',
      prev: 'Previous project',
      next: 'Next project',
      stackLabel: 'Stack',
      items: [
        {
          id: 'thesis',
          tab: 'Bachelor’s thesis',
          tag: 'Bachelor’s thesis · 2025',
          title: 'Heart Rate Monitor — Pulse',
          meta: 'Kyiv Polytechnic · diploma project',
          summary:
            'A web app that measures your pulse with the phone camera, tracks heart rate, HRV and stress over time, and gives personalised recommendations from AI.',
          highlights: [
            {
              title: 'Pulse from the camera',
              text: 'Photoplethysmography in the browser: WebRTC opens the rear camera with the flash on, each frame’s colour is band-pass filtered (Butterworth) and peak detection turns it into BPM and HRV.',
            },
            { title: 'AI recommendations', text: 'Each measurement goes to the OpenAI API, which explains the result and gives personal health advice.' },
            { title: 'Full-stack app', text: 'Vue.js frontend, NestJS REST API, PostgreSQL; sign-in with Google or Apple via Firebase, JWT and bcrypt.' },
            {
              title: 'Engineered end to end',
              text: 'Requirements and UML use cases, architecture, database design, security analysis, test plan, deployment and a user manual.',
            },
          ],
          stack: thesisStack,
          shotKind: 'phone',
          shots: [
            { id: 'hrm-demo-poster', caption: 'Demo: measuring, AI analysis and history', video: './video/hrm-demo.mp4' },
            { id: 'hrm-measuring', caption: 'Measuring the pulse with the camera' },
            { id: 'hrm-dashboard', caption: 'Dashboard — pulse, HRV, stress and energy' },
            { id: 'hrm-ai', caption: 'AI analysis of the result' },
            { id: 'hrm-history', caption: 'Measurement history' },
            { id: 'hrm-auth', caption: 'Sign-up with Google or Apple' },
            { id: 'hrm-profile', caption: 'Personal data for better advice' },
          ],
        },
        {
          id: 'playstats',
          tab: 'PlayStats',
          tag: 'Pet project · 2026',
          title: 'PlayStats — games with analytics',
          meta: 'Personal project · live demo',
          summary:
            'A mini-game platform with leaderboards, live analytics and an admin panel. Players play pixel-art HTML5 games, scores and gameplay events go to a Spring Boot API, and a React dashboard updates the moment someone plays.',
          highlights: [
            {
              title: 'Java backend',
              text: 'Java 21, Spring Boot 4, Spring Security with JWT and player / admin roles, PostgreSQL with Flyway; JPA for CRUD and plain SQL (JdbcClient) for reporting; OpenAPI docs.',
            },
            {
              title: 'Fair scores',
              text: 'The server measures play time itself and checks max score, minimum duration and points per second; anti-cheat sessions, rate limits, global and weekly leaderboards.',
            },
            { title: 'Live updates', text: 'Server-Sent Events push new scores and stats to leaderboards and the dashboard right after the database commit.' },
            {
              title: 'Dashboard & admin panel',
              text: 'React 19, TypeScript and Recharts: plays per day, completion rate, drop-off funnel, live activity feed. The admin-only panel shows server counters and flags suspiciously fast scores; removing one takes two clicks and writes an audit log.',
            },
            {
              title: 'Production readiness',
              text: 'Spring Boot Actuator health checks, Micrometer + Prometheus metrics, structured JSON logs with request ids, data retention with daily rollups.',
            },
            {
              title: 'Server-generated puzzles',
              text: 'Queen Bees boards are generated on the server with exactly one solution (a backtracking solver proves it); the server keeps the answer, times each solve and computes the score.',
            },
            {
              title: 'Games & algorithms',
              text: 'Four vanilla-JS canvas games with Aseprite pixel art and synthesised 8-bit sound. In Hive Mind you race a hive driven by the Bees Algorithm — a fair fight, balanced with simulated players.',
            },
            {
              title: 'Tested & deployed',
              text: 'JUnit 5, Testcontainers, Vitest, an 80% coverage gate and GitHub Actions CI; Docker on Render, Neon Postgres, Vercel.',
            },
          ],
          stack: playStatsStack,
          shotKind: 'wide',
          shots: [
            { id: 'ps-dashboard', caption: 'Analytics dashboard' },
            { id: 'ps-admin', caption: 'Admin panel — moderation and server metrics (admin only, so no public link)' },
            { id: 'ps-queen-bees', caption: 'Queen Bees — logic puzzles generated by the server' },
            { id: 'ps-hive-mind', caption: 'Hive Mind — a fair fight against the Bees Algorithm' },
            { id: 'ps-stack-tower', caption: 'Stack Tower' },
            { id: 'ps-memory-flip', caption: 'Memory Flip' },
          ],
          links: playStatsLinks('Play the games', 'Dashboard', 'API docs', 'Free server: the first request can take up to a minute'),
        },
      ],
    },
    university: {
      eyebrow: 'University',
      title: 'What I learned at university',
      lead: 'Six years of Software Engineering at Kyiv Polytechnic: from algorithms in C++ and digital logic to parallel computing in Java, full-stack web apps, application security and deep learning.',
      areasTitle: 'Knowledge by area',
      areas: [
        { title: 'Programming & algorithms', items: ['C / C++ (Qt)', 'Python', 'Data structures', 'Search & genetic algorithms', 'NP-hard problems'] },
        { title: 'Software engineering', items: ['Requirements & UML', 'Architecture', 'Testing & QA', 'Documentation', 'COCOMO estimation'] },
        { title: 'Web development', items: ['React', 'Angular · RxJS', 'Node.js · Express', 'FastAPI', 'JWT', 'Docker · Nginx'] },
        { title: 'Databases & data engineering', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'Apache Kafka', 'Apache Airflow'] },
        { title: 'Data science & ML', items: ['pandas · NumPy', 'scikit-learn', 'XGBoost', 'statsmodels', 'Jupyter'] },
        { title: 'Neural networks & vision', items: ['PyTorch', 'TensorFlow · Keras', 'YOLO', 'MiDaS', 'CUDA', 'Reinforcement learning'] },
        { title: 'Parallel & systems', items: ['Java threads · Fork/Join', 'MPI', 'Node.js worker threads', 'Linux · Bash', 'C sockets', 'x86 Assembly'] },
        { title: 'Security & networks', items: ['OAuth2 · Auth0', 'AES · RSA · SHA-256', 'Cisco · Juniper', 'SDN · OpenFlow', 'AWS · Azure'] },
        { title: 'Graphics, AR & robotics', items: ['WebGL · GLSL', 'Three.js', 'OpenGL', 'Unity · ARKit · ARCore', 'Webots'] },
      ],
      projectsTitle: 'Key course projects',
      projects: [
        { title: 'Bachelor’s thesis: heart-rate monitoring web app with AI recommendations', year: '2025', tech: 'Vue.js · NestJS · PostgreSQL · OpenAI API' },
        { title: 'Neural Networks: automatic landmark detection in craniofacial syndromes', year: '2026', tech: 'Python · PyTorch · timm · CUDA' },
        { title: 'Nature-inspired robotics: autonomous indoor drone exploration (Crazyflie)', year: '2026', tech: 'Webots · Python · YOLO · MiDaS' },
        { title: 'Stream processing: data pipelines with producers and consumers', year: '2026', tech: 'Apache Kafka · Apache Airflow · Python' },
        { title: 'Systems modeling: hospital admissions as a queueing network', year: '2024', tech: 'Java' },
        { title: 'Parallel computing: parallel Floyd–Warshall algorithm', year: '2024', tech: 'Node.js · worker threads' },
        { title: 'Software engineering: “Intelligent online store” with full documentation', year: '2023', tech: 'React · Node.js · Firebase' },
        { title: 'Data analysis: end-to-end analysis of a dataset', year: '2023', tech: 'Python · pandas · scikit-learn' },
        { title: 'Databases: database for a real-estate agency', year: '2022', tech: 'MySQL · SQL' },
        { title: 'Programming fundamentals: desktop GUI application', year: '2022', tech: 'C++ · Qt' },
      ],
      degrees: [
        {
          degree: 'Master’s Degree, Software Engineering',
          school: 'Igor Sikorsky Kyiv Polytechnic Institute (FICE)',
          period: 'Expected Dec 2026',
        },
        {
          degree: 'Bachelor’s Degree, Software Engineering',
          school: 'Igor Sikorsky Kyiv Polytechnic Institute (FICE)',
          period: 'Jun 2025',
        },
      ],
    },
    vien: {
      tag: 'Full-stack web app',
      title: 'VIEN — Client Personal Account',
      meta: 'VIEN | Vitality & Energy · 2025 – 2026',
      summary:
        'A personal cabinet for a health-optimization program. Clients sign in without a password, follow their program step by step, read lab results against reference ranges, track trends over time, tick off their daily supplement plan and get documents from their coordinator — on desktop and mobile.',
      stackLabel: 'Stack of this project',
      stack: vienStack,
      highlights: [
        {
          title: 'Passwordless auth',
          text: 'Email magic link, WhatsApp OTP and Telegram Web App login. JWT in httpOnly cookies, Redis-backed sessions and rate limiting.',
        },
        {
          title: 'Data people can read',
          text: 'Lab results grouped by panel, out-of-range flags, date navigation and per-marker trend charts — so clients understand results without a specialist.',
        },
        {
          title: 'API & data layer',
          text: 'Fastify 5 REST API on Node.js. PostgreSQL with a normalized schema and JSON aggregation queries, S3-compatible object storage for documents, plus integration with external data storages.',
        },
        {
          title: 'Built for every screen',
          text: 'Mobile-first responsive layouts, EN / UK localisation with vue-i18n and product analytics events.',
        },
      ],
      other: {
        title: 'Also at VIEN — other projects, not shown here',
        lead: 'Besides this cabinet I worked on other VIEN client projects with a different stack:',
        items: [
          { title: 'Client websites', text: 'Websites built with Next.js and React.' },
          { title: 'AI-powered features', text: 'Integrations with the Gemini API.' },
          { title: 'Admin panel', text: 'Staff tool to manage users, analysis data, content and access roles.' },
          { title: 'WordPress sites', text: 'Maintained and developed client websites on WordPress.' },
        ],
        stack: vienOtherStack,
      },
      desktopTab: 'Desktop',
      mobileTab: 'Mobile',
      desktop: [
        { id: 'desktop-01-login', caption: 'Sign-in — email, WhatsApp or Telegram' },
        { id: 'desktop-02-general-info-program-progress', caption: 'Overview — profile, program progress and recent documents' },
        { id: 'desktop-03-lab-results-latest', caption: 'Lab results — summary of markers in range and needing attention' },
        { id: 'desktop-04-lab-results-by-date', caption: 'Lab results by date, grouped by panel' },
        { id: 'desktop-05-lab-result-trend-chart', caption: 'Marker trend chart against its reference range' },
        { id: 'desktop-06-supplement-plan-summary', caption: 'Supplement plan summary' },
        { id: 'desktop-07-daily-supplement-checklist', caption: 'Daily supplement checklist by time of day' },
      ],
      mobile: [
        { id: 'mobile-01-login', caption: 'Sign-in' },
        { id: 'mobile-02-home-documents-program', caption: 'Home' },
        { id: 'mobile-03-lab-results-by-date', caption: 'Lab results' },
        { id: 'mobile-04-lab-result-trend-chart', caption: 'Trend chart' },
        { id: 'mobile-05-supplement-plan', caption: 'Supplement plan' },
        { id: 'mobile-06-daily-supplement-checklist', caption: 'Daily checklist' },
        { id: 'mobile-07-documents', caption: 'Documents' },
      ],
      open: 'Open full size',
    },
    duel: {
      tag: 'HTML5 playable ad',
      title: 'Card Duel',
      meta: 'PlayToMax · 2026 · one example of my client work',
      context:
        'At PlayToMax, game studios order playable ads to promote their games. I built them in a team: a game designer writes the spec, an artist prepares the ad mockups and assets, a project manager keeps it on track — and I turn it into a working ad.',
      process: [
        { title: 'Spec', text: 'Our game designer writes the spec for the ad' },
        { title: 'Art', text: 'Our artist makes mockups and prepares assets from the client’s materials or asset pack' },
        { title: 'Build', text: 'I implement gameplay, animations and the end card' },
        { title: 'Ship', text: 'QA rounds, then builds for every ad network' },
      ],
      summary:
        'Race a bot to complete card combos — “3 of a kind”, “4 in sequence”, “3 odd” — by tapping cards on moving conveyors.',
      stackLabel: 'Stack',
      stack: duelStack,
      highlights: [
        {
          title: 'Clean game architecture',
          text: 'OOP design with a pure rules engine separated from rendering — one instance for the player, one for the bot.',
        },
        {
          title: 'Bot opponent & game feel',
          text: 'Tunable bot AI, tutorial hand, idle hints, card-flight tweens, win / lose flow and an end card with a store CTA.',
        },
        {
          title: 'One codebase, many targets',
          text: '7 ad networks × 4 variants (full, short, redirect, auto-redirect) from a single Webpack pipeline, portrait and landscape layouts.',
        },
        {
          title: 'Mobile performance',
          text: 'Builds tuned for size and frame rate on low-end phones and strict ad-platform limits, with a Canvas fallback when WebGL is unavailable.',
        },
      ],
      play: 'Tap to play',
      playHint: 'Loads a 3.6 MB game build',
      restart: 'Restart',
      fullscreen: 'Fullscreen',
      soundOn: 'Sound on',
      soundOff: 'Sound off',
      loading: 'Loading game…',
      note: 'Pauses automatically when you scroll away',
      error: 'The game could not start in this browser. Try “Fullscreen” or another browser.',
    },
    experience: {
      eyebrow: 'Experience',
      title: 'Where I’ve worked',
      jobs: [
        {
          role: 'Junior JavaScript Developer',
          company: 'PlayToMax',
          period: 'Mar 2026 – Oct 2026',
          stack: ['JavaScript', 'PixiJS', 'Webpack', 'HTML5'],
          bullets: [
            'Developed HTML5 playable ads and minigames in JavaScript for game studios’ mobile ad campaigns, working from client briefs, mockups and assets.',
            'Designed game rules and mechanics with an OOP architecture that keeps code clean and reusable.',
            'Optimised builds for performance and compatibility on mobile devices and ad platforms.',
            'Sole developer in a team with an artist and a PM, owning all technical implementation and asset integration.',
          ],
        },
        {
          role: 'Junior Software Engineer',
          company: 'VIEN | Vitality & Energy',
          period: 'Sep 2025 – May 2026',
          stack: ['Vue 3', 'Next.js', 'React', 'Node.js', 'PostgreSQL', 'WordPress', 'Gemini API'],
          bullets: [
            'Built websites and web applications for clients across the full cycle — requirements, development, testing and release.',
            'Maintained and developed client websites on WordPress.',
            'Designed backend logic, APIs and databases for authentication, user data and content management.',
            'Built client dashboards where users securely view analysis results, track changes over time and access their data in one place.',
            'Implemented charts and structured result views so clients understand their health metrics without specialist help.',
            'Created an admin panel for staff to manage users, analysis data, content and access roles.',
            'Debugged and tested my own code across frontend and backend before each release.',
            'Worked with the Gemini API, Vue and Next.js; collaborated with managers and designers to deliver features iteratively.',
          ],
        },
      ],
    },
    skills: {
      eyebrow: 'Skills',
      title: 'Toolbox',
      intro:
        'I’m a software engineer first: I start from the problem, pick the right tool and learn new languages and technologies quickly — the engineering methods carry over to any stack. Besides commercial work I build experience through freelance, university and personal projects.',
      groups: [
        { title: 'Frontend', items: ['TypeScript', 'JavaScript (ES6+)', 'Vue 3', 'React', 'Next.js', 'Pinia', 'HTML5', 'CSS3', 'Vite', 'WordPress'], wide: true },
        { title: 'Backend', items: ['Node.js', 'NestJS', 'Fastify', 'Express.js', 'GraphQL (Apollo)', 'REST APIs'] },
        { title: 'Data', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'S3 object storage'] },
        { title: 'Games & graphics', items: ['PixiJS', 'Three.js', 'WebGL', 'HTML5 games', 'Playable ads', 'Tween.js', 'Spine'] },
        { title: 'AI', items: ['Gemini API', 'Claude Code', 'Codex'] },
        { title: 'Testing & debugging', items: ['Debugging', 'Unit tests', 'JUnit 5', 'Testcontainers', 'Vitest', 'QA rounds'] },
        {
          title: 'Also used (non-commercial)',
          items: ['Java — Spring Boot', 'Python — data analysis & ML', 'C# — Unity', 'C / C++', 'Angular · RxJS', 'Docker'],
          note: 'Freelance, university and personal projects — see Projects and University.',
          wide: true,
        },
        {
          title: 'Practices & tools',
          items: ['OOP', 'Auth & JWT', 'i18n', 'Responsive UI', 'Telegram / WhatsApp integrations', 'Git', 'Figma', 'Webpack', 'ESLint / Prettier'],
          wide: true,
        },
      ],
    },
    languages: {
      title: 'Languages',
      items: [
        { name: 'English', level: 'C1 · Advanced', value: 5 },
        { name: 'Polish', level: 'B2 · Upper-intermediate', value: 4 },
      ],
    },
    about: {
      eyebrow: 'About me',
      title: 'Beyond the code',
      text: [
        'I like building things people actually enjoy using — whether it is a dashboard that makes medical data understandable or a small game that has to grab attention in a few seconds.',
      ],
      interestsTitle: 'Interests & hobbies',
      interests: [
        {
          icon: 'gamepad',
          title: 'Video games',
          text: 'Playing and analysing games across genres, with a particular interest in game design, mechanics and storytelling.',
        },
        {
          icon: 'paw',
          title: 'Animals & nature',
          text: 'Reading about wildlife, animal behaviour and nature.',
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s build something good.',
      lead: 'Looking for a Software Engineer role — full-stack, backend or frontend — in Kraków or remote. The fastest way to reach me is email.',
      copy: 'Copy',
      copied: 'Copied!',
      location: 'Kraków, Poland',
    },
    footer: { built: 'Designed & built by Andrii Mieshkov with React, TypeScript and Vite.', source: 'GitHub' },
    a11y: {
      close: 'Close',
      prev: 'Previous screenshot',
      next: 'Next screenshot',
      lang: 'Language',
      skip: 'Skip to content',
      home: 'Andrii Mieshkov — home',
      mainNav: 'Main',
      mobileNav: 'Mobile',
      screenshots: 'Screenshots',
      carousel: 'carousel',
      slide: 'slide',
      gamePoster: 'Card Duel gameplay',
      gameFrame: 'Card Duel — playable ad',
      video: 'Video',
    },
  },

  pl: {
    nav: { work: 'Praca', projects: 'Projekty', experience: 'Doświadczenie', skills: 'Umiejętności', university: 'Studia', about: 'O mnie', contact: 'Kontakt', cv: 'Pobierz CV', menu: 'Menu' },
    hero: {
      location: 'Kraków',
      status: 'Otwarty na nowe oferty',
      titleA: 'Tworzę ',
      titleAccent: 'oprogramowanie od A do Z',
      titleB: ' — od bazy danych po interfejs.',
      lead:
        'Software Engineer z ponad rocznym doświadczeniem komercyjnym: panele klienta, API i bazy danych oraz gry HTML5. Najwięcej pracowałem dotąd przy full-stack web — TypeScript, Vue, React / Next.js, Node.js, PostgreSQL — i równie chętnie buduję backend w Javie albo poznaję nowy stack.',
      ctaWork: 'Zobacz projekty',
      ctaCv: 'Pobierz CV',
      facts: [
        { value: '1+ rok', label: 'doświadczenia komercyjnego' },
        { value: 'Full-stack', label: 'od schematu bazy po UI' },
        { value: 'C1 · B2', label: 'angielski · polski' },
        { value: 'Mgr', label: 'Inżynieria oprogramowania, 2026' },
      ],
    },
    work: {
      eyebrow: 'Wybrane projekty',
      title: 'Przykłady mojej pracy',
      lead: 'Po jednym projekcie z każdej firmy: bezpieczny panel klienta z dużą ilością danych oraz mobilna gra, która musi zmieścić się w reklamie.',
    },
    projects: {
      eyebrow: 'Projekty niekomercyjne',
      title: 'Zbudowane samodzielnie',
      lead: 'Moja praca inżynierska i projekt własny — każdy zbudowany od A do Z, od wymagań po wdrożenie.',
      prev: 'Poprzedni projekt',
      next: 'Następny projekt',
      stackLabel: 'Stack',
      items: [
        {
          id: 'thesis',
          tab: 'Praca dyplomowa',
          tag: 'Praca dyplomowa (licencjat) · 2025',
          title: 'Heart Rate Monitor — Pulse',
          meta: 'Politechnika Kijowska · projekt dyplomowy',
          summary:
            'Aplikacja webowa, która mierzy puls kamerą telefonu, śledzi tętno, HRV i stres w czasie oraz daje spersonalizowane rekomendacje od AI.',
          highlights: [
            {
              title: 'Puls z kamery',
              text: 'Fotopletyzmografia w przeglądarce: WebRTC włącza tylną kamerę z lampą, kolor każdej klatki przechodzi przez filtr pasmowy (Butterworth), a detekcja szczytów zamienia go na BPM i HRV.',
            },
            { title: 'Rekomendacje AI', text: 'Każdy pomiar trafia do OpenAI API, które wyjaśnia wynik i daje osobiste porady zdrowotne.' },
            { title: 'Aplikacja full-stack', text: 'Frontend w Vue.js, REST API w NestJS, PostgreSQL; logowanie przez Google lub Apple (Firebase), JWT i bcrypt.' },
            {
              title: 'Inżynieria od A do Z',
              text: 'Wymagania i przypadki użycia UML, architektura, projekt bazy danych, analiza bezpieczeństwa, plan testów, wdrożenie i instrukcja użytkownika.',
            },
          ],
          stack: thesisStack,
          shotKind: 'phone',
          shots: [
            { id: 'hrm-demo-poster', caption: 'Demo: pomiar, analiza AI i historia', video: './video/hrm-demo.mp4' },
            { id: 'hrm-measuring', caption: 'Pomiar pulsu kamerą' },
            { id: 'hrm-dashboard', caption: 'Dashboard — puls, HRV, stres i energia' },
            { id: 'hrm-ai', caption: 'Analiza wyniku przez AI' },
            { id: 'hrm-history', caption: 'Historia pomiarów' },
            { id: 'hrm-auth', caption: 'Rejestracja przez Google lub Apple' },
            { id: 'hrm-profile', caption: 'Dane osobowe dla lepszych porad' },
          ],
        },
        {
          id: 'playstats',
          tab: 'PlayStats',
          tag: 'Projekt własny · 2026',
          title: 'PlayStats — gry z analityką',
          meta: 'Projekt własny · demo online',
          summary:
            'Platforma minigier z rankingami, analityką na żywo i panelem administratora. Gracze grają w pikselowe gry HTML5, wyniki i zdarzenia trafiają do API w Spring Boot, a dashboard w React odświeża się w chwili, gdy ktoś gra.',
          highlights: [
            {
              title: 'Backend w Javie',
              text: 'Java 21, Spring Boot 4, Spring Security z JWT i rolami gracz / admin, PostgreSQL z Flyway; JPA do CRUD i czysty SQL (JdbcClient) do raportów; dokumentacja OpenAPI.',
            },
            {
              title: 'Uczciwe wyniki',
              text: 'Serwer sam mierzy czas gry i sprawdza maksymalny wynik, minimalny czas oraz punkty na sekundę; sesje przeciw oszustwom, limity zapytań, rankingi globalne i tygodniowe.',
            },
            { title: 'Aktualizacje na żywo', text: 'Server-Sent Events wysyłają nowe wyniki i statystyki do rankingów i dashboardu zaraz po zapisie w bazie.' },
            {
              title: 'Dashboard i panel administratora',
              text: 'React 19, TypeScript i Recharts: rozgrywki dziennie, odsetek ukończeń, lejek porzuceń, aktywność na żywo. Panel tylko dla admina pokazuje liczniki serwera i oznacza podejrzanie szybkie wyniki; usunięcie wyniku to dwa kliknięcia i wpis w logu audytu.',
            },
            {
              title: 'Gotowość produkcyjna',
              text: 'Health checki Spring Boot Actuator, metryki Micrometer + Prometheus, ustrukturyzowane logi JSON z identyfikatorami żądań, retencja danych z dziennymi agregatami.',
            },
            {
              title: 'Łamigłówki generowane przez serwer',
              text: 'Plansze Queen Bees generuje serwer — każda ma dokładnie jedno rozwiązanie (dowodzi tego solver z backtrackingiem); serwer przechowuje odpowiedź, mierzy czas rozwiązania i liczy wynik.',
            },
            {
              title: 'Gry i algorytmy',
              text: 'Cztery gry na canvasie w czystym JS z pixel artem z Aseprite i syntezowanym dźwiękiem 8-bit. W Hive Mind ścigasz się z ulem sterowanym przez Bees Algorithm — uczciwa walka, zbalansowana symulowanymi graczami.',
            },
            {
              title: 'Testy i wdrożenie',
              text: 'JUnit 5, Testcontainers, Vitest, próg pokrycia 80% i CI w GitHub Actions; Docker na Render, Neon Postgres, Vercel.',
            },
          ],
          stack: playStatsStack,
          shotKind: 'wide',
          shots: [
            { id: 'ps-dashboard', caption: 'Dashboard analityczny' },
            { id: 'ps-admin', caption: 'Panel administratora — moderacja i metryki serwera (tylko dla admina, więc bez publicznego linku)' },
            { id: 'ps-queen-bees', caption: 'Queen Bees — łamigłówki generowane przez serwer' },
            { id: 'ps-hive-mind', caption: 'Hive Mind — uczciwa walka z Bees Algorithm' },
            { id: 'ps-stack-tower', caption: 'Stack Tower' },
            { id: 'ps-memory-flip', caption: 'Memory Flip' },
          ],
          links: playStatsLinks('Zagraj w gry', 'Dashboard', 'Dokumentacja API', 'Darmowy serwer: pierwsze zapytanie może potrwać do minuty'),
        },
      ],
    },
    university: {
      eyebrow: 'Studia',
      title: 'Czego nauczyłem się na studiach',
      lead: 'Sześć lat inżynierii oprogramowania na Politechnice Kijowskiej: od algorytmów w C++ i logiki cyfrowej po obliczenia równoległe w Javie, aplikacje full-stack, bezpieczeństwo aplikacji i deep learning.',
      areasTitle: 'Wiedza według obszarów',
      areas: [
        { title: 'Programowanie i algorytmy', items: ['C / C++ (Qt)', 'Python', 'Struktury danych', 'Algorytmy przeszukiwania i genetyczne', 'Problemy NP-trudne'] },
        { title: 'Inżynieria oprogramowania', items: ['Wymagania i UML', 'Architektura', 'Testowanie i QA', 'Dokumentacja', 'Szacowanie COCOMO'] },
        { title: 'Web development', items: ['React', 'Angular · RxJS', 'Node.js · Express', 'FastAPI', 'JWT', 'Docker · Nginx'] },
        { title: 'Bazy danych i data engineering', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'SQLite', 'Apache Kafka', 'Apache Airflow'] },
        { title: 'Data science i ML', items: ['pandas · NumPy', 'scikit-learn', 'XGBoost', 'statsmodels', 'Jupyter'] },
        { title: 'Sieci neuronowe i wizja', items: ['PyTorch', 'TensorFlow · Keras', 'YOLO', 'MiDaS', 'CUDA', 'Uczenie ze wzmocnieniem'] },
        { title: 'Równoległość i systemy', items: ['Wątki w Javie · Fork/Join', 'MPI', 'Worker threads w Node.js', 'Linux · Bash', 'Gniazda w C', 'Asembler x86'] },
        { title: 'Bezpieczeństwo i sieci', items: ['OAuth2 · Auth0', 'AES · RSA · SHA-256', 'Cisco · Juniper', 'SDN · OpenFlow', 'AWS · Azure'] },
        { title: 'Grafika, AR i robotyka', items: ['WebGL · GLSL', 'Three.js', 'OpenGL', 'Unity · ARKit · ARCore', 'Webots'] },
      ],
      projectsTitle: 'Najważniejsze projekty na studiach',
      projects: [
        { title: 'Praca dyplomowa: aplikacja do monitorowania tętna z rekomendacjami AI', year: '2025', tech: 'Vue.js · NestJS · PostgreSQL · OpenAI API' },
        { title: 'Sieci neuronowe: automatyczne wykrywanie punktów charakterystycznych w zespołach czaszkowo-twarzowych', year: '2026', tech: 'Python · PyTorch · timm · CUDA' },
        { title: 'Robotyka inspirowana naturą: autonomiczna eksploracja pomieszczeń dronem (Crazyflie)', year: '2026', tech: 'Webots · Python · YOLO · MiDaS' },
        { title: 'Przetwarzanie strumieniowe: potoki danych z producentami i konsumentami', year: '2026', tech: 'Apache Kafka · Apache Airflow · Python' },
        { title: 'Modelowanie systemów: izba przyjęć szpitala jako sieć kolejkowa', year: '2024', tech: 'Java' },
        { title: 'Obliczenia równoległe: równoległy algorytm Floyda–Warshalla', year: '2024', tech: 'Node.js · worker threads' },
        { title: 'Inżynieria oprogramowania: „Inteligentny sklep internetowy” z pełną dokumentacją', year: '2023', tech: 'React · Node.js · Firebase' },
        { title: 'Analiza danych: kompleksowa analiza zbioru danych', year: '2023', tech: 'Python · pandas · scikit-learn' },
        { title: 'Bazy danych: baza dla agencji nieruchomości', year: '2022', tech: 'MySQL · SQL' },
        { title: 'Podstawy programowania: aplikacja desktopowa z GUI', year: '2022', tech: 'C++ · Qt' },
      ],
      degrees: [
        {
          degree: 'Studia magisterskie, Inżynieria oprogramowania',
          school: 'Politechnika Kijowska im. Igora Sikorskiego (FICE)',
          period: 'Ukończenie: gru 2026',
        },
        {
          degree: 'Studia licencjackie, Inżynieria oprogramowania',
          school: 'Politechnika Kijowska im. Igora Sikorskiego (FICE)',
          period: 'cze 2025',
        },
      ],
    },
    vien: {
      tag: 'Aplikacja full-stack',
      title: 'VIEN — Panel klienta',
      meta: 'VIEN | Vitality & Energy · 2025 – 2026',
      summary:
        'Panel osobisty dla programu optymalizacji zdrowia. Klienci logują się bez hasła, śledzą postęp programu, czytają wyniki badań na tle norm, obserwują trendy, odhaczają codzienny plan suplementacji i otrzymują dokumenty od koordynatora — na desktopie i telefonie.',
      stackLabel: 'Stack tego projektu',
      stack: vienStack,
      highlights: [
        {
          title: 'Logowanie bez hasła',
          text: 'Magic link e-mail, kod OTP przez WhatsApp i logowanie przez Telegram Web App. JWT w ciasteczkach httpOnly, sesje i rate limiting w Redis.',
        },
        {
          title: 'Czytelne dane',
          text: 'Wyniki badań pogrupowane według paneli, oznaczenia wartości poza normą, nawigacja po datach i wykresy trendów — zrozumiałe bez specjalisty.',
        },
        {
          title: 'API i warstwa danych',
          text: 'REST API na Fastify 5 (Node.js). PostgreSQL ze znormalizowanym schematem i zapytaniami agregującymi JSON, magazyn obiektów zgodny z S3 na dokumenty oraz integracja z zewnętrznymi źródłami danych.',
        },
        {
          title: 'Na każdy ekran',
          text: 'Responsywne layouty mobile-first, lokalizacja EN / UK z vue-i18n i zdarzenia analityczne produktu.',
        },
      ],
      other: {
        title: 'Także w VIEN — inne projekty, niepokazane tutaj',
        lead: 'Poza tym panelem pracowałem przy innych projektach klientów VIEN, w innym stacku:',
        items: [
          { title: 'Strony dla klientów', text: 'Strony zbudowane w Next.js i React.' },
          { title: 'Funkcje oparte na AI', text: 'Integracje z Gemini API.' },
          { title: 'Panel administracyjny', text: 'Narzędzie dla zespołu do zarządzania użytkownikami, wynikami, treściami i rolami dostępu.' },
          { title: 'Strony na WordPressie', text: 'Utrzymanie i rozwój stron klientów na WordPressie.' },
        ],
        stack: vienOtherStack,
      },
      desktopTab: 'Desktop',
      mobileTab: 'Mobile',
      desktop: [
        { id: 'desktop-01-login', caption: 'Logowanie — e-mail, WhatsApp lub Telegram' },
        { id: 'desktop-02-general-info-program-progress', caption: 'Przegląd — profil, postęp programu i ostatnie dokumenty' },
        { id: 'desktop-03-lab-results-latest', caption: 'Wyniki badań — podsumowanie wartości w normie i wymagających uwagi' },
        { id: 'desktop-04-lab-results-by-date', caption: 'Wyniki według daty, pogrupowane w panele' },
        { id: 'desktop-05-lab-result-trend-chart', caption: 'Wykres trendu na tle zakresu referencyjnego' },
        { id: 'desktop-06-supplement-plan-summary', caption: 'Podsumowanie planu suplementacji' },
        { id: 'desktop-07-daily-supplement-checklist', caption: 'Codzienna lista suplementów według pory dnia' },
      ],
      mobile: [
        { id: 'mobile-01-login', caption: 'Logowanie' },
        { id: 'mobile-02-home-documents-program', caption: 'Start' },
        { id: 'mobile-03-lab-results-by-date', caption: 'Wyniki badań' },
        { id: 'mobile-04-lab-result-trend-chart', caption: 'Wykres trendu' },
        { id: 'mobile-05-supplement-plan', caption: 'Plan suplementacji' },
        { id: 'mobile-06-daily-supplement-checklist', caption: 'Lista dzienna' },
        { id: 'mobile-07-documents', caption: 'Dokumenty' },
      ],
      open: 'Otwórz w pełnym rozmiarze',
    },
    duel: {
      tag: 'Grywalna reklama HTML5',
      title: 'Card Duel',
      meta: 'PlayToMax · 2026 · jeden z przykładów pracy dla klientów',
      context:
        'W PlayToMax studia gier zamawiają grywalne reklamy promujące ich gry. Tworzyłem je w zespole: game designer pisze specyfikację, grafik przygotowuje makiety i assety reklamy, project manager pilnuje terminów — a ja zamieniam to w działającą reklamę.',
      process: [
        { title: 'Specyfikacja', text: 'Nasz game designer pisze specyfikację reklamy' },
        { title: 'Grafika', text: 'Nasz grafik tworzy makiety i przygotowuje assety z materiałów lub paczki assetów klienta' },
        { title: 'Build', text: 'Implementuję rozgrywkę, animacje i end card' },
        { title: 'Wydanie', text: 'Rundy QA, potem buildy dla każdej sieci reklamowej' },
      ],
      summary:
        'Ścigaj się z botem w układaniu kombinacji kart — „3 jednakowe”, „4 po kolei”, „3 nieparzyste” — klikając karty na ruchomych taśmach.',
      stackLabel: 'Stack',
      stack: duelStack,
      highlights: [
        {
          title: 'Czysta architektura gry',
          text: 'Projekt obiektowy z czystym silnikiem reguł oddzielonym od renderowania — osobna instancja dla gracza i dla bota.',
        },
        {
          title: 'Bot i „game feel”',
          text: 'Konfigurowalne AI bota, samouczek, podpowiedzi, animacje lotu kart, ekran wygranej / przegranej i end card z CTA do sklepu.',
        },
        {
          title: 'Jeden kod, wiele platform',
          text: '7 sieci reklamowych × 4 warianty (pełny, krótki, redirect, auto-redirect) z jednego pipeline’u Webpack, layouty pion / poziom.',
        },
        {
          title: 'Wydajność na mobile',
          text: 'Buildy zoptymalizowane pod rozmiar i płynność na słabszych telefonach oraz limity platform reklamowych, z fallbackiem Canvas, gdy WebGL jest niedostępny.',
        },
      ],
      play: 'Kliknij, aby zagrać',
      playHint: 'Ładuje build gry 3,6 MB',
      restart: 'Od nowa',
      fullscreen: 'Pełny ekran',
      soundOn: 'Dźwięk wł.',
      soundOff: 'Dźwięk wył.',
      loading: 'Ładowanie gry…',
      note: 'Pauzuje się automatycznie po przewinięciu strony',
      error: 'Gra nie mogła się uruchomić w tej przeglądarce. Spróbuj „Pełny ekran” lub innej przeglądarki.',
    },
    experience: {
      eyebrow: 'Doświadczenie',
      title: 'Gdzie pracowałem',
      jobs: [
        {
          role: 'Junior JavaScript Developer',
          company: 'PlayToMax',
          period: 'mar 2026 – paź 2026',
          stack: ['JavaScript', 'PixiJS', 'Webpack', 'HTML5'],
          bullets: [
            'Tworzenie grywalnych reklam HTML5 i minigier w JavaScript dla mobilnych kampanii studiów gier — na podstawie briefów klientów, makiet i assetów.',
            'Projektowanie zasad i mechanik gry w architekturze obiektowej — czysty kod gotowy do ponownego użycia.',
            'Optymalizacja buildów pod wydajność i kompatybilność z urządzeniami mobilnymi i platformami reklamowymi.',
            'Jedyny developer w zespole z grafikiem i PM-em — pełna odpowiedzialność za implementację i integrację assetów.',
          ],
        },
        {
          role: 'Junior Software Engineer',
          company: 'VIEN | Vitality & Energy',
          period: 'wrz 2025 – maj 2026',
          stack: ['Vue 3', 'Next.js', 'React', 'Node.js', 'PostgreSQL', 'WordPress', 'Gemini API'],
          bullets: [
            'Strony i aplikacje webowe dla klientów w pełnym cyklu — od wymagań, przez development i testy, po wdrożenie.',
            'Utrzymanie i rozwój stron klientów na WordPressie.',
            'Projektowanie logiki backendu, API i baz danych dla uwierzytelniania, danych użytkowników i zarządzania treścią.',
            'Panele klienta, w których użytkownicy bezpiecznie przeglądają wyniki, śledzą zmiany w czasie i mają dostęp do swoich danych w jednym miejscu.',
            'Wykresy i ustrukturyzowane widoki wyników, dzięki którym klienci rozumieją swoje parametry bez pomocy specjalisty.',
            'Panel administracyjny do zarządzania użytkownikami, wynikami, treściami i rolami dostępu.',
            'Debugowanie i testowanie własnego kodu (frontend i backend) przed każdym wydaniem.',
            'Praca z Gemini API, Vue i Next.js; iteracyjne dostarczanie funkcji we współpracy z managerami i designerami.',
          ],
        },
      ],
    },
    skills: {
      eyebrow: 'Umiejętności',
      title: 'Narzędzia',
      intro:
        'Jestem przede wszystkim inżynierem oprogramowania: zaczynam od problemu, dobieram właściwe narzędzie i szybko uczę się nowych języków i technologii — metody inżynierskie sprawdzają się w każdym stacku. Poza pracą komercyjną zdobywam doświadczenie w projektach freelance, na studiach i we własnych projektach.',
      groups: [
        { title: 'Frontend', items: ['TypeScript', 'JavaScript (ES6+)', 'Vue 3', 'React', 'Next.js', 'Pinia', 'HTML5', 'CSS3', 'Vite', 'WordPress'], wide: true },
        { title: 'Backend', items: ['Node.js', 'NestJS', 'Fastify', 'Express.js', 'GraphQL (Apollo)', 'REST API'] },
        { title: 'Dane', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Magazyn obiektów S3'] },
        { title: 'Gry i grafika', items: ['PixiJS', 'Three.js', 'WebGL', 'Gry HTML5', 'Playable ads', 'Tween.js', 'Spine'] },
        { title: 'AI', items: ['Gemini API', 'Claude Code', 'Codex'] },
        { title: 'Testowanie i debugowanie', items: ['Debugowanie', 'Testy jednostkowe', 'JUnit 5', 'Testcontainers', 'Vitest', 'Rundy QA'] },
        {
          title: 'Używane także (niekomercyjnie)',
          items: ['Java — Spring Boot', 'Python — analiza danych i ML', 'C# — Unity', 'C / C++', 'Angular · RxJS', 'Docker'],
          note: 'Projekty freelance, studia i projekty własne — zobacz Projekty i Studia.',
          wide: true,
        },
        {
          title: 'Praktyki i narzędzia',
          items: ['OOP', 'Auth i JWT', 'i18n', 'Responsywny UI', 'Integracje Telegram / WhatsApp', 'Git', 'Figma', 'Webpack', 'ESLint / Prettier'],
          wide: true,
        },
      ],
    },
    languages: {
      title: 'Języki',
      items: [
        { name: 'Angielski', level: 'C1 · Zaawansowany', value: 5 },
        { name: 'Polski', level: 'B2 · Średnio zaawansowany', value: 4 },
      ],
    },
    about: {
      eyebrow: 'O mnie',
      title: 'Poza kodem',
      text: [
        'Lubię tworzyć rzeczy, z których ludzie naprawdę chcą korzystać — czy to panel, który sprawia, że dane medyczne stają się zrozumiałe, czy mała gra, która w kilka sekund musi przyciągnąć uwagę.',
      ],
      interestsTitle: 'Zainteresowania i hobby',
      interests: [
        {
          icon: 'gamepad',
          title: 'Gry wideo',
          text: 'Granie i analizowanie gier różnych gatunków — szczególnie interesuje mnie game design, mechaniki i narracja.',
        },
        {
          icon: 'paw',
          title: 'Zwierzęta i przyroda',
          text: 'Czytanie o dzikiej przyrodzie, zachowaniach zwierząt i naturze.',
        },
      ],
    },
    contact: {
      eyebrow: 'Kontakt',
      title: 'Zbudujmy coś dobrego.',
      lead: 'Szukam roli Software Engineer — full-stack, backend lub frontend — w Krakowie lub zdalnie. Najszybciej odpowiem na e-mail.',
      copy: 'Kopiuj',
      copied: 'Skopiowano!',
      location: 'Kraków, Polska',
    },
    footer: { built: 'Zaprojektowane i zbudowane przez Andrii Mieshkov w React, TypeScript i Vite.', source: 'GitHub' },
    a11y: {
      close: 'Zamknij',
      prev: 'Poprzedni zrzut',
      next: 'Następny zrzut',
      lang: 'Język',
      skip: 'Przejdź do treści',
      home: 'Andrii Mieshkov — strona główna',
      mainNav: 'Główna',
      mobileNav: 'Mobilna',
      screenshots: 'Zrzuty ekranu',
      carousel: 'karuzela',
      slide: 'slajd',
      gamePoster: 'Rozgrywka Card Duel',
      gameFrame: 'Card Duel — grywalna reklama',
      video: 'Wideo',
    },
  },
};
