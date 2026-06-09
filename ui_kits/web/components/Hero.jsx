/* ui_kits/web/components/Hero.jsx — landing hero (mirrors repo Hero.tsx) */

function HeroMesh() {
  return (
    <div aria-hidden style={{ position:'absolute', inset:0, pointerEvents:'none', zIndex:0 }}>
      <div style={{ position:'absolute', top:'5%', left:'-8%', width:650, height:550,
        borderRadius:'62% 38% 55% 45% / 48% 58% 42% 52%',
        background:'radial-gradient(at 40% 40%, rgba(194,59,59,0.22) 0%, rgba(194,59,59,0.07) 45%, transparent 70%)',
        filter:'blur(50px)', animation:'aurora-drift 13s ease-in-out infinite' }} />
      <div style={{ position:'absolute', top:'35%', right:'-5%', width:480, height:420,
        borderRadius:'48% 52% 38% 62% / 54% 46% 58% 42%',
        background:'radial-gradient(at 45% 35%, rgba(224,96,64,0.14) 0%, rgba(160,40,20,0.05) 50%, transparent 70%)',
        filter:'blur(55px)', animation:'aurora-drift 17s ease-in-out infinite reverse' }} />
      <div style={{ position:'absolute', bottom:'10%', right:'10%', width:380, height:300,
        borderRadius:'55% 45% 48% 52% / 42% 58% 44% 56%',
        background:'radial-gradient(at 45% 40%, rgba(45,97,143,0.12) 0%, rgba(30,67,112,0.04) 50%, transparent 70%)',
        filter:'blur(45px)', animation:'aurora-drift 11s ease-in-out infinite', animationDelay:'-4s' }} />
      <div style={{ position:'absolute', top:'18%', right:'12%', width:120, height:120, borderRadius:'50%',
        background:'radial-gradient(circle at 38% 32%, rgba(194,59,59,0.35) 0%, rgba(194,59,59,0.10) 40%, transparent 80%)',
        filter:'blur(18px)', animation:'aurora-drift 9s ease-in-out -2s infinite' }} />
      <div style={{ position:'absolute', top:'55%', right:'22%', width:80, height:80, borderRadius:'50%',
        background:'radial-gradient(circle at 35% 30%, rgba(45,97,143,0.30) 0%, transparent 75%)',
        filter:'blur(14px)', animation:'aurora-drift 12s ease-in-out -6s infinite reverse' }} />
      <div style={{ position:'absolute', inset:0, backgroundImage:'repeating-linear-gradient(135deg, rgba(194,59,59,0.018) 0px, rgba(194,59,59,0.018) 1px, transparent 1px, transparent 14px)' }} />
    </div>
  );
}

