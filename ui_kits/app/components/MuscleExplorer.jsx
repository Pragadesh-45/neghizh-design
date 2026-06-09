/* ui_kits/app/components/MuscleExplorer.jsx — body map + bottom-sheet detail */

function BodyMap({ activeRegion, onPick }) {
  // simple stylised front-body silhouette; muscle zones are tappable hotspots
  const zone = (id, cx, cy, rx, ry) => {
    const on = activeRegion === id;
    return (
      <ellipse key={id} cx={cx} cy={cy} rx={rx} ry={ry}
        fill={on ? 'var(--red)' : 'var(--muscle-fill)'}
        stroke={on ? 'var(--red)' : 'var(--muscle-stroke)'} strokeWidth="1.5"
        opacity={on ? 0.95 : 0.85}
        style={{ cursor: 'pointer', transition: 'all .2s ease', filter: on ? 'drop-shadow(0 0 8px rgba(184,50,50,.6))' : 'none' }}
        onClick={() => onPick(id)} />
    );
  };
  return (
    <svg viewBox="0 0 200 380" style={{ width: '100%', maxWidth: 230, display: 'block', margin: '0 auto' }}>
      {/* body silhouette */}
      <g fill="var(--body-fill)">
        <circle cx="100" cy="32" r="20" />
        <rect x="92" y="50" width="16" height="14" rx="5" />
        {/* torso */}
        <path d="M68 66 Q100 58 132 66 L138 96 Q140 150 130 188 L70 188 Q60 150 62 96 Z" />
        {/* arms */}
        <path d="M68 70 Q52 78 48 120 L44 168 Q43 178 50 178 Q57 178 58 168 L64 122 Q66 92 74 80 Z" />
        <path d="M132 70 Q148 78 152 120 L156 168 Q157 178 150 178 Q143 178 142 168 L136 122 Q134 92 126 80 Z" />
        {/* legs */}
        <path d="M70 188 L96 188 L94 286 Q92 332 86 360 Q84 368 78 368 Q72 368 72 360 L70 286 Z" />
        <path d="M104 188 L130 188 L130 286 L128 360 Q128 368 122 368 Q116 368 114 360 Q108 332 106 286 Z" />
      </g>
      {/* muscle hotspots */}
      {zone('chest', 100, 90, 26, 14)}
      {zone('hip',   100, 168, 30, 13)}
      {zone('glute', 100, 210, 24, 14)}
      {zone('back',  100, 130, 22, 18)}
    </svg>
  );
}

function MuscleExplorer() {
  const [active, setActive] = useState('iliopsoas');
  const [sheet, setSheet] = useState(true);
  const m = MUSCLES.find(x => x.id === active);

  function pickRegion(region) {
    const found = MUSCLES.find(x => x.region === region);
    if (found) { setActive(found.id); setSheet(true); }
  }

  return (
    <>
      <StatusBar />
      <div className="screen" style={{ position: 'relative' }}>
        <div className="pad fade-up">
          <Eyebrow dot style={{ marginTop: 6, marginBottom: 8 }}>Muscle explorer</Eyebrow>
          <div className="t-h2" style={{ fontSize: 28, marginBottom: 4 }}>What sitting<br />did to you.</div>
          <div className="t-body-m muted" style={{ marginBottom: 8 }}>Tap a highlighted zone to see how desk work changed it.</div>
        </div>

        {/* body map stage */}
        <div style={{ position: 'relative', padding: '0 22px 18px' }}>
          <div className="aurora-blob" style={{ width: 240, height: 240, background: 'var(--red-glow)', top: 30, left: '50%', transform: 'translateX(-50%)' }} />
          <div className="card" style={{ position: 'relative', background: 'linear-gradient(180deg,#0e1b2a,#0a141f)', border: '1px solid rgba(74,144,196,.25)', padding: '18px 12px', overflow: 'hidden' }}>
            <div className="noise" style={{ opacity: .04 }} />
            <BodyMap activeRegion={m.region} onPick={pickRegion} />
            {/* chip rail */}
            <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginTop: 6 }}>
              {MUSCLES.map(x => (
                <button key={x.id} onClick={() => { setActive(x.id); setSheet(true); }}
                  className="muscle-chip"
                  style={{ cursor: 'pointer', background: active === x.id ? 'var(--red)' : 'rgba(184,50,50,.14)',
                           color: active === x.id ? '#fff' : 'var(--red-dim)',
                           border: '1px solid rgba(184,50,50,.4)' }}>
                  {x.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* bottom sheet */}
        {sheet && (
          <div style={{ position: 'absolute', inset: 0, zIndex: 50, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', pointerEvents: 'none' }}>
            <div className="modal-sheet" style={{ pointerEvents: 'auto', maxWidth: '100%', borderRadius: '24px 24px 0 0', paddingBottom: 28 }}>
              <div className="modal-handle" />
              <div className="rowb" style={{ alignItems: 'flex-start' }}>
                <div>
                  <div className="t-h3">{m.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--red)', fontStyle: 'italic', marginTop: 2 }}>{m.sci}</div>
                </div>
                <button className="iconbtn" onClick={() => setSheet(false)}><Icon name="x" size={17} /></button>
              </div>
              <div className="t-body-s muted" style={{ margin: '12px 0 14px' }}>{m.body}</div>
              <div style={{ background: 'var(--red-light)', border: '1px solid rgba(184,50,50,.2)', borderRadius: 'var(--r-md)', padding: '11px 13px', display: 'flex', gap: 10 }}>
                <Icon name="info" size={18} color="var(--red)" style={{ flexShrink: 0, marginTop: 1 }} />
                <div className="t-body-s" style={{ color: 'var(--text-2)' }}>
                  <strong style={{ color: 'var(--red)' }}>Desk alert — </strong>{m.alert}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

window.MuscleExplorer = MuscleExplorer;
