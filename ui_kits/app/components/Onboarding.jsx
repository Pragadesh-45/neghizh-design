/* ui_kits/app/components/Onboarding.jsx — welcome → diagnosis → result */

function Onboarding({ onDone }) {
  const [step, setStep] = useState(0);          // 0 welcome,1 pain,2 hours,3 computing,4 result
  const [pain, setPain] = useState(null);
  const [hours, setHours] = useState(null);

  useEffect(() => {
    if (step === 3) { const t = setTimeout(() => setStep(4), 2200); return () => clearTimeout(t); }
  }, [step]);

  const progress = [0, 33, 66, 100, 100][step];

  return (
    <>
      <StatusBar />
      <div className="screen">
        {step > 0 && step < 3 && (
          <div className="appbar">
            <button className="iconbtn" onClick={() => setStep(step - 1)}><Icon name="back" size={19} /></button>
            <div style={{ flex: 1 }}><ProgressBar value={progress} /></div>
            <span className="t-label muted3" style={{ minWidth: 34, textAlign: 'right' }}>{step}/2</span>
          </div>
        )}

        {/* ---------- WELCOME ---------- */}
        {step === 0 && (
          <div className="pad fade-up" style={{ minHeight: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingBottom: 40, position: 'relative', overflow: 'hidden' }}>
            <div className="aurora-blob" style={{ width: 280, height: 280, background: 'var(--red-glow)', top: -40, right: -90 }} />
            <Eyebrow dot style={{ marginBottom: 18, position: 'relative' }}>Desk worker flexibility</Eyebrow>
            <div className="t-display" style={{ fontSize: 52, marginBottom: 18, position: 'relative' }}>
              You've fused<br />to your <span className="t-grad">chair.</span>
            </div>
            <div className="t-body-l muted" style={{ marginBottom: 32, position: 'relative' }}>
              For people whose bodies quietly turned to concrete at a desk. Let's find the rusty bits and oil them.
            </div>
            <div style={{ position: 'relative' }}>
              <Btn variant="primary" size="lg" full onClick={() => setStep(1)}>Find my rusty bits →</Btn>
              <div className="t-caption muted3" style={{ textAlign: 'center', marginTop: 14 }}>60 seconds · no account · no judgement</div>
            </div>
          </div>
        )}

        {/* ---------- PAIN AREA ---------- */}
        {step === 1 && (
          <div className="pad fade-up">
            <div className="t-h2" style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>Where's it gone wrong?</div>
            <div className="t-body-m muted" style={{ marginBottom: 22 }}>Pick the bit that complains loudest after a day at the desk.</div>
            <div className="col" style={{ gap: 10 }}>
              {PAIN_AREAS.map(p => (
                <OptionRow key={p.id} emoji={p.emoji} title={p.title} desc={p.desc}
                           selected={pain === p.id} onClick={() => setPain(p.id)} />
              ))}
            </div>
            <div style={{ marginTop: 24 }}>
              <Btn variant={pain ? 'primary' : 'secondary'} full onClick={() => pain && setStep(2)}
                   style={!pain ? { opacity: .5, pointerEvents: 'none' } : {}}>Continue</Btn>
            </div>
          </div>
        )}

        {/* ---------- SITTING HOURS ---------- */}
        {step === 2 && (
          <div className="pad fade-up">
            <div className="t-h2" style={{ fontSize: 30, marginTop: 10, marginBottom: 6 }}>How long are you glued down?</div>
            <div className="t-body-m muted" style={{ marginBottom: 22 }}>On a normal day, chair to chair.</div>
            <div className="col" style={{ gap: 10 }}>
              {SITTING_HOURS.map(h => (
                <OptionRow key={h.id} title={h.title} desc={h.desc}
                           selected={hours === h.id} onClick={() => setHours(h.id)} />
              ))}
            </div>
            <div style={{ marginTop: 24 }}>
              <Btn variant={hours ? 'primary' : 'secondary'} full onClick={() => hours && setStep(3)}
                   style={!hours ? { opacity: .5, pointerEvents: 'none' } : {}}>See my diagnosis →</Btn>
            </div>
          </div>
        )}

        {/* ---------- COMPUTING ---------- */}
        {step === 3 && (
          <div className="pad" style={{ minHeight: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22 }}>
            <div className="spinner" />
            <div className="t-h3" style={{ textAlign: 'center' }}>Reading the damage…</div>
            <div className="t-body-s muted3" style={{ textAlign: 'center', maxWidth: 240 }}>Mapping the muscles your chair has quietly shortened.</div>
          </div>
        )}

        {/* ---------- RESULT ---------- */}
        {step === 4 && (
          <div className="pad fade-up">
            <Eyebrow style={{ marginTop: 12, marginBottom: 14 }}>Your diagnosis</Eyebrow>
            <div className="card-glass" style={{ position: 'relative', overflow: 'hidden', marginBottom: 16 }}>
              <div className="noise" />
              <div style={{ position: 'relative' }}>
                <div className="rowb" style={{ marginBottom: 14 }}>
                  <span className="badge badge-red"><Icon name="sparkle" size={12} /> AI personalised</span>
                  <span className="t-label muted3">Benchmark 41</span>
                </div>
                <div className="t-h2" style={{ fontSize: 30, marginBottom: 8 }}>Tight hips,<br />noodle posture.</div>
                <div className="t-body-m muted">Your prime suspect is the <strong style={{ color: 'var(--text)' }}>iliopsoas</strong>. We built a plan to bully it back to length.</div>
              </div>
            </div>

            <div className="card-stat" style={{ marginBottom: 10, display: 'flex', gap: 14, alignItems: 'center', background: 'var(--red-light)', border: '1px solid rgba(184,50,50,.2)' }}>
              <Icon name="info" size={22} color="var(--red)" />
              <div className="t-body-s" style={{ color: 'var(--text-2)' }}>
                <strong style={{ color: 'var(--red)' }}>Desk alert — </strong>
                after 8 hours of sitting, iliopsoas is measurably shorter. It pulls the lumbar spine forward.
              </div>
            </div>

            <div className="t-label muted3" style={{ margin: '20px 0 12px' }}>Your daily plan</div>
            <div className="col" style={{ gap: 8, marginBottom: 24 }}>
              {SESSIONS.map(s => (
                <div key={s.id} className="card-surface" style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '12px 14px' }}>
                  <Icon name={s.icon} size={20} color="var(--red)" />
                  <div className="col" style={{ flex: 1 }}>
                    <span className="t-h4" style={{ fontSize: 14 }}>{s.name}</span>
                    <span className="t-caption muted3">{s.label} · {s.mins} min · {s.count} stretches</span>
                  </div>
                </div>
              ))}
            </div>
            <Btn variant="primary" size="lg" full onClick={onDone}>Unstiffen me →</Btn>
            <div style={{ height: 12 }} />
          </div>
        )}
      </div>
    </>
  );
}

window.Onboarding = Onboarding;
