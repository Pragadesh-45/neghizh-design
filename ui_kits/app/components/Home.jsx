/* ui_kits/app/components/Home.jsx — the "Today" screen */

function SessionCard({ s, onStart }) {
  return (
    <button className="card" onClick={() => onStart(s)}
            style={{ display: 'flex', gap: 14, alignItems: 'center', width: '100%', textAlign: 'left',
                     cursor: 'pointer', border: s.done ? '1px solid var(--border)' : '1px solid rgba(184,50,50,.18)',
                     padding: 16, transition: 'var(--t-fast)' }}>
      <div style={{ width: 46, height: 46, borderRadius: 'var(--r-xl)', flexShrink: 0,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: s.done ? 'var(--surface)' : 'var(--red-light)',
                    border: s.done ? '1px solid var(--border)' : '1px solid rgba(184,50,50,.2)' }}>
        {s.done ? <Icon name="check" size={22} color="var(--green)" strokeWidth={2.4} />
                : <Icon name={s.icon} size={22} color="var(--red)" />}
      </div>
      <div className="col" style={{ flex: 1, gap: 2 }}>
        <div className="rowb">
          <span className="t-label muted3">{s.label}</span>
          {s.done
            ? <span className="badge badge-green"><Icon name="check" size={11} strokeWidth={3} /> Done</span>
            : <span className="t-caption muted3">{s.time}</span>}
        </div>
        <span className="t-h4" style={{ fontSize: 16 }}>{s.name}</span>
        <span className="t-caption muted">{s.mins} min · {s.count} stretches</span>
      </div>
      {!s.done && <Icon name="chevron" size={20} color="var(--text-3)" />}
    </button>
  );
}

function Home({ onStartSession, streak }) {
  const doneCount = SESSIONS.filter(s => s.done).length;
  const pct = Math.round((doneCount / SESSIONS.length) * 100);
  return (
    <>
      <StatusBar />
      <div className="screen">
        <div className="pad fade-up">

          {/* header */}
          <div className="rowb" style={{ marginTop: 6, marginBottom: 20 }}>
            <div>
              <div className="t-caption muted3">Tuesday, May 30</div>
              <div className="t-h2" style={{ fontSize: 28 }}>Afternoon, mover.</div>
            </div>
            <span className="pill pill-red"><Icon name="flame" size={14} color="var(--red)" fill="var(--red-light)" /> {streak} days</span>
          </div>

          {/* today progress glass card */}
          <div className="card-glass" style={{ position: 'relative', overflow: 'hidden', marginBottom: 22 }}>
            <div className="aurora-blob" style={{ width: 200, height: 200, background: 'var(--red-glow)', bottom: -90, right: -50 }} />
            <div style={{ position: 'relative' }}>
              <div className="rowb" style={{ marginBottom: 12 }}>
                <Eyebrow>Today's movement</Eyebrow>
                <span className="t-h4" style={{ fontSize: 15, color: 'var(--red)' }}>{doneCount}/{SESSIONS.length}</span>
              </div>
              <ProgressBar value={pct} large />
              <div className="t-body-s muted" style={{ marginTop: 12 }}>
                One down. Your <strong style={{ color: 'var(--text)' }}>desk break</strong> is next — five minutes to undo a morning of sitting very still.
              </div>
            </div>
          </div>

          {/* sessions */}
          <div className="t-label muted3" style={{ marginBottom: 12 }}>Your 3 sessions</div>
          <div className="col" style={{ gap: 10, marginBottom: 24 }}>
            {SESSIONS.map(s => <SessionCard key={s.id} s={s} onStart={onStartSession} />)}
          </div>

          {/* muscle of the day */}
          <div className="t-label muted3" style={{ marginBottom: 12 }}>Why it matters</div>
          <div className="card" style={{ display: 'flex', gap: 14, alignItems: 'center', padding: 16 }}>
            <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--body-fill)', flexShrink: 0,
                          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span className="pulse-dot" style={{ width: 12, height: 12, background: 'var(--red)' }} />
            </div>
            <div className="col" style={{ flex: 1, gap: 2 }}>
              <span className="t-h4" style={{ fontSize: 15 }}>Meet your iliopsoas</span>
              <span className="t-caption muted">The deepest hip flexor — and the troublemaker.</span>
            </div>
            <Icon name="chevron" size={20} color="var(--text-3)" />
          </div>

          <div style={{ height: 8 }} />
        </div>
      </div>
    </>
  );
}

Object.assign(window, { Home, SessionCard });
