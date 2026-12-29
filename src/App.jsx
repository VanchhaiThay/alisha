import React, { useEffect, useMemo, useRef, useState } from 'react'
import { FAQS, FEATURES, STEPS, SUPPORT_TOPICS, getSupportReply } from './data/content.js'

const ICONS = {
  ai: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <rect x="9" y="9" width="6" height="6" rx="1" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
    </svg>
  ),
  agents: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M4.93 4.93l2.12 2.12M16.95 16.95l2.12 2.12M2 12h3M19 12h3M4.93 19.07l2.12-2.12M16.95 7.05l2.12-2.12" />
    </svg>
  ),
  docs: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </svg>
  ),
  usb: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="10" cy="7" r="1" />
      <circle cx="4" cy="20" r="1" />
      <path d="M4.7 19.3 19 5" />
      <path d="m21 3-3 1 2 2Z" />
      <path d="M9.26 7.68 5 12l2 5" />
      <path d="m10 14 5 2 3.5-3.5" />
      <path d="m18 12 1-1 1 1-1 1Z" />
    </svg>
  ),
  cache: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </svg>
  ),
  security: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <polyline points="9 12 11 14 15 10" />
    </svg>
  ),
  hologram: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
      <path d="M19 3v4M21 5h-4" />
      <path d="M5 17v4M7 19H3" />
    </svg>
  ),
  ui: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  ),
  check: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  download: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  windows: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 5.5 10.5 4.4v7.1H3V5.5Zm8.5-1.2L21 3v8.5h-9.5V4.3ZM3 12.5h7.5v7.1L3 18.5v-6Zm8.5 0H21V21l-9.5-1.3v-7.2Z" />
    </svg>
  ),
  bolt: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  ),
  package: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16.5 9.4 7.55 4.24" />
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.29 7 12 12 20.71 7" />
      <line x1="12" y1="22" x2="12" y2="12" />
    </svg>
  ),
  search: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  chevron: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  menu: (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  ),
  copy: (
    <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
  info: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  ),
}

const CLOUD_PROVIDERS = ['OpenAI', 'Gemini', 'Groq', 'OpenRouter', 'DeepSeek']

