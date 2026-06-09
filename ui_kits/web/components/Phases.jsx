/* ui_kits/web/components/Phases.jsx — roadmap section (mirrors repo Phases.tsx) */

const PHASES = [
  { number:'01', name:'The Desk Body', tag:'Building now', active:true,
    desc:'Developers, designers, remote workers — people who build things but forget to maintain themselves. Hips locked from sitting, neck forward from screens, shoulders rounded inward. The damage is slow and silent.',
    items:['Interactive muscle map (web preview)','37 muscle groups, front & back','Desk-specific stretch library','Daily 5-minute habit sessions','Posture reset protocols'] },
  { number:'02', name:'The Long Game', tag:'Next', active:false,
    desc:'Your body at 60 is built by what you do at 30. This track is for anyone thinking in decades — sustainable mobility, joint health, and staying injury-free long before the first sign of breakdown.',
    items:['Joint-safe movement protocols','Flexibility baselines by age range','Injury prevention sequences','Long-term mobility tracking'] },
  { number:'03', name:'Move Freely', tag:'Vision', active:false,
    desc:"Full-body flexibility for everyone else — athletes who've lost range, parents chasing toddlers, students hunched over books. A movement assessment that builds your personal program from the ground up.",
    items:['Movement assessment on onboarding','Personalised daily program','Sport and activity-specific tracks','Streaks, community, accountability'] },
];

function PhaseCard({ p, isDark }) {
  const activeBg = isDark
    ? 'linear-gradient(145deg, #1E1414 0%, #160E0E 60%, rgba(194,59,59,0.06) 100%)'
    : 'linear-gradient(145deg, #FFFFFF 0%, #FDF5F5 60%, rgba(184,50,50,0.05) 100%)';
  return (
    <div style={{ background:p.active?activeBg:'var(--surface)', border:`1px solid ${p.active?'var(--red-dim)':'var(--border)'}`, borderRadius:14, padding:24, position:'relative', opacity:p.active?1:0.65, overflow:'hidden',
      boxShadow:p.active?(isDark?'0 0 40px rgba(194,59,59,0.08), inset 0 1px 0 rgba(194,59,59,0.15)':'0 0 40px rgba(184,50,50,0.06), inset 0 1px 0 rgba(184,50,50,0.12), 0 2px 16px rgba(0,0,0,0.06)'):'none' }}>
      {p.active && <div style={{ position:'absolute', top:0, left:0, right:0, height:2, background:'linear-gradient(90deg, transparent, var(--red), transparent)', borderRadius:'14px 14px 0 0' }} />}
      <div className="noise" style={{ opacity:0.025 }} />
      <div style={{ display:'flex', alignItems:'flex-start', justifyContent:'space-between', marginBottom:16, position:'relative' }}>
        <div style={{ fontFamily:'var(--font-head)', fontWeight:800, fontSize:11, letterSpacing:'0.10em',
          background:p.active?'linear-gradient(135deg, var(--red) 0%, #E06040 100%)':'none',
          WebkitBackgroundClip:p.active?'text':'unset', WebkitTextFillColor:p.active?'transparent':'var(--text-3)', backgroundClip:p.active?'text':'unset' }}>
          PHASE {p.number}
        </div>
        <div style={{ fontSize:11, fontWeight:500, background:p.active?'rgba(194,59,59,0.12)':'transparent', border:`1px solid ${p.active?'var(--red-dim)':'var(--border)'}`, color:p.active?'var(--red)':'var(--text-3)', padding:'3px 8px', borderRadius:20, display:'flex', alignItems:'center', gap:5 }}>
          {p.active && <span style={{ width:5, height:5, borderRadius:'50%', background:'var(--red)', animation:'pulse-dot 2.5s ease-in-out infinite', boxShadow:'0 0 6px rgba(194,59,59,0.7)' }} />}
          {p.tag}
        </div>
      </div>
      <h3 style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:20, letterSpacing:'-0.02em', color:'var(--text)', marginBottom:10, position:'relative' }}>{p.name}</h3>
      <p style={{ fontSize:13, color:'var(--text-2)', lineHeight:1.65, marginBottom:20, fontWeight:300, position:'relative' }}>{p.desc}</p>
      <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:p.active?20:0, position:'relative' }}>
        {p.items.map(item=>(
          <div key={item} style={{ display:'flex', alignItems:'center', gap:10, fontSize:13, color:p.active?'var(--text-2)':'var(--text-3)' }}>
            <span style={{ width:16, height:16, borderRadius:4, flexShrink:0, border:`1px solid ${p.active?'var(--red-dim)':'var(--border)'}`, background:p.active?'linear-gradient(135deg, rgba(194,59,59,0.2), rgba(194,59,59,0.08))':'transparent', display:'flex', alignItems:'center', justifyContent:'center' }}>
              {p.active && <IconCheck />}
            </span>
            <span>{item}</span>
          </div>
        ))}
      </div>
      {p.active && (
        <button style={{ width:'100%', padding:'10px 0', borderRadius:10, border:'1px solid var(--red-dim)', background:isDark?'linear-gradient(135deg, rgba(194,59,59,0.15), rgba(194,59,59,0.06))':'linear-gradient(135deg, rgba(184,50,50,0.1), rgba(184,50,50,0.04))', color:'var(--red)', fontSize:13, fontWeight:600, fontFamily:'var(--font-head)', cursor:'pointer', letterSpacing:'-0.01em', position:'relative', zIndex:1 }}>Try the muscle map →</button>
      )}
    </div>
  );
}

function Phases() {
  const { isDark } = useTheme();
  return (
    <section style={{ padding:'0 32px 96px', maxWidth:1200, margin:'0 auto' }}>
      <div style={{ marginBottom:36 }}>
        <div style={{ fontSize:11, color:'var(--text-3)', letterSpacing:'0.10em', textTransform:'uppercase', marginBottom:10 }}>The plan</div>
        <h2 style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:'clamp(22px,3vw,32px)', letterSpacing:'-0.03em', color:'var(--text)' }}>Three bodies. One app.</h2>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12 }}>
        {PHASES.map(p=><PhaseCard key={p.number} p={p} isDark={isDark} />)}
      </div>
    </section>
  );
}

window.Phases = Phases;
