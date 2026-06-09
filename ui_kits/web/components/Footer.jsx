/* ui_kits/web/components/Footer.jsx — site footer (mirrors repo Footer.tsx) */

function Footer() {
  return (
    <footer style={{ position:'relative', overflow:'hidden' }}>
      <div style={{ position:'absolute', top:0, left:0, right:0, height:1, background:'linear-gradient(90deg, transparent, rgba(194,59,59,0.4), rgba(45,97,143,0.3), rgba(224,96,64,0.25), transparent)' }} />
      <div style={{ position:'absolute', top:-30, left:0, right:0, height:60, background:'linear-gradient(180deg, transparent 0%, rgba(194,59,59,0.04) 40%, rgba(45,97,143,0.03) 70%, transparent 100%)', filter:'blur(8px)', pointerEvents:'none' }} />
      <div style={{ padding:'24px 32px', display:'flex', justifyContent:'space-between', alignItems:'center', fontSize:12, color:'var(--text-3)', position:'relative', zIndex:1 }}>
        <div style={{ display:'flex', alignItems:'center', gap:16 }}>
          <span style={{ fontFamily:'var(--font-head)', fontWeight:600, fontSize:14, color:'var(--text-2)' }}>Neghizh</span>
          <span>© 2026</span>
          <span>Made in Bengaluru</span>
        </div>
        <div style={{ display:'flex', alignItems:'center', gap:12 }}>
          <span>neghizh.com</span>
          <a href="https://github.com/Pragadesh-45" target="_blank" rel="noopener noreferrer"
            style={{ display:'flex', alignItems:'center', gap:5, color:'var(--text-3)', textDecoration:'none', fontSize:12, transition:'color .15s' }}
            onMouseEnter={e=>(e.currentTarget.style.color='var(--text-2)')}
            onMouseLeave={e=>(e.currentTarget.style.color='var(--text-3)')}>
            <IconGithub size={13} />
            Built by @Pragadesh-45
          </a>
        </div>
      </div>
    </footer>
  );
}

window.Footer = Footer;
