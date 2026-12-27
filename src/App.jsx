import React, { useMemo, useState } from 'react'
import { FAQS, FEATURES, STEPS, SUPPORT_TOPICS, getSupportReply } from './data/content.js'

export default function App() {
  const [faqQuery, setFaqQuery] = useState('')
  const [openFaq, setOpenFaq] = useState(0)
  const [chatOpen, setChatOpen] = useState(false)
  const [chatInput, setChatInput] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "Hi! I'm Alisha Support. Ask me how to install Alisha.exe, switch between Local Ollama and Cloud API Keys, set up 24h Auto-Agents, or clear cache.",
    },
  ])

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim().toLowerCase()
    if (!q) return FAQS
    return FAQS.filter(item => item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q))
  }, [faqQuery])

  function sendSupportMessage(text) {
    const clean = (text || '').trim()
    if (!clean) return
    const reply = getSupportReply(clean)
    setMessages(prev => [...prev, { role: 'user', text: clean }, { role: 'bot', text: reply }])
    setChatInput('')
  }

  return (
    <>
      {/* Navbar */}
      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <img src="/alisha-logo.png" alt="Alisha logo" />
            <span>Alisha</span>
            <span className="status-dot" title="Active" />
          </a>
          <nav className="nav-links">
            <a href="#features">Features</a>
            <a href="#ai-modes">AI Modes</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#support">Support &amp; FAQ</a>
          </nav>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="btn btn-sm" onClick={() => setChatOpen(true)}>
              Ask Support
            </button>
            <a className="btn btn-primary btn-sm" href="#download">
              Get Alisha
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main id="top" className="container">
        <section className="hero">
          <div>
            <div className="hero-tag">
              <span className="status-dot" />
              Windows Floating AI Desktop Assistant
            </div>
            <h1>
              Your smart, floating AI helper — <span>Alisha</span>
            </h1>
            <p>
              Alisha lives right on your Windows desktop to help with coding, project docs,
              USB device scans, automated 24h sub-agents, and everyday tasks — powered by your
              local Ollama models or your own Cloud API key.
            </p>
            <div className="hero-actions" id="download">
              <a className="btn btn-emerald" href="/Alisha-Desktop.zip" download="Alisha-Desktop.zip">
                ⬇ Download Alisha (.zip)
              </a>
              <button className="btn btn-primary" onClick={() => setChatOpen(true)}>
                Open Support Assistant
              </button>
            </div>
            <div className="hero-meta">
              <span><strong>OS:</strong> Windows 10 / 11</span>
              <span><strong>Launcher:</strong> Native Alisha.exe</span>
              <span><strong>Share:</strong> Portable ZIP (no store needed)</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="holo-card">
              <img src="/pose6-clean.png" alt="Alisha hologram assistant" />
              <div style={{ fontWeight: 700, fontSize: 16 }}>Alisha Desktop Assistant</div>
              <div style={{ fontSize: 12.5, color: '#94a3b8', marginTop: 2 }}>
                Clean dark-glass UI • Local &amp; Cloud AI
              </div>
              <div className="mini-pills">
                <span className="pill amber">Agent</span>
                <span className="pill violet">Docs</span>
                <span className="pill emerald">USB Data</span>
                <span className="pill cyan">Cloud / Local AI</span>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features">
          <div className="sec-head">
            <div className="sec-kicker">What Alisha Can Do</div>
            <h2>Built to help your daily desktop workflow</h2>
            <p>
              Everything is organized inside one compact, resizable floating window so you can
              get help without switching apps.
            </p>
          </div>
          <div className="grid-3">
            {FEATURES.map(f => (
              <article className="card" key={f.id}>
                <span className={`card-badge ${f.accent}`}>{f.badge}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <ul>
                  {f.points.map(pt => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* AI Modes */}
        <section id="ai-modes">
          <div className="sec-head">
            <div className="sec-kicker">Flexible AI Backends</div>
            <h2>Local privacy or Cloud speed — your choice</h2>
            <p>Switch anytime inside Settings → AI Model &amp; Provider.</p>
          </div>
          <div className="grid-2">
            <div className="mode-card local">
              <h3>Local (Ollama)</h3>
              <p>Run AI completely offline on your computer with zero API cost.</p>
              <ul className="mode-list">
                <li>Auto-detects all installed local models (1, 2, 3+)</li>
                <li>Fast non-blocking dropdown &amp; Refresh button</li>
                <li>Private — prompts stay on your PC</li>
              </ul>
              <div className="code-line">ollama pull qwen3.5:4b</div>
            </div>
            <div className="mode-card cloud">
              <h3>Cloud API Key</h3>
              <p>One input field — paste a real key and Alisha auto-detects the provider.</p>
              <ul className="mode-list">
                <li>Supports OpenAI, Gemini, Groq, OpenRouter &amp; DeepSeek</li>
                <li>Auto-detects prefix: sk-, sk-or-, AIza, gsk_</li>
                <li>Strict validation blocks fake or invalid keys</li>
              </ul>
              <div className="code-line">Settings → AI Model &amp; Provider → Cloud API Key</div>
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
              <div className="card" key={s.num}>
                <div className="step-num">STEP {s.num}</div>
                <h3>{s.title}</h3>
                <p style={{ marginBottom: 0 }}>{s.text}</p>
              </div>
            ))}
          </div>

          <div className="support-cta" style={{ marginTop: 22 }}>
            <div>
              <h3 style={{ fontSize: 18, marginBottom: 4 }}>Ready to try Alisha on Windows?</h3>
              <p style={{ color: '#94a3b8', fontSize: 13 }}>
                Portable package: <strong>Alisha-Desktop.zip</strong> (~4.2 MB) • Windows 10 / 11 • Extract &amp; run <strong>Alisha.exe</strong>.
                <br />
                <span style={{ fontSize: 12 }}>Tip: If SmartScreen appears, click <em>More info → Run anyway</em>.</span>
              </p>
            </div>
            <a className="btn btn-emerald" href="/Alisha-Desktop.zip" download="Alisha-Desktop.zip">
              ⬇ Download Alisha-Desktop.zip
            </a>
          </div>
        </section>

        {/* Support & FAQ */}
        <section id="support">
          <div className="sec-head">
            <div className="sec-kicker">Supporter &amp; Help Center</div>
            <h2>Frequently asked questions &amp; quick fixes</h2>
            <p>Search below or click the floating Alisha icon at the bottom-right to ask directly.</p>
          </div>

          <input
            type="text"
            className="faq-search"
            placeholder="Search help topics (e.g. SmartScreen, API key, Ollama, cache)..."
            value={faqQuery}
            onChange={e => setFaqQuery(e.target.value)}
          />

          <div className="faq-list">
            {filteredFaqs.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div className="faq-item" key={item.q}>
                  <button
                    className="faq-q"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.q}</span>
                    <span style={{ color: '#7dd3fc' }}>{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <div className="faq-a">{item.a}</div>}
                </div>
              )
            })}
            {filteredFaqs.length === 0 && (
              <div className="card" style={{ color: '#94a3b8' }}>
                No matching FAQ found. Open the floating <strong>Alisha Support Assistant</strong> to ask directly!
              </div>
            )}
          </div>
        </section>

        {/* Support CTA */}
        <section>
          <div className="support-cta">
            <div>
              <h3 style={{ fontSize: 20, marginBottom: 4 }}>Need quick help setting up Alisha?</h3>
              <p style={{ color: '#94a3b8', fontSize: 13.5 }}>
                Chat with the built-in Supporter widget for instant answers about setup, AI keys, sub-agents, and troubleshooting.
              </p>
            </div>
            <button className="btn btn-primary" onClick={() => setChatOpen(true)}>
              Chat with Alisha Support
            </button>
          </div>
        </section>

        <footer>
          <div>© {new Date().getFullYear()} Alisha Desktop Assistant — Built with PowerShell, WPF &amp; React.</div>
          <div>Windows 10 / 11 • Portable EXE &amp; ZIP</div>
        </footer>
      </main>

      {/* Floating Alisha Supporter Chat */}
      {chatOpen && (
        <div className="chat-widget" role="dialog" aria-label="Alisha Support Chat">
          <div className="chat-hdr">
            <div className="chat-hdr-left">
              <span className="status-dot" />
              <span>Alisha Support Assistant</span>
            </div>
            <button onClick={() => setChatOpen(false)} aria-label="Close support chat">✕</button>
          </div>
          <div className="chat-body">
            {messages.map((m, i) => (
              <div key={i} className={`msg ${m.role}`}>{m.text}</div>
            ))}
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
            <button type="submit">Send</button>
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
