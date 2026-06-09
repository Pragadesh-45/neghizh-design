/* ui_kits/app/components/Progress.jsx — streak calendar + benchmark */

function ProgressScreen({ streak }) {
  // build a month grid: 1..31, May 2026 starts on a Friday (index 5)
  const firstDow = 5, days = 31, today = 30;
  const cells = [];
  for (let i = 0; i < firstDow; i++) cells.push({ empty: true, key: 'e' + i });
  for (let d = 1; d <= days; d++) {
    let st = '';
    if (d <= 23) st = (d % 6 === 0) ? 'partial' : (d % 5 === 0 ? '' : 'done');
    if (d >= 24 && d < today) st = (d === 27) ? 'partial' : 'done';
    if (d === today) st = 'done today';
    if (d > today) st = 'empty-future';
    cells.push({ d, st, key: 'd' + d });
  }

  return (
    <>
      <StatusBar />
      <div className="screen">
        <div className="pad fade-up">
          <div className="t-h2" style={{ fontSize: 28, marginTop: 6, marginBottom: 18 }}>Your progress</div>

          {/* stat row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 20 }}>
            <div className="card-stat" style={{ textAlign: 'center' }}>
              <div className="t-h2" style={{ fontSize: 26 }}>{streak}</div>
              <div className="t-caption muted3">Day streak</div>
            </div>
            <div className="card-stat" style={{ textAlign: 'center' }}>
              <div className="t-h2" style={{ fontSize: 26 }}>58</div>
              <div className="t-caption muted3">Sessions</div>
            </div>
            <div className="card-stat" style={{ textAlign: 'center' }}>
              <div className="t-h2 t-grad-static" style={{ fontSize: 26 }}>+27</div>
              <div className="t-caption muted3">Benchmark</div>
            </div>
          </div>

          {/* benchmark progress */}
          <div className="card" style={{ marginBottom: 20 }}>
            <div className="rowb" style={{ marginBottom: 10 }}>
              <Eyebrow>Mobility benchmark</Eyebrow>
              <span className="t-h4" style={{ fontSize: 15 }}>68 <span className="muted3" style={{ fontWeight: 400, fontSize: 12 }}>/ 100</span></span>
            </div>
            <ProgressBar value={68} large />
            <div className="t-body-s muted" style={{ marginTop: 12 }}>
              Up from <strong style={{ color: 'var(--text)' }}>41</strong> at diagnosis. Your hip flexors are measurably looser.
            </div>
          </div>

          {/* calendar */}
          <div className="card">
            <div className="rowb" style={{ marginBottom: 14 }}>
              <span className="t-h4" style={{ fontSize: 15 }}>May 2026</span>
              <span className="pill pill-red"><Icon name="flame" size={13} color="var(--red)" fill="var(--red-light)" /> {streak}-day streak</span>
            </div>
            <div className="cal">
              {['S','M','T','W','T','F','S'].map((d, i) => <div key={'h' + i} className="dow">{d}</div>)}
              {cells.map(c => c.empty
                ? <div key={c.key} className="day empty" />
                : <div key={c.key} className={'day ' + (c.st.includes('done') ? 'done' : c.st.includes('partial') ? 'partial' : '') + (c.st.includes('today') ? ' today' : '')}>{c.d}</div>)}
            </div>
            <div style={{ display: 'flex', gap: 16, marginTop: 16 }}>
              <span className="t-caption muted3" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: 4, background: 'var(--grad-btn)' }} /> All 3</span>
              <span className="t-caption muted3" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: 4, background: 'var(--red-light)', border: '1px solid rgba(184,50,50,.25)' }} /> Partial</span>
              <span className="t-caption muted3" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ width: 12, height: 12, borderRadius: 4, background: 'var(--surface)' }} /> Missed</span>
            </div>
          </div>

          <div style={{ height: 8 }} />
        </div>
      </div>
    </>
  );
}

window.ProgressScreen = ProgressScreen;
