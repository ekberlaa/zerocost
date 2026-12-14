/**
 * ZEROCOST — Interactive Directory
 * Handles: data, filtering, search, sorting, bookmarks, upvotes,
 * drawer, submit modal, stacks, saved view, and persistence.
 */

/* ============================================
   DATA
   ============================================ */
const TOOLS = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'AI & Voice/Image',
    summary: 'Conversational AI for writing, coding, research, and everyday problem-solving.',
    tierLabel: 'Free Tier',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: 'Limited GPT-4o messages; lighter model stays generous',
    upvotes: 482,
    dateAdded: '2026-01-10',
    url: 'https://chatgpt.com',
    tags: ['ai', 'chatbot', 'writing', 'coding', 'assistant', 'llm', 'research'],
    useCase: 'Drafting, brainstorming, coding help, summaries, learning new topics',
    replaces: 'Paid AI assistant for everyday writing and coding tasks',
    limits: [
      'Free plan includes access to GPT-4o mini and a limited number of GPT-4o messages.',
      'Image generation, file uploads, and voice are available with usage caps.',
      'Higher limits, advanced reasoning models, and more tools require Plus.'
    ],
    tips: [
      'Use Custom Instructions to lock in your tone, format, and context once.',
      'When you hit the GPT-4o cap, switch to the lighter model for drafts and summaries.'
    ],
    related: ['hugging-face', 'elevenlabs', 'microsoft-designer']
  },
  {
    id: 'microsoft-designer',
    name: 'Microsoft Designer',
    category: 'AI & Voice/Image',
    summary: 'AI image generation and quick design edits powered by DALL·E, free with a Microsoft account.',
    tierLabel: 'Free Tier',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: 'Daily "boosts" for fast generation; slows after',
    upvotes: 214,
    dateAdded: '2026-02-02',
    url: 'https://designer.microsoft.com',
    tags: ['ai', 'image', 'design', 'generator', 'dall-e', 'social media', 'graphics'],
    useCase: 'Social graphics, concept images, quick visual drafts',
    replaces: 'Paid AI image generators for casual creation',
    limits: [
      'Free with a Microsoft account; no credit card required.',
      'You get a limited number of fast "boosts" per day for image generation.',
      'After boosts run out, generations still work but may be slower.'
    ],
    tips: [
      'Use the "Edit" tools to remove backgrounds and restyle images without another app.',
      'Be specific about style, lighting, and composition in prompts for cleaner results.'
    ],
    related: ['photopea', 'chatgpt', 'blender']
  },
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    category: 'AI & Voice/Image',
    summary: 'Realistic AI voice generation and text-to-speech with a generous starter tier.',
    tierLabel: 'Free Tier',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: '10,000 characters/month, limited voices & projects',
    upvotes: 267,
    dateAdded: '2026-01-18',
    url: 'https://elevenlabs.io',
    tags: ['ai', 'voice', 'tts', 'text-to-speech', 'audio', 'speech', 'narration'],
    useCase: 'Voiceovers, narration prototypes, accessibility, demos',
    replaces: 'Paid voiceover tools for small projects and prototypes',
    limits: [
      'Free tier includes 10,000 characters per month.',
      'Limited number of custom voices and projects.',
      'Commercial use and higher quality/volume require a paid plan.'
    ],
    tips: [
      'Use Speech Synthesis for scripts and keep a "master" script doc to avoid wasting characters.',
      'For the best output, add punctuation and short sentences to control pacing.'
    ],
    related: ['audacity', 'capcut', 'chatgpt']
  },
  {
    id: 'hugging-face',
    name: 'Hugging Face',
    category: 'AI & Voice/Image',
    summary: 'The open platform for models, datasets, and demos — run AI in the browser for free.',
    tierLabel: 'Free Tier',
    freeForever: true,
    noCC: true,
    openSource: true,
    catch: 'Public Spaces have rate limits; big models need patience',
    upvotes: 341,
    dateAdded: '2025-12-05',
    url: 'https://huggingface.co',
    tags: ['ai', 'models', 'open source', 'ml', 'datasets', 'inference', 'spaces', 'llm'],
    useCase: 'Trying models, hosting demos, finding open-source AI',
    replaces: 'Paid AI playgrounds and model hosting for experiments',
    limits: [
      'Free community account with access to models, datasets, and Spaces.',
      'Free Inference and Spaces can be rate-limited or queued during heavy use.',
      'Private Spaces and stronger hardware are paid.'
    ],
    tips: [
      'Use Spaces to test models with a UI before writing any code.',
      'Filter models by task (text, image, audio) and license to find truly usable ones.'
    ],
    related: ['chatgpt', 'github', 'vs-code']
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'Web & Hosting',
    summary: 'Frontend cloud for deploying web apps instantly with previews on every push.',
    tierLabel: 'Free Tier',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: 'Hobby plan only; 100GB bandwidth & function limits',
    upvotes: 398,
    dateAdded: '2025-11-20',
    url: 'https://vercel.com',
    tags: ['hosting', 'deploy', 'frontend', 'nextjs', 'serverless', 'web', 'ci'],
    useCase: 'Hosting portfolios, side projects, Next.js apps, static sites',
    replaces: 'Paid app hosting for personal and hobby projects',
    limits: [
      'Hobby plan is free with no credit card required.',
      'Includes generous bandwidth and serverless function limits for personal use.',
      'Commercial/team features and higher limits require Pro.'
    ],
    tips: [
      'Connect a GitHub repo for automatic deploys and preview URLs on every pull request.',
      'Use environment variables in the dashboard instead of hardcoding secrets.'
    ],
    related: ['cloudflare-pages', 'supabase', 'github']
  },
  {
    id: 'cloudflare-pages',
    name: 'Cloudflare Pages',
    category: 'Web & Hosting',
    summary: 'Fast static and full-stack site hosting on Cloudflare\'s global edge network.',
    tierLabel: 'Free Tier',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: '500 builds/month; generous but not unlimited',
    upvotes: 305,
    dateAdded: '2026-01-05',
    url: 'https://pages.cloudflare.com',
    tags: ['hosting', 'static', 'edge', 'deploy', 'web', 'cdn', 'jamstack'],
    useCase: 'Static sites, docs, portfolios, frontend apps',
    replaces: 'Paid static hosting and basic CDN plans',
    limits: [
      'Free plan includes unlimited sites and requests.',
      'Up to 500 builds per month and 1 concurrent build on the free plan.',
      'Advanced Workers/Functions usage may incur costs beyond free allowances.'
    ],
    tips: [
      'Pair with Cloudflare Workers for lightweight backend logic at the edge.',
      'Use preview deployments to test changes before merging to production.'
    ],
    related: ['vercel', 'netlify', 'github-pages']
  },
  {
    id: 'netlify',
    name: 'Netlify',
    category: 'Web & Hosting',
    summary: 'All-in-one web hosting with forms, functions, and deploy previews built in.',
    tierLabel: 'Free Tier',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: '300 build minutes/month; limited serverless usage',
    upvotes: 256,
    dateAdded: '2025-12-12',
    url: 'https://www.netlify.com',
    tags: ['hosting', 'deploy', 'forms', 'serverless', 'jamstack', 'web'],
    useCase: 'Landing pages, static sites, small web apps with forms',
    replaces: 'Paid hosting plus separate form/backend services',
    limits: [
      'Free starter plan with no credit card required.',
      'Includes 300 build minutes and limited bandwidth/functions per month.',
      'Team collaboration and higher limits require a paid plan.'
    ],
    tips: [
      'Use Netlify Forms to collect submissions without writing a backend.',
      'Drop a folder into the deploy UI for a quick manual publish when you do not need CI.'
    ],
    related: ['vercel', 'cloudflare-pages', 'supabase']
  },
  {
    id: 'github-pages',
    name: 'GitHub Pages',
    category: 'Web & Hosting',
    summary: 'Dead-simple free static hosting straight from a GitHub repository.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: 'Static files only; 1GB site size soft limit',
    upvotes: 289,
    dateAdded: '2025-10-01',
    url: 'https://pages.github.com',
    tags: ['hosting', 'static', 'github', 'website', 'docs', 'free'],
    useCase: 'Project docs, portfolios, simple websites',
    replaces: 'Basic paid static hosting',
    limits: [
      'Completely free for public repositories.',
      'Static sites only (HTML/CSS/JS) — no server-side runtime.',
      'Recommended 1GB site size and 100GB monthly bandwidth soft limits.'
    ],
    tips: [
      'Use a custom domain for free by adding a CNAME file and DNS record.',
      'Pair with a GitHub Action to build a static site from any framework.'
    ],
    related: ['github', 'cloudflare-pages', 'vercel']
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'Coding & APIs',
    summary: 'Code hosting, collaboration, issues, and CI — the home base for modern software.',
    tierLabel: 'Free Tier',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: '2,000 Actions minutes/month on free; private repos included',
    upvotes: 510,
    dateAdded: '2025-09-15',
    url: 'https://github.com',
    tags: ['code', 'git', 'repos', 'ci', 'collaboration', 'version control', 'dev'],
    useCase: 'Hosting code, open source, project management, automation',
    replaces: 'Paid Git hosting and basic CI for small teams',
    limits: [
      'Free plan includes unlimited public and private repositories.',
      '2,000 GitHub Actions minutes/month and 500MB Packages storage on free.',
      'Advanced security and enterprise controls require paid plans.'
    ],
    tips: [
      'Use GitHub Actions for simple CI/CD without adding another service.',
      'Apply for the Student Developer Pack for a big bundle of extra free perks.'
    ],
    related: ['vs-code', 'github-pages', 'supabase']
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Coding & APIs',
    summary: 'Open-source Firebase alternative with Postgres, auth, storage, and realtime APIs.',
    tierLabel: 'Free Tier',
    freeForever: true,
    noCC: true,
    openSource: true,
    catch: '500MB DB, 1GB storage; projects pause after 1 week inactivity',
    upvotes: 356,
    dateAdded: '2026-01-22',
    url: 'https://supabase.com',
    tags: ['database', 'postgres', 'auth', 'backend', 'api', 'storage', 'open source'],
    useCase: 'App backends, auth, prototypes, MVPs',
    replaces: 'Paid backend-as-a-service for early-stage apps',
    limits: [
      'Two free projects with 500MB database and 1GB file storage each.',
      'Free projects pause after 1 week of inactivity (can be unpaused).',
      'Higher compute, backups, and no pausing require Pro.'
    ],
    tips: [
      'Use Row Level Security policies early — it keeps your data safe by default.',
      'Ping your project periodically or upgrade if you need it always-on.'
    ],
    related: ['vercel', 'github', 'hoppscotch']
  },
  {
    id: 'vs-code',
    name: 'VS Code',
    category: 'Coding & APIs',
    summary: 'The go-to code editor: fast, extensible, and genuinely free for everyone.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: true,
    catch: 'No limits — fully free and open source',
    upvotes: 612,
    dateAdded: '2025-08-10',
    url: 'https://code.visualstudio.com',
    tags: ['editor', 'code', 'ide', 'programming', 'open source', 'dev', 'extensions'],
    useCase: 'Coding in any language, debugging, extensions, remote dev',
    replaces: 'Paid code editors and IDEs for most workflows',
    limits: [
      'Completely free to use for personal or commercial work.',
      'Open-source codebase (Code - OSS) under the MIT license.',
      'Some Microsoft marketplace extensions are proprietary, but the editor is free.'
    ],
    tips: [
      'Use built-in Source Control and terminal to avoid context switching.',
      'Sync settings with a GitHub account to keep your setup portable.'
    ],
    related: ['github', 'hoppscotch', 'hugging-face']
  },
  {
    id: 'hoppscotch',
    name: 'Hoppscotch',
    category: 'Coding & APIs',
    summary: 'A fast, beautiful open-source API client that runs in your browser.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: true,
    catch: 'No limits on core use; cloud sync optional',
    upvotes: 188,
    dateAdded: '2026-02-14',
    url: 'https://hoppscotch.io',
    tags: ['api', 'rest', 'graphql', 'http', 'testing', 'open source', 'dev tools'],
    useCase: 'Testing APIs, debugging endpoints, sharing requests',
    replaces: 'Postman paid plans for most API testing needs',
    limits: [
      'Core API testing is fully free and open source.',
      'Can be used in-browser or self-hosted.',
      'Team/cloud collaboration features have paid tiers, but solo use is generous.'
    ],
    tips: [
      'Use Collections to organize requests per project and share them with teammates.',
      'Try the desktop or self-hosted version if you need to hit local APIs without CORS fuss.'
    ],
    related: ['supabase', 'github', 'vs-code']
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'Design & 3D',
    summary: 'Collaborative interface design tool that runs in the browser, with a solid free plan.',
    tierLabel: 'Free Tier',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: 'Limited files/projects on free; 30-day version history',
    upvotes: 447,
    dateAdded: '2025-11-02',
    url: 'https://www.figma.com',
    tags: ['design', 'ui', 'ux', 'prototyping', 'interface', 'collaboration', 'vector'],
    useCase: 'UI design, wireframes, prototypes, design handoff',
    replaces: 'Paid UI design tools for solo designers and small projects',
    limits: [
      'Free Starter plan includes 3 collaborative design files and unlimited personal drafts.',
      'Version history is limited to 30 days on the free plan.',
      'Advanced team libraries and org features require paid plans.'
    ],
    tips: [
      'Use Drafts for unlimited personal exploration, then move finals into project files.',
      'Install the community plugins for icons, mockups, and accessibility checks.'
    ],
    related: ['photopea', 'excalidraw', 'spline']
  },
  {
    id: 'blender',
    name: 'Blender',
    category: 'Design & 3D',
    summary: 'Professional-grade 3D creation suite — modeling, animation, rendering, and more.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: true,
    catch: 'No limits — fully free, pro-level, and open source',
    upvotes: 534,
    dateAdded: '2025-08-01',
    url: 'https://www.blender.org',
    tags: ['3d', 'modeling', 'animation', 'rendering', 'open source', 'vfx', 'sculpting'],
    useCase: '3D art, animation, product renders, motion graphics, game assets',
    replaces: 'Cinema 4D, Maya, 3ds Max for many workflows',
    limits: [
      'Completely free and open source under the GPL license.',
      'No feature gates, no watermarks, no trials.',
      'Requires a reasonably capable GPU for heavy scenes.'
    ],
    tips: [
      'Start with Donut Tutorial or Blender Guru basics to learn the interface fast.',
      'Use Eevee for quick renders and Cycles when you need photorealism.'
    ],
    related: ['spline', 'photopea', 'davinci-resolve']
  },
  {
    id: 'photopea',
    name: 'Photopea',
    category: 'Design & 3D',
    summary: 'A browser-based photo editor that opens PSD, XD, Sketch, and RAW files for free.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: 'Ads on the side; Premium removes them',
    upvotes: 329,
    dateAdded: '2025-12-28',
    url: 'https://www.photopea.com',
    tags: ['photo', 'editor', 'photoshop', 'psd', 'graphics', 'browser', 'design'],
    useCase: 'Quick photo edits, PSD tweaks, social graphics, format conversion',
    replaces: 'Adobe Photoshop for many everyday editing tasks',
    limits: [
      'Free to use in the browser with no account required.',
      'Supported by ads in the sidebar (Premium removes ads and adds perks).',
      'Runs locally in-browser, so large files depend on your device memory.'
    ],
    tips: [
      'Learn the keyboard shortcuts — most Photoshop shortcuts work here too.',
      'Use File > Export As to control format and quality for web-ready images.'
    ],
    related: ['figma', 'microsoft-designer', 'blender']
  },
  {
    id: 'spline',
    name: 'Spline',
    category: 'Design & 3D',
    summary: 'Friendly 3D design tool for the web with real-time collaboration and exports.',
    tierLabel: 'Free Tier',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: 'Free tier has limited scenes and public-only projects',
    upvotes: 173,
    dateAdded: '2026-03-01',
    url: 'https://spline.design',
    tags: ['3d', 'web', 'interactive', 'design', 'animation', 'no-code'],
    useCase: 'Interactive 3D web hero sections, product mockups, playful visuals',
    replaces: 'Complex 3D pipelines for simple interactive web graphics',
    limits: [
      'Free plan includes basic editor features and web exports.',
      'Free projects are public and have file/feature limits.',
      'Private projects, team features, and higher limits require paid plans.'
    ],
    tips: [
      'Export as a web embed for an easy drop-in 3D hero on your site.',
      'Keep geometry simple and textures light for smooth performance on mobile.'
    ],
    related: ['blender', 'figma', 'vercel']
  },
  {
    id: 'davinci-resolve',
    name: 'DaVinci Resolve',
    category: 'Media & Editing',
    summary: 'Hollywood-grade video editing, color, audio, and VFX in one free app.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: 'Some advanced Studio features locked; needs a decent GPU',
    upvotes: 463,
    dateAdded: '2025-09-05',
    url: 'https://www.blackmagicdesign.com/products/davinciresolve',
    tags: ['video', 'editing', 'color grading', 'audio', 'vfx', 'post-production'],
    useCase: 'YouTube videos, short films, color grading, editing',
    replaces: 'Adobe Premiere Pro / Final Cut for most creators',
    limits: [
      'The core app is free with no watermark and no expiry.',
      'Some advanced AI, noise reduction, and 10-bit+ features are in Studio (paid one-time).',
      'Performance depends heavily on your GPU and RAM.'
    ],
    tips: [
      'Learn the Cut page for fast edits, then move to Edit/Color for polish.',
      'Use proxy media on slower machines to keep playback smooth.'
    ],
    related: ['obs-studio', 'audacity', 'capcut']
  },
  {
    id: 'obs-studio',
    name: 'OBS Studio',
    category: 'Media & Editing',
    summary: 'The standard for screen recording and live streaming — powerful and totally free.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: true,
    catch: 'No limits — open source, no watermark',
    upvotes: 491,
    dateAdded: '2025-08-20',
    url: 'https://obsproject.com',
    tags: ['recording', 'streaming', 'screen capture', 'video', 'open source', 'live'],
    useCase: 'Screen recordings, livestreams, tutorials, presentations',
    replaces: 'Paid screen recorders and streaming software',
    limits: [
      'Completely free and open source (GPL).',
      'No watermark, no recording length cap, no account required.',
      'Setup can feel technical at first — but defaults work well.'
    ],
    tips: [
      'Run the Auto-Configuration Wizard on first launch for sensible settings.',
      'Use separate Scenes for "camera", "screen share", and "BRB" to switch cleanly.'
    ],
    related: ['davinci-resolve', 'audacity', 'capcut']
  },
  {
    id: 'capcut',
    name: 'CapCut',
    category: 'Media & Editing',
    summary: 'Fast, template-friendly video editor for social clips on desktop and web.',
    tierLabel: 'Free Tier',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: 'Some effects/templates/assets are Pro-only',
    upvotes: 238,
    dateAdded: '2026-02-10',
    url: 'https://www.capcut.com',
    tags: ['video', 'editing', 'shorts', 'tiktok', 'reels', 'social', 'templates'],
    useCase: 'Short-form videos, social clips, quick edits with captions',
    replaces: 'Paid mobile/desktop editors for quick social content',
    limits: [
      'Free plan covers core editing, captions, and many effects.',
      'Some premium templates, effects, and assets are marked Pro.',
      'Desktop app is the most capable free option.'
    ],
    tips: [
      'Use auto-captions to generate subtitles quickly, then tweak for accuracy.',
      'Export in 1080p for social platforms — higher settings are rarely needed.'
    ],
    related: ['davinci-resolve', 'obs-studio', 'elevenlabs']
  },
  {
    id: 'audacity',
    name: 'Audacity',
    category: 'Media & Editing',
    summary: 'Reliable open-source audio editor for recording, cleanup, and podcast production.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: true,
    catch: 'No limits — open source classic',
    upvotes: 274,
    dateAdded: '2025-09-18',
    url: 'https://www.audacityteam.org',
    tags: ['audio', 'editing', 'podcast', 'recording', 'open source', 'sound'],
    useCase: 'Podcast editing, voice cleanup, audio trimming',
    replaces: 'Paid audio editors for basic to intermediate work',
    limits: [
      'Completely free and open source.',
      'No account, no watermark, no export limits.',
      'Interface is utilitarian — powerful but not flashy.'
    ],
    tips: [
      'Use Noise Reduction (sample a silent section first) to clean up recordings.',
      'Normalize and compress voice tracks for consistent podcast loudness.'
    ],
    related: ['elevenlabs', 'obs-studio', 'davinci-resolve']
  },
  {
    id: 'freecodecamp',
    name: 'freeCodeCamp',
    category: 'Learning & Student Perks',
    summary: 'Thousands of hours of free coding lessons and certifications, from zero to job-ready.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: true,
    catch: 'No limits — fully free nonprofit',
    upvotes: 521,
    dateAdded: '2025-08-05',
    url: 'https://www.freecodecamp.org',
    tags: ['learning', 'coding', 'courses', 'certifications', 'web dev', 'javascript', 'python'],
    useCase: 'Learning to code, earning certifications, practicing projects',
    replaces: 'Paid coding bootcamp intros and beginner courses',
    limits: [
      'Completely free, run by a nonprofit.',
      'Thousands of hours of curriculum and verified certifications.',
      'No catch — donations support the project but are optional.'
    ],
    tips: [
      'Follow one certification path end-to-end instead of hopping between courses.',
      'Build the required projects seriously — they become your portfolio.'
    ],
    related: ['github-student-pack', 'khan-academy', 'github']
  },
  {
    id: 'github-student-pack',
    name: 'GitHub Student Pack',
    category: 'Learning & Student Perks',
    summary: 'A massive bundle of free developer tools and credits for verified students.',
    tierLabel: '100% Free',
    freeForever: false,
    noCC: true,
    openSource: false,
    catch: 'Requires student verification; lasts while you\'re a student',
    upvotes: 389,
    dateAdded: '2025-10-10',
    url: 'https://education.github.com/pack',
    tags: ['student', 'developer', 'tools', 'credits', 'education', 'perks', 'learning'],
    useCase: 'Getting premium dev tools free while studying',
    replaces: 'Paying for dev tools, domains, and cloud credits as a student',
    limits: [
      'Free for verified students (school email or proof of enrollment).',
      'Includes offers from many partners (domains, cloud, IDEs, and more).',
      'Access lasts while you remain a verified student; partner terms vary.'
    ],
    tips: [
      'Apply as soon as you get a school email — some offers are time-limited.',
      'Check the partner list periodically; new perks get added often.'
    ],
    related: ['github', 'vercel', 'freecodecamp']
  },
  {
    id: 'khan-academy',
    name: 'Khan Academy',
    category: 'Learning & Student Perks',
    summary: 'World-class free lessons in math, science, computing, and more for every level.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: 'No limits — nonprofit and fully free',
    upvotes: 344,
    dateAdded: '2025-08-15',
    url: 'https://www.khanacademy.org',
    tags: ['learning', 'education', 'math', 'science', 'courses', 'free', 'students'],
    useCase: 'Learning fundamentals, exam prep, filling knowledge gaps',
    replaces: 'Paid tutoring and intro courses for core subjects',
    limits: [
      'Completely free for learners and teachers.',
      'No ads, no paywall, no credit card.',
      'Run by a nonprofit supported by donations.'
    ],
    tips: [
      'Use mastery goals and practice quizzes to lock in concepts, not just watch videos.',
      'Great for brushing up on math foundations before diving into programming.'
    ],
    related: ['freecodecamp', 'github-student-pack', 'chatgpt']
  },
  {
    id: 'bitwarden',
    name: 'Bitwarden',
    category: 'Privacy & Utilities',
    summary: 'Open-source password manager that keeps your logins safe across every device.',
    tierLabel: 'Free Tier',
    freeForever: true,
    noCC: true,
    openSource: true,
    catch: 'Advanced 2FA and reports are Premium ($10/yr)',
    upvotes: 402,
    dateAdded: '2025-11-12',
    url: 'https://bitwarden.com',
    tags: ['password', 'security', 'privacy', 'manager', 'open source', 'vault'],
    useCase: 'Storing passwords, generating secure logins, syncing across devices',
    replaces: 'Paid password managers for personal use',
    limits: [
      'Free plan includes unlimited passwords on unlimited devices.',
      'Core 2FA and passkey support included on free.',
      'Advanced 2FA options, vault reports, and emergency access are Premium.'
    ],
    tips: [
      'Use the built-in generator for every new account — never reuse passwords.',
      'Enable two-step login on your Bitwarden account itself for maximum safety.'
    ],
    related: ['proton-mail', 'excalidraw', 'obs-studio']
  },
  {
    id: 'proton-mail',
    name: 'Proton Mail',
    category: 'Privacy & Utilities',
    summary: 'Private, encrypted email from Switzerland with a genuinely useful free plan.',
    tierLabel: 'Free Tier',
    freeForever: true,
    noCC: true,
    openSource: true,
    catch: '1GB storage, 150 messages/day, 1 address',
    upvotes: 318,
    dateAdded: '2025-12-01',
    url: 'https://proton.me/mail',
    tags: ['email', 'privacy', 'encrypted', 'secure', 'open source', 'swiss'],
    useCase: 'Private email, secure communication, reducing tracking',
    replaces: 'Ad-supported email for privacy-conscious users',
    limits: [
      'Free plan includes 1 email address and 1GB storage.',
      'Limited to 150 messages per day (plenty for personal use).',
      'Custom domains, more storage, and aliases require paid plans.'
    ],
    tips: [
      'Use Proton Mail for sensitive accounts and keep a separate address for newsletters.',
      'Pair with Proton Pass (also free) for a simple privacy-first setup.'
    ],
    related: ['bitwarden', 'excalidraw', 'khan-academy']
  },
  {
    id: 'excalidraw',
    name: 'Excalidraw',
    category: 'Privacy & Utilities',
    summary: 'A charming hand-drawn whiteboard for diagrams, sketches, and thinking out loud.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: true,
    catch: 'No limits — open source and browser-based',
    upvotes: 366,
    dateAdded: '2026-01-28',
    url: 'https://excalidraw.com',
    tags: ['whiteboard', 'diagrams', 'sketching', 'open source', 'notes', 'visual thinking'],
    useCase: 'Diagrams, wireframes, brainstorming, visual notes',
    replaces: 'Paid whiteboard tools for quick visual thinking',
    limits: [
      'Completely free and open source.',
      'Works in the browser with local-first saving; no account needed.',
      'Plus features (cloud collab extras) exist, but the core tool is fully free.'
    ],
    tips: [
      'Use the library to drop in ready-made icons, arrows, and UI components.',
      'Hit "Export image" with "Embed scene" checked so you can re-edit the PNG later.'
    ],
    related: ['figma', 'photopea', 'obs-studio']
  },
  {
    id: 'vlc',
    name: 'VLC Media Player',
    category: 'Apps & Games',
    summary: 'Play almost any video or audio format for free — no codecs, no ads, no nonsense.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: true,
    catch: 'No limits — fully free and open source',
    upvotes: 520,
    dateAdded: '2026-03-02',
    url: 'https://www.videolan.org/vlc/',
    tags: ['app', 'media', 'video', 'audio', 'player', 'open source', 'desktop'],
    useCase: 'Playing media files, converting formats, streaming',
    replaces: 'Paid media players and codec packs',
    limits: [
      'Completely free and open source (GPL).',
      'No ads, no tracking, no account required.',
      'Available on Windows, macOS, Linux, iOS, and Android.'
    ],
    tips: [
      'Use Media > Convert/Save to quickly convert video/audio formats.',
      'Keyboard shortcuts (space, J/K/L, [ ]) make playback control fast.'
    ],
    related: ['obs-studio', 'audacity', '7zip']
  },
  {
    id: 'libreoffice',
    name: 'LibreOffice',
    category: 'Apps & Games',
    summary: 'A full office suite for documents, spreadsheets, and slides — no subscription required.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: true,
    catch: 'No limits — open source; interface feels classic',
    upvotes: 388,
    dateAdded: '2026-02-18',
    url: 'https://www.libreoffice.org',
    tags: ['app', 'office', 'documents', 'spreadsheet', 'slides', 'open source', 'productivity'],
    useCase: 'Writing docs, spreadsheets, presentations, PDF export',
    replaces: 'Microsoft 365 for many everyday document tasks',
    limits: [
      'Completely free and open source.',
      'No account or subscription needed.',
      'Compatibility with complex Office files is good but not always perfect.'
    ],
    tips: [
      'Set default save format to DOCX/XLSX if you collaborate with Office users.',
      'Use the built-in PDF export for clean sharing.'
    ],
    related: ['bitwarden', 'excalidraw', 'vlc']
  },
  {
    id: '7zip',
    name: '7-Zip',
    category: 'Apps & Games',
    summary: 'Lightweight file archiver that handles ZIP, 7z, RAR extraction, and more.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: true,
    catch: 'No limits — simple, fast, and free',
    upvotes: 410,
    dateAdded: '2026-01-30',
    url: 'https://www.7-zip.org',
    tags: ['app', 'utility', 'zip', 'archive', 'compression', 'open source', 'windows'],
    useCase: 'Compressing files, extracting archives, saving disk space',
    replaces: 'WinRAR paid license nags and paid archivers',
    limits: [
      'Completely free and open source.',
      'Supports strong compression (7z) and extracts many formats including RAR.',
      'Official GUI is Windows-focused (alternatives exist on other platforms).'
    ],
    tips: [
      'Use 7z format with "Ultra" compression for the smallest archives.',
      'Right-click integration makes extract/compress actions one step.'
    ],
    related: ['vlc', 'libreoffice', 'bitwarden']
  },
  {
    id: 'itchio',
    name: 'itch.io',
    category: 'Apps & Games',
    summary: 'Discover thousands of free indie games, demos, and game jam gems — legally and directly from creators.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: 'Free library varies; some titles are pay-what-you-want',
    upvotes: 295,
    dateAdded: '2026-03-10',
    url: 'https://itch.io/games/free',
    tags: ['games', 'indie', 'free games', 'legal', 'demos', 'game jam', 'apps'],
    useCase: 'Finding legal free indie games, prototypes, and demos',
    replaces: 'Shady download sites with safe, creator-direct free games',
    limits: [
      'Huge catalog of genuinely free games and demos.',
      'Some games are pay-what-you-want (you can choose $0 when allowed).',
      'Quality varies — check ratings and comments.'
    ],
    tips: [
      'Filter by platform, genre, and "Free" to find exactly what you want.',
      'Follow creators and bundles for new legal freebies and game jam hits.'
    ],
    related: ['epic-free-games', 'gog-freebies', 'vlc']
  },
  {
    id: 'epic-free-games',
    name: 'Epic Games Freebies',
    category: 'Apps & Games',
    summary: 'Weekly free PC games you can keep forever — 100% legal giveaways from Epic.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: 'Limited-time weekly claims; requires Epic account',
    upvotes: 460,
    dateAdded: '2026-03-08',
    url: 'https://store.epicgames.com/en-US/free-games',
    tags: ['games', 'free games', 'legal', 'giveaway', 'pc', 'launcher'],
    useCase: 'Claiming legal free PC games every week',
    replaces: 'Paying for games you can legitimately get free',
    limits: [
      'Free games rotate weekly; claim during the window to keep them forever.',
      'Requires a free Epic Games account (no credit card needed to claim freebies).',
      'Games run through the Epic launcher.'
    ],
    tips: [
      "Check every Thursday for new giveaways and claim even if you won't play now.",
      'Enable two-factor authentication for account security.'
    ],
    related: ['itchio', 'gog-freebies', 'steam-free']
  },
  {
    id: 'gog-freebies',
    name: 'GOG Giveaways',
    category: 'Apps & Games',
    summary: 'DRM-free game giveaways and classics from GOG — legal, downloadable, and yours to keep.',
    tierLabel: '100% Free',
    freeForever: true,
    noCC: true,
    openSource: false,
    catch: 'Giveaways are occasional/time-limited; catalog varies',
    upvotes: 210,
    dateAdded: '2026-03-05',
    url: 'https://www.gog.com/partner/free_games',
    tags: ['games', 'free games', 'legal', 'drm-free', 'giveaway', 'pc'],
    useCase: 'Getting legal DRM-free games and classics',
    replaces: 'Risky pirated downloads with safe DRM-free giveaways',
    limits: [
      'Free games appear as limited-time giveaways or permanent freebies.',
      'Requires a free GOG account.',
      'DRM-free installers mean you can back up your games.'
    ],
    tips: [
      'Browse the "Free" section and claim giveaways when they appear.',
      'Download offline installers for long-term backups of DRM-free titles.'
    ],
    related: ['itchio', 'epic-free-games', '7zip']
  }
];

