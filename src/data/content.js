export const FEATURES = [
  {
    id: 'ai',
    badge: 'Dual AI Engine',
    accent: 'emerald',
    title: 'Local Ollama & Cloud API Key',
    desc: 'Switch effortlessly between offline local Ollama models and Cloud AI providers (OpenAI, Gemini, Groq, OpenRouter, DeepSeek) with automatic key detection and strict validation.',
    points: ['Async multi-model picker for local Ollama', 'Single-field API key with auto-detection', 'Blocks invalid or placeholder API keys'],
  },
  {
    id: 'agents',
    badge: 'Automation',
    accent: 'amber',
    title: '24h Auto-Agent & Sub-Agents',
    desc: 'Assign dedicated roles, tasks, and target files/folders to custom sub-agents. Chain drafts between agents or run them automatically on your schedule.',
    points: ['Run manually or schedule 1 min – 24h / Forever', 'Pass Draft to Next Agent workflow', 'Sub-agents show in chat only when Start Auto is ON'],
  },
  {
    id: 'docs',
    badge: 'Developer Helper',
    accent: 'violet',
    title: 'Project Coding, Docs & Reports',
    desc: 'Alisha reads your active window or a provided folder location to summarize projects, inspect code structure, and generate clean Markdown documentation and reports.',
    points: ['Auto-detects active app/project behind Alisha', 'Creates structured Markdown reports', 'Fast context-aware code explanations'],
  },
  {
    id: 'usb',
    badge: 'Device Tools',
    accent: 'cyan',
    title: 'USB Data & Phone Reader',
    desc: 'Quickly scan connected USB drives and MTP devices from a single click in the header bar, browse detected items, and organize exports safely.',
    points: ['Instant USB storage & MTP scan', 'Live status progress bar in header', 'Safe, user-triggered file export'],
  },
  {
    id: 'cache',
    badge: 'Maintenance',
    accent: 'rose',
    title: 'Storage & Auto-Clear Cleaner',
    desc: 'Keep Alisha lightweight over time. Monitor folder and cache size right inside Settings and clear logs or temp files manually or automatically.',
    points: ['One-click Clear Cache & Logs', 'Auto-clear Off / Every 1 week / Every 1 month', 'Keeps settings.json, agents & contacts safe'],
  },
  {
    id: 'security',
    badge: 'Security',
    accent: 'emerald',
    title: 'Download Safety Guard (Antivirus)',
    desc: 'Monitors your Downloads folder automatically using Windows Defender and catches disguised double-extension files (e.g. .pdf.exe) before you open them.',
    points: ['Auto-scans new downloads in real time', 'Instant alert for viruses, trojans & malware', 'One-click delete option right from Alisha'],
  },
  {
    id: 'hologram',
    badge: 'Customization',
    accent: 'violet',
    title: 'Custom Name, Hologram & Stickers',
    desc: 'Make the assistant truly yours — rename Alisha anywhere in the app, add up to 3 custom hologram photos with AI background removal, and stamp draggable colored emoji stickers.',
    points: ['System-wide custom assistant name', 'Up to 3 hologram photos with optional AI rembg', 'Drag-to-position & colorable emoji/sticker studio'],
  },
  {
    id: 'ui',
    badge: 'Experience',
    accent: 'slate',
    title: 'Responsive Dark-Glass UI',
    desc: 'Designed to stay out of your way while remaining fast and readable — responsive header (Settings always visible), resizable chat panel, dark-safe hover buttons, and live theming.',
    points: ['Custom border, opacity, corner radius & font size', 'Hide / Show toggle for the Sub-Agent bar', 'Always-on-top & floating hologram mode'],
  },
]

export const STEPS = [
  {
    num: '01',
    title: 'Extract & Launch Alisha.exe',
    text: 'Unzip Alisha-Desktop.zip on any Windows 10/11 PC and double-click Alisha.exe — no app store or publishing required.',
  },
  {
    num: '02',
    title: 'Choose Local or Cloud AI',
    text: 'Open Settings (gear icon) and pick an installed Ollama model offline, or paste a valid API key from OpenAI, Gemini, Groq, OpenRouter, or DeepSeek.',
  },
  {
    num: '03',
    title: 'Chat, Automate & Customize',
    text: 'Use Chat for instant help, Docs for project summaries, USB Data for device scans, or Agent to schedule automated background tasks.',
  },
]