export default function App() {
  const [faqQuery, setFaqQuery] = useState('')
  const [openFaq, setOpenFaq] = useState(0)
  const [chatOpen, setChatOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [copiedCmd, setCopiedCmd] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "Hi! I'm Alisha Support. Ask me how to install Alisha.exe, switch between Local Ollama and Cloud API Keys, set up 24h Auto-Agents, or clear cache.",
    },
  ])
  const chatEndRef = useRef(null)

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase()
    if (!q) return FAQS
    return FAQS.filter(item => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q))
  }, [faqQuery])

  useEffect(() => {
    if (chatOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages, chatOpen])

  function sendSupportMessage(text) {
    const clean = (text || '').trim()
    if (!clean) return
    const reply = getSupportReply(clean)
    setMessages(prev => [...prev, { role: 'user', text: clean }, { role: 'bot', text: reply }])
    setChatInput('')
  }

  function handleCopyOllama() {
    navigator.clipboard?.writeText('ollama pull qwen3.5:4b').then(() => {
      setCopiedCmd(true)
      setTimeout(() => setCopiedCmd(false), 1800)
    })
  }

  return (
    <>
      <div className="bg-scene" aria-hidden="true">
        <div className="bg-grid" />
      </div>

      {/* Navbar */}
      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-logo-wrap">
              <img src="/alisha-logo.png" alt="Alisha logo" />
            </span>
            <span className="brand-name">Alisha</span>
            <span className="brand-badge">v1.0</span>
          </a>

          <nav className="nav-links" aria-label="Main navigation">
            <a href="#features">Features</a>
            <a href="#ai-modes">AI Modes</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#support">Support &amp; FAQ</a>
          </nav>

          <div className="nav-actions">
            <button className="btn btn-sm btn-ghost-desktop" onClick={() => setChatOpen(true)}>
              {ICONS.chat}
              <span>Ask Support</span>
            </button>
            <a className="btn btn-primary btn-sm" href="#download">
              Get Alisha
            </a>
            <button
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen(o => !o)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? ICONS.close : ICONS.menu}
            </button>
          </div>
        </div>

        <nav className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`} aria-label="Mobile navigation">
          <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#ai-modes" onClick={() => setMobileMenuOpen(false)}>AI Modes</a>
          <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How It Works</a>
          <a href="#support" onClick={() => setMobileMenuOpen(false)}>Support &amp; FAQ</a>
        </nav>
      </header>

      <main id="top" className="container">
        {/* Hero */}
        <section className="hero">
          <div>
            <div className="hero-tag">
              <span className="status-dot" />
              <span>Windows Floating AI Desktop Assistant</span>
              <span className="hero-tag-sep" />
              <span>Portable EXE</span>
            </div>

            <h1>
              Your smart, floating AI helper —{' '}
              <span className="text-gradient">Alisha</span>
            </h1>

            <p className="hero-desc">
              Alisha lives right on your Windows desktop to help with coding, project docs,
              USB device scans, automated 24h sub-agents, and everyday tasks — powered by your
              local Ollama models or your own Cloud API key.
            </p>

            <div className="hero-actions" id="download">
              <a
                className="btn btn-emerald btn-lg"
                href="/Alisha-Desktop.zip"
                download="Alisha-Desktop.zip"
              >
                {ICONS.download}
                <span>Download for Windows (.zip)</span>
              </a>
              <button className="btn btn-lg" onClick={() => setChatOpen(true)}>
                {ICONS.chat}
                <span>Open Support Assistant</span>
              </button>
            </div>

            <div className="hero-specs">
              <div className="spec-item">
                {ICONS.windows}
                <span><strong>Windows 10 / 11</strong></span>
              </div>
              <div className="spec-item">
                {ICONS.package}
                <span>Portable <strong>~4.2 MB ZIP</strong></span>
              </div>
              <div className="spec-item">
                {ICONS.shield}
                <span><strong>Offline-first</strong> privacy</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="holo-glow" aria-hidden="true" />
            <div className="holo-card">
              <div className="holo-topbar">
                <div className="window-dots" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="holo-status-pill">
                  <span className="status-dot" />
                  <span>Alisha Online</span>
                </div>
              </div>

              <div className="holo-stage">
                <div className="holo-ring" aria-hidden="true" />
                <img src="/pose6-clean.png" alt="Alisha hologram assistant" />
                <div className="holo-float-chip chip-left">
                  {ICONS.bolt}
                  <span>Local &amp; Cloud AI</span>
                </div>
                <div className="holo-float-chip chip-right">
                  {ICONS.agents}
                  <span>24h Auto-Agent</span>
                </div>
              </div>

              <div className="holo-footer">
                <div className="holo-title">Alisha Desktop Assistant</div>
                <div className="holo-subtitle">Clean dark-glass UI • Native Alisha.exe</div>
                <div className="mini-pills">
                  <span className="pill amber">Agent</span>
                  <span className="pill violet">Docs</span>
                  <span className="pill emerald">USB Data</span>
                  <span className="pill cyan">Cloud / Local AI</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Highlights Strip */}
        <div className="stats-strip" aria-label="Product highlights">
          <div className="stat-cell">
            <div className="stat-value">~4.2 MB</div>
            <div className="stat-label">Lightweight portable ZIP</div>
          </div>
          <div className="stat-cell">
            <div className="stat-value">5+</div>
            <div className="stat-label">Cloud providers &amp; Ollama</div>
          </div>
          <div className="stat-cell">
            <div className="stat-value">24h</div>
            <div className="stat-label">Scheduled auto-agents</div>
          </div>
          <div className="stat-cell">
            <div className="stat-value">Zero</div>
            <div className="stat-label">Store publishing required</div>
          </div>
        </div>

        {/* Features */}
        <section id="features">
          <div className="sec-head">
            <div className="sec-kicker">What Alisha Can Do</div>
            <h2>Built to elevate your daily desktop workflow</h2>
            <p>
              Everything is organized inside one compact, resizable floating window so you can
              get help, automate tasks, and inspect projects without breaking focus.
            </p>
          </div>
          <div className="grid-3">
            {FEATURES.map(f => (
              <article className="card" key={f.id}>
                <div className="card-top">
                  <span className={`icon-well ${f.accent}`} aria-hidden="true">
                    {ICONS[f.id]}
                  </span>
                  <span className={`card-badge ${f.accent}`}>{f.badge}</span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <ul className="check-list">
                  {f.points.map(pt => (
                    <li key={pt}>
                      {ICONS.check}
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* AI Modes */}
        <section id="ai-modes">
          <div className="sec-head center">
            <div className="sec-kicker">Flexible AI Backends</div>
            <h2>Local privacy or Cloud speed — your choice</h2>
            <p>Switch seamlessly anytime inside Settings → AI Model &amp; Provider.</p>
          </div>
          <div className="grid-2">
            <div className="mode-card local">
              <div className="mode-header">
                <div>
                  <h3>Local (Ollama)</h3>
                  <p style={{ marginBottom: 0 }}>Run AI completely offline on your computer with zero API cost.</p>
                </div>
                <span className="card-badge emerald">100% Offline</span>
              </div>
              <div className="provider-chips">
                <span className="provider-chip">Qwen</span>
                <span className="provider-chip">Llama</span>
                <span className="provider-chip">Mistral</span>
                <span className="provider-chip">Custom Models</span>
              </div>
              <ul className="mode-list">
                <li>{ICONS.check}<span>Auto-detects all installed local models (1, 2, 3+)</span></li>
                <li>{ICONS.check}<span>Fast non-blocking dropdown &amp; Refresh button</span></li>
                <li>{ICONS.check}<span>Private — prompts stay completely on your PC</span></li>
              </ul>
              <div className="code-line">
                <span>
                  <span className="code-prompt">$</span>
                  ollama pull qwen3.5:4b
                </span>
                <button
                  type="button"
                  className={`copy-btn ${copiedCmd ? 'copied' : ''}`}
                  onClick={handleCopyOllama}
                >
                  {copiedCmd ? ICONS.check : ICONS.copy}
                  <span>{copiedCmd ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>

            <div className="mode-card cloud">
              <div className="mode-header">
                <div>
                  <h3>Cloud API Key</h3>
                  <p style={{ marginBottom: 0 }}>One input field — paste a real key and Alisha auto-detects the provider.</p>
                </div>
                <span className="card-badge cyan">Auto-Detect</span>
              </div>
              <div className="provider-chips">
                {CLOUD_PROVIDERS.map(provider => (
                  <span key={provider} className="provider-chip">{provider}</span>
                ))}
              </div>
              <ul className="mode-list">
                <li>{ICONS.check}<span>Supports OpenAI, Gemini, Groq, OpenRouter &amp; DeepSeek</span></li>
                <li>{ICONS.check}<span>Auto-detects prefix: sk-, sk-or-, AIza, gsk_</span></li>
                <li>{ICONS.check}<span>Strict validation blocks fake or invalid keys</span></li>
              </ul>
              <div className="code-line">
                <span>Settings → AI Model &amp; Provider → Cloud API Key</span>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works">
          <div className="sec-head">
            <div className="sec-kicker">Quick Start</div>
            <h2>Up and running in 3 simple steps</h2>
            <p>No Microsoft Store publishing needed — just share Alisha-Desktop.zip.</p>
          </div>
          <div className="steps">
            {STEPS.map(s => (
              <div className="card step-card" key={s.num}>
                <div className="step-header">
                  <span className="step-num-badge">STEP {s.num}</span>
                  <span className="step-index-ghost">{s.num}</span>
                </div>
                <h3>{s.title}</h3>
                <p style={{ marginBottom: 0 }}>{s.text}</p>
              </div>
            ))}
          </div>

          <div className="banner-cta" style={{ marginTop: 24 }}>
            <div>
              <h3>Ready to try Alisha on Windows?</h3>
              <p>
                Portable package: <strong>Alisha-Desktop.zip</strong> (~4.2 MB) • Windows 10 / 11 • Extract &amp; run <strong>Alisha.exe</strong>.
              </p>
              <div className="banner-note">
                {ICONS.info}
                <span>If Windows SmartScreen appears, click <em>More info → Run anyway</em>.</span>
              </div>
            </div>
            <a
              className="btn btn-emerald btn-lg"
              href="/Alisha-Desktop.zip"
              download="Alisha-Desktop.zip"
            >
              {ICONS.download}
              <span>Download Alisha-Desktop.zip</span>
            </a>
          </div>
        </section>

        {/* Support & FAQ */}
        <section id="support">
          <div className="sec-head">
            <div className="sec-kicker">Supporter &amp; Help Center</div>
            <h2>Frequently asked questions &amp; quick fixes</h2>
            <p>Search below or open the floating Alisha assistant at the bottom-right to ask directly.</p>
          </div>

          <div className="faq-toolbar">
            <div className="search-wrap">
              <span className="search-icon" aria-hidden="true">{ICONS.search}</span>
              <input
                type="text"
                className="faq-search"
                placeholder="Search help topics (e.g. SmartScreen, API key, Ollama, cache)..."
                value={faqQuery}
                onChange={e => setFaqQuery(e.target.value)}
                aria-label="Search frequently asked questions"
              />
              {faqQuery && (
                <button
                  type="button"
                  className="search-clear"
                  onClick={() => setFaqQuery('')}
                  aria-label="Clear search"
                >
                  {ICONS.close}
                </button>
              )}
            </div>
            <span className="faq-count">
              Showing {filteredFaqs.length} of {FAQS.length} topics
            </span>
          </div>

          <div className="faq-list">
            {filteredFaqs.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div className={`faq-item ${isOpen ? 'open' : ''}`} key={item.q}>
                  <button
                    className="faq-q"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span className="faq-chevron" aria-hidden="true">{ICONS.chevron}</span>
                  </button>
                  {isOpen && <div className="faq-a">{item.a}</div>}
                </div>
              )
            })}
            {filteredFaqs.length === 0 && (
              <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
                <span style={{ color: 'var(--muted)' }}>
                  No matching FAQ found for &ldquo;{faqQuery}&rdquo;. Ask the Alisha Support Assistant directly.
                </span>
                <button className="btn btn-primary btn-sm" onClick={() => setChatOpen(true)}>
                  Ask Support
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Support CTA */}
        <section>
          <div className="banner-cta">
            <div>
              <h3>Need quick help setting up Alisha?</h3>
              <p>
                Chat with the built-in Supporter widget for instant answers about setup, AI keys, sub-agents, and troubleshooting.
              </p>
            </div>
            <button className="btn btn-primary btn-lg" onClick={() => setChatOpen(true)}>
              {ICONS.chat}
              <span>Chat with Alisha Support</span>
            </button>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-inner">
            <div className="footer-brand">
              <a href="#top" className="brand">
                <span className="brand-logo-wrap">
                  <img src="/alisha-logo.png" alt="Alisha logo" />
                </span>
                <span className="brand-name">Alisha</span>
              </a>
              <span style={{ fontSize: 13, color: 'var(--muted)' }}>
                Windows floating AI desktop assistant for local &amp; cloud workflows.
              </span>
            </div>

            <div className="footer-dev">
              <div className="footer-dev-label">Developer</div>
              <div className="footer-dev-name">Vanchhai Thay</div>
              <div className="footer-dev-org">Logic Base Labs</div>
              <div className="footer-dev-links">
                <a
                  href="https://github.com/VanchhaiThay"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                    <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11.02 11.02 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12 0 1.53-.01 2.77-.01 3.15 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                  </svg>
                  <span>GitHub</span>
                </a>
                <a
                  href="https://github.com/VanchhaiThay/alisha"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Repository</span>
                </a>
              </div>
            </div>

            <nav className="footer-links" aria-label="Footer navigation">
              <a href="#features">Features</a>
              <a href="#ai-modes">AI Modes</a>
              <a href="#how-it-works">Quick Start</a>
              <a href="#support">FAQ</a>
            </nav>
          </div>

          <div className="footer-meta">
            <div>© {new Date().getFullYear()} Alisha Desktop Assistant by Vanchhai Thay (Logic Base Labs) — MIT License. All product names and trademarks belong to their respective owners.</div>
            <div>Windows 10 / 11 • Portable EXE &amp; ZIP</div>
          </div>
        </div>
      </footer>

      {/* Floating Alisha Supporter Chat */}
      {chatOpen && (
        <div className="chat-widget" role="dialog" aria-label="Alisha Support Chat">
          <div className="chat-hdr">
            <div className="chat-hdr-left">
              <img className="chat-avatar" src="/alisha-logo.png" alt="Alisha" />
              <div>
                <div className="chat-hdr-title">Alisha Support Assistant</div>
                <div className="chat-hdr-sub">
                  <span className="status-dot" />
                  <span>Instant answers</span>
                </div>
              </div>
            </div>
            <button className="chat-close" onClick={() => setChatOpen(false)} aria-label="Close support chat">
              {ICONS.close}
            </button>
          </div>
          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.role}`}>{m.text}</div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <div className="topic-row">
            {SUPPORT_TOPICS.map(t => (
              <button key={t.key} className="topic-btn" onClick={() => sendSupportMessage(t.label)}>
                {t.label}
              </button>
            ))}
          </div>
          <form
            className="chat-input"
            onSubmit={e => {
              e.preventDefault()
              sendSupportMessage(chatInput)
            }}
          >
            <input
              type="text"
              placeholder="Ask about Alisha..."
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
            />
            <button type="submit" className="chat-send">Send</button>
          </form>
        </div>
      )}

      <button
        className="fab"
        onClick={() => setChatOpen(o => !o)}
        title="Open Alisha Support Assistant"
        aria-label="Toggle Alisha Support Assistant"
      >
        <img src="/alisha-logo.png" alt="Alisha Support" />
      </button>
    </>
  )
}