/* ============================================
   CURATED STACKS
   ============================================ */
const STACKS = [
  {
    id: 'stack-fullstack',
    index: '01',
    name: 'The $0 Full-Stack Web App Stack',
    description: 'Ship a real web app with auth, a database, and global hosting — without spending a cent.',
    toolIds: [
      { id: 'vs-code', role: 'Build', note: 'Write and debug your app locally.' },
      { id: 'github', role: 'Source', note: 'Version control and CI on every push.' },
      { id: 'supabase', role: 'Backend', note: 'Postgres, auth, and storage out of the box.' },
      { id: 'vercel', role: 'Deploy', note: 'Ship to the edge with preview URLs.' },
      { id: 'hoppscotch', role: 'Test', note: 'Poke your APIs before your users do.' }
    ]
  },
  {
    id: 'stack-ai-content',
    index: '02',
    name: 'The $0 AI Content & Video Pipeline',
    description: 'Go from idea to finished video with AI-assisted scripting, voice, editing, and recording.',
    toolIds: [
      { id: 'chatgpt', role: 'Script', note: 'Draft scripts, hooks, and outlines fast.' },
      { id: 'elevenlabs', role: 'Voice', note: 'Generate clean narration from text.' },
      { id: 'microsoft-designer', role: 'Visuals', note: 'Create thumbnails and concept images.' },
      { id: 'capcut', role: 'Edit', note: 'Cut, caption, and package for social.' },
      { id: 'obs-studio', role: 'Record', note: 'Capture screen and camera when you need it.' }
    ]
  },
  {
    id: 'stack-student',
    index: '03',
    name: 'The $0 Student Developer Pack',
    description: 'Learn, build, and launch your first real projects with a toolkit that respects your budget.',
    toolIds: [
      { id: 'freecodecamp', role: 'Learn', note: 'Structured curriculum with real projects.' },
      { id: 'github-student-pack', role: 'Perks', note: 'Unlock premium tools while you study.' },
      { id: 'github', role: 'Portfolio', note: 'Show your work and collaborate in public.' },
      { id: 'cloudflare-pages', role: 'Host', note: 'Put your portfolio on the web for free.' },
      { id: 'excalidraw', role: 'Plan', note: 'Sketch ideas and system diagrams.' }
    ]
  }
];