export const FAQS = [
  {
    q: 'Do I need to publish Alisha to share it with other users?',
    a: 'No. Simply share Alisha-Desktop.zip (via Telegram, Google Drive, USB, or GitHub Releases). The user extracts the zip and double-clicks Alisha.exe to run it on Windows 10/11.',
  },
  {
    q: 'Windows says "Windows protected your PC" when opening Alisha.exe',
    a: 'That SmartScreen prompt appears because the executable is unsigned. Click "More info", then click "Run anyway" to launch Alisha normally.',
  },
  {
    q: 'How do I switch between multiple local Ollama models?',
    a: 'Open Settings -> AI Model & Provider -> Local (Ollama). Alisha asynchronously detects all installed models from http://127.0.0.1:11434/api/tags. Pick your model from the dropdown (or click Refresh) and press Save AI Settings.',
  },
  {
    q: 'Why does Alisha block my Cloud API key?',
    a: 'Strict validation prevents empty, spaced, placeholder (test/fake/demo/123456), or unrecognized keys from breaking your chat. Paste a real key starting with sk- (OpenAI/DeepSeek), sk-or- (OpenRouter), AIza (Gemini), or gsk_ (Groq).',
  },
  {
    q: 'Why do new sub-agents not show in the main chat dropdown?',
    a: 'By design, newly added sub-agents only appear in the Chat screen Sub-Agent dropdown when Start Auto is turned ON. Click Start Auto in the Agent page to activate them in chat.',
  },
  {
    q: 'How do I keep Alisha small and fast over time?',
    a: 'Open Settings -> Storage & Cache Cleaner. You can click Clear Cache & Logs anytime or set Auto-clear to Every 1 week or Every 1 month. Your settings.json, agents, and contacts are always preserved.',
  },
  {
    q: 'Can I rename Alisha and customize the hologram photos?',
    a: 'Yes. Open Settings -> Assistant Name to rename Alisha system-wide (header, chat greeting, dropdown, and tooltips). In Hologram Pictures, add up to 3 custom photos that cycle automatically — tap any thumbnail to open the Sticker & Emoji Studio, drag stickers anywhere independently per photo, pick a color, and stamp them onto the image. Removing or replacing a custom photo only deletes custom PNG copies and never touches the default assets.',
  },
  {
    q: 'Do I need Python for hologram background removal?',
    a: 'No. Alisha works out of the box with a built-in background remover — no Python needed. For studio-grade AI cutout quality (u2net), run setup-bg-ai.bat inside the Alisha folder once to set up the optional local rembg environment automatically.',
  },
  {
    q: 'How does the Download Safety Guard protect me?',
    a: 'Alisha watches your Downloads folder in real time using Windows Defender (MpCmdRun.exe) and flags suspicious double-extension files (like invoice.pdf.exe). If a threat, trojan, or malware is detected, Alisha alerts you immediately with a one-click Delete button.',
  },
]

export const SUPPORT_TOPICS = [
  { label: 'How to install?', key: 'install' },
  { label: 'Local vs API Key?', key: 'ai' },
  { label: 'Custom name & hologram', key: 'hologram' },
  { label: 'BG remove (rembg)', key: 'background' },
  { label: 'Download Guard / AV', key: 'defender' },
  { label: 'SmartScreen warning', key: 'smartscreen' },
  { label: 'Sub-Agent setup', key: 'agent' },
  { label: 'Clear cache / size', key: 'cache' },
  { label: 'Rebuild Alisha.exe', key: 'exe' },
]