function Hero({ onNav }) {
  const { isDark } = useTheme();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);
  const [shake, setShake] = useState(false);

  function submit() {
    if (!email || !email.includes('@')) { setShake(true); setTimeout(()=>setShake(false),400); return; }
    setSubmitted(true); setEmail('');
  }
  const muscles = [
    { name:'Hip Flexors', s:'high' }, { name:'Neck / SCM', s:'high' },
    { name:'Shoulders', s:'med' }, { name:'Lower Back', s:'high' },
    { name:'Chest', s:'med' }, { name:'Hamstrings', s:'med' },
    { name:'Wrist Flexors', s:'low' }, { name:'Trapezius', s:'high' },
  ];
  const dotColor = s => s==='high' ? 'var(--red)' : s==='med' ? '#E06040' : '#2D618F';

  return (
    <section className="neg-section-in" style={{ minHeight:'100vh', display:'flex', flexDirection:'column',
      justifyContent:'center', padding:'120px 32px 80px', maxWidth:1200, margin:'0 auto', position:'relative', overflow:'hidden' }}>
      <HeroMesh />
      <div style={{ position:'relative', zIndex:1, display:'grid', gridTemplateColumns:'1fr 420px', gap:48, alignItems:'center' }}>

        {/* LEFT */}
        <div>
          <div style={{ display:'flex', alignItems:'center', gap:10, marginBottom:28, flexWrap:'wrap' }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8 }}>
              <span style={{ width:6, height:6, borderRadius:'50%', background:'var(--red)', animation:'pulse-dot 2.5s ease-in-out infinite', boxShadow:'0 0 10px rgba(194,59,59,0.7)' }} />
              <span style={{ fontSize:12, color:'var(--text-3)', letterSpacing:'0.08em', textTransform:'uppercase' }}>For desk workers</span>
            </div>
            <div style={{ display:'inline-flex', alignItems:'center', gap:5, padding:'3px 10px', borderRadius:20,
              background:'rgba(45,97,143,0.12)', border:'1px solid rgba(45,97,143,0.3)' }}>
              <span style={{ width:5, height:5, borderRadius:'50%', background:'#4A90C4', animation:'pulse-dot 3s ease-in-out infinite' }} />
              <span style={{ fontSize:10, color:isDark?'rgba(120,170,210,0.9)':'rgba(30,70,120,0.75)', letterSpacing:'0.08em', textTransform:'uppercase', fontWeight:500 }}>In development</span>
            </div>
          </div>

          <h1 style={{ fontFamily:'var(--font-head)', fontSize:'clamp(44px,5vw,76px)', fontWeight:800, lineHeight:1.02, letterSpacing:'-0.04em', color:'var(--text)', marginBottom:24 }}>
            Your body remembers<br />
            <span style={{ background:'linear-gradient(135deg,#C23B3B 0%,#E06040 40%,#D04830 70%,#C23B3B 100%)', backgroundSize:'200% 200%', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', animation:'gradient-shift 6s ease infinite', display:'inline-block' }}>
              how to move.
            </span>
          </h1>

          <p style={{ fontSize:18, color:'var(--text-2)', lineHeight:1.65, maxWidth:480, marginBottom:40, fontWeight:300 }}>
            A flexibility app built for people whose bodies have quietly stiffened up after years at a desk. 37 muscle groups. Exact stretches. 5 minutes a day.
          </p>

          <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
            <button onClick={()=>onNav('.body-section')} style={{ background:'linear-gradient(135deg,#C23B3B 0%,#A02828 100%)', border:'none', color:'#fff', padding:'13px 26px', borderRadius:10, fontSize:15, fontWeight:600, fontFamily:'var(--font-head)', cursor:'pointer', letterSpacing:'-0.01em', boxShadow:'0 4px 24px rgba(194,59,59,0.35), 0 1px 4px rgba(194,59,59,0.2)', alignSelf:'flex-start', transition:'opacity .15s, box-shadow .2s, transform .15s' }}
              onMouseEnter={e=>{const el=e.currentTarget;el.style.boxShadow='0 8px 36px rgba(194,59,59,0.55), 0 2px 8px rgba(194,59,59,0.3)';el.style.transform='translateY(-1px)';}}
              onMouseLeave={e=>{const el=e.currentTarget;el.style.boxShadow='0 4px 24px rgba(194,59,59,0.35), 0 1px 4px rgba(194,59,59,0.2)';el.style.transform='translateY(0)';}}>
              Explore your body →
            </button>

            {!submitted ? (
              <div style={{ display:'flex', maxWidth:400, transform:shake?'translateX(-4px)':'none', transition:'transform .1s' }}>
                <input type="email" placeholder="your@email.com" value={email}
                  onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==='Enter'&&submit()}
                  onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
                  style={{ flex:1, background:isDark?'rgba(255,255,255,0.05)':'rgba(255,255,255,0.9)',
                    border:`1px solid ${shake?'var(--red)':focused?'var(--red-dim)':'var(--border-2)'}`, borderRight:'none',
                    borderRadius:'10px 0 0 10px', padding:'11px 14px', fontSize:14, color:'var(--text)', fontFamily:'var(--font-body)', outline:'none', backdropFilter:'blur(8px)' }} />
                <button onClick={submit} style={{ background:isDark?'rgba(255,255,255,0.08)':'rgba(0,0,0,0.06)', border:`1px solid ${focused?'var(--red-dim)':'var(--border-2)'}`, borderRadius:'0 10px 10px 0', padding:'0 18px', fontSize:13, fontWeight:600, color:'var(--text-2)', fontFamily:'var(--font-head)', cursor:'pointer', whiteSpace:'nowrap' }}>Join waitlist</button>
              </div>
            ) : (
              <div style={{ fontSize:14, fontWeight:500, background:'linear-gradient(135deg,var(--red),#E06040)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>You're on the list ✓</div>
            )}
          </div>

          {/* stats */}
          <div style={{ display:'flex', marginTop:56, padding:'24px 28px', background:isDark?'rgba(255,255,255,0.03)':'rgba(0,0,0,0.03)', backdropFilter:'blur(12px)', border:`1px solid ${isDark?'rgba(255,255,255,0.07)':'rgba(0,0,0,0.07)'}`, borderRadius:14, boxShadow:isDark?'inset 0 1px 0 rgba(255,255,255,0.05), 0 4px 24px rgba(0,0,0,0.15)':'inset 0 1px 0 rgba(255,255,255,0.8), 0 4px 24px rgba(0,0,0,0.06)' }}>
            {[{v:'37',l:'Muscle groups'},{v:'120+',l:'Stretch routines'},{v:'5 min',l:'Daily minimum'}].map((s,i)=>(
              <div key={s.l} style={{ flex:1, paddingRight:i<2?24:0, marginRight:i<2?24:0, borderRight:i<2?`1px solid ${isDark?'rgba(255,255,255,0.06)':'rgba(0,0,0,0.07)'}`:'none' }}>
                <div style={{ fontFamily:'var(--font-head)', fontWeight:800, fontSize:26, letterSpacing:'-0.04em', background:'linear-gradient(135deg,var(--text) 0%,var(--text-2) 100%)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', marginBottom:2 }}>{s.v}</div>
                <div style={{ fontSize:11, color:'var(--text-3)' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — glass card */}
        <div style={{ position:'relative', background:isDark?'rgba(255,255,255,0.04)':'rgba(255,255,255,0.7)', backdropFilter:'blur(24px) saturate(160%)', border:`1px solid ${isDark?'rgba(255,255,255,0.09)':'rgba(0,0,0,0.08)'}`, borderRadius:20, padding:28, boxShadow:isDark?'inset 0 1px 0 rgba(255,255,255,0.08), 0 8px 40px rgba(0,0,0,0.25)':'inset 0 1px 0 rgba(255,255,255,0.9), 0 8px 40px rgba(0,0,0,0.08)', overflow:'hidden' }}>
          <div aria-hidden style={{ position:'absolute', top:-40, right:-40, width:200, height:200, borderRadius:'50%', background:'radial-gradient(circle at 40% 35%, rgba(194,59,59,0.18) 0%, transparent 70%)', filter:'blur(30px)' }} />
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
            <div style={{ fontSize:12, fontWeight:600, color:'var(--text-2)', fontFamily:'var(--font-head)' }}>What we map</div>
            <div style={{ fontSize:10, color:'var(--red)', letterSpacing:'0.08em', textTransform:'uppercase', background:'rgba(194,59,59,0.1)', border:'1px solid rgba(194,59,59,0.2)', padding:'3px 8px', borderRadius:20, display:'flex', alignItems:'center', gap:4 }}>
              <span style={{ width:4, height:4, borderRadius:'50%', background:'var(--red)', animation:'pulse-dot 2.5s ease-in-out infinite' }} />Phase 1
            </div>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:6, marginBottom:20 }}>
            {muscles.map(m=>(
              <div key={m.name} style={{ display:'flex', alignItems:'center', gap:7, padding:'7px 10px', background:isDark?'rgba(255,255,255,0.03)':'rgba(0,0,0,0.02)', border:`1px solid ${isDark?'rgba(255,255,255,0.06)':'rgba(0,0,0,0.07)'}`, borderRadius:8 }}>
                <span style={{ width:5, height:5, borderRadius:'50%', flexShrink:0, background:dotColor(m.s), boxShadow:m.s==='high'?'0 0 5px rgba(194,59,59,0.6)':'none' }} />
                <span style={{ fontSize:11, color:'var(--text-2)', whiteSpace:'nowrap' }}>{m.name}</span>
              </div>
            ))}
          </div>
          <div style={{ height:1, marginBottom:16, background:`linear-gradient(90deg, transparent, ${isDark?'rgba(255,255,255,0.08)':'rgba(0,0,0,0.07)'}, transparent)` }} />
          <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
            {['37 muscle groups','Front + back','Stretch library','5-min sessions','Posture guide'].map(t=>(
              <div key={t} style={{ fontSize:10, color:'var(--text-3)', background:isDark?'rgba(255,255,255,0.04)':'rgba(0,0,0,0.03)', border:`1px solid ${isDark?'rgba(255,255,255,0.07)':'rgba(0,0,0,0.07)'}`, padding:'4px 9px', borderRadius:20 }}>{t}</div>
            ))}
          </div>
          <button onClick={()=>onNav('.body-section')} style={{ marginTop:20, width:'100%', background:'rgba(194,59,59,0.12)', border:'1px solid rgba(194,59,59,0.22)', color:'var(--red)', padding:'11px 0', borderRadius:10, fontSize:13, fontWeight:600, fontFamily:'var(--font-head)', cursor:'pointer', letterSpacing:'-0.01em' }}>Explore the body map →</button>
        </div>
      </div>
    </section>
  );
}

window.Hero = Hero;