/* ============================================
   STATE
   ============================================ */
const STORAGE_KEYS = {
  saved: 'zerocost_saved',
  upvotes: 'zerocost_upvotes',
  customTools: 'zerocost_custom_tools',
  pending: 'zerocost_pending_submissions',
  moderationLog: 'zerocost_moderation_log',
  adminSession: 'zerocost_admin_session',
  hiddenTools: 'zerocost_hidden_tools',
  featuredTools: 'zerocost_featured_tools',
  toolOverrides: 'zerocost_tool_overrides',
  siteSettings: 'zerocost_site_settings',
  adminCreds: 'zerocost_admin_creds',
  theme: 'zerocost_theme',
  adminToken: 'zerocost_admin_token'
};

const API = {
  enabled: true,
  token: loadJSON('zerocost_admin_token', ''),
  async request(path, options = {}) {
    const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
    if (this.token) headers.Authorization = 'Bearer ' + this.token;
    const res = await fetch(path, { ...options, headers });
    const text = await res.text();
    let data = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = { ok: false, error: text || 'Invalid server response' }; }
    if (!res.ok || (data && data.ok === false)) {
      const err = new Error((data && data.error) || ('Request failed (' + res.status + ')'));
      err.status = res.status;
      err.data = data;
      throw err;
    }
    return data;
  },
  setToken(token) {
    this.token = token || '';
    saveJSON(STORAGE_KEYS.adminToken, this.token);
  }
};

const DEFAULT_ADMIN_CREDENTIALS = { user: 'admin', pass: 'zerocost2026' };
const ADMIN_CREDENTIALS = loadJSON(STORAGE_KEYS.adminCreds, DEFAULT_ADMIN_CREDENTIALS);

const DEFAULT_SITE_SETTINGS = {
  announcement: 'THE FREE INTERNET INDEX',
  spotlightEnabled: true,
  spotlightTitle: 'Free Apps & Games — legal sources only',
  spotlightText: "Find genuinely free, useful apps and legal free-to-play/open-source games. We don’t list pirated software, cracks, or torrent downloads — only safe, legitimate sources."
};

function getPreferredTheme() {
  const saved = loadJSON(STORAGE_KEYS.theme, null);
  if (saved === 'dark' || saved === 'light') return saved;
  return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
}

const state = {
  query: '',
  category: 'all',
  freeForeverOnly: false,
  noCCOnly: false,
  ossOnly: false,
  sort: 'recommended',
  activeView: 'all',
  saved: loadJSON(STORAGE_KEYS.saved, []),
  upvotes: loadJSON(STORAGE_KEYS.upvotes, {}),
  customTools: loadJSON(STORAGE_KEYS.customTools, []),
  pendingSubmissions: loadJSON(STORAGE_KEYS.pending, []),
  moderationLog: loadJSON(STORAGE_KEYS.moderationLog, []),
  hiddenToolIds: loadJSON(STORAGE_KEYS.hiddenTools, []),
  featuredToolIds: loadJSON(STORAGE_KEYS.featuredTools, []),
  toolOverrides: loadJSON(STORAGE_KEYS.toolOverrides, {}),
  siteSettings: { ...DEFAULT_SITE_SETTINGS, ...(loadJSON(STORAGE_KEYS.siteSettings, {}) || {}) },
  isAdmin: loadJSON(STORAGE_KEYS.adminSession, false) === true,
  adminTab: 'queue', // queue | listings | add | activity | settings
  theme: getPreferredTheme(),
  drawerToolId: null,
  confirmAction: null
};

/* ============================================
   PERSISTENCE
   ============================================ */
function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (e) {
    return fallback;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // localStorage may be unavailable; fail silently
  }
}

function persistSaved() { saveJSON(STORAGE_KEYS.saved, state.saved); }
function persistUpvotes() { saveJSON(STORAGE_KEYS.upvotes, state.upvotes); }
function persistCustomTools() { saveJSON(STORAGE_KEYS.customTools, state.customTools); }
function persistPending() { saveJSON(STORAGE_KEYS.pending, state.pendingSubmissions); }
function persistModerationLog() { saveJSON(STORAGE_KEYS.moderationLog, state.moderationLog); }
function persistAdminSession() { saveJSON(STORAGE_KEYS.adminSession, state.isAdmin); }
function persistHiddenTools() { saveJSON(STORAGE_KEYS.hiddenTools, state.hiddenToolIds); }
function persistFeaturedTools() { saveJSON(STORAGE_KEYS.featuredTools, state.featuredToolIds); }
function persistToolOverrides() { saveJSON(STORAGE_KEYS.toolOverrides, state.toolOverrides); }
function persistSiteSettings() { saveJSON(STORAGE_KEYS.siteSettings, state.siteSettings); }
function persistAdminCreds() { saveJSON(STORAGE_KEYS.adminCreds, ADMIN_CREDENTIALS); }
function persistTheme() { saveJSON(STORAGE_KEYS.theme, state.theme); }

function applyTheme(theme, options = {}) {
  const next = theme === 'dark' ? 'dark' : 'light';
  state.theme = next;
  const root = document.documentElement;
  const animate = options.animate && !prefersReducedMotion();
  if (animate) {
    root.classList.add('theme-transition');
    window.setTimeout(() => root.classList.remove('theme-transition'), 320);
  }
  root.setAttribute('data-theme', next);

  const btn = document.getElementById('themeToggleBtn');
  const isDark = next === 'dark';
  const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
  if (btn) {
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
    btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
  }
  const mobileLabel = document.getElementById('mobileThemeLabel');
  if (mobileLabel) mobileLabel.textContent = isDark ? 'Light mode' : 'Dark mode';

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', isDark ? '#121312' : '#F6F5F1');
}

function toggleTheme() {
  const next = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next, { animate: true });
  persistTheme();
  showToast(next === 'dark' ? 'Dark mode on.' : 'Light mode on.');
}

/* ============================================
   MODERATION / AI CHECK
   ============================================ */
function runAICheck(tool) {
  const notes = [];
  const flags = [];
  let score = 100;
  const text = `${tool.name} ${tool.summary} ${tool.catch} ${tool.url} ${(tool.tags||[]).join(' ')}`.toLowerCase();

  // Safety/policy checks (no piracy/cracks/torrents/malware)
  const banned = ['torrent', 'pirate', 'pirated', 'crack', 'cracked', 'keygen', 'warez', 'nulled', 'steamunlocked', 'fitgirl', 'repack'];
  const matched = banned.filter(w => text.includes(w));
  if (matched.length) {
    flags.push('policy');
    score -= 80;
    notes.push(`Blocked keywords detected (${matched.join(', ')}). Piracy/torrent/crack listings are not allowed.`);
  }

  if (!tool.name || tool.name.length < 2) { score -= 20; notes.push('Name is too short.'); }
  if (!tool.summary || tool.summary.length < 12) { score -= 15; notes.push('Summary needs more detail.'); }
  if (!tool.catch) { score -= 10; notes.push('Missing catch/limit info.'); }
  if (!tool.url || !isValidUrl(tool.url)) { score -= 30; notes.push('URL looks invalid.'); }
  if (tool.url && !tool.url.startsWith('https://')) { score -= 10; notes.push('URL should use HTTPS.'); }
  if (!tool.category) { score -= 10; notes.push('Category missing.'); }

  // Basic quality bonus
  if (tool.noCC) { score += 2; notes.push('No-CC claim noted (verify source).'); }
  if (tool.openSource) { score += 2; notes.push('Open-source claim noted (verify license).'); }

  score = Math.max(0, Math.min(100, score));

  let label = 'Looks good';
  let status = 'pass';
  if (flags.includes('policy')) {
    label = 'Blocked by policy';
    status = 'blocked';
  } else if (score < 60) {
    label = 'Needs admin review';
    status = 'review';
  } else if (score < 85) {
    label = 'Minor issues';
    status = 'warn';
  }

  if (notes.length === 0) notes.push('No issues found by automated checks.');
  return { score, label, status, notes, flags, checkedAt: new Date().toISOString() };
}

function getPendingCount() {
  return state.pendingSubmissions.filter(s => s.status === 'pending').length;
}
function getApprovedCount() {
  return state.moderationLog.filter(s => s.action === 'approved').length;
}
function getRejectedCount() {
  return state.moderationLog.filter(s => s.action === 'rejected').length;
}

function updateAdminBadge() {
  const badge = document.getElementById('adminPendingBadge');
  const count = getPendingCount();
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-flex' : 'none';
  }
}

/* ============================================
   DATA HELPERS
   ============================================ */
function applyToolOverrides(tool) {
  const o = state.toolOverrides && state.toolOverrides[tool.id];
  return o ? { ...tool, ...o, id: tool.id } : tool;
}

function getAllTools(includeHidden) {
  // Custom tools first (newest) then built-ins
  const merged = [...state.customTools, ...TOOLS].map(applyToolOverrides);
  if (includeHidden) return merged;
  const hidden = new Set(state.hiddenToolIds || []);
  return merged.filter(t => !hidden.has(t.id));
}

function isFeatured(id) {
  return Array.isArray(state.featuredToolIds) && state.featuredToolIds.includes(id);
}
function isHiddenTool(id) {
  return Array.isArray(state.hiddenToolIds) && state.hiddenToolIds.includes(id);
}

function getToolById(id, includeHidden = false) {
  return getAllTools(includeHidden).find(t => t.id === id) || null;
}

function getUpvoteCount(tool) {
  const extra = Number(state.upvotes[tool.id] || 0);
  return tool.upvotes + extra;
}

function isSaved(id) {
  return state.saved.includes(id);
}

function hasUserUpvoted(id) {
  return Number(state.upvotes[id] || 0) > 0;
}

function getCategoryDotClass(category) {
  const map = {
    'AI & Voice/Image': 'cat-ai',
    'Web & Hosting': 'cat-web',
    'Coding & APIs': 'cat-coding',
    'Design & 3D': 'cat-design',
    'Media & Editing': 'cat-media',
    'Learning & Student Perks': 'cat-learning',
    'Privacy & Utilities': 'cat-privacy',
    'Apps & Games': 'cat-apps'
  };
  return map[category] || 'cat-ai';
}

function getCategoryShort(category) {
  const map = {
    'AI & Voice/Image': 'AI & Media',
    'Web & Hosting': 'Web & Hosting',
    'Coding & APIs': 'Coding & APIs',
    'Design & 3D': 'Design & 3D',
    'Media & Editing': 'Media & Editing',
    'Learning & Student Perks': 'Learning',
    'Privacy & Utilities': 'Privacy',
    'Apps & Games': 'Apps & Games'
  };
  return map[category] || category;
}

function escapeHTML(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function slugify(str) {
  return String(str)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40) || 'tool';
}

function uniqueId(base) {
  let id = slugify(base);
  const exists = (val) => getAllTools().some(t => t.id === val);
  if (!exists(id)) return id;
  let i = 2;
  while (exists(id + '-' + i)) i++;
  return id + '-' + i;
}

function normalizeUrl(url) {
  const trimmed = String(url || '').trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return 'https://' + trimmed;
}