export function getSupportReply(raw) {
  const q = raw.toLowerCase()
  if (q.includes('defender') || q.includes('malware') || q.includes('trojan') || q.includes('guard') || q.includes('security') || q.includes('antivirus') || q.includes('virus')) {
    return 'Download Safety Guard monitors your Downloads folder automatically using Windows Defender (MpCmdRun.exe) and detects disguised double-extension files (like .pdf.exe). If a threat is found, Alisha warns you right away with a one-click Delete option.'
  }
  if (q.includes('smartscreen') || q.includes('protected') || q.includes('warning')) {
    return 'Windows SmartScreen shows "Windows protected your PC" because Alisha.exe is an unsigned launcher compiled locally with .NET csc.exe. Click "More info" -> "Run anyway" to launch it safely.'
  }
  if (q.includes('name') || q.includes('rename')) {
    return 'Open Settings -> Assistant Name, enter your preferred name, and click Save Name. The header, welcome greeting, dropdown, tooltips, and prompts update automatically. Click Reset anytime to restore Alisha.'
  }
  if (q.includes('background') || q.includes('rembg') || q.includes('python') || q.includes('cutout') || q.includes('setup-bg-ai')) {
    return 'Alisha includes a built-in background remover that works without Python. For clean studio-grade AI cutouts (using rembg + u2net), run setup-bg-ai.bat once in your Alisha folder.'
  }
  if (q.includes('hologram') || q.includes('sticker') || q.includes('emoji') || q.includes('photo') || q.includes('picture')) {
    return 'Open Settings -> Hologram Pictures to add up to 3 custom photos (cycles automatically). Tap any thumbnail to open the Sticker Studio: choose an emoji or custom text, pick a color and size, drag it independently per photo, and click Stamp Selected Emoji onto Image. Removing or replacing deletes only custom-hologram-*.png files and keeps default assets safe.'
  }
  if (q.includes('install') || q.includes('download') || q.includes('start') || q.includes('share') || q.includes('zip')) {
    return 'To install or share Alisha: extract Alisha-Desktop.zip on Windows 10/11 and double-click Alisha.exe. No Microsoft Store or publishing step is needed.'
  }
  if (q.includes('api') || q.includes('key') || q.includes('openai') || q.includes('gemini') || q.includes('groq') || q.includes('openrouter') || q.includes('deepseek')) {
    return 'Open Settings -> AI Model & Provider -> Cloud API Key. Just paste your real API key (provider is auto-detected from sk-, sk-or-, AIza, or gsk_). Fake or placeholder keys are strictly blocked. Click Save AI Settings to activate.'
  }
  if (q.includes('ollama') || q.includes('local') || q.includes('model')) {
    return 'Make sure Ollama is running locally (e.g. ollama pull qwen3.5:4b). Open Settings -> Local (Ollama), pick any installed model from the dropdown (click Refresh if you just pulled a new one), and click Save AI Settings.'
  }
  if (q.includes('agent') || q.includes('sub-agent') || q.includes('auto') || q.includes('schedule')) {
    return 'Open the Agent page to set a Target File/Folder, Role, and Task. Click Start Auto to enable scheduled runs and display the sub-agent in the Chat dropdown. You can also hide/show the Sub-Agent bar anytime from Chat.'
  }
  if (q.includes('cache') || q.includes('clear') || q.includes('size') || q.includes('storage') || q.includes('slow') || q.includes('clean')) {
    return 'Open Settings -> Storage & Cache Cleaner to inspect disk usage, click Clear Cache & Logs, or set Auto-clear to Every 1 week or Every 1 month. Your settings.json, agents, and contacts remain completely safe.'
  }
  if (q.includes('exe') || q.includes('build') || q.includes('compile')) {
    return 'Whenever you update assistant.ps1, simply double-click floating-assistant\\build-exe.bat. It compiles a fresh Alisha.exe with alisha.ico and refreshes Alisha-Desktop.zip automatically.'
  }
  if (q.includes('usb') || q.includes('phone') || q.includes('iphone')) {
    return 'Click the "USB Data" pill in Alisha\'s header to scan connected USB drives and MTP devices. Progress appears live in the header status bar.'
  }
  if (q.includes('doc') || q.includes('report') || q.includes('code')) {
    return 'Click "Docs" in Alisha\'s header or mention a project folder path in chat to analyze code, summarize the active project behind Alisha, and generate clean Markdown documentation.'
  }
  return 'I can help you with installing Alisha.exe, Local Ollama vs Cloud API Key setup, renaming Alisha, Hologram photos & Stickers, AI background removal, Download Safety Guard, Windows SmartScreen, 24h Auto-Agents, USB Data, Docs, Cache Cleaner, or rebuilding the EXE. Try asking about one of those!'
}
