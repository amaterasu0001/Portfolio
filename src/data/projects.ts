import type { Project } from '@/types'

const gh = (repo: string) => `https://github.com/amaterasu0001/${repo}`

/**
 * Curated project content, keyed by GitHub repository name.
 *
 * Every statement here was checked against the repository's source, README or
 * commit history. Live numbers (stars, forks, last push) are merged in at
 * runtime from the GitHub API — see src/lib/github.ts.
 *
 * To add a project: push the repo, then add an entry here. Repos without an
 * entry still appear in the explorer using their GitHub metadata.
 * To add a screenshot: put it in /public/projects and set `image`.
 */
export const projects: Project[] = [
  /* ───────────── Tier 1 — featured ───────────── */
  {
    repo: 'Nasa_App',
    name: 'A.V.I.A.',
    tagline: 'Autonomous Vital Intelligence Agent — crew health monitoring for long-duration spaceflight.',
    description:
      'An offline-first system that ingests crew biometrics, runs on-board ML inference and surfaces risk on a desktop cockpit with a 3D digital twin and a wearable-style edge client.',
    problem:
      'On a long-duration mission, a crew cannot rely on ground control to interpret their vitals — the link is delayed or absent. Health monitoring has to run on board and keep working without a network.',
    solution:
      'Two React clients talk only to a Fastify backend-for-frontend, which shapes and caches responses in Redis. A core API owns PostgreSQL, fills gaps in each reading, calls a PyTorch inference service, then stores the reading, its inference and any alerts in a single row-level-secured transaction.',
    features: [
      'Cockpit dashboard with six views: overview, 3D digital twin, analytics, alerts, behavioral health and mission setup',
      'Pulse — a smartwatch-style edge client that submits telemetry and symptom logs',
      'Inference pipeline: four encoders → fusion → GRU over a 72-hour window, returning scores, attribution and a 7-step forecast',
      'Alert lifecycle with one active alert per crew member and condition, auto-resolving when it clears',
      'Readings are still stored when the models are down — the API degrades to a 503 instead of losing data',
      'One-command Docker Compose stack: Postgres, Redis, inference agent, API, BFF and both clients',
    ],
    technologies: [
      'TypeScript',
      'React',
      'Vite',
      'React Three Fiber',
      'Fastify',
      'Node.js',
      'PostgreSQL',
      'Redis',
      'Python',
      'FastAPI',
      'PyTorch',
      'Docker',
      'Nginx',
    ],
    stackLine: 'TypeScript · Fastify · PostgreSQL',
    filterTags: ['TypeScript', 'React', 'Python', 'Node.js'],
    primaryLanguage: 'TypeScript',
    category: 'Full-stack',
    tier: 1,
    featured: true,
    githubUrl: gh('Nasa_App'),
    visual: 'avia',
    context: 'NASA Space Apps 2026',
    team: 'Team project — the repository integrates models trained by the team’s ML members.',
    facts: [
      { label: 'Compose', value: '9 services' },
      { label: 'Clients', value: 'Cockpit + Pulse' },
      { label: 'Tests', value: 'Unit, e2e + pytest' },
    ],
    technicalDetails: [
      {
        title: 'Backend-for-frontend',
        body: 'Clients never call the core API or the inference service directly. The BFF exposes one contract per client, caches Cockpit views in Redis and invalidates them on every write.',
      },
      {
        title: 'Row-level security',
        body: 'The API connects as a non-owner Postgres role. Every crew-scoped query runs inside withCrew(), which sets app.crew_id for the transaction, so vitals, inferences and alerts only expose that crew member’s rows.',
      },
      {
        title: 'Ingest orchestration',
        body: 'Missing fields are filled by carry-forward, then personal baseline, then documented defaults; a 6-step history window is built and sent to the agent; the reading, inference and alerts commit together.',
      },
      {
        title: 'Why the core API calls the models',
        body: 'Model outputs are persisted data that get read back later, so they are written in the same transaction as the reading rather than from the BFF.',
      },
    ],
    status:
      'Hackathon build. Its own architecture notes are upfront that there is no authentication yet — the crew id comes from the URL — and list which panels are not model-derived.',
    lastActivity: '2026-11-16',
  },
  {
    repo: 'Jutsu-Arena-',
    name: 'Jutsu Arena',
    tagline: 'Real-time hand-sign recognition in the browser — perform the signs, trigger the jutsu.',
    description:
      'A webcam game: MediaPipe tracks both hands in the browser, a Python backend recognises twelve hand signs from the landmarks, follows the order you perform them in, and plays a hand-built effect when a sequence completes.',
    problem:
      'Gesture games usually need a training session before they work, and they quietly guess when they are unsure. This one had to recognise every sign on first launch — and say so plainly when it cannot tell.',
    solution:
      'Only landmarks leave the browser, about 2 KB per frame roughly ten times a second. A FastAPI backend turns them into scale-free pose measurements, scores them against a geometric template for each sign (or your own calibration, or an optional Random Forest), smooths the scores over time and hands accepted signs to a separate sequence engine for scoring, history and achievements.',
    features: [
      'All 12 signs recognised from built-in pose templates — no data collection needed to play',
      'Quick calibrate: one 12-frame burst tunes a sign to your hands; training a Random Forest is optional',
      'A confidence-and-margin gate shows “Unknown sign” or “Unclear – between Tiger and Ram” instead of guessing',
      'Timed challenge with a warm-up, combo multiplier, accuracy, history and 11 achievements',
      '8 jutsu effects drawn with Canvas and Three.js; every sound synthesised with the Web Audio API',
      'Raw video never leaves the machine — not even to the local server',
    ],
    technologies: [
      'TypeScript',
      'React',
      'Vite',
      'Tailwind CSS',
      'Framer Motion',
      'Three.js',
      'MediaPipe',
      'Python',
      'FastAPI',
      'NumPy',
      'scikit-learn',
      'SQLite',
      'pytest',
      'Vitest',
    ],
    stackLine: 'MediaPipe · FastAPI · React',
    filterTags: ['TypeScript', 'React', 'Python'],
    primaryLanguage: 'TypeScript',
    category: 'Game',
    tier: 1,
    featured: true,
    githubUrl: gh('Jutsu-Arena-'),
    visual: 'jutsu',
    context: 'Computer vision · personal project',
    facts: [
      { label: 'Hand signs', value: '12' },
      { label: 'Tracking', value: '2 × 21 landmarks' },
      { label: 'Tests', value: 'pytest + Vitest' },
    ],
    technicalDetails: [
      {
        title: 'Landmarks, not video',
        body: 'The MediaPipe Hand Landmarker runs in the browser. The backend only ever receives coordinates, but it stays authoritative for classification, smoothing, sequence matching and scoring.',
      },
      {
        title: 'Templates with soft edges',
        body: 'Each sign lists its finger states and a few rules — Tiger: hands clasped, index fingertips together, pointing up. Every condition scores 0–1 with soft edges instead of a hard cut-off.',
      },
      {
        title: 'Holding a sign',
        body: 'A sign is accepted once it has led for the hold time (0.3 s by default) on at least two frames. Short dropouts do not restart the hold, and a different sign starts its own hold at once, so Tiger → Snake → Ram flows without pauses.',
      },
      {
        title: 'Sequence engine, kept apart',
        body: 'Matching has no computer-vision dependencies. It reports sign accepted, jutsu activated, incorrect sequence or timeout, and the jutsu config is validated so no sequence can shadow another.',
      },
    ],
    status:
      'Runs locally — a Windows launcher sets everything up, with manual steps for macOS and Linux; there is no hosted demo. A non-commercial fan project, not affiliated with the owners of Naruto.',
    lastActivity: '2026-11-18',
  },
  {
    repo: 'Dataset-Silent-Failure-',
    name: 'Silent Failures',
    tagline: 'A research dataset of AI-agent patches that pass the tests and are still wrong.',
    description:
      'Patches written by five AI coding agents for SWE-bench Verified, each checked against the official tests and against strengthened ones. 380 of the 1,791 patches that pass the official tests fail the stronger ones, and a model trained on patch and agreement features flags them with an AUROC of 0.728.',
    problem:
      'Coding agents are scored by whether their patches pass a repository’s tests. When those tests are weak, a wrong patch still counts as a fix — a silent failure that nobody notices until it ships.',
    solution:
      'Every patch gets two labels: Oracle 1, the official SWE-bench tests, and Oracle 2, the strengthened SWE-ABS tests. A patch that passes the first and fails the second is a silent failure. Rates are broken down by agent, difficulty and repository, then a classifier learns to predict them from 12 patch and trajectory features plus 8 features describing how much a patch agrees with the other agents’ patches.',
    features: [
      '2,493 patches from five agents — OpenHands, Warp, TRAE, Moatless and mini-SWE-agent — across 500 issues',
      'An overall silent failure rate of 21.2%, from 14.8% to 25.7% depending on the agent',
      'Released dataset: patches.jsonl, agent metadata and a datasheet, under CC BY 4.0',
      'Colab notebook comparing logistic regression, random forest and gradient boosting',
      'Best model catches 71% of silent failures with an alarm on the top 46% of risk scores',
      'Pre-registered agreement analysis, reported as it came out: agreement adds +0.006 AUROC, not significant',
    ],
    technologies: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'matplotlib', 'Jupyter / Colab', 'SWE-bench'],
    stackLine: 'Python · scikit-learn · SWE-bench',
    filterTags: ['Python'],
    primaryLanguage: 'Python',
    category: 'Research',
    tier: 1,
    featured: true,
    githubUrl: gh('Dataset-Silent-Failure-'),
    visual: 'silent',
    context: 'Research · AI code-repair agents',
    facts: [
      { label: 'Patches', value: '2,493' },
      { label: 'Silent rate', value: '21.2%' },
      { label: 'Best AUROC', value: '0.728' },
    ],
    technicalDetails: [
      {
        title: 'Two oracles',
        body: 'Oracle 1 is the test run SWE-bench already reports. Oracle 2 re-runs each patch against SWE-ABS’s strengthened tests. Only the disagreement between them is labelled a silent failure.',
      },
      {
        title: 'No leakage between folds',
        body: 'Cross-validation is grouped by issue, so patches for the same bug never sit in both training and test folds. Confidence intervals come from an issue-level bootstrap.',
      },
      {
        title: 'Why accuracy misleads',
        body: 'Calling every patch correct scores 78.8% accuracy and catches nothing. The results report precision and recall at a fixed alarm rate instead: 270 of 380 silent failures caught, with 554 false alarms.',
      },
      {
        title: 'Built on Keel’s records',
        body: 'The per-patch records were produced with the evaluation pipeline of Keel, a code-repair agent; the original repository is in my fork, keel_01.',
      },
    ],
    status:
      'Labels mark potential silent failures — the strengthened tests can be wrong too — and the data covers five strong agents on SWE-bench Verified, across 12 Python repositories.',
    lastActivity: '2026-12-04',
  },
  {
    repo: 'LearnSphere',
    name: 'LearnSphere',
    tagline: 'A tutoring marketplace on the MERN stack with real-time chat.',
    description:
      'Students post tuition requests, tutors browse and save them, and both sides talk in a live chat — backed by JWT auth, role-based profiles and an email-code password reset.',
    problem:
      'Finding a home tutor usually means word of mouth and phone calls. Students need one place to describe what they need; tutors need a way to find and follow up on matching requests.',
    solution:
      'A React single-page app on an Express API with MongoDB. Private routes gate everything behind login; Socket.IO keeps a userId → socket map so each message is saved to MongoDB first and then pushed to both participants.',
    features: [
      'Sign-up and login with bcrypt-hashed passwords and JWT sessions',
      'Forgot-password flow: emailed verification code via Nodemailer, then reset',
      'Separate student and tutor profiles with role-specific fields',
      'Tutor requests: subjects, class, area, schedule and salary range',
      'Tuition job board with a favourites list for tutors',
      'One-to-one chat over Socket.IO with persisted history',
    ],
    technologies: [
      'JavaScript',
      'React',
      'Vite',
      'React Router',
      'Bootstrap',
      'Node.js',
      'Express',
      'MongoDB',
      'Mongoose',
      'Socket.IO',
      'JWT',
      'Nodemailer',
    ],
    stackLine: 'React · Express · MongoDB',
    filterTags: ['JavaScript', 'React', 'Node.js'],
    primaryLanguage: 'JavaScript',
    category: 'Full-stack',
    tier: 1,
    featured: true,
    githubUrl: gh('LearnSphere'),
    visual: 'learnsphere',
    context: 'CSE 2200 · Software Development Lab-3',
    team: 'Three contributors — 46 of the 61 commits are mine.',
    facts: [
      { label: 'Commits', value: '61' },
      { label: 'Contributors', value: '3' },
      { label: 'Routes', value: '10' },
    ],
    technicalDetails: [
      {
        title: 'Auth',
        body: 'Passwords are hashed with bcryptjs, sessions are signed JWTs, and a PrivateRoute wrapper guards the profile, tutor-request, favourites, reset-password and chat routes.',
      },
      {
        title: 'Real-time messaging',
        body: 'On connect a client registers its user id; the server stores each message through the Chat model, then emits newMessage to the receiver’s and sender’s sockets. History loads over REST.',
      },
      {
        title: 'Data model',
        body: 'Five Mongoose models — User, Profile, TutorRequest, Favourite and Chat — with a role enum separating student and tutor profile fields.',
      },
    ],
    lastActivity: '2025-03-16',
  },
  {
    repo: 'MemoryMateBot',
    name: 'MemoryMateBot',
    tagline: 'A Telegram reminder bot that understands plain English, rings a real alarm and chats with an LLM.',
    description:
      'Write “standup every weekday at 9:15am” and the bot confirms the exact time back, then delivers it with an alarm you can make persistent. Anything that is not a reminder is answered by an LLM.',
    problem:
      'Reminders are most useful where you already are. A chat you open every day beats another app — but only if it understands how people actually write times, and never forgets its schedule on a restart.',
    solution:
      'Rebuilt in December 2026 as a memorymate package. A time parser reads relative, weekday, calendar and repeating phrases in each user’s own timezone; reminders are stored in UTC in SQLite, which stays the source of truth, while APScheduler only holds jobs that can be rebuilt at any time.',
    features: [
      'Plain-English times: “in 45 minutes”, “next monday at 9am”, “every weekday at 9:15am”',
      'Every reminder is confirmed back with the resolved date and time, so a misread is caught at once',
      'Alarm modes — silent, loud or persistent until you tap Got it — and your own ringtone',
      '/snooze, /list, /delete and a per-user /timezone',
      'Open AI chat through OpenRouter; a sentence that is plainly a reminder is saved, not chatted about',
      'Admin-only usage stats that never record message content',
    ],
    technologies: [
      'Python',
      'python-telegram-bot',
      'APScheduler',
      'SQLite',
      'httpx',
      'OpenRouter API',
      'Flask',
      'unittest',
    ],
    stackLine: 'Python · SQLite · LLM API',
    filterTags: ['Python'],
    primaryLanguage: 'Python',
    category: 'Bot',
    tier: 1,
    featured: true,
    githubUrl: gh('MemoryMateBot'),
    visual: 'memorymate',
    facts: [
      { label: 'Tests', value: '166' },
      { label: 'Storage', value: 'SQLite, UTC' },
      { label: 'Alarm modes', value: '3' },
    ],
    technicalDetails: [
      {
        title: 'SQLite is the source of truth',
        body: 'APScheduler holds no state that matters. On start-up every pending reminder is read back from SQLite and rescheduled, so a restart or a crash loses nothing.',
      },
      {
        title: 'Times in the user’s timezone',
        body: 'Phrases are parsed day-first in the timezone each user sets, stored in UTC and rendered back per user. Repeating reminders roll forward after each delivery.',
      },
      {
        title: 'Alarms that wake you',
        body: 'Persistent mode re-sends a fresh notification every 30 seconds until the alarm is acknowledged or snoozed. The bundled bell is uploaded once and re-sent by Telegram file_id after that.',
      },
      {
        title: 'Privacy by default',
        body: '/stats and /users only answer ids listed in ADMIN_IDS — empty means nobody — and analytics keep metadata only, never the text of a message.',
      },
    ],
    lastActivity: '2026-12-23',
  },
  {
    repo: 'DarkSiders',
    name: 'DarkSiders',
    tagline: 'A 2D side-scrolling action game written in C/C++ on iGraphics.',
    description:
      'Three levels, a different enemy type on each, sprite-animated combat, a life bar and a persistent high-score table — built without a game engine.',
    problem:
      'A first real programming project: turn loops, structs and file I/O into something playable, with only a thin OpenGL/GLUT wrapper for drawing.',
    solution:
      'A game-state machine drives menu, play, pause, score and credits screens. Timers advance sprite frames and scroll tiled backgrounds; enemies live in struct arrays and are removed by bounding-box checks against the hero’s projectile.',
    features: [
      'Three levels with their own backgrounds, enemy sprites and speeds',
      'Walk, jump and attack animations in both directions',
      'Projectile-versus-enemy collision with score updates',
      'Six-state life bar, pause and game-over screens',
      'Player name entry and a sorted high-score table saved to disk',
      'Menu with mouse-driven buttons, background music and a mute toggle',
    ],
    technologies: ['C', 'C++', 'iGraphics', 'OpenGL / GLUT', 'Visual Studio'],
    stackLine: 'C/C++ · OpenGL · no engine',
    filterTags: ['C / C++'],
    primaryLanguage: 'C++',
    category: 'Game',
    tier: 2,
    featured: false,
    githubUrl: gh('DarkSiders'),
    visual: 'darksiders',
    context: 'University game project',
    team: 'Built by a team of three; the project slides and report are in the repository.',
    facts: [
      { label: 'Levels', value: '3' },
      { label: 'Engine', value: 'None' },
      { label: 'Team', value: '3 people' },
    ],
    technicalDetails: [
      {
        title: 'Structure',
        body: 'Logic is split into headers by concern — hero movement, three villain modules, menu, scores and shared variables — included from a single iMain.cpp that owns the draw loop and input handlers.',
      },
      {
        title: 'Collision',
        body: 'Each enemy is a struct with position, sprite index and a visibility flag. Every tick the projectile’s rectangle is tested against each visible enemy; a hit hides it and increments the score.',
      },
      {
        title: 'Persistence',
        body: 'Scores are appended to a text file with the player’s name, then read back, sorted and rendered on the high-score page.',
      },
    ],
    status: 'Windows only — it links against the bundled GLUT libraries and opens in Visual Studio.',
    lastActivity: '2024-09-14',
  },

  /* ───────────── Tier 2 — strong ───────────── */
  {
    repo: 'cse-3100',
    name: 'Character Explorer',
    tagline: 'React assignment for CSE 3100 — search, filter and paginate an external REST API.',
    description:
      'My work in a fork of the AUST “Web Application Development with DevOps” course repository: a React app on the Rick and Morty API, delivered feature-by-feature through pull requests.',
    problem:
      'The course assignment: extend a starter app into a multi-page React site, using a branch-and-PR workflow instead of committing straight to main.',
    solution:
      'Search text, status filter and page number live in the URL query string, so every view is shareable. The API returns 20 items per page; the app maps each of its own 10-item pages onto the right half of the right API page.',
    features: [
      'Name search and status filter synced to the URL',
      'Custom 10-per-page pagination over a 20-per-page API',
      'Character detail, About and Contact pages with a shared navbar',
      'Eleven pull requests across five feature branches',
    ],
    technologies: ['JavaScript', 'React', 'React Router', 'Bootstrap', 'Vite', 'REST API'],
    filterTags: ['JavaScript', 'React'],
    primaryLanguage: 'JavaScript',
    category: 'Coursework',
    tier: 2,
    featured: false,
    githubUrl: `${gh('cse-3100')}/tree/assignemnt-01-20220204073`,
    context: 'CSE 3100 · AUST',
    status:
      'Fork of the instructor’s course repository. My work is on the assignment branch, not main — the link opens that branch.',
    lastActivity: '2025-07-04',
  },
  {
    repo: 'ShoeSphere',
    name: 'ShoeSphere',
    tagline: 'A Flutter shoe-store app — early stage.',
    description:
      'The foundation of a mobile storefront: splash screen, onboarding carousel and login UI, with GetX routing, light/dark themes and responsive sizing.',
    problem: 'A first mobile project, and a first repository shared with a teammate through branches and pull requests.',
    solution:
      'Named routes are declared with GetX, screens scale with flutter_screenutil against a 360×690 design, and reusable button and text-field widgets keep the auth screens consistent.',
    features: [
      'Splash → onboarding → login flow with named GetX routes',
      'Light and dark Material themes',
      'Reusable custom button and text-field widgets',
      'Built with a teammate via feature branch and pull requests',
    ],
    technologies: ['Dart', 'Flutter', 'GetX'],
    filterTags: ['Dart'],
    primaryLanguage: 'Dart',
    category: 'Mobile',
    tier: 2,
    featured: false,
    githubUrl: gh('ShoeSphere'),
    team: 'Two contributors.',
    status:
      'Work in progress. Firebase and bKash payment packages are declared but not wired up yet; registration and password-reset screens are stubs. GitHub labels the repo C++ because of Flutter’s generated desktop runner code.',
    lastActivity: '2024-05-21',
  },

  /* ───────────── Tier 3 — other ───────────── */
  {
    repo: 'Portfolio',
    name: 'Portfolio',
    tagline: 'This website — a painted-paper portfolio fed by live GitHub data.',
    description:
      'The site you are reading: a single-page React app whose headlines are painted in by a brush, with a project explorer and GitHub section fed by the public GitHub API and a committed snapshot as the offline fallback.',
    features: [
      'Headlines painted letter by letter by one measured, gliding brush; the portrait is brushed from a pencil sketch into colour',
      'Repository explorer with search, technology and category filters, and sorting',
      'Live GitHub data with caching and a graceful fallback when the API is rate-limited',
      'Case-study dialog for each project, linkable by URL',
    ],
    technologies: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Motion', 'Lenis'],
    filterTags: ['TypeScript', 'React'],
    primaryLanguage: 'TypeScript',
    category: 'Web',
    tier: 2,
    featured: false,
    githubUrl: gh('Portfolio'),
    liveUrl: 'https://mahirfaisal.vercel.app',
    lastActivity: '2026-12-23',
  },
  {
    repo: 'amaterasu0001',
    name: 'Profile README',
    tagline: 'My GitHub profile page, drawn as SVG cards that refresh themselves every day.',
    description:
      'A Node script reads one config file and the GitHub API, then renders light and dark SVG cards — header, about, stack, stats, streak and projects. A scheduled GitHub Actions workflow re-renders and commits them daily.',
    features: [
      'Every card has a light and a dark version, picked by the viewer’s colour scheme',
      'Stats, languages and streak recomputed from the GitHub API on each run',
      'Edit profile/config.json and push — nothing in the README is written by hand',
    ],
    technologies: ['JavaScript', 'Node.js', 'SVG', 'GitHub Actions'],
    filterTags: ['JavaScript'],
    primaryLanguage: 'JavaScript',
    category: 'Profile',
    tier: 3,
    featured: false,
    githubUrl: gh('amaterasu0001'),
    lastActivity: '2026-12-23',
  },
  {
    repo: 'keel_01',
    name: 'Keel (fork)',
    tagline: 'A fork of Keel, a code-repair agent that knows when it should not be trusted. Not my code.',
    description:
      'Kept as the source of the evaluation records behind my Silent Failures dataset. None of the commits in it are mine.',
    features: [],
    technologies: ['Python'],
    filterTags: ['Python'],
    primaryLanguage: 'Python',
    category: 'Research',
    tier: 3,
    featured: false,
    githubUrl: gh('keel_01'),
    liveUrl: 'https://keel.boraqs.com',
    status: 'Fork — the original authors’ work.',
    lastActivity: '2026-11-30',
  },
]

export const projectByRepo = new Map(projects.map((p) => [p.repo, p]))
export const featuredProjects = projects.filter((p) => p.featured)