function isValidUrl(url) {
  try {
    const u = new URL(url);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch (e) {
    return false;
  }
}

function getFaviconLetter(name) {
  return (name || '?').trim().charAt(0).toUpperCase();
}

/* ============================================
   FILTERING & SORTING
   ============================================ */
function getFilteredTools() {
  const q = state.query.trim().toLowerCase();
  let tools = getAllTools();

  if (state.category !== 'all') {
    tools = tools.filter(t => t.category === state.category);
  }
  if (state.freeForeverOnly) {
    tools = tools.filter(t => t.freeForever === true);
  }
  if (state.noCCOnly) {
    tools = tools.filter(t => t.noCC === true);
  }
  if (state.ossOnly) {
    tools = tools.filter(t => t.openSource === true);
  }
  if (q) {
    tools = tools.filter(t => {
      const hay = [
        t.name,
        t.summary,
        t.category,
        t.catch,
        t.useCase,
        t.replaces,
        ...(t.tags || []),
        ...(t.limits || []),
        t.tierLabel
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });
  }

  tools.sort((a, b) => {
    switch (state.sort) {
      case 'popular':
        return getUpvoteCount(b) - getUpvoteCount(a) || a.name.localeCompare(b.name);
      case 'name':
        return a.name.localeCompare(b.name);
      case 'newest':
        return new Date(b.dateAdded || '2025-01-01') - new Date(a.dateAdded || '2025-01-01') || a.name.localeCompare(b.name);
      case 'recommended':
      default: {
        // Recommended: a hand-tuned score (upvotes + small boosts)
        const score = (t) => {
          let s = getUpvoteCount(t);
          if (isFeatured(t.id)) s += 1000;
          if (t.freeForever) s += 20;
          if (t.openSource) s += 15;
          if (t.noCC) s += 5;
          return s;
        };
        return score(b) - score(a) || a.name.localeCompare(b.name);
      }
    }
  });

  return tools;
}

function getResultsHint(count, total) {
  const parts = [];
  if (state.category !== 'all') parts.push(state.category);
  if (state.freeForeverOnly) parts.push('100% free forever');
  if (state.noCCOnly) parts.push('no credit card');
  if (state.ossOnly) parts.push('open source');
  if (state.query.trim()) parts.push(`matching "${state.query.trim()}"`);

  if (parts.length === 0) return 'Showing all free tools';
  if (count === 0) return 'No matches for ' + parts.join(' + ');
  return 'Filtered by ' + parts.join(' + ');
}

function hasActiveFilters() {
  return state.category !== 'all' || state.freeForeverOnly || state.noCCOnly || state.ossOnly || state.query.trim().length > 0;
}

/* ============================================
   RENDERING
   ============================================ */
function render() {
  renderToolGrid();
  renderSavedView();
  renderStacks();
  renderCounts();
  renderFilterUI();
}

function renderCounts() {
  const allTools = getAllTools();
  const total = allTools.length;
  const savedCount = state.saved.filter(id => getToolById(id)).length;

  const topbarCount = document.getElementById('topbarCount');
  const statTools = document.getElementById('statTools');
  const statCategories = document.getElementById('statCategories');
  const navCountAll = document.getElementById('navCountAll');
  const navCountStacks = document.getElementById('navCountStacks');
  const navCountSaved = document.getElementById('navCountSaved');
  const savedCountBadge = document.getElementById('savedCountBadge');
  const savedCountLabel = document.getElementById('savedCountLabel');

  if (topbarCount) topbarCount.textContent = total;
  if (statTools) statTools.textContent = total;
  if (statCategories) statCategories.textContent = '8';
  if (navCountAll) navCountAll.textContent = total;
  if (navCountStacks) navCountStacks.textContent = String(STACKS.length);
  if (navCountSaved) navCountSaved.textContent = savedCount;
  if (savedCountLabel) savedCountLabel.textContent = savedCount;
  if (savedCountBadge) {
    savedCountBadge.textContent = savedCount;
    savedCountBadge.classList.toggle('has-items', savedCount > 0);
  }
}

function renderFilterUI() {
  // Category pills
  document.querySelectorAll('.pill[data-category]').forEach(pill => {
    const cat = pill.getAttribute('data-category');
    const isActive = (cat === 'all' && state.category === 'all') || cat === state.category;
    pill.classList.toggle('is-active', isActive);
    pill.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  });

  // Toggles
  const freeForever = document.getElementById('filterFreeForever');
  const noCC = document.getElementById('filterNoCC');
  const oss = document.getElementById('filterOSS');
  if (freeForever) freeForever.checked = state.freeForeverOnly;
  if (noCC) noCC.checked = state.noCCOnly;
  if (oss) oss.checked = state.ossOnly;

  // Sort
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) sortSelect.value = state.sort;

  // Search
  const searchInput = document.getElementById('searchInput');
  if (searchInput && searchInput.value !== state.query) {
    searchInput.value = state.query;
  }
  const searchClear = document.getElementById('searchClear');
  if (searchClear) {
    searchClear.classList.toggle('is-visible', state.query.length > 0);
  }

  // Clear filters button visibility
  const clearFiltersBtn = document.getElementById('clearFiltersBtn');
  if (clearFiltersBtn) {
    clearFiltersBtn.style.visibility = hasActiveFilters() ? 'visible' : 'hidden';
  }

  const spotlight = document.getElementById('appsSpotlight');
  if (spotlight) {
    const show = state.siteSettings.spotlightEnabled !== false &&
      (state.category === 'Apps & Games' || (state.category === 'all' && !state.query.trim()));
    spotlight.classList.toggle('is-visible', show);
  }
}

function renderToolGrid() {
  const grid = document.getElementById('toolGrid');
  const emptyState = document.getElementById('emptyState');
  const resultsCount = document.getElementById('resultsCount');
  const resultsHint = document.getElementById('resultsHint');
  if (!grid) return;

  const tools = getFilteredTools();
  const total = getAllTools().length;

  if (resultsCount) resultsCount.textContent = tools.length;
  if (resultsHint) resultsHint.textContent = getResultsHint(tools.length, total);

  if (tools.length === 0) {
    grid.innerHTML = '';
    grid.style.display = 'none';
    if (emptyState) emptyState.classList.add('is-visible');
    return;
  }

  grid.style.display = '';
  if (emptyState) emptyState.classList.remove('is-visible');

  grid.innerHTML = tools.map((tool, index) => buildToolCardHTML(tool, index)).join('');
}

function buildToolCardHTML(tool, index) {
  const saved = isSaved(tool.id);
  const upvoted = hasUserUpvoted(tool.id);
  const upvoteCount = getUpvoteCount(tool);
  const dotClass = getCategoryDotClass(tool.category);
  const tierClass = tool.tierLabel === '100% Free' ? 'badge-tier-free' : 'badge-tier-freemium';
  const delay = Math.min(index * 18, 180);

  // Badges
  let badgesHTML = `<span class="badge ${tierClass}">${escapeHTML(tool.tierLabel)}</span>`;
  if (tool.noCC) {
    badgesHTML += `<span class="badge badge-cc" title="No credit card required">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>
      <span>No CC</span>
    </span>`;
  }
  if (tool.openSource) {
    badgesHTML += `<span class="badge badge-tier-oss" title="Open source">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
      <span>Open Source</span>
    </span>`;
  }

  return `
    <article class="tool-card card-enter" data-tool-id="${escapeHTML(tool.id)}" tabindex="0" role="button" aria-label="Open details for ${escapeHTML(tool.name)}" style="animation-delay: ${delay}ms">
      <div class="card-top">
        <div class="card-category">
          <span class="card-category-dot ${dotClass}" aria-hidden="true"></span>
          <span>${escapeHTML(getCategoryShort(tool.category))}</span>
        </div>
        <button class="card-bookmark ${saved ? 'is-saved' : ''}" data-action="bookmark" data-id="${escapeHTML(tool.id)}" aria-label="${saved ? 'Remove bookmark' : 'Bookmark'} ${escapeHTML(tool.name)}" aria-pressed="${saved ? 'true' : 'false'}" title="${saved ? 'Saved' : 'Save to vault'}">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
          </svg>
        </button>
      </div>

      <div class="card-body">
        <div class="card-name-row">
          <h3 class="card-name">${escapeHTML(tool.name)}</h3>
          <span class="card-external-icon" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M7 17L17 7M7 7h10v10"/></svg>
          </span>
        </div>
        <p class="card-summary">${escapeHTML(tool.summary)}</p>

        <div class="card-badges">
          ${badgesHTML}
        </div>

        <div class="card-catch">
          <span class="card-catch-label">The catch</span>
          <p class="card-catch-text">${escapeHTML(tool.catch)}</p>
        </div>
      </div>

      <div class="card-footer">
        <button class="card-upvote ${upvoted ? 'is-upvoted' : ''}" data-action="upvote" data-id="${escapeHTML(tool.id)}" aria-label="Upvote ${escapeHTML(tool.name)}" aria-pressed="${upvoted ? 'true' : 'false'}" title="Upvote this tool">
          <span class="upvote-arrow" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19V5M6 11l6-6 6 6"/></svg>
          </span>
          <span class="upvote-count">${upvoteCount}</span>
        </button>
        <a class="card-visit" href="${escapeHTML(tool.url)}" target="_blank" rel="noopener noreferrer" data-action="visit" data-id="${escapeHTML(tool.id)}" aria-label="Visit ${escapeHTML(tool.name)} website">
          <span class="card-visit-line" aria-hidden="true"></span>
          <span>Visit site</span>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10"/></svg>
        </a>
      </div>
    </article>
  `;
}

function renderSavedView() {
  const grid = document.getElementById('savedGrid');
  const empty = document.getElementById('savedEmpty');
  if (!grid) return;

  const savedTools = state.saved.map(id => getToolById(id)).filter(Boolean);

  if (savedTools.length === 0) {
    grid.innerHTML = '';
    grid.style.display = 'none';
    if (empty) empty.classList.add('is-visible');
    return;
  }

  grid.style.display = '';
  if (empty) empty.classList.remove('is-visible');
  grid.innerHTML = savedTools.map((tool, index) => buildToolCardHTML(tool, index)).join('');
}

function renderStacks() {
  const container = document.getElementById('stacksGrid');
  if (!container) return;

  container.innerHTML = STACKS.map(stack => {
    const rows = stack.toolIds.map(item => {
      const tool = getToolById(item.id);
      if (!tool) return '';
      return `
        <div class="stack-tool-row">
          <div class="stack-tool-role">${escapeHTML(item.role)}</div>
          <div class="stack-tool-info">
            <button class="stack-tool-chip" data-action="open-tool" data-id="${escapeHTML(tool.id)}" aria-label="Open ${escapeHTML(tool.name)} details">
              <span>${escapeHTML(tool.name)}</span>
              <svg class="stack-tool-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <span class="stack-tool-note">${escapeHTML(item.note)}</span>
          </div>
        </div>
      `;
    }).join('');

    return `
      <article class="stack-card">
        <div class="stack-top">
          <span class="stack-index">${escapeHTML(stack.index)}</span>
          <span class="stack-total">${stack.toolIds.length} tools</span>
        </div>
        <h3 class="stack-name">${escapeHTML(stack.name)}</h3>
        <p class="stack-desc">${escapeHTML(stack.description)}</p>
        <div class="stack-tools">
          ${rows}
        </div>
        <div class="stack-footer">
          <div class="stack-price">
            <span class="stack-price-amount">$0</span>
            <span class="stack-price-label">total cost</span>
          </div>
          <button class="stack-open-btn" data-action="open-stack-first" data-stack-id="${escapeHTML(stack.id)}">
            <span>Explore stack</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

/* ============================================
   DRAWER
   ============================================ */
function openDrawer(toolId) {
  const tool = getToolById(toolId);
  if (!tool) return;
  state.drawerToolId = toolId;

  const overlay = document.getElementById('drawerOverlay');
  const body = document.getElementById('drawerBody');
  const footer = document.getElementById('drawerFooter');
  const bookmarkBtn = document.getElementById('drawerBookmarkBtn');
  if (!overlay || !body || !footer) return;

  const saved = isSaved(tool.id);
  const dotClass = getCategoryDotClass(tool.category);
  const tierClass = tool.tierLabel === '100% Free' ? 'badge-tier-free' : 'badge-tier-freemium';

  let badgesHTML = `<span class="badge ${tierClass}">${escapeHTML(tool.tierLabel)}</span>`;
  if (tool.noCC) {
    badgesHTML += `<span class="badge badge-cc">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>
      <span>No credit card</span>
    </span>`;
  }
  if (tool.openSource) {
    badgesHTML += `<span class="badge badge-tier-oss">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
      <span>Open Source</span>
    </span>`;
  }
  badgesHTML += `<span class="badge badge-cc"><span>${escapeHTML(tool.catch)}</span></span>`;

  const limits = (tool.limits && tool.limits.length ? tool.limits : [tool.catch]).map(item => `<li>${escapeHTML(item)}</li>`).join('');
  const tips = (tool.tips && tool.tips.length ? tool.tips : ['Explore the free plan first — it usually covers more than you think.']).map((tip, i) => `
    <li class="drawer-tip">
      <span class="drawer-tip-num">0${i + 1}</span>
      <p class="drawer-tip-text">${escapeHTML(tip)}</p>
    </li>
  `).join('');

  const relatedTools = (tool.related || []).map(id => getToolById(id)).filter(Boolean).slice(0, 4);
  const relatedHTML = relatedTools.length > 0
    ? `
      <div class="drawer-section">
        <p class="drawer-section-label">Related in the stack</p>
        <div class="drawer-related">
          ${relatedTools.map(r => `
            <button class="related-chip" data-action="open-tool" data-id="${escapeHTML(r.id)}" aria-label="Open ${escapeHTML(r.name)} details">
              <span>
                <span class="related-chip-name">${escapeHTML(r.name)}</span>
                <span class="related-chip-cat">${escapeHTML(getCategoryShort(r.category))}</span>
              </span>
              <svg class="related-chip-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
          `).join('')}
        </div>
      </div>
    `
    : '';

  body.innerHTML = `
    <div class="drawer-cat-row">
      <span class="drawer-cat">
        <span class="card-category-dot ${dotClass}" aria-hidden="true"></span>
        <span>${escapeHTML(tool.category)}</span>
      </span>
    </div>

    <h2 class="drawer-title" id="drawerTitle">${escapeHTML(tool.name)}</h2>
    <p class="drawer-summary">${escapeHTML(tool.summary)}</p>

    <div class="drawer-badge-row">
      ${badgesHTML}
    </div>

    <div class="drawer-section">
      <p class="drawer-section-label">What it replaces</p>
      <p class="drawer-replaces">${escapeHTML(tool.replaces || 'A paid tool in the same category.')} <span>&mdash; without the price tag.</span></p>
    </div>

    <div class="drawer-section">
      <p class="drawer-section-label">The free deal (exact limits)</p>
      <ul class="drawer-limit-list">
        ${limits}
      </ul>
    </div>

    <div class="drawer-section">
      <p class="drawer-section-label">Pro tips</p>
      <ul class="drawer-tips">
        ${tips}
      </ul>
    </div>

    ${relatedHTML}
  `;

  footer.innerHTML = `
    <div class="drawer-footer-inner">
      <p class="drawer-footer-note">Free tiers can change. Check the official site for the latest details.</p>
      <a class="drawer-visit-btn" href="${escapeHTML(tool.url)}" target="_blank" rel="noopener noreferrer">
        <span>Visit ${escapeHTML(tool.name)}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 17L17 7M7 7h10v10"/></svg>
      </a>
    </div>
  `;

  if (bookmarkBtn) {
    bookmarkBtn.classList.toggle('is-saved', saved);
    bookmarkBtn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    bookmarkBtn.setAttribute('aria-label', (saved ? 'Remove bookmark for ' : 'Bookmark ') + tool.name);
  }

  overlay.classList.add('is-open');
  // trigger visible state for animation
  requestAnimationFrame(() => {
    overlay.classList.add('is-visible');
  });
  document.body.classList.add('modal-open');

  // Focus close button for accessibility
  const closeBtn = document.getElementById('drawerCloseBtn');
  if (closeBtn) closeBtn.focus({ preventScroll: true });
}

function closeDrawer() {
  const overlay = document.getElementById('drawerOverlay');
  if (!overlay) return;
  overlay.classList.remove('is-visible');
  // wait for transition
  setTimeout(() => {
    if (!overlay.classList.contains('is-visible')) {
      overlay.classList.remove('is-open');
      if (!isAnyModalOpen()) document.body.classList.remove('modal-open');
    }
  }, 260);
  state.drawerToolId = null;
}

function isAnyModalOpen() {
  const drawer = document.getElementById('drawerOverlay');
  const submit = document.getElementById('submitOverlay');
  const confirm = document.getElementById('confirmOverlay');
  const adminLogin = document.getElementById('adminLoginOverlay');
  const adminPanel = document.getElementById('adminPanelOverlay');
  return (drawer && drawer.classList.contains('is-open')) ||
         (submit && submit.classList.contains('is-open')) ||
         (confirm && confirm.classList.contains('is-open')) ||
         (adminLogin && adminLogin.classList.contains('is-open')) ||
         (adminPanel && adminPanel.classList.contains('is-open'));
}

/* ============================================
   MODALS
   ============================================ */
function openSubmitModal() {
  const overlay = document.getElementById('submitOverlay');
  if (!overlay) return;
  overlay.classList.add('is-open');
  document.body.classList.add('modal-open');
  clearSubmitErrors();
  const nameInput = document.getElementById('submitName');
  if (nameInput) nameInput.focus({ preventScroll: true });
}

function closeSubmitModal() {
  const overlay = document.getElementById('submitOverlay');
  if (!overlay) return;
  overlay.classList.remove('is-open');
  if (!isAnyModalOpen()) document.body.classList.remove('modal-open');
}

function openConfirmModal({ title, message, okLabel, onConfirm }) {
  const overlay = document.getElementById('confirmOverlay');
  const titleEl = document.getElementById('confirmTitle');
  const msgEl = document.getElementById('confirmMessage');
  const okBtn = document.getElementById('confirmOkBtn');
  if (!overlay) return;

  if (titleEl) titleEl.textContent = title;
  if (msgEl) msgEl.textContent = message;
  if (okBtn) okBtn.textContent = okLabel || 'Confirm';
  state.confirmAction = onConfirm;

  overlay.classList.add('is-open');
  document.body.classList.add('modal-open');
  if (okBtn) okBtn.focus({ preventScroll: true });
}

function closeConfirmModal() {
  const overlay = document.getElementById('confirmOverlay');
  if (!overlay) return;
  overlay.classList.remove('is-open');
  state.confirmAction = null;
  if (!isAnyModalOpen()) document.body.classList.remove('modal-open');
}

/* ============================================
   TOAST
   ============================================ */
function showToast(message, tone) {
  const wrap = document.getElementById('toastWrap');
  if (!wrap) return;
  const el = document.createElement('div');
  el.className = 'toast';
  const iconClass = tone === 'coral' ? 'coral' : '';
  const icon = tone === 'coral'
    ? '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>'
    : '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>';
  el.innerHTML = `
    <span class="toast-icon ${iconClass}" aria-hidden="true">${icon}</span>
    <div class="toast-message">${message}</div>
  `;
  wrap.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 2800);
}

/* ============================================
   ACTIONS
   ============================================ */
function toggleSaved(toolId) {
  const tool = getToolById(toolId);
  if (!tool) return;
  const idx = state.saved.indexOf(toolId);
  if (idx >= 0) {
    state.saved.splice(idx, 1);
    persistSaved();
    renderCounts();
    syncBookmarkButtons(toolId, false);
    if (state.activeView === 'saved') renderSavedView();
    showToast(`<strong>${escapeHTML(tool.name)}</strong> removed from your vault.`);
  } else {
    state.saved.push(toolId);
    persistSaved();
    renderCounts();
    syncBookmarkButtons(toolId, true);
    if (state.activeView === 'saved') renderSavedView();
    showToast(`<strong>${escapeHTML(tool.name)}</strong> saved to your vault.`);
  }
}

function syncBookmarkButtons(toolId, saved) {
  // Update all bookmark buttons for this tool (grid, saved grid, drawer)
  document.querySelectorAll(`.card-bookmark[data-id="${CSS.escape(toolId)}"]`).forEach(btn => {
    btn.classList.toggle('is-saved', saved);
    btn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    const tool = getToolById(toolId);
    const name = tool ? tool.name : 'this tool';
    btn.setAttribute('aria-label', (saved ? 'Remove bookmark for ' : 'Bookmark ') + name);
    btn.setAttribute('title', saved ? 'Saved' : 'Save to vault');
  });

  const drawerBtn = document.getElementById('drawerBookmarkBtn');
  if (drawerBtn && state.drawerToolId === toolId) {
    drawerBtn.classList.toggle('is-saved', saved);
    drawerBtn.setAttribute('aria-pressed', saved ? 'true' : 'false');
    const tool = getToolById(toolId);
    const name = tool ? tool.name : 'this tool';
    drawerBtn.setAttribute('aria-label', (saved ? 'Remove bookmark for ' : 'Bookmark ') + name);
  }
}

function toggleUpvote(toolId) {
  const tool = getToolById(toolId);
  if (!tool) return;
  const current = Number(state.upvotes[toolId] || 0);
  if (current > 0) {
    // Allow undo: remove the user's upvote
    delete state.upvotes[toolId];
    persistUpvotes();
    syncUpvoteButtons(toolId, false);
  } else {
    state.upvotes[toolId] = 1;
    persistUpvotes();
    syncUpvoteButtons(toolId, true);
  }
}

function syncUpvoteButtons(toolId, upvoted) {
  const tool = getToolById(toolId);
  if (!tool) return;
  const count = getUpvoteCount(tool);
  document.querySelectorAll(`.card-upvote[data-id="${CSS.escape(toolId)}"]`).forEach(btn => {
    btn.classList.toggle('is-upvoted', upvoted);
    btn.setAttribute('aria-pressed', upvoted ? 'true' : 'false');
    const countEl = btn.querySelector('.upvote-count');
    if (countEl) countEl.textContent = count;
  });
}

function clearFilters() {
  state.query = '';
  state.category = 'all';
  state.freeForeverOnly = false;
  state.noCCOnly = false;
  state.ossOnly = false;
  render();
}

function switchView(view, options) {
  const opts = options || {};
  state.activeView = view;

  // Update nav tabs
  document.querySelectorAll('.nav-tab[data-nav]').forEach(tab => {
    const isActive = tab.getAttribute('data-nav') === view;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
    tab.setAttribute('tabindex', isActive ? '0' : '-1');
  });

  // Update views
  document.querySelectorAll('.view').forEach(v => {
    v.classList.toggle('is-active', v.id === `view-${view}`);
  });

  // Update header saved button visual state (subtle)
  const savedNavBtn = document.getElementById('savedNavBtn');
  if (savedNavBtn) {
    savedNavBtn.classList.toggle('is-active', view === 'saved');
  }

  // Re-render relevant view
  if (view === 'all') renderToolGrid();
  if (view === 'saved') renderSavedView();
  if (view === 'stacks') renderStacks();
  renderCounts();

  // Close mobile nav
  closeMobileNav();

  // Scroll to top of content (but not on initial load)
  if (!opts.silent) {
    const nav = document.querySelector('.main-nav');
    if (nav) {
      const top = nav.getBoundingClientRect().top + window.scrollY - 8;
      window.scrollTo({ top: Math.max(0, top), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    }
  }
}

function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function closeMobileNav() {
  const mobileNav = document.getElementById('mobileNav');
  const btn = document.getElementById('mobileMenuBtn');
  if (mobileNav) mobileNav.classList.remove('is-open');
  if (btn) {
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-label', 'Open menu');
  }
}

function toggleMobileNav() {
  const mobileNav = document.getElementById('mobileNav');
  const btn = document.getElementById('mobileMenuBtn');
  if (!mobileNav) return;
  const isOpen = mobileNav.classList.toggle('is-open');
  if (btn) {
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    btn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  }
}

/* ============================================
   SUBMIT FORM
   ============================================ */
function clearSubmitErrors() {
  document.querySelectorAll('.field-error').forEach(el => {
    el.textContent = '';
    el.classList.remove('is-visible');
  });
  document.querySelectorAll('.field-input.has-error').forEach(el => {
    el.classList.remove('has-error');
  });
}

function showFieldError(id, message) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = message;
    el.classList.add('is-visible');
  }
}

function markFieldInvalid(inputId, invalid) {
  const input = document.getElementById(inputId);
  if (input) input.classList.toggle('has-error', invalid);
}

async function handleSubmit(e) {
  e.preventDefault();
  clearSubmitErrors();

  const name = document.getElementById('submitName').value.trim();
  const urlRaw = document.getElementById('submitUrl').value.trim();
  const summary = document.getElementById('submitSummary').value.trim();
  const category = document.getElementById('submitCategory').value;
  const tierLabel = document.getElementById('submitTier').value;
  const catchText = document.getElementById('submitCatch').value.trim();
  const noCC = document.getElementById('submitNoCC').checked;
  const openSource = document.getElementById('submitOSS').checked;

  let ok = true;

  if (!name) { showFieldError('err-name', 'Please enter the tool name.'); markFieldInvalid('submitName', true); ok = false; }
  else if (name.length < 2) { showFieldError('err-name', 'Name is a bit too short.'); markFieldInvalid('submitName', true); ok = false; }

  const normalizedUrl = normalizeUrl(urlRaw);
  if (!urlRaw) { showFieldError('err-url', 'Please enter the website URL.'); markFieldInvalid('submitUrl', true); ok = false; }
  else if (!isValidUrl(normalizedUrl)) { showFieldError('err-url', 'Please enter a valid URL (like https://example.com).'); markFieldInvalid('submitUrl', true); ok = false; }

  if (!summary) { showFieldError('err-summary', 'Please add a one-line summary.'); markFieldInvalid('submitSummary', true); ok = false; }
  else if (summary.length < 12) { showFieldError('err-summary', 'Give it a bit more detail (at least 12 characters).'); markFieldInvalid('submitSummary', true); ok = false; }

  if (!category) { showFieldError('err-category', 'Pick a category.'); markFieldInvalid('submitCategory', true); ok = false; }
  if (!tierLabel) { showFieldError('err-tier', 'Pick a free tier type.'); markFieldInvalid('submitTier', true); ok = false; }
  if (!catchText) { showFieldError('err-catch', 'Be honest — what\'s the catch or limit?'); markFieldInvalid('submitCatch', true); ok = false; }

  if (!ok) return;

  const payload = { name, url: normalizedUrl, summary, category, tierLabel, catch: catchText, noCC, openSource };

  // Try real backend first
  try {
    const res = await API.request('/api/submissions', { method: 'POST', body: JSON.stringify(payload) });
    document.getElementById('submitForm').reset();
    clearSubmitErrors();
    closeSubmitModal();
    if (res && res.submission && res.submission.aiCheck && res.submission.aiCheck.status === 'blocked') {
      showToast(`<strong>${escapeHTML(name)}</strong> was flagged by safety checks and held for admin review.`, 'coral');
    } else {
      showToast(`<strong>${escapeHTML(name)}</strong> submitted for review. It will be published after admin approval.`);
    }
    // refresh admin view if logged in
    if (state.isAdmin && API.token) { syncAdminData().then(() => { renderAdminPanel(); updateAdminBadge(); }); }
    return;
  } catch (err) {
    // Fall back to local demo mode if backend is unavailable
    if (err && err.status && err.status !== 503) {
      showToast(escapeHTML(err.message || 'Could not submit right now.'), 'coral');
      return;
    }
  }

  const tool = {
    id: uniqueId(name),
    name: name,
    category: category,
    summary: summary,
    tierLabel: tierLabel,
    freeForever: tierLabel === '100% Free',
    noCC: noCC,
    openSource: openSource,
    catch: catchText,
    upvotes: 0,
    dateAdded: new Date().toISOString().slice(0, 10),
    url: normalizedUrl,
    tags: [category.toLowerCase(), tierLabel.toLowerCase(), 'community', name.toLowerCase()],
    useCase: summary,
    replaces: 'A paid alternative in the same space',
    limits: [catchText, tierLabel === '100% Free' ? 'No paid plan required for core use.' : 'Free plan available; paid upgrades may exist.'],
    tips: [
      'Test the free plan on a real task before committing your workflow to it.',
      'Check the official pricing page for the latest limits — free tiers evolve.'
    ],
    related: getRelatedSuggestions(category)
  };

  const aiCheck = runAICheck(tool);
  const submission = {
    id: 'sub_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
    status: 'pending',
    submittedAt: new Date().toISOString(),
    tool: tool,
    aiCheck: aiCheck
  };

  state.pendingSubmissions.unshift(submission);
  persistPending();
  updateAdminBadge();
  renderAdminPanel();

  document.getElementById('submitForm').reset();
  clearSubmitErrors();
  closeSubmitModal();

  if (aiCheck.status === 'blocked') {
    showToast(`<strong>${escapeHTML(tool.name)}</strong> was flagged by AI safety checks and held for admin review.`, 'coral');
  } else {
    showToast(`<strong>${escapeHTML(tool.name)}</strong> submitted for review. An admin/AI check will approve it before publishing.`);
  }
}

function getRelatedSuggestions(category) {
  const sameCategory = getAllTools().filter(t => t.category === category).slice(0, 3);
  return sameCategory.map(t => t.id);
}

/* ============================================
   BACKEND SYNC
   ============================================ */
async function syncPublicData() {
  try {
    const data = await API.request('/api/data', { method: 'GET' });
    if (data && data.ok) {
      if (Array.isArray(data.customTools)) state.customTools = data.customTools;
      if (Array.isArray(data.hiddenToolIds)) state.hiddenToolIds = data.hiddenToolIds;
      if (Array.isArray(data.featuredToolIds)) state.featuredToolIds = data.featuredToolIds;
      if (data.toolOverrides && typeof data.toolOverrides === 'object') state.toolOverrides = data.toolOverrides;
      if (data.siteSettings && typeof data.siteSettings === 'object') state.siteSettings = { ...state.siteSettings, ...data.siteSettings };
      persistCustomTools(); persistHiddenTools(); persistFeaturedTools(); persistToolOverrides(); persistSiteSettings();
      return true;
    }
  } catch (e) {
    // No backend available — keep local data.
  }
  return false;
}

async function syncAdminData() {
  if (!API.token) return false;
  try {
    const data = await API.request('/api/admin?action=state', { method: 'GET' });
    if (data && data.ok) {
      state.customTools = Array.isArray(data.customTools) ? data.customTools : state.customTools;
      state.pendingSubmissions = Array.isArray(data.pendingSubmissions) ? data.pendingSubmissions : state.pendingSubmissions;
      state.moderationLog = Array.isArray(data.moderationLog) ? data.moderationLog : state.moderationLog;
      state.hiddenToolIds = Array.isArray(data.hiddenToolIds) ? data.hiddenToolIds : state.hiddenToolIds;
      state.featuredToolIds = Array.isArray(data.featuredToolIds) ? data.featuredToolIds : state.featuredToolIds;
      state.toolOverrides = data.toolOverrides || state.toolOverrides;
      state.siteSettings = data.siteSettings ? { ...state.siteSettings, ...data.siteSettings } : state.siteSettings;
      persistCustomTools(); persistPending(); persistModerationLog(); persistHiddenTools(); persistFeaturedTools(); persistToolOverrides(); persistSiteSettings();
      return true;
    }
  } catch (e) {
    if (e.status === 401) { API.setToken(''); state.isAdmin = false; persistAdminSession(); }
  }
  return false;
}

async function adminApi(action, body = {}) {
  if (!API.token) return { ok: false, local: true };
  const res = await API.request('/api/admin?action=' + encodeURIComponent(action), {
    method: 'POST',
    body: JSON.stringify(body)
  });
  await syncAdminData();
  renderAdminPanel();
  render();
  return res;
}

/* ============================================
   ADMIN
   ============================================ */
function openAdminLogin() {
  const overlay = document.getElementById('adminLoginOverlay');
  if (!overlay) return;
  overlay.classList.add('is-open');
  document.body.classList.add('modal-open');
  const err = document.getElementById('err-admin-login');
  if (err) { err.textContent = ''; err.classList.remove('is-visible'); }
  const u = document.getElementById('adminUser');
  if (u) u.focus({ preventScroll: true });
}

function closeAdminLogin() {
  const overlay = document.getElementById('adminLoginOverlay');
  if (!overlay) return;
  overlay.classList.remove('is-open');
  if (!isAnyModalOpen()) document.body.classList.remove('modal-open');
}

async function openAdminPanel() {
  renderAdminPanel();
  const overlay = document.getElementById('adminPanelOverlay');
  if (!overlay) return;
  overlay.classList.add('is-open');
  document.body.classList.add('modal-open');
  if (API.token) {
    await syncAdminData();
    renderAdminPanel();
    updateAdminBadge();
  }
}

function closeAdminPanel() {
  const overlay = document.getElementById('adminPanelOverlay');
  if (!overlay) return;
  overlay.classList.remove('is-open');
  if (!isAnyModalOpen()) document.body.classList.remove('modal-open');
}

async function handleAdminLogin(e) {
  e.preventDefault();
  const user = (document.getElementById('adminUser').value || '').trim();
  const pass = (document.getElementById('adminPass').value || '').trim();
  const err = document.getElementById('err-admin-login');

  // Try real backend auth first
  try {
    const res = await API.request('/api/admin?action=login', { method: 'POST', body: JSON.stringify({ username: user, password: pass }) });
    if (res && res.ok && res.token) {
      API.setToken(res.token);
      state.isAdmin = true;
      persistAdminSession();
      if (err) { err.textContent = ''; err.classList.remove('is-visible'); }
      closeAdminLogin();
      await syncAdminData();
      openAdminPanel();
      showToast('<strong>Admin mode</strong> enabled (server).');
      return;
    }
  } catch (apiErr) {
    // If server explicitly rejected creds, show error
    if (apiErr && apiErr.status === 401) {
      if (err) { err.textContent = 'Incorrect username or password.'; err.classList.add('is-visible'); }
      return;
    }
    // Otherwise fall through to local demo auth
  }

  if (user === ADMIN_CREDENTIALS.user && pass === ADMIN_CREDENTIALS.pass) {
    state.isAdmin = true;
    persistAdminSession();
    if (err) { err.textContent = ''; err.classList.remove('is-visible'); }
    closeAdminLogin();
    openAdminPanel();
    showToast('<strong>Admin mode</strong> enabled (local demo).');
  } else {
    if (err) { err.textContent = 'Incorrect username or password.'; err.classList.add('is-visible'); }
  }
}

function adminLogout() {
  state.isAdmin = false;
  API.setToken('');
  persistAdminSession();
  closeAdminPanel();
  showToast('Signed out of admin mode.');
}

function setAdminTab(tab) {
  state.adminTab = tab;
  document.querySelectorAll('.admin-tab[data-admin-tab]').forEach(btn => {
    const active = btn.getAttribute('data-admin-tab') === tab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  renderAdminPanel();
}

function adminLog(action, name) {
  state.moderationLog.unshift({ action, name, at: new Date().toISOString() });
  persistModerationLog();
  updateAdminBadge();
}

function renderAdminPanel() {
  const body = document.getElementById('adminPanelBody');
  if (!body) return;

  setAdminTabUI();

  if (state.adminTab === 'queue') body.innerHTML = renderAdminQueue();
  else if (state.adminTab === 'listings') body.innerHTML = renderAdminListings();
  else if (state.adminTab === 'activity') body.innerHTML = renderAdminActivity();
  else body.innerHTML = renderAdminSettings();

  updateAdminBadge();
  updateAdminStatsInline();
}

function setAdminTabUI() {
  document.querySelectorAll('.admin-tab[data-admin-tab]').forEach(btn => {
    const active = btn.getAttribute('data-admin-tab') === state.adminTab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', active ? 'true' : 'false');
  });
  const qCount = document.getElementById('adminTabQueueCount');
  if (qCount) qCount.textContent = String(getPendingCount());
}

function updateAdminStatsInline() {
  const q = document.getElementById('adminTabQueueCount');
  if (q) q.textContent = String(getPendingCount());
  const pending = document.getElementById('adminPendingCount');
  if (pending) pending.textContent = String(getPendingCount());
}

function renderAdminQueue() {
  const pending = state.pendingSubmissions.filter(s => s.status === 'pending');
  if (pending.length === 0) {
    return `
      <div class="admin-empty" style="display:block;">
        <div class="empty-icon" aria-hidden="true" style="width:64px;height:64px;margin-bottom:14px;">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12l2 2 4-5"/><circle cx="12" cy="12" r="9"/></svg>
        </div>
        <h3 class="empty-title" style="font-size:20px;">No pending submissions</h3>
        <p class="empty-text" style="margin-bottom:0;">When users submit a tool, it appears here for AI check and admin review.</p>
      </div>
    `;
  }

  return `
    <div class="admin-stats">
      <div class="admin-stat"><span class="admin-stat-num">${pending.length}</span><span class="admin-stat-label">Pending</span></div>
      <div class="admin-stat"><span class="admin-stat-num">${getApprovedCount()}</span><span class="admin-stat-label">Approved</span></div>
      <div class="admin-stat"><span class="admin-stat-num">${getRejectedCount()}</span><span class="admin-stat-label">Rejected</span></div>
    </div>
    <div class="admin-queue">
      ${pending.map(renderReviewCard).join('')}
    </div>
  `;
}

function renderReviewCard(sub) {
  const t = sub.tool;
  const ai = sub.aiCheck || runAICheck(t);
  const statusClass = ai.status === 'blocked' ? 'ai-blocked' : (ai.status === 'review' ? 'ai-review' : (ai.status === 'warn' ? 'ai-warn' : 'ai-pass'));
  const notes = (ai.notes || []).map(n => `<li>${escapeHTML(n)}</li>`).join('');
  const blocked = ai.status === 'blocked';
  return `
    <div class="review-card">
      <div class="review-card-top">
        <div>
          <div class="review-card-meta">
            <span class="review-chip">${escapeHTML(t.category)}</span>
            <span class="review-chip subtle">${escapeHTML(t.tierLabel)}</span>
            <span class="review-chip subtle">${new Date(sub.submittedAt).toLocaleDateString()}</span>
          </div>
          <h3 class="review-card-title">${escapeHTML(t.name)}</h3>
          <p class="review-card-summary">${escapeHTML(t.summary)}</p>
          <p class="review-card-url"><span class="review-label">URL:</span> <a href="${escapeHTML(t.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t.url)}</a></p>
          <p class="review-card-url"><span class="review-label">Catch:</span> ${escapeHTML(t.catch)}</p>
        </div>
        <div class="ai-check ${statusClass}">
          <div class="ai-check-head"><span class="ai-check-dot" aria-hidden="true"></span><span class="ai-check-title">AI check</span></div>
          <p class="ai-check-label">${escapeHTML(ai.label)}</p>
          <p class="ai-check-score">Score: ${ai.score}/100</p>
        </div>
      </div>
      <div class="ai-notes">
        <p class="review-label" style="margin-bottom:6px;">AI notes</p>
        <ul class="ai-notes-list">${notes}</ul>
      </div>
      <div class="review-actions">
        <button class="btn-ghost" data-admin-action="edit-sub" data-sub-id="${escapeHTML(sub.id)}">Edit</button>
        <button class="btn-ghost-danger" data-admin-action="reject" data-sub-id="${escapeHTML(sub.id)}">Reject</button>
        <button class="btn-primary" data-admin-action="approve" data-sub-id="${escapeHTML(sub.id)}" ${blocked ? 'disabled' : ''}>${blocked ? 'Blocked' : 'Approve & publish'}</button>
      </div>
    </div>
  `;
}

function renderAdminListings() {
  const all = getAllTools(true);
  return `
    <div class="admin-listings-head">
      <div>
        <p class="admin-section-title">All listings <span class="admin-count-pill">${all.length}</span></p>
        <p class="admin-section-sub">Edit, feature, hide, or delete any tool. Hidden tools disappear from the public index but stay here.</p>
      </div>
      <div class="admin-listings-tools">
        <input type="search" id="adminListingSearch" class="field-input admin-search-input" placeholder="Filter listings...">
        <button class="btn-ghost" data-admin-action="export">Export</button>
        <button class="btn-ghost" data-admin-action="import">Import</button>
      </div>
    </div>
    <div class="admin-listing-list" id="adminListingList">
      ${all.map(renderListingRow).join('')}
    </div>
  `;
}

function renderListingRow(t) {
  const featured = isFeatured(t.id);
  const hidden = isHiddenTool(t.id);
  return `
    <div class="admin-listing-row ${hidden ? 'is-hidden' : ''}" data-listing-id="${escapeHTML(t.id)}" data-listing-search="${escapeHTML((t.name + ' ' + t.category).toLowerCase())}">
      <div class="admin-listing-main">
        <div class="admin-listing-name-row">
          <span class="admin-listing-name">${escapeHTML(t.name)}</span>
          ${featured ? '<span class="admin-flag feature">Featured</span>' : ''}
          ${hidden ? '<span class="admin-flag hidden">Hidden</span>' : ''}
          <span class="admin-flag">${escapeHTML(t.tierLabel)}</span>
        </div>
        <p class="admin-listing-meta">${escapeHTML(t.category)} · ${escapeHTML(t.catch || '')}</p>
      </div>
      <div class="admin-listing-actions">
        <button class="admin-mini-btn" data-admin-action="feature" data-tool-id="${escapeHTML(t.id)}" title="${featured ? 'Unfeature' : 'Feature'}">${featured ? 'Unfeature' : 'Feature'}</button>
        <button class="admin-mini-btn" data-admin-action="hide" data-tool-id="${escapeHTML(t.id)}" title="${hidden ? 'Show' : 'Hide'}">${hidden ? 'Show' : 'Hide'}</button>
        <button class="admin-mini-btn" data-admin-action="edit-tool" data-tool-id="${escapeHTML(t.id)}">Edit</button>
        <button class="admin-mini-btn danger" data-admin-action="delete-tool" data-tool-id="${escapeHTML(t.id)}">Delete</button>
      </div>
    </div>
  `;
}

function renderAdminActivity() {
  const log = state.moderationLog.slice(0, 30);
  if (log.length === 0) {
    return `
      <div class="admin-empty" style="display:block;">
        <h3 class="empty-title" style="font-size:20px;">No activity yet</h3>
        <p class="empty-text" style="margin-bottom:0;">Approvals, rejections, edits, and deletions will appear here.</p>
      </div>
    `;
  }
  return `
    <div class="admin-activity">
      ${log.map(item => `
        <div class="admin-activity-row">
          <span class="admin-activity-dot ${item.action === 'rejected' || item.action === 'deleted' ? 'bad' : 'good'}" aria-hidden="true"></span>
          <div class="admin-activity-main">
            <p class="admin-activity-text"><strong>${escapeHTML(item.name || 'Tool')}</strong> — ${escapeHTML(item.action)}</p>
            <p class="admin-activity-time">${new Date(item.at).toLocaleString()}</p>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderAdminSettings() {
  const s = state.siteSettings;
  return `
    <div class="admin-settings">
      <div class="admin-settings-section">
        <p class="admin-section-title">Site settings</p>
        <div class="field">
          <label class="field-label" for="adminAnnouncement">Top bar label</label>
          <input type="text" id="adminAnnouncement" class="field-input" value="${escapeHTML(s.announcement || '')}">
        </div>
        <label class="check-pill" style="margin-bottom:12px;">
          <input type="checkbox" id="adminSpotlightEnabled" ${s.spotlightEnabled ? 'checked' : ''}>
          <span class="check-pill-ui"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg></span>
          <span class="check-pill-text">Show the Apps & Games spotlight banner</span>
        </label>
        <div class="field">
          <label class="field-label" for="adminSpotlightTitle">Spotlight title</label>
          <input type="text" id="adminSpotlightTitle" class="field-input" value="${escapeHTML(s.spotlightTitle || '')}">
        </div>
        <div class="field">
          <label class="field-label" for="adminSpotlightText">Spotlight text</label>
          <input type="text" id="adminSpotlightText" class="field-input" value="${escapeHTML(s.spotlightText || '')}">
        </div>
        <div class="admin-settings-actions">
          <button class="btn-primary" data-admin-action="save-settings">Save settings</button>
        </div>
      </div>

      <div class="admin-settings-section">
        <p class="admin-section-title">Admin password</p>
        <div class="form-grid">
          <div class="field">
            <label class="field-label" for="adminNewUser">Username</label>
            <input type="text" id="adminNewUser" class="field-input" value="${escapeHTML(ADMIN_CREDENTIALS.user)}">
          </div>
          <div class="field">
            <label class="field-label" for="adminNewPass">New password</label>
            <input type="password" id="adminNewPass" class="field-input" placeholder="Leave blank to keep current">
          </div>
        </div>
        <div class="admin-settings-actions">
          <button class="btn-ghost" data-admin-action="save-creds">Update credentials</button>
        </div>
      </div>

      <div class="admin-settings-section admin-danger-zone">
        <p class="admin-section-title">Data</p>
        <p class="admin-section-sub" style="margin-bottom:14px;">Export a JSON backup, import one, or reset local admin data.</p>
        <div class="admin-settings-actions">
          <button class="btn-ghost" data-admin-action="export">Export data</button>
          <button class="btn-ghost" data-admin-action="import">Import data</button>
          <button class="btn-danger" data-admin-action="reset-local">Reset local data</button>
        </div>
      </div>
    </div>
  `;
}

function openAdminAddTool(mode, toolId) {
  const editing = mode === 'edit' && toolId;
  const tool = editing ? getToolById(toolId, true) : null;

  showAdminForm({
    title: editing ? 'Edit listing' : 'Add a tool',
    submitLabel: editing ? 'Save changes' : 'Publish tool',
    values: tool || {},
    onSubmit: async (values) => {
      const built = { ...values };
      if (API.token) {
        try {
          if (editing) await adminApi('edit-tool', { id: toolId, tool: built });
          else await adminApi('add-tool', { tool: built });
          closeAdminForm();
          showToast(editing ? `<strong>${escapeHTML(built.name || toolId)}</strong> updated.` : `<strong>${escapeHTML(built.name)}</strong> published to the index.`);
          return;
        } catch (e) {
          showToast(escapeHTML(e.message || 'Save failed.'), 'coral');
          return;
        }
      }
      if (editing) {
        if (state.customTools.some(t => t.id === toolId)) {
          const idx = state.customTools.findIndex(t => t.id === toolId);
          state.customTools[idx] = { ...state.customTools[idx], ...built };
          persistCustomTools();
        } else {
          state.toolOverrides[toolId] = { ...(state.toolOverrides[toolId] || {}), ...built };
          persistToolOverrides();
        }
        adminLog('edited', built.name || toolId);
        showToast(`<strong>${escapeHTML(built.name || toolId)}</strong> updated.`);
      } else {
        const newTool = {
          id: uniqueId(built.name),
          upvotes: 0,
          dateAdded: new Date().toISOString().slice(0, 10),
          tags: [built.category.toLowerCase(), built.tierLabel.toLowerCase(), 'community', built.name.toLowerCase()],
          useCase: built.summary,
          replaces: 'A paid alternative in the same space',
          limits: [built.catch],
          tips: ['Explore the free plan first — it usually covers more than you think.'],
          related: getRelatedSuggestions(built.category)
        };
        state.customTools.unshift({ ...built, ...newTool, name: built.name, summary: built.summary, catch: built.catch, category: built.category, tierLabel: built.tierLabel, url: built.url });
        persistCustomTools();
        adminLog('published', built.name);
        showToast(`<strong>${escapeHTML(built.name)}</strong> published to the index.`);
      }
      closeAdminForm();
      renderAdminPanel();
      render();
    }
  });
}

function openAdminEditSubmission(subId) {
  const sub = state.pendingSubmissions.find(x => x.id === subId);
  if (!sub) return;
  showAdminForm({
    title: 'Edit submission',
    submitLabel: 'Save & keep pending',
    values: sub.tool,
    onSubmit: async (values) => {
      if (API.token) {
        try {
          await adminApi('edit-submission', { id: subId, tool: values });
          closeAdminForm();
          showToast('Submission updated and re-checked by AI.');
          return;
        } catch (e) {
          showToast(escapeHTML(e.message || 'Update failed.'), 'coral');
          return;
        }
      }
      sub.tool = { ...sub.tool, ...values };
      sub.aiCheck = runAICheck(sub.tool);
      persistPending();
      closeAdminForm();
      renderAdminPanel();
      showToast('Submission updated and re-checked by AI.');
    }
  });
}

function showAdminForm({ title, submitLabel, values, onSubmit }) {
  const overlay = document.getElementById('adminFormOverlay');
  const panel = document.getElementById('adminFormBody');
  const titleEl = document.getElementById('adminFormTitle');
  if (!overlay || !panel || !titleEl) return;

  titleEl.textContent = title;
  panel.innerHTML = `
    <form id="adminForm" novalidate>
      <div class="form-grid">
        <div class="field">
          <label class="field-label" for="afName">Name</label>
          <input type="text" id="afName" class="field-input" value="${escapeHTML(values.name || '')}" required>
        </div>
        <div class="field">
          <label class="field-label" for="afUrl">URL</label>
          <input type="url" id="afUrl" class="field-input" value="${escapeHTML(values.url || '')}" required>
        </div>
      </div>
      <div class="field">
        <label class="field-label" for="afSummary">Summary</label>
        <input type="text" id="afSummary" class="field-input" value="${escapeHTML(values.summary || '')}" required>
      </div>
      <div class="form-grid">
        <div class="field">
          <label class="field-label" for="afCategory">Category</label>
          <div class="select-shell select-shell-full">
            <select id="afCategory" class="field-input field-select">
              ${['AI & Voice/Image','Web & Hosting','Coding & APIs','Design & 3D','Media & Editing','Learning & Student Perks','Privacy & Utilities','Apps & Games'].map(c => `<option value="${c}" ${values.category === c ? 'selected' : ''}>${c}</option>`).join('')}
            </select>
            <svg class="select-caret" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9l6 6 6-6"/></svg>
          </div>
        </div>
        <div class="field">
          <label class="field-label" for="afTier">Tier</label>
          <div class="select-shell select-shell-full">
            <select id="afTier" class="field-input field-select">
              ${['100% Free','Free Tier','Freemium'].map(t => `<option value="${t}" ${values.tierLabel === t ? 'selected' : ''}>${t}</option>`).join('')}
            </select>
            <svg class="select-caret" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9l6 6 6-6"/></svg>
          </div>
        </div>
      </div>
      <div class="field">
        <label class="field-label" for="afCatch">Catch / limit</label>
        <input type="text" id="afCatch" class="field-input" value="${escapeHTML(values.catch || '')}" required>
      </div>
      <div class="check-row" style="margin-bottom:16px;">
        <label class="check-pill"><input type="checkbox" id="afNoCC" ${values.noCC ? 'checked' : ''}><span class="check-pill-ui"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg></span><span class="check-pill-text">No credit card</span></label>
        <label class="check-pill"><input type="checkbox" id="afOSS" ${values.openSource ? 'checked' : ''}><span class="check-pill-ui"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg></span><span class="check-pill-text">Open source</span></label>
      </div>
      <div class="form-footer">
        <p class="form-footer-note"><span>Changes are saved locally for this demo.</span></p>
        <div class="form-footer-actions">
          <button type="button" class="btn-ghost" id="adminFormCancelBtn">Cancel</button>
          <button type="submit" class="btn-primary">${escapeHTML(submitLabel)}</button>
        </div>
      </div>
    </form>
  `;

  overlay.classList.add('is-open');
  document.body.classList.add('modal-open');
  const form = document.getElementById('adminForm');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const values = {
      name: document.getElementById('afName').value.trim(),
      url: normalizeUrl(document.getElementById('afUrl').value.trim()),
      summary: document.getElementById('afSummary').value.trim(),
      category: document.getElementById('afCategory').value,
      tierLabel: document.getElementById('afTier').value,
      catch: document.getElementById('afCatch').value.trim(),
      noCC: document.getElementById('afNoCC').checked,
      openSource: document.getElementById('afOSS').checked,
      freeForever: document.getElementById('afTier').value === '100% Free'
    };
    if (!values.name || !values.url || !isValidUrl(values.url) || !values.summary || !values.catch) {
      showToast('Please fill in name, URL, summary, and catch.', 'coral');
      return;
    }
    await onSubmit(values);
  });
  document.getElementById('adminFormCancelBtn').addEventListener('click', closeAdminForm);
}

function closeAdminForm() {
  const overlay = document.getElementById('adminFormOverlay');
  if (!overlay) return;
  overlay.classList.remove('is-open');
  if (!isAnyModalOpen()) document.body.classList.remove('modal-open');
}

async function approveSubmission(subId) {
  const sub = state.pendingSubmissions.find(s => s.id === subId);
  if (!sub || sub.status !== 'pending') return;
  const ai = sub.aiCheck || runAICheck(sub.tool);
  if (ai.status === 'blocked') {
    showToast('This submission is blocked by policy and cannot be published.', 'coral');
    return;
  }
  if (API.token) {
    try {
      await adminApi('approve', { id: subId });
      showToast(`<strong>${escapeHTML(sub.tool.name)}</strong> approved and published.`);
      return;
    } catch (e) {
      showToast(escapeHTML(e.message || 'Approve failed.'), 'coral');
      return;
    }
  }
  sub.status = 'approved';
  sub.reviewedAt = new Date().toISOString();
  adminLog('approved', sub.tool.name);
  state.customTools.unshift({ ...sub.tool, dateAdded: new Date().toISOString().slice(0,10) });
  persistCustomTools();
  persistPending();
  renderAdminPanel();
  render();
  showToast(`<strong>${escapeHTML(sub.tool.name)}</strong> approved and published.`);
}

async function rejectSubmission(subId) {
  const sub = state.pendingSubmissions.find(s => s.id === subId);
  if (!sub || sub.status !== 'pending') return;
  if (API.token) {
    try {
      await adminApi('reject', { id: subId });
      showToast(`<strong>${escapeHTML(sub.tool.name)}</strong> was rejected.`, 'coral');
      return;
    } catch (e) {
      showToast(escapeHTML(e.message || 'Reject failed.'), 'coral');
      return;
    }
  }
  sub.status = 'rejected';
  sub.reviewedAt = new Date().toISOString();
  adminLog('rejected', sub.tool.name);
  persistPending();
  renderAdminPanel();
  showToast(`<strong>${escapeHTML(sub.tool.name)}</strong> was rejected.`, 'coral');
}

function deleteTool(toolId) {
  const tool = getToolById(toolId, true);
  if (!tool) return;
  openConfirmModal({
    title: `Delete "${tool.name}"?`,
    message: 'This removes it from the public index. Custom tools are deleted permanently; built-in tools are hidden.',
    okLabel: 'Delete listing',
    onConfirm: async () => {
      if (API.token) {
        try { await adminApi('delete-tool', { id: toolId }); showToast(`<strong>${escapeHTML(tool.name)}</strong> removed from the index.`, 'coral'); return; }
        catch (e) { showToast(escapeHTML(e.message || 'Delete failed.'), 'coral'); return; }
      }
      const customIdx = state.customTools.findIndex(t => t.id === toolId);
      if (customIdx >= 0) {
        state.customTools.splice(customIdx, 1);
        persistCustomTools();
      } else {
        if (!state.hiddenToolIds.includes(toolId)) state.hiddenToolIds.push(toolId);
        persistHiddenTools();
      }
      adminLog('deleted', tool.name);
      renderAdminPanel();
      render();
      showToast(`<strong>${escapeHTML(tool.name)}</strong> removed from the index.`, 'coral');
    }
  });
}

async function toggleHiddenTool(toolId) {
  const tool = getToolById(toolId, true);
  if (!tool) return;
  if (API.token) {
    try { await adminApi('toggle-hidden', { id: toolId }); return; } catch (e) { showToast(escapeHTML(e.message||'Failed.'),'coral'); return; }
  }
  if (isHiddenTool(toolId)) {
    state.hiddenToolIds = state.hiddenToolIds.filter(id => id !== toolId);
    adminLog('shown', tool.name);
    showToast(`<strong>${escapeHTML(tool.name)}</strong> is visible again.`);
  } else {
    state.hiddenToolIds.push(toolId);
    adminLog('hidden', tool.name);
    showToast(`<strong>${escapeHTML(tool.name)}</strong> hidden from the public index.`);
  }
  persistHiddenTools();
  renderAdminPanel();
  render();
}

async function toggleFeaturedTool(toolId) {
  const tool = getToolById(toolId, true);
  if (!tool) return;
  if (API.token) {
    try { await adminApi('toggle-featured', { id: toolId }); return; } catch (e) { showToast(escapeHTML(e.message||'Failed.'),'coral'); return; }
  }
  if (isFeatured(toolId)) {
    state.featuredToolIds = state.featuredToolIds.filter(id => id !== toolId);
    adminLog('unfeatured', tool.name);
    showToast(`<strong>${escapeHTML(tool.name)}</strong> unfeatured.`);
  } else {
    state.featuredToolIds.push(toolId);
    adminLog('featured', tool.name);
    showToast(`<strong>${escapeHTML(tool.name)}</strong> featured.`);
  }
  persistFeaturedTools();
  renderAdminPanel();
  render();
}

async function saveAdminSettings() {
  const announcement = document.getElementById('adminAnnouncement');
  const spotlightEnabled = document.getElementById('adminSpotlightEnabled');
  const spotlightTitle = document.getElementById('adminSpotlightTitle');
  const spotlightText = document.getElementById('adminSpotlightText');
  const next = {
    ...state.siteSettings,
    announcement: announcement ? announcement.value.trim() : state.siteSettings.announcement,
    spotlightEnabled: spotlightEnabled ? spotlightEnabled.checked : state.siteSettings.spotlightEnabled,
    spotlightTitle: spotlightTitle ? spotlightTitle.value.trim() : state.siteSettings.spotlightTitle,
    spotlightText: spotlightText ? spotlightText.value.trim() : state.siteSettings.spotlightText
  };
  if (API.token) {
    try { await adminApi('settings', { settings: next }); applySiteSettings(); showToast('Site settings saved.'); return; }
    catch (e) { showToast(escapeHTML(e.message||'Save failed.'),'coral'); return; }
  }
  state.siteSettings = next;
  persistSiteSettings();
  applySiteSettings();
  adminLog('settings updated', 'Site settings');
  render();
  showToast('Site settings saved.');
}

function saveAdminCreds() {
  const user = document.getElementById('adminNewUser');
  const pass = document.getElementById('adminNewPass');
  if (user && user.value.trim()) ADMIN_CREDENTIALS.user = user.value.trim();
  if (pass && pass.value.trim()) ADMIN_CREDENTIALS.pass = pass.value.trim();
  persistAdminCreds();
  if (pass) pass.value = '';
  adminLog('credentials updated', 'Admin account');
  renderAdminPanel();
  showToast('Admin credentials updated locally.');
}

function exportAdminData() {
  const data = {
    exportedAt: new Date().toISOString(),
    customTools: state.customTools,
    pendingSubmissions: state.pendingSubmissions,
    moderationLog: state.moderationLog,
    hiddenToolIds: state.hiddenToolIds,
    featuredToolIds: state.featuredToolIds,
    toolOverrides: state.toolOverrides,
    siteSettings: state.siteSettings
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'zerocost-admin-export.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast('Exported a JSON backup.');
}

function importAdminData() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'application/json,.json';
  input.onchange = () => {
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || '{}'));
        if (Array.isArray(data.customTools)) state.customTools = data.customTools;
        if (Array.isArray(data.pendingSubmissions)) state.pendingSubmissions = data.pendingSubmissions;
        if (Array.isArray(data.moderationLog)) state.moderationLog = data.moderationLog;
        if (Array.isArray(data.hiddenToolIds)) state.hiddenToolIds = data.hiddenToolIds;
        if (Array.isArray(data.featuredToolIds)) state.featuredToolIds = data.featuredToolIds;
        if (data.toolOverrides && typeof data.toolOverrides === 'object') state.toolOverrides = data.toolOverrides;
        if (data.siteSettings && typeof data.siteSettings === 'object') state.siteSettings = { ...state.siteSettings, ...data.siteSettings };
        if (API.token) {
          adminApi('import', { data }).then(() => { applySiteSettings(); showToast('Imported admin data to server.'); }).catch((e) => showToast(escapeHTML(e.message||'Import failed.'), 'coral'));
          return;
        }
        persistCustomTools(); persistPending(); persistModerationLog(); persistHiddenTools(); persistFeaturedTools(); persistToolOverrides(); persistSiteSettings();
        adminLog('data imported', 'JSON backup');
        applySiteSettings();
        renderAdminPanel();
        render();
        showToast('Imported admin data from JSON.');
      } catch (err) {
        showToast('That file is not valid ZeroCost JSON.', 'coral');
      }
    };
    reader.readAsText(file);
  };
  input.click();
}

function resetLocalData() {
  openConfirmModal({
    title: 'Reset local admin data?',
    message: 'This clears pending submissions, listings, activity, settings, and hidden/featured flags stored in this browser. Built-in tools remain.',
    okLabel: 'Reset data',
    onConfirm: async () => {
      if (API.token) {
        try { await adminApi('reset', {}); applySiteSettings(); showToast('Server data reset.'); return; }
        catch (e) { showToast(escapeHTML(e.message||'Reset failed.'),'coral'); return; }
      }
      state.customTools = [];
      state.pendingSubmissions = [];
      state.moderationLog = [];
      state.hiddenToolIds = [];
      state.featuredToolIds = [];
      state.toolOverrides = {};
      state.siteSettings = { ...DEFAULT_SITE_SETTINGS };
      persistCustomTools(); persistPending(); persistModerationLog(); persistHiddenTools(); persistFeaturedTools(); persistToolOverrides(); persistSiteSettings();
      applySiteSettings();
      renderAdminPanel();
      render();
      showToast('Local admin data reset.');
    }
  });
}

function applySiteSettings() {
  const label = document.querySelector('.topbar-label');
  if (label && state.siteSettings.announcement) label.textContent = state.siteSettings.announcement;
  const title = document.querySelector('.spotlight-title');
  const text = document.querySelector('.spotlight-text');
  if (title && state.siteSettings.spotlightTitle) title.textContent = state.siteSettings.spotlightTitle;
  if (text && state.siteSettings.spotlightText) text.textContent = state.siteSettings.spotlightText;
}

/* ============================================
   EVENT WIRING
   ============================================ */
function bindEvents() {
  // Theme
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
  const mobileThemeBtn = document.getElementById('mobileThemeBtn');
  if (mobileThemeBtn) mobileThemeBtn.addEventListener('click', () => { toggleTheme(); closeMobileNav(); });

  // Search
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      state.query = e.target.value;
      renderToolGrid();
      renderFilterUI();
    });

    // Escape clears search
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && searchInput.value) {
        state.query = '';
        searchInput.value = '';
        renderToolGrid();
        renderFilterUI();
      }
    });
  }

  const searchClear = document.getElementById('searchClear');
  if (searchClear) {
    searchClear.addEventListener('click', () => {
      state.query = '';
      const input = document.getElementById('searchInput');
      if (input) {
        input.value = '';
        input.focus();
      }
      renderToolGrid();
      renderFilterUI();
    });
  }

  // Category pills
  document.querySelectorAll('.pill[data-category]').forEach(pill => {
    pill.addEventListener('click', () => {
      state.category = pill.getAttribute('data-category') || 'all';
      renderToolGrid();
      renderFilterUI();
    });
  });

  // Toggles
  const freeForever = document.getElementById('filterFreeForever');
  const noCC = document.getElementById('filterNoCC');
  const oss = document.getElementById('filterOSS');
  if (freeForever) freeForever.addEventListener('change', (e) => { state.freeForeverOnly = e.target.checked; renderToolGrid(); renderFilterUI(); });
  if (noCC) noCC.addEventListener('change', (e) => { state.noCCOnly = e.target.checked; renderToolGrid(); renderFilterUI(); });
  if (oss) oss.addEventListener('change', (e) => { state.ossOnly = e.target.checked; renderToolGrid(); renderFilterUI(); });

  // Sort
  const sortSelect = document.getElementById('sortSelect');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderToolGrid();
    });
  }

  // Clear filters
  const clearFiltersBtn = document.getElementById('clearFiltersBtn');
  if (clearFiltersBtn) clearFiltersBtn.addEventListener('click', clearFilters);
  const emptyClearBtn = document.getElementById('emptyClearBtn');
  if (emptyClearBtn) emptyClearBtn.addEventListener('click', clearFilters);

  // Delegation for tool grid + saved grid + stacks + drawer
  document.addEventListener('click', (e) => {
    const target = e.target;

    // Bookmark button
    const bookmarkBtn = target.closest('[data-action="bookmark"]');
    if (bookmarkBtn) {
      e.preventDefault();
      e.stopPropagation();
      const id = bookmarkBtn.getAttribute('data-id');
      if (id) {
        toggleSaved(id);
        bookmarkBtn.classList.remove('bookmark-pop');
        // force reflow to restart animation
        void bookmarkBtn.offsetWidth;
        bookmarkBtn.classList.add('bookmark-pop');
      }
      return;
    }

    // Upvote button
    const upvoteBtn = target.closest('[data-action="upvote"]');
    if (upvoteBtn) {
      e.preventDefault();
      e.stopPropagation();
      const id = upvoteBtn.getAttribute('data-id');
      if (id) {
        toggleUpvote(id);
        upvoteBtn.classList.remove('upvote-pop');
        void upvoteBtn.offsetWidth;
        upvoteBtn.classList.add('upvote-pop');
      }
      return;
    }

    // Visit link (let it work naturally, but don't open drawer)
    const visitLink = target.closest('[data-action="visit"]');
    if (visitLink) {
      e.stopPropagation();
      return; // allow default link behavior
    }

    // Open tool from related/stack chips
    const openToolBtn = target.closest('[data-action="open-tool"]');
    if (openToolBtn) {
      e.preventDefault();
      e.stopPropagation();
      const id = openToolBtn.getAttribute('data-id');
      if (id) openDrawer(id);
      return;
    }

    // Open stack (first tool)
    const stackOpenBtn = target.closest('[data-action="open-stack-first"]');
    if (stackOpenBtn) {
      e.preventDefault();
      const stackId = stackOpenBtn.getAttribute('data-stack-id');
      const stack = STACKS.find(s => s.id === stackId);
      if (stack && stack.toolIds.length > 0) {
        openDrawer(stack.toolIds[0].id);
      }
      return;
    }

    // Card click -> open drawer
    const card = target.closest('.tool-card[data-tool-id]');
    if (card) {
      const id = card.getAttribute('data-tool-id');
      if (id) openDrawer(id);
      return;
    }
  });

  // Keyboard activation for cards
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.tool-card[data-tool-id]');
    if (card && e.target === card) {
      e.preventDefault();
      const id = card.getAttribute('data-tool-id');
      if (id) openDrawer(id);
    }
  });

  // Drawer controls
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);

  const drawerOverlay = document.getElementById('drawerOverlay');
  if (drawerOverlay) {
    drawerOverlay.addEventListener('click', (e) => {
      if (e.target === drawerOverlay) closeDrawer();
    });
  }

  const drawerBookmarkBtn = document.getElementById('drawerBookmarkBtn');
  if (drawerBookmarkBtn) {
    drawerBookmarkBtn.addEventListener('click', () => {
      if (state.drawerToolId) {
        toggleSaved(state.drawerToolId);
        drawerBookmarkBtn.classList.remove('bookmark-pop');
        void drawerBookmarkBtn.offsetWidth;
        drawerBookmarkBtn.classList.add('bookmark-pop');
      }
    });
  }

  // Nav tabs
  document.querySelectorAll('[data-nav]').forEach(el => {
    el.addEventListener('click', (e) => {
      const nav = el.getAttribute('data-nav');
      if (!nav) return;
      // If it's a link-style anchor
      if (el.tagName === 'A') e.preventDefault();
      switchView(nav);
    });
  });

  // Mobile menu
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', toggleMobileNav);

  const mobileSubmitBtn = document.getElementById('mobileSubmitBtn');
  if (mobileSubmitBtn) {
    mobileSubmitBtn.addEventListener('click', () => {
      closeMobileNav();
      openSubmitModal();
    });
  }
  const mobileAdminBtn = document.getElementById('mobileAdminBtn');
  if (mobileAdminBtn) {
    mobileAdminBtn.addEventListener('click', () => {
      closeMobileNav();
      if (state.isAdmin) openAdminPanel();
      else openAdminLogin();
    });
  }

  // Submit modal
  const openSubmitBtn = document.getElementById('openSubmitBtn');
  if (openSubmitBtn) openSubmitBtn.addEventListener('click', openSubmitModal);

  // Admin
  const adminOpenBtn = document.getElementById('adminOpenBtn');
  if (adminOpenBtn) {
    adminOpenBtn.addEventListener('click', () => {
      if (state.isAdmin) openAdminPanel();
      else openAdminLogin();
    });
  }
  const adminLoginCloseBtn = document.getElementById('adminLoginCloseBtn');
  if (adminLoginCloseBtn) adminLoginCloseBtn.addEventListener('click', closeAdminLogin);
  const adminLoginCancelBtn = document.getElementById('adminLoginCancelBtn');
  if (adminLoginCancelBtn) adminLoginCancelBtn.addEventListener('click', closeAdminLogin);
  const adminLoginOverlay = document.getElementById('adminLoginOverlay');
  if (adminLoginOverlay) adminLoginOverlay.addEventListener('click', (e) => { if (e.target === adminLoginOverlay) closeAdminLogin(); });
  const adminLoginForm = document.getElementById('adminLoginForm');
  if (adminLoginForm) adminLoginForm.addEventListener('submit', handleAdminLogin);

  const adminPanelCloseBtn = document.getElementById('adminPanelCloseBtn');
  if (adminPanelCloseBtn) adminPanelCloseBtn.addEventListener('click', closeAdminPanel);
  const adminPanelOverlay = document.getElementById('adminPanelOverlay');
  if (adminPanelOverlay) adminPanelOverlay.addEventListener('click', (e) => { if (e.target === adminPanelOverlay) closeAdminPanel(); });
  const adminLogoutBtn = document.getElementById('adminLogoutBtn');
  if (adminLogoutBtn) adminLogoutBtn.addEventListener('click', adminLogout);

  // Admin tabs
  document.querySelectorAll('.admin-tab[data-admin-tab]').forEach(tab => {
    tab.addEventListener('click', () => setAdminTab(tab.getAttribute('data-admin-tab')));
  });

  // Admin add-tool
  const adminAddToolBtn = document.getElementById('adminAddToolBtn');
  if (adminAddToolBtn) adminAddToolBtn.addEventListener('click', () => openAdminAddTool('add'));

  // Admin tool form modal
  const adminFormCloseBtn = document.getElementById('adminFormCloseBtn');
  if (adminFormCloseBtn) adminFormCloseBtn.addEventListener('click', closeAdminForm);
  const adminFormOverlay = document.getElementById('adminFormOverlay');
  if (adminFormOverlay) adminFormOverlay.addEventListener('click', (e) => { if (e.target === adminFormOverlay) closeAdminForm(); });

  // Admin actions (delegation) — covers every button rendered by the admin panel
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-admin-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-admin-action');
    const subId = btn.getAttribute('data-sub-id');
    const toolId = btn.getAttribute('data-tool-id');
    switch (action) {
      case 'approve': approveSubmission(subId); break;
      case 'reject': rejectSubmission(subId); break;
      case 'edit-sub': openAdminEditSubmission(subId); break;
      case 'feature': toggleFeaturedTool(toolId); break;
      case 'hide': toggleHiddenTool(toolId); break;
      case 'edit-tool': openAdminAddTool('edit', toolId); break;
      case 'delete-tool': deleteTool(toolId); break;
      case 'save-settings': saveAdminSettings(); break;
      case 'save-creds': saveAdminCreds(); break;
      case 'export': exportAdminData(); break;
      case 'import': importAdminData(); break;
      case 'reset-local': resetLocalData(); break;
      default: break;
    }
  });

  // Admin listing filter
  document.addEventListener('input', (e) => {
    if (!e.target || e.target.id !== 'adminListingSearch') return;
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll('[data-listing-search]').forEach(row => {
      const hay = row.getAttribute('data-listing-search') || '';
      row.style.display = !q || hay.includes(q) ? '' : 'none';
    });
  });

  // Spotlight category jump
  const spotlightAppsBtn = document.getElementById('spotlightAppsBtn');
  if (spotlightAppsBtn) {
    spotlightAppsBtn.addEventListener('click', () => {
      state.category = 'Apps & Games';
      state.query = '';
      state.freeForeverOnly = false;
      state.noCCOnly = false;
      state.ossOnly = false;
      switchView('all');
      render();
      const grid = document.getElementById('toolGrid');
      if (grid) grid.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    });
  }

  const footerSubmitBtn = document.getElementById('footerSubmitBtn');
  if (footerSubmitBtn) footerSubmitBtn.addEventListener('click', openSubmitModal);

  const submitCloseBtn = document.getElementById('submitCloseBtn');
  if (submitCloseBtn) submitCloseBtn.addEventListener('click', closeSubmitModal);

  const submitCancelBtn = document.getElementById('submitCancelBtn');
  if (submitCancelBtn) submitCancelBtn.addEventListener('click', closeSubmitModal);

  const submitOverlay = document.getElementById('submitOverlay');
  if (submitOverlay) {
    submitOverlay.addEventListener('click', (e) => {
      if (e.target === submitOverlay) closeSubmitModal();
    });
  }

  const submitForm = document.getElementById('submitForm');
  if (submitForm) submitForm.addEventListener('submit', handleSubmit);

  // Confirm modal
  const confirmCancelBtn = document.getElementById('confirmCancelBtn');
  if (confirmCancelBtn) confirmCancelBtn.addEventListener('click', closeConfirmModal);

  const confirmOverlay = document.getElementById('confirmOverlay');
  if (confirmOverlay) {
    confirmOverlay.addEventListener('click', (e) => {
      if (e.target === confirmOverlay) closeConfirmModal();
    });
  }

  const confirmOkBtn = document.getElementById('confirmOkBtn');
  if (confirmOkBtn) {
    confirmOkBtn.addEventListener('click', async () => {
      const action = state.confirmAction;
      closeConfirmModal();
      if (typeof action === 'function') {
        await action();
      }
    });
  }

  // Clear saved
  const clearSavedBtn = document.getElementById('clearSavedBtn');
  if (clearSavedBtn) {
    clearSavedBtn.addEventListener('click', () => {
      if (state.saved.length === 0) {
        showToast('Your vault is already empty.', 'coral');
        return;
      }
      openConfirmModal({
        title: 'Clear saved tools?',
        message: 'This will remove all bookmarks from your local vault. The tools themselves will still be in the index.',
        okLabel: 'Clear saved',
        onConfirm: () => {
          state.saved = [];
          persistSaved();
          renderCounts();
          renderSavedView();
          renderToolGrid(); // update bookmark states in main grid
          showToast('Your saved vault was cleared.');
        }
      });
    });
  }

  // Saved browse button
  const savedBrowseBtn = document.getElementById('savedBrowseBtn');
  if (savedBrowseBtn) {
    savedBrowseBtn.addEventListener('click', () => switchView('all'));
  }

  // Footer top
  const footerTopBtn = document.getElementById('footerTopBtn');
  if (footerTopBtn) {
    footerTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    });
  }

  // Global keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      // Close in priority order
      const confirmOverlayEl = document.getElementById('confirmOverlay');
      const adminFormEl = document.getElementById('adminFormOverlay');
      const adminPanelEl = document.getElementById('adminPanelOverlay');
      const adminLoginEl = document.getElementById('adminLoginOverlay');
      const submitOverlayEl = document.getElementById('submitOverlay');
      const drawerOverlayEl = document.getElementById('drawerOverlay');
      if (confirmOverlayEl && confirmOverlayEl.classList.contains('is-open')) { closeConfirmModal(); return; }
      if (adminFormEl && adminFormEl.classList.contains('is-open')) { closeAdminForm(); return; }
      if (adminPanelEl && adminPanelEl.classList.contains('is-open')) { closeAdminPanel(); return; }
      if (adminLoginEl && adminLoginEl.classList.contains('is-open')) { closeAdminLogin(); return; }
      if (submitOverlayEl && submitOverlayEl.classList.contains('is-open')) { closeSubmitModal(); return; }
      if (drawerOverlayEl && drawerOverlayEl.classList.contains('is-open')) { closeDrawer(); return; }
      closeMobileNav();
    }

    // "/" focuses search when not typing in an input
    if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (document.activeElement && document.activeElement.isContentEditable)) {
        return;
      }
      e.preventDefault();
      switchView('all', { silent: true });
      const input = document.getElementById('searchInput');
      if (input) {
        input.focus();
        input.select();
      }
    }
  });
}

/* ============================================
   INIT
   ============================================ */
function init() {
  // Sanitize saved IDs (remove any that no longer exist in built-ins? keep them anyway; they might be custom)
  // But filter out obvious garbage
  state.saved = Array.isArray(state.saved) ? state.saved.filter(id => typeof id === 'string') : [];
  state.upvotes = (state.upvotes && typeof state.upvotes === 'object') ? state.upvotes : {};
  state.customTools = Array.isArray(state.customTools) ? state.customTools.filter(t => t && t.id && t.name) : [];
  state.pendingSubmissions = Array.isArray(state.pendingSubmissions) ? state.pendingSubmissions.filter(s => s && s.id && s.tool) : [];
  state.moderationLog = Array.isArray(state.moderationLog) ? state.moderationLog : [];

  bindEvents();
  applyTheme(state.theme);
  applySiteSettings();
  render();
  updateAdminBadge();
  renderAdminPanel();

  // Set initial nav state
  switchView('all', { silent: true });

  // Sync from real backend (if configured)
  syncPublicData().then((ok) => {
    if (ok) { applySiteSettings(); render(); }
  });
  if (state.isAdmin && API.token) {
    syncAdminData().then((ok) => { if (ok) { applySiteSettings(); render(); renderAdminPanel(); updateAdminBadge(); } });
  } else if (state.isAdmin && !API.token) {
    // legacy local admin session without token; keep local but try to refresh public data
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
