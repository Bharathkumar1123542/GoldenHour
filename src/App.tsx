import { useState } from 'react'
import {
  AlertTriangle, ArrowLeft, ArrowRight, Bell, Check, ChevronDown, ChevronRight,
  ClipboardCheck, Clock3, Eye,   FileCheck2, FileText, Headphones, HeartHandshake,
  Home, Languages, LayoutDashboard, LockKeyhole, Menu, Mic,
  MoreHorizontal, Phone, RotateCcw, Search, Settings,
  ShieldCheck, ShieldQuestion, UserRound, Users, X
} from 'lucide-react'
import './App.css'

type Screen = 'home' | 'report' | 'helper' | 'protect' | 'review' | 'handoff' | 'tracking' | 'history' | 'settings' | 'admin' | 'emergency'

const navigation: { id: Screen; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'report', label: 'Report fraud', icon: Headphones },
  { id: 'protect', label: 'Protect account', icon: ShieldCheck },
  { id: 'tracking', label: 'My case', icon: ClipboardCheck },
  { id: 'history', label: 'Case history', icon: Clock3 },
]

function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [language, setLanguage] = useState('English')
  const [menuOpen, setMenuOpen] = useState(false)
  const [emergencyOpen, setEmergencyOpen] = useState(false)
  const [fontScale, setFontScale] = useState(100)
  const [highContrast, setHighContrast] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  const navigate = (next: Screen) => {
    setScreen(next)
    setMenuOpen(false)
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <div className={`app-shell ${highContrast ? 'high-contrast' : ''} ${reducedMotion ? 'reduced-motion' : ''}`} style={{ '--font-scale': `${fontScale}%` } as React.CSSProperties}>
      <aside className={`sidebar ${menuOpen ? 'sidebar-open' : ''}`}>
        <div className="brand" onClick={() => navigate('home')} role="button" tabIndex={0}>
          <div className="brand-mark"><ShieldCheck size={23} /></div>
          <div>
            <strong>Golden Hour</strong>
            <span>Saathi</span>
          </div>
        </div>
        <nav className="side-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <button key={item.id} className={screen === item.id ? 'active' : ''} onClick={() => navigate(item.id)}>
              <item.icon size={19} /><span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-divider" />
        <button className={`side-link ${screen === 'settings' ? 'active' : ''}`} onClick={() => navigate('settings')}>
          <Settings size={19} /><span>Settings</span>
        </button>
        <button className={`side-link ${screen === 'admin' ? 'active' : ''}`} onClick={() => navigate('admin')}>
          <LayoutDashboard size={19} /><span>Admin / Demo</span>
        </button>
        <div className="sidebar-emergency">
          <div><AlertTriangle size={18} /><strong>Need help now?</strong></div>
          <button onClick={() => setEmergencyOpen(true)}>Call 1930 <Phone size={16} /></button>
        </div>
      </aside>

      {menuOpen && <button className="sidebar-backdrop" aria-label="Close menu" onClick={() => setMenuOpen(false)} />}

      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" aria-label="Open menu" onClick={() => setMenuOpen(true)}><Menu size={21} /></button>
          <div className="mobile-brand"><ShieldCheck size={20} /><strong>Saathi</strong></div>
          <div className="topbar-actions">
            <button className="language-button" aria-label="Change language" onClick={() => navigate('settings')}>
              <Languages size={17} /><span>{language}</span><ChevronDown size={15} />
            </button>
            <button className="icon-button" aria-label="Notifications"><Bell size={19} /><span className="notification-dot" /></button>
            <button className="profile-button" aria-label="Open profile" onClick={() => navigate('settings')}>
              <span>AM</span>
            </button>
          </div>
        </header>

        <div className="page-content" key={screen}>
          {screen === 'home' && <HomeScreen navigate={navigate} openEmergency={() => setEmergencyOpen(true)} />}
          {screen === 'report' && <ReportScreen navigate={navigate} />}
          {screen === 'helper' && <HelperScreen navigate={navigate} />}
          {screen === 'protect' && <ProtectScreen />}
          {screen === 'review' && <ReviewScreen navigate={navigate} />}
          {screen === 'handoff' && <HandoffScreen navigate={navigate} />}
          {screen === 'tracking' && <TrackingScreen navigate={navigate} />}
          {screen === 'history' && <HistoryScreen navigate={navigate} />}
          {screen === 'settings' && <SettingsScreen language={language} setLanguage={setLanguage} fontScale={fontScale} setFontScale={setFontScale} highContrast={highContrast} setHighContrast={setHighContrast} reducedMotion={reducedMotion} setReducedMotion={setReducedMotion} />}
          {screen === 'admin' && <AdminScreen navigate={navigate} />}
          {screen === 'emergency' && <EmergencyScreen openEmergency={() => setEmergencyOpen(true)} />}
        </div>
      </main>

      <nav className="bottom-nav" aria-label="Mobile navigation">
        {navigation.map((item) => (
          <button key={item.id} className={screen === item.id ? 'active' : ''} onClick={() => navigate(item.id)}>
            <item.icon size={21} /><span>{item.id === 'protect' ? 'Protect' : item.label.replace(' fraud', '')}</span>
          </button>
        ))}
        <button className={screen === 'settings' ? 'active' : ''} onClick={() => navigate('settings')}>
          <Settings size={21} /><span>Settings</span>
        </button>
      </nav>

      {emergencyOpen && <EmergencyModal close={() => setEmergencyOpen(false)} />}
    </div>
  )
}

