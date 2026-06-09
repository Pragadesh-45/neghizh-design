/* ui_kits/app/components/Session.jsx — full-screen session player */

function Session({ session, onClose, onComplete }) {
  const list = STRETCHES.slice(0, session ? session.count : 5);
  const [idx, setIdx] = useState(0);
  const [secs, setSecs] = useState(list[0].secs);
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState('stretch'); // stretch | rest | done
  const [rest, setRest] = useState(0);

  // countdown
  useEffect(() => {
    if (paused || phase !== 'stretch') return;
    if (secs <= 0) { goRest(); return; }
    const t = setTimeout(() => setSecs(s => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secs, paused, phase]);

  // rest countdown
  useEffect(() => {
    if (phase !== 'rest') return;
    if (rest <= 0) { nextStretch(); return; }
    const t = setTimeout(() => setRest(r => r - 1), 1000);
    return () => clearTimeout(t);
  }, [rest, phase]);

  function goRest() {
    if (idx + 1 >= list.length) { setPhase('done'); return; }
    setPhase('rest'); setRest(5);
  }
  function nextStretch() {
    const n = idx + 1;
    setIdx(n); setSecs(list[n].secs); setPhase('stretch');
  }
  function skip() { if (phase === 'stretch') goRest(); else nextStretch(); }

  const cur = list[idx];
  const ringProgress = phase === 'stretch' ? secs / cur.secs : 1;

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 80, background: 'var(--bg)', display: 'flex', flexDirection: 'column' }}>
      <StatusBar />

      {/* DONE — pain check-in */}
      {phase === 'done' ? (
        <div className="screen">
          <div className="pad fade-up" style={{ minHeight: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center', marginBottom: 26 }}>
              <span style={{ fontSize: 72, display: 'inline-block', animation: 'pop .5s ease both' }}>🎉</span>
            </div>
            <div className="t-h2" style={{ fontSize: 32, textAlign: 'center', marginBottom: 8 }}>Spine: unclenched.</div>
            <div className="t-body-m muted" style={{ textAlign: 'center', marginBottom: 26 }}>
              That's a win your chair won't like. How's the hip feeling now?
            </div>
            <div className="col" style={{ gap: 10, marginBottom: 26 }}>
              <OptionRow emoji="😀" title="Loose as butter" desc="Noticeably more open" selected onClick={() => {}} />
              <OptionRow emoji="🙂" title="A bit less rusty" desc="Small improvement" onClick={() => {}} />
              <OptionRow emoji="😐" title="Still a plank" desc="No change yet" onClick={() => {}} />
            </div>
            <Btn variant="primary" size="lg" full onClick={onComplete}>Log session →</Btn>
          </div>
        </div>
      ) : (
        <>
          {/* header */}
          <div className="appbar" style={{ paddingTop: 4 }}>
            <button className="iconbtn" onClick={onClose}><Icon name="x" size={19} /></button>
            <div style={{ flex: 1 }}>
              <ProgressBar value={((idx + (phase === 'rest' ? 1 : 0)) / list.length) * 100} />
            </div>
            <span className="t-label muted3" style={{ minWidth: 38, textAlign: 'right' }}>{idx + 1}/{list.length}</span>
          </div>

          {phase === 'rest' ? (
            <div className="screen">
              <div className="pad" style={{ minHeight: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18 }}>
                <Eyebrow>Rest</Eyebrow>
                <div className="t-display t-grad-static" style={{ fontSize: 88 }}>{rest}</div>
                <div className="t-body-m muted" style={{ textAlign: 'center' }}>Next: <strong style={{ color: 'var(--text)' }}>{list[idx + 1].name}</strong></div>
                <button className="btn btn-secondary btn-sm" onClick={nextStretch}>Skip rest →</button>
              </div>
            </div>
          ) : (
            <div className="screen">
              <div className="pad" style={{ minHeight: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12, paddingBottom: 24 }}>

                <div style={{ textAlign: 'center' }}>
                  <span className="stretch-emoji-lg" style={{ fontSize: 96 }}>{cur.emoji}</span>
                  <div className="t-h2" style={{ fontSize: 30, marginBottom: 10 }}>{cur.name}</div>
                  <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap' }}>
                    {cur.muscles.map(m => <MuscleChip key={m}>{m}</MuscleChip>)}
                  </div>
                </div>

                <div className="card-surface" style={{ textAlign: 'center', padding: '16px 18px', margin: '4px 0' }}>
                  <div className="t-body-m muted">{cur.cue}</div>
                </div>

                <TimerRing progress={ringProgress} label={secs} size={158} />

                <div style={{ display: 'flex', gap: 12, width: '100%' }}>
                  <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => setPaused(p => !p)}>
                    <Icon name={paused ? 'play' : 'pause'} size={17} /> {paused ? 'Resume' : 'Pause'}
                  </button>
                  <button className="btn btn-red-accent" style={{ flex: 1 }} onClick={skip}>Skip →</button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

window.Session = Session;
