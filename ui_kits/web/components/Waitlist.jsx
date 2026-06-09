/* ui_kits/web/components/Waitlist.jsx — three-card "Get involved" section (mirrors WaitlistSection.tsx) */

function WaitlistCard({ children, active }) {
  return (
    <div style={{ background:'var(--surface)', border:`1px solid ${active?'var(--red-dim)':'var(--border)'}`, borderRadius:14, padding:24, display:'flex', flexDirection:'column', gap:16, flex:1 }}>
      {children}
    </div>
  );
}

function CardHead({ eyebrow, title, desc, accent }) {
  return (
    <div>
      <div style={{ fontSize:10, color:accent?'var(--red)':'var(--text-3)', letterSpacing:'0.10em', textTransform:'uppercase', fontWeight:600, marginBottom:6 }}>{eyebrow}</div>
      <div style={{ fontSize:15, fontWeight:600, color:'var(--text)', fontFamily:'var(--font-head)', letterSpacing:'-0.01em', marginBottom:4 }}>{title}</div>
      <p style={{ fontSize:12, color:'var(--text-3)', lineHeight:1.6 }}>{desc}</p>
    </div>
  );
}

function WaitlistSection() {
  const { isDark } = useTheme();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);
  const [shake, setShake] = useState(false);
  const [msgName, setMsgName] = useState('');
  const [msgText, setMsgText] = useState('');
  const [msgSent, setMsgSent] = useState(false);
  const [msgFocused, setMsgFocused] = useState(false);

  function submitWaitlist() {
    if (!email || !email.includes('@')) { setShake(true); setTimeout(()=>setShake(false),400); return; }
    setSubmitted(true); setEmail('');
  }

  return (
    <section className="waitlist-section" style={{ padding:'96px 32px', maxWidth:900, margin:'0 auto', position:'relative' }}>
      <div aria-hidden style={{ position:'absolute', inset:'-80px', background:'radial-gradient(ellipse 75% 55% at 50% 50%, rgba(194,59,59,0.12) 0%, rgba(224,96,64,0.05) 45%, transparent 70%)', pointerEvents:'none', zIndex:0, filter:'blur(30px)' }} />
      <div style={{ position:'relative', zIndex:1 }}>

        <div style={{ textAlign:'center', marginBottom:48 }}>
          <div style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:11, color:'var(--text-3)', letterSpacing:'0.10em', textTransform:'uppercase', marginBottom:20 }}>
            <span style={{ width:5, height:5, borderRadius:'50%', background:'var(--red)', animation:'pulse-dot 2.5s ease-in-out infinite', boxShadow:'0 0 6px rgba(194,59,59,0.6)' }} />
            Get involved
          </div>
          <h2 style={{ fontFamily:'var(--font-head)', fontWeight:800, fontSize:'clamp(28px,4vw,46px)', letterSpacing:'-0.04em', color:'var(--text)', lineHeight:1.1, marginBottom:12 }}>
            Your body is{' '}
            <span style={{ background:'linear-gradient(135deg,#C23B3B 0%,#E06040 55%,#C23B3B 100%)', backgroundSize:'200% 200%', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', animation:'gradient-shift 6s ease infinite', display:'inline-block' }}>waiting to move.</span>
          </h2>
          <p style={{ fontSize:15, color:'var(--text-3)', fontWeight:300, lineHeight:1.6 }}>Three ways to connect — pick what feels right.</p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12, alignItems:'stretch' }}>

          {/* Card 1 — waitlist */}
          <WaitlistCard active>
            <CardHead accent eyebrow="Join waitlist" title="Early access" desc="Get notified when we launch. Free for early users." />
            {!submitted ? (
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                <div style={{ display:'flex', flexDirection:'column', gap:8, transform:shake?'translateX(-4px)':'none', padding:4, background:focused?'rgba(194,59,59,0.06)':'var(--surface)', borderRadius:10, border:`1px solid ${shake?'var(--red)':focused?'var(--red-dim)':'var(--border-2)'}`, boxShadow:focused?'0 0 0 3px rgba(194,59,59,0.08)':'none', transition:'border-color .2s, box-shadow .2s' }}>
                  <input type="email" placeholder="your@email.com" value={email} onChange={e=>setEmail(e.target.value)} onKeyDown={e=>e.key==='Enter'&&submitWaitlist()} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
                    style={{ background:'transparent', border:'none', padding:'9px 12px', fontSize:13, color:'var(--text)', fontFamily:'var(--font-body)', outline:'none' }} />
                </div>
                <button onClick={submitWaitlist} style={{ background:'linear-gradient(135deg,#C23B3B 0%,#A02828 100%)', color:'#fff', border:'none', padding:'10px 16px', borderRadius:8, fontSize:13, fontWeight:600, fontFamily:'var(--font-head)', cursor:'pointer', letterSpacing:'-0.01em', boxShadow:'0 2px 12px rgba(194,59,59,0.3)' }}>Notify me</button>
              </div>
            ) : (
              <div style={{ fontSize:13, fontWeight:500, padding:'10px 0', background:'linear-gradient(135deg, var(--red), #E06040)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text' }}>You're on the list ✓</div>
            )}
          </WaitlistCard>

          {/* Card 2 — book a call */}
          <WaitlistCard>
            <CardHead eyebrow="Talk to the builder" title="Book a 30-min call" desc="Tell me about your body, your work setup, what's tight. Help shape what Neghizh becomes." />
            <a href="#" onClick={e=>e.preventDefault()} style={{ display:'block', textAlign:'center', background:isDark?'rgba(255,255,255,0.05)':'rgba(0,0,0,0.04)', border:'1px solid var(--border-2)', color:'var(--text)', padding:'10px 16px', borderRadius:8, fontSize:13, fontWeight:600, fontFamily:'var(--font-head)', cursor:'pointer', textDecoration:'none', letterSpacing:'-0.01em' }}>Pick a time →</a>
          </WaitlistCard>

          {/* Card 3 — message */}
          <WaitlistCard>
            <CardHead eyebrow="Send a message" title="Anything on your mind" desc="Feedback, ideas, questions, or just a hello. I read everything." />
            {!msgSent ? (
              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                <input type="text" placeholder="Your name (optional)" value={msgName} onChange={e=>setMsgName(e.target.value)}
                  style={{ background:'var(--surface)', border:'1px solid var(--border-2)', borderRadius:8, padding:'9px 12px', fontSize:13, color:'var(--text)', fontFamily:'var(--font-body)', outline:'none' }} />
                <div style={{ background:msgFocused?'rgba(194,59,59,0.04)':'var(--surface)', border:`1px solid ${msgFocused?'var(--red-dim)':'var(--border-2)'}`, borderRadius:8, transition:'border-color .2s, background .2s' }}>
                  <textarea placeholder="What's on your mind?" value={msgText} onChange={e=>setMsgText(e.target.value)} onFocus={()=>setMsgFocused(true)} onBlur={()=>setMsgFocused(false)} rows={3}
                    style={{ width:'100%', background:'transparent', border:'none', padding:'9px 12px', fontSize:13, color:'var(--text)', fontFamily:'var(--font-body)', outline:'none', resize:'none', boxSizing:'border-box' }} />
                </div>
                <button onClick={()=>msgText.trim()&&setMsgSent(true)} disabled={!msgText.trim()} style={{ background:isDark?'rgba(255,255,255,0.05)':'rgba(0,0,0,0.04)', border:'1px solid var(--border-2)', color:'var(--text)', padding:'10px 16px', borderRadius:8, fontSize:13, fontWeight:600, fontFamily:'var(--font-head)', cursor:msgText.trim()?'pointer':'default', opacity:msgText.trim()?1:0.5, letterSpacing:'-0.01em' }}>Send message</button>
              </div>
            ) : (
              <div style={{ fontSize:13, fontWeight:500, padding:'10px 0', color:'var(--text-2)' }}>Message sent — thank you ✓</div>
            )}
          </WaitlistCard>

        </div>

        <div style={{ marginTop:28, fontSize:12, color:'var(--text-3)', display:'flex', alignItems:'center', justifyContent:'center', gap:6 }}>
          <div style={{ display:'flex' }}>
            {['#C23B3B','#A02828','#7A1E1E'].map((c,i)=>(
              <span key={i} style={{ width:20, height:20, borderRadius:'50%', background:`radial-gradient(circle at 35% 35%, ${c}CC, ${c}66)`, border:'1.5px solid var(--bg)', marginLeft:i>0?-6:0 }} />
            ))}
          </div>
          <span>Be among the first to reclaim your flexibility</span>
        </div>
      </div>
    </section>
  );
}

window.WaitlistSection = WaitlistSection;