function PageHeading({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description?: string; action?: React.ReactNode }) {
  return (
    <div className="page-heading">
      <div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h1>{title}</h1>{description && <p>{description}</p>}</div>
      {action}
    </div>
  )
}

function HomeScreen({ navigate, openEmergency }: { navigate: (s: Screen) => void; openEmergency: () => void }) {
  return (
    <>
      <PageHeading eyebrow="Friday, 12 December" title="How can we help you right now?" description="Start with the action that matters most. You can pause or return at any step." />
      <div className="emergency-banner">
        <div className="emergency-icon"><Phone size={23} /></div>
        <div className="emergency-copy"><span>Act quickly</span><h2>Call 1930 for cyber fraud help</h2><p>The national helpline can help report financial cyber fraud.</p></div>
        <button className="button emergency-button" onClick={openEmergency}><Phone size={18} /> Call 1930</button>
      </div>

      <div className="action-grid">
        <button className="action-card featured" onClick={() => navigate('report')}>
          <div className="action-icon"><Headphones size={24} /></div>
          <div><h3>Start fraud assistance</h3><p>Get guided, step-by-step support</p></div>
          <ArrowRight className="action-arrow" size={20} />
        </button>
        <button className="action-card" onClick={() => navigate('protect')}>
          <div className="action-icon teal"><LockKeyhole size={24} /></div>
          <div><h3>Protect my account</h3><p>Block access and secure your accounts</p></div>
          <ArrowRight className="action-arrow" size={20} />
        </button>
        <button className="action-card" onClick={() => navigate('helper')}>
          <div className="action-icon cream"><HeartHandshake size={24} /></div>
          <div><h3>Help someone else</h3><p>Support a relative or trusted person</p></div>
          <ArrowRight className="action-arrow" size={20} />
        </button>
      </div>

      <section className="home-section">
        <div className="section-heading"><div><h2>Recent cases & updates</h2><p>Your latest activity</p></div><button className="text-button" onClick={() => navigate('history')}>View all <ChevronRight size={16} /></button></div>
        <button className="case-card" onClick={() => navigate('tracking')}>
          <div className="case-status-icon"><FileText size={21} /></div>
          <div className="case-main"><div className="case-title-row"><strong>UPI fraud report</strong><span className="status-pill tracking">Awating submission</span></div><p>Started today · Case GH-2026-0412</p></div>
          <ChevronRight size={20} />
        </button>
      </section>
    </>
  )
}

function ReportScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const [voice, setVoice] = useState(false)
  const [confirmed, setConfirmed] = useState(false)
  return (
    <>
      <PageHeading eyebrow="Fraud reporting" title="Tell us what happened" description="Answer in any language. You can edit every response." />
      <div className="report-layout">
        <section className="conversation-card">
          <div className="conversation-header"><div><span className="saathi-avatar"><ShieldCheck size={18} /></span><strong>Saathi</strong><span className="live-label">Guided assistant</span></div><span className="saved-label"><Check size={14} /> Saved</span></div>
          <div className="progress-track"><span style={{ width: '35%' }} /></div>
          <div className="chat-messages">
            <div className="message assistant">I’m sorry this happened. Let’s start with the most important information. When did you notice the fraud?</div>
            {confirmed && <div className="message user">Today, around 10:30 AM</div>}
            {confirmed && <div className="message assistant">Thank you. I’ll note today at around 10:30 AM. Would you like to continue with the payment details?</div>}
            {voice && <div className="voice-preview"><div className="voice-wave"><i /><i /><i /><i /><i /></div><span>Listening…</span></div>}
          </div>
          <div className="suggestions">{['Today', 'Yesterday', 'A few days ago', 'Not sure'].map((v) => <button key={v} onClick={() => setConfirmed(true)}>{v}</button>)}</div>
          {voice && <div className="transcript"><label>Heard: <strong>Today, around 10:30 AM</strong></label><div><button className="button secondary" onClick={() => setVoice(false)}>Retry</button><button className="button primary" onClick={() => { setVoice(false); setConfirmed(true) }}>Confirm</button></div></div>}
          <div className="composer">
            <button className={`mic-button ${voice ? 'recording' : ''}`} aria-label={voice ? 'Stop listening' : 'Use microphone'} onClick={() => setVoice(!voice)}><Mic size={19} /></button>
            <input aria-label="Type your response" placeholder="Type your response…" />
            <button className="send-button" aria-label="Send response" onClick={() => setConfirmed(true)}><ArrowRight size={19} /></button>
          </div>
        </section>
        <aside className="report-aside">
          <div className="step-card"><h3>Conversation progress</h3><ol><li className="done"><span><Check size={13} /></span><div><strong>Starting point</strong><small>Completed</small></div></li><li className="current"><span>2</span><div><strong>What happened</strong><small>In progress</small></div></li><li><span>3</span><div><strong>Payment details</strong><small>Not started</small></div></li><li><span>4</span><div><strong>Evidence</strong><small>Not started</small></div></li></ol></div>
          <div className="tip-card"><ShieldQuestion size={20} /><div><strong>You’re in control</strong><p>Only use details you are comfortable sharing.</p></div></div>
        </aside>
      </div>
      <div className="workflow-actions"><button className="button secondary"><ArrowLeft size={17} /> Back</button><button className="button primary" onClick={() => navigate('review')}>Continue to review <ArrowRight size={17} /></button></div>
    </>
  )
}

function HelperScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const [role, setRole] = useState<'victim' | 'helper' | null>(null)
  return (
    <>
      <PageHeading eyebrow="Family helper mode" title="Support someone safely" description="A trusted person can help collect information. The victim remains in control." />
      <div className="helper-layout">
        <section className="form-card"><h2>Who are you helping today?</h2><p className="muted">Choose the role that fits your situation.</p>
          <div className="role-grid">
            <button className={role === 'victim' ? 'selected' : ''} onClick={() => setRole('victim')}><UserRound size={24} /><strong>I am reporting for myself</strong><span>I discovered the fraud</span></button>
            <button className={role === 'helper' ? 'selected' : ''} onClick={() => setRole('helper')}><Users size={24} /><strong>I am helping someone</strong><span>I am a relative or trusted person</span></button>
          </div>
          {role && <div className="consent-box"><ShieldCheck size={20} /><div><strong>Consent confirmed</strong><p>{role === 'helper' ? 'The victim has agreed to receive help. The victim must approve sensitive actions.' : 'You are reporting for yourself.'}</p></div></div>}
          <div className="form-grid"><label>Person’s name<input placeholder="Enter name" /></label><label>Relationship<select defaultValue=""><option value="" disabled>Select relationship</option><option>Parent</option><option>Spouse</option><option>Child</option><option>Friend</option></select></label></div>
          <button className="button primary" onClick={() => navigate('report')}>Continue <ArrowRight size={17} /></button>
        </section>
        <aside className="guidance-card"><HeartHandshake size={24} /><h3>Helping with care</h3><ul><li>Speak slowly and reassure the person.</li><li>Let them describe what happened.</li><li>Do not enter their passwords or OTPs.</li><li>Ask before taking action on their behalf.</li></ul></aside>
      </div>
    </>
  )
}

