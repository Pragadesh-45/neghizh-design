/* ui_kits/web/components/Nav.jsx — fixed top nav with theme toggle (mirrors repo Nav) */

function ThemeToggle() {
  const { isDark, toggle } = useTheme();
  return (
    <button onClick={toggle} title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={{ width:44, height:44, borderRadius:10, background:'var(--surface)',
        border:'1px solid var(--border-2)', color:'var(--text-2)', cursor:'pointer',
        display:'flex', alignItems:'center', justifyContent:'center',
        transition:'background .15s,color .15s,border-color .15s', flexShrink:0 }}
      onMouseEnter={e=>{e.currentTarget.style.background='var(--card)';e.currentTarget.style.color='var(--text)';}}
      onMouseLeave={e=>{e.currentTarget.style.background='var(--surface)';e.currentTarget.style.color='var(--text-2)';}}>
      {isDark ? <IconSun /> : <IconMoon />}
    </button>
  );
}

function Nav({ onNav }) {
  const { isDark } = useTheme();
  const navBg = isDark
    ? 'linear-gradient(180deg, rgba(10,7,7,0.92) 0%, rgba(10,7,7,0.80) 100%)'
    : 'linear-gradient(180deg, rgba(250,246,244,0.92) 0%, rgba(250,246,244,0.80) 100%)';
  return (
    <nav style={{ position:'sticky', top:0, left:0, right:0, zIndex:100,
      borderBottom:'1px solid var(--border)', background:navBg,
      backdropFilter:'blur(16px) saturate(180%)', WebkitBackdropFilter:'blur(16px) saturate(180%)',
      padding:'0 32px', height:56, display:'flex', alignItems:'center', justifyContent:'space-between',
      boxShadow:'0 1px 0 var(--border), 0 4px 24px rgba(0,0,0,0.12)' }}>
      <div style={{ fontFamily:'var(--font-head)', fontWeight:700, fontSize:17, color:'var(--text)',
        letterSpacing:'-0.02em', display:'flex', alignItems:'center', gap:8 }}>
        Neghizh
        <span style={{ fontSize:14, fontWeight:500, fontFamily:'var(--font-body)',
          background:'linear-gradient(135deg, var(--red) 0%, #E06040 100%)',
          WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text',
          letterSpacing:'0.02em' }}>நெகிழ்</span>
      </div>
      <div style={{ display:'flex', alignItems:'center', gap:8 }}>
        <ThemeToggle />
        <button onClick={()=>onNav('.body-section')}
          style={{ background:'transparent', border:'1px solid var(--border-2)', color:'var(--text-2)',
            padding:'6px 16px', borderRadius:8, fontSize:13, fontFamily:'var(--font-body)', cursor:'pointer',
            transition:'border-color .15s,color .15s' }}
          onMouseEnter={e=>{e.currentTarget.style.color='var(--text)';}}
          onMouseLeave={e=>{e.currentTarget.style.color='var(--text-2)';}}>
          Explore muscles
        </button>
        <button onClick={()=>onNav('.waitlist-section')}
          style={{ background:'var(--red)', border:'none', color:'#fff', padding:'6px 16px',
            borderRadius:8, fontSize:13, fontWeight:500, fontFamily:'var(--font-body)', cursor:'pointer',
            transition:'opacity .15s' }}
          onMouseEnter={e=>(e.currentTarget.style.opacity='0.85')}
          onMouseLeave={e=>(e.currentTarget.style.opacity='1')}>
          Join waitlist
        </button>
      </div>
    </nav>
  );
}

Object.assign(window, { Nav, ThemeToggle });
