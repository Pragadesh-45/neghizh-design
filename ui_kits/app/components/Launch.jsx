/* ui_kits/app/components/Launch.jsx — app launch / splash screen */

function Launch({ onDone }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // animate the loading hairline, then hand off
    const start = Date.now();
    const dur = 2400;
    let raf;
    const tick = () => {
      const p = Math.min(1, (Date.now() - start) / dur);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 280);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="launch" onClick={onDone}>
      {/* ambient brand glows */}
      <div className="aurora-blob" style={{ width: 320, height: 320, background: 'var(--red-glow)', top: -70, right: -120 }} />
      <div className="aurora-blob" style={{ width: 280, height: 280, background: 'rgba(208,80,48,0.12)', bottom: 30, left: -110, animationDelay: '-4s' }} />
      <div className="noise" />

      {/* center brand lockup */}
      <div className="launch-center">
        <div className="launch-mark">
          <span className="launch-ta t-grad">நெகிழ்</span>
        </div>
        <div className="launch-word">Neghizh<span>.</span></div>
        <div className="launch-tag">Desk worker flexibility</div>
      </div>

      {/* footer: loading + signature */}
      <div className="launch-foot">
        <div className="launch-load"><span style={{ width: (progress * 100) + '%' }} /></div>
        <div className="launch-sig t-tiny">NEGHIZH · நெகிழ் · TO SOFTEN, TO LOOSEN</div>
      </div>
    </div>
  );
}

window.Launch = Launch;