function ProtectScreen() {
  const [actions, setActions] = useState([
    { title: 'Call my bank', detail: 'Report the fraud to the bank that issued the account.', status: 'In progress', done: false },
    { title: 'Block my card or UPI access', detail: 'Use only your bank’s official app or number.', status: 'Not started', done: false },
    { title: 'Secure account access', detail: 'Change passwords and review connected devices.', status: 'Not started', done: false },
  ])
  const complete = (index: number) => setActions(actions.map((a, i) => i === index ? { ...a, done: true, status: 'User confirmed' } : a))
  return (
    <>
      <PageHeading eyebrow="Account protection" title="Protect your accounts" description="Complete these steps through official bank and account channels." />
      <div className="safety-note"><AlertTriangle size={20} /><div><strong>Important</strong><p>Saathi cannot freeze accounts or recover money. Only your bank can block your own card or UPI access.</p></div></div>
      <div className="protection-layout">
        <section className="action-list">
          {actions.map((action, index) => (
            <div className={`protection-row ${action.done ? 'completed' : ''}`} key={action.title}>
              <button className="check-button" aria-label={`Mark ${action.title} complete`} onClick={() => complete(index)}>{action.done ? <Check size={18} /> : index + 1}</button>
              <div><h3>{action.title}</h3><p>{action.detail}</p><span className={`status-text ${action.done ? 'green' : ''}`}>{action.status}</span></div>
              <button className="text-button" onClick={() => complete(index)}>Mark complete <ChevronRight size={15} /></button>
            </div>
          ))}
        </section>
        <aside className="bank-card"><Phone size={22} /><h3>Bank support</h3><p>Find the official number in your bank app or on the back of your card.</p><button className="button secondary" onClick={() => window.open('tel:1930')}>Need 1930 help? <Phone size={16} /></button></aside>
      </div>
    </>
  )
}

function ReviewScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const [approved, setApproved] = useState(false)
  return (
    <>
      <PageHeading eyebrow="Complaint review" title="Review your complaint" description="Check every detail before you approve it." action={<button className="button secondary"><Eye size={17} /> Preview as victim</button>} />
      <div className="review-layout">
        <div className="review-sections">
          {[['Incident details', 'Fraud noticed today at 10:30 AM'], ['Payment details', 'UPI transfer · Amount to be confirmed'], ['Victim information', 'Add your full name and contact number'], ['Evidence', '2 files attached']].map(([title, text], i) => (
            <details key={title} className="review-section" open={i === 0}><summary><div><span>{i + 1}</span><strong>{title}</strong></div><ChevronDown size={18} /></summary><div className="review-content"><p>{text}</p><button className="text-button"><FileText size={15} /> Edit section</button></div></details>
          ))}
        </div>
        <aside className="approval-card"><h3>Approval status</h3><div className="approval-progress"><span style={{ width: approved ? '100%' : '60%' }} /></div><p>{approved ? 'Complaint approved by you' : 'One section needs confirmation'}</p><label className="consent-label"><input type="checkbox" checked={approved} onChange={(e) => setApproved(e.target.checked)} /><span>I have reviewed this complaint and approve its use for reporting.</span></label><button className="button primary full" disabled={!approved} onClick={() => navigate('handoff')}>Approve complaint <ArrowRight size={17} /></button></aside>
      </div>
    </>
  )
}

function HandoffScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const [step, setStep] = useState(1)
  return (
    <>
      <PageHeading eyebrow="Official complaint portal" title="Complete your complaint yourself" description="Mock handoff viewer · No live complaint will be submitted." />
      <div className="handoff-layout">
        <section className="portal-viewer">
          <div className="mock-browser-bar"><div><i /><i /><i /></div><span>mock-portal.goldenhour.local</span><span className="mock-label">SIMULATION</span></div>
          <div className="portal-form">
            <h2>Cyber Crime Complaint</h2><p>Use this demo to practise the reporting steps.</p>
            <label>Complaint category<select><option>UPI / payment fraud</option></select></label>
            <label>Incident date<input type="date" /></label>
            {step === 1 ? <button className="button primary" onClick={() => setStep(2)}>Continue <ArrowRight size={17} /></button> : <div className="otp-demo"><LockKeyhole size={18} /><strong>OTP step</strong><p>Enter OTP only on the official portal. Saathi never asks for it.</p><button className="button primary" onClick={() => navigate('tracking')}>I understand · Continue</button></div>}
          </div>
        </section>
        <aside className="handoff-guide"><div className="guide-heading"><span><ShieldCheck size={17} /></span><strong>Saathi guidance</strong></div><ol><li className={step >= 1 ? 'done' : ''}><span>{step > 1 ? <Check size={12} /> : 1}</span><div><strong>Review details</strong><p>Check the information shown.</p></div></li><li className={step === 1 ? 'current' : ''}><span>2</span><div><strong>Enter CAPTCHA</strong><p>Only you should complete it.</p></div></li><li><span>3</span><div><strong>Verify with OTP</strong><p>Enter the OTP only on the official portal.</p></div></li><li><span>4</span><div><strong>Submit yourself</strong><p>The final submission must be yours.</p></div></li></ol><div className="warning-small"><AlertTriangle size={15} /> Never share an OTP in chat or WhatsApp.</div></aside>
      </div>
    </>
  )
}

