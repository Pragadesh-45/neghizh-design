/* ui_kits/app/components/App.jsx — root router + tab bar */

function TabBar({ tab, setTab }) {
  const tabs = [
    { id: 'today',    icon: 'home',     label: 'Today' },
    { id: 'progress', icon: 'activity', label: 'Progress' },
    { id: 'body',     icon: 'body',     label: 'Body' },
  ];
  return (
    <div className="tabbar">
      {tabs.map(t => (
        <button key={t.id} className={'tab' + (tab === t.id ? ' active' : '')} onClick={() => setTab(t.id)}>
          <span className="ico"><Icon name={t.icon} size={23} color={tab === t.id ? 'var(--red)' : 'var(--text-3)'} /></span>
          <span className="lbl">{t.label}</span>
        </button>
      ))}
    </div>
  );
}

function App() {
  const [launched, setLaunched] = useState(false);
  const [onboarded, setOnboarded] = useState(false);
  const [tab, setTab] = useState('today');
  const [session, setSession] = useState(null);
  const [streak, setStreak] = useState(7);

  return (
    <div className="phone">
      <div className="notch" />
      <div className="phone-screen">
        {!launched ? (
          <Launch onDone={() => setLaunched(true)} />
        ) : !onboarded ? (
          <Onboarding onDone={() => setOnboarded(true)} />
        ) : session ? (
          <Session session={session} onClose={() => setSession(null)}
                   onComplete={() => { setSession(null); setStreak(s => s + 1); }} />
        ) : (
          <>
            {tab === 'today'    && <Home onStartSession={setSession} streak={streak} />}
            {tab === 'progress' && <ProgressScreen streak={streak} />}
            {tab === 'body'     && <MuscleExplorer />}
            <TabBar tab={tab} setTab={setTab} />
          </>
        )}
      </div>
    </div>
  );
}

function KitCaption() {
  return (
    <div className="kit-caption">
      <h1>Neghizh<span>.</span> app</h1>
      <p><strong>Speculative</strong> — the Neghizh mobile app doesn't exist yet. This is an exploratory reconstruction built from the design tokens, before any app source. The live product today is the <em>website</em> (see ui_kits/web). Treat this as a sketch, not canon.</p>
      <div className="hint"><b>0</b><span>The launch screen opens first — tap to skip the splash.</span></div>
      <div className="hint"><b>1</b><span>Run the 60-second diagnosis to reach the app.</span></div>
      <div className="hint"><b>2</b><span>Tap a session on <em>Today</em> to play the timer-driven flow.</span></div>
      <div className="hint"><b>3</b><span>Open <em>Body</em> to explore muscles on the body map.</span></div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.Fragment><App /><KitCaption /></React.Fragment>
);