function TrackingScreen({ navigate }: { navigate: (s: Screen) => void }) {
  return (
    <>
      <PageHeading eyebrow="My case" title="UPI fraud report" action={<button className="button secondary"><MoreHorizontal size={18} /> Case options</button>} />
      <div className="tracking-layout">
        <section className="tracking-main">
          <div className="tracking-status"><div className="status-ring"><FileCheck2 size={25} /></div><div><span className="status-pill tracking">AWAITING_USER</span><h2>Ready for your review</h2><p>No official complaint has been submitted yet.</p></div></div>
          <div className="timeline">
            {[
              ['Complaint preparation', 'Your complaint summary is complete.', 'Completed', true],
              ['Personal approval', 'Approve the final complaint content.', 'Awaiting you', false],
              ['Official handoff', 'Complete the official portal steps yourself.', 'Not started', false],
            ].map(([title, detail, status, done]) => (
              <div className="timeline-row" key={title as string}><span className={done ? 'done' : ''}>{done ? <Check size={14} /> : ''}</span><div><h3>{title}</h3><p>{detail}</p></div><small className={done ? 'green' : ''}>{status}</small></div>
            ))}
          </div>
          <div className="next-action"><div><span>Recommended next action</span><h3>Review and approve your complaint</h3></div><button className="button primary" onClick={() => navigate('review')}>Continue <ArrowRight size={16} /></button></div>
        </section>
        <aside className="case-details"><h3>Case details</h3><dl><div><dt>Case ID</dt><dd>GH-2026-0412</dd></div><div><dt>Created</dt><dd>12 Dec 2026, 10:42 AM</dd></div><div><dt>Evidence</dt><dd>2 files</dd></div><div><dt>Language</dt><dd>English</dd></div></dl></aside>
      </div>
    </>
  )
}

function HistoryScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const [query, setQuery] = useState('')
  return (
    <>
      <PageHeading eyebrow="Previous assistance" title="Case history" description="View and continue your recent cases." />
      <div className="history-tools"><div className="search-box"><Search size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search cases" /></div><button className="button secondary">All statuses <ChevronDown size={16} /></button></div>
      <div className="history-list">
        {['UPI fraud report', 'Suspicious account message'].filter((x) => x.toLowerCase().includes(query.toLowerCase())).map((title, i) => (
          <button className="history-row" key={title} onClick={() => navigate('tracking')}><div className="case-status-icon">{i === 0 ? <FileText size={20} /> : <ShieldQuestion size={20} />}</div><div><h3>{title}</h3><p>{i === 0 ? 'Created today · GH-2026-0412' : 'Closed 5 Nov 2026 · GH-2026-0381'}</p></div><span className={`status-pill ${i === 0 ? 'tracking' : 'closed'}`}>{i === 0 ? 'AWAITING USER' : 'CLOSED'}</span><ChevronRight size={18} /></button>
        ))}
      </div>
    </>
  )
}

function SettingsScreen({ language, setLanguage, fontScale, setFontScale, highContrast, setHighContrast, reducedMotion, setReducedMotion }: {
  language: string; setLanguage: (v: string) => void; fontScale: number; setFontScale: (v: number) => void; highContrast: boolean; setHighContrast: (v: boolean) => void; reducedMotion: boolean; setReducedMotion: (v: boolean) => void
}) {
  return (
    <>
      <PageHeading eyebrow="Personal preferences" title="Settings & accessibility" description="Make Saathi comfortable and easy to use." />
      <div className="settings-layout">
        <section className="settings-section"><h2><Languages size={20} /> Language</h2><label>Interface language<select value={language} onChange={(e) => setLanguage(e.target.value)}><option>English</option><option>हिन्दी</option><option>मराठी</option></select></label><label className="toggle-row"><span><strong>Automatic voice language detection</strong><small>Detect Hindi, Marathi or English while listening</small></span><input type="checkbox" defaultChecked /></label></section>
        <section className="settings-section"><h2><Eye size={20} /> Accessibility</h2><div className="font-control"><span>Text size</span><div><button onClick={() => setFontScale(Math.max(90, fontScale - 10))}>A−</button><strong>{fontScale}%</strong><button onClick={() => setFontScale(Math.min(130, fontScale + 10))}>A+</button></div></div><label className="toggle-row"><span><strong>High contrast</strong><small>Increase contrast for text and controls</small></span><input type="checkbox" checked={highContrast} onChange={(e) => setHighContrast(e.target.checked)} /></label><label className="toggle-row"><span><strong>Reduced motion</strong><small>Limit movement and animated transitions</small></span><input type="checkbox" checked={reducedMotion} onChange={(e) => setReducedMotion(e.target.checked)} /></label></section>
        <section className="settings-section"><h2><LockKeyhole size={20} /> Privacy & notifications</h2><label className="toggle-row"><span><strong>Case updates</strong><small>Show important changes to this case</small></span><input type="checkbox" defaultChecked /></label><button className="privacy-link">Privacy information <ChevronRight size={16} /></button></section>
      </div>
    </>
  )
}

function AdminScreen({ navigate }: { navigate: (s: Screen) => void }) {
  const [resetDone, setResetDone] = useState(false)
  return (
    <>
      <PageHeading eyebrow="Restricted demo area" title="Admin & demo controls" description="Mock systems only. These controls cannot submit real complaints." />
      <div className="integration-strip"><span className="mock-label">DEMO MODE</span><strong>3 simulated services</strong><small>Backend adapters are replaceable mock implementations.</small></div>
      <div className="admin-grid">
        <section className="admin-card"><h2>Demo case</h2><p>Create a realistic test case for workflow validation.</p><select><option>UPI fraud · standard</option><option>OTP scam · family helper</option><option>Account compromise</option></select><button className="button primary" onClick={() => navigate('tracking')}>Create demo case</button></section>
        <section className="admin-card"><h2>Workflow stage</h2><p>Simulate the current case progression.</p><div className="stage-buttons">{['COLLECTING', 'READY', 'AWAITING_USER', 'TRACKING'].map((stage) => <button key={stage}>{stage}</button>)}</div></section>
        <section className="admin-card"><h2>Integration status</h2><ul className="integration-list"><li><span><i />Mock portal</span><strong>Available</strong></li><li><span><i />Gemini assistant</span><strong>Not configured</strong></li><li><span><i />Voice processing</span><strong>Not configured</strong></li><li><span><i />Firestore</span><strong>Not configured</strong></li></ul></section>
        <section className="admin-card reset-card"><h2>Demo reset</h2><p>Clear locally stored demonstration state.</p><button className="button secondary" onClick={() => setResetDone(true)}><RotateCcw size={16} /> Reset demo</button>{resetDone && <div className="reset-success"><Check size={15} /> Demo state reset locally</div>}</section>
      </div>
    </>
  )
}

function EmergencyScreen({ openEmergency }: { openEmergency: () => void }) {
  return (
    <>
      <PageHeading eyebrow="Emergency assistance" title="Do these steps now" description="Prioritize the actions that can reduce immediate harm." />
      <div className="emergency-checklist">
        <button onClick={openEmergency}><span>1</span><div><h3>Call 1930</h3><p>Report the cyber financial fraud promptly.</p></div><Phone size={20} /></button>
        <button><span>2</span><div><h3>Contact your bank</h3><p>Report the transaction and ask for available support.</p></div><ChevronRight size={20} /></button>
        <button><span>3</span><div><h3>Preserve evidence</h3><p>Save screenshots, messages and transaction references.</p></div><ChevronRight size={20} /></button>
        <button><span>4</span><div><h3>Secure account access</h3><p>Change passwords and review connected devices.</p></div><ChevronRight size={20} /></button>
      </div>
    </>
  )
}

function EmergencyModal({ close }: { close: () => void }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <section className="emergency-modal" role="dialog" aria-modal="true" aria-labelledby="emergency-title">
        <button className="modal-close" aria-label="Close" onClick={close}><X size={20} /></button>
        <div className="modal-emergency-icon"><Phone size={26} /></div>
        <span className="eyebrow">Immediate help</span><h2 id="emergency-title">Call 1930</h2>
        <p>The national cyber fraud helpline can guide you to report the incident.</p>
        <a className="button emergency-button full" href="tel:1930"><Phone size={18} /> Call 1930 now</a>
        <div className="modal-note"><AlertTriangle size={17} /><span>For an ongoing or life-threatening emergency, contact local emergency services.</span></div>
      </section>
    </div>
  )
}

export default App
