/* ui_kits/app/components/Primitives.jsx — shared, reusable building blocks */

const { useState, useEffect, useRef } = React;

/* ---------- phone status bar ---------- */
function StatusBar() {
  return (
    <div className="statusbar">
      <span className="time">9:41</span>
      <span className="icons">
        {/* signal */}
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5" width="3" height="7" rx="1"/><rect x="10" y="2.5" width="3" height="9.5" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1" opacity=".35"/></svg>
        {/* wifi */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor"><path d="M8.5 11.5 11 8.6a3.8 3.8 0 0 0-5 0zM3.3 5.6a8 8 0 0 1 10.4 0l1.6-1.9a10.5 10.5 0 0 0-13.6 0z"/></svg>
        {/* battery */}
        <svg width="26" height="13" viewBox="0 0 26 13" fill="none"><rect x="1" y="1" width="21" height="11" rx="3" stroke="currentColor" strokeOpacity=".4"/><rect x="3" y="3" width="15" height="7" rx="1.5" fill="currentColor"/><rect x="23.5" y="4.5" width="1.6" height="4" rx="1" fill="currentColor" fillOpacity=".4"/></svg>
      </span>
    </div>
  );
}

/* ---------- eyebrow label ---------- */
function Eyebrow({ children, dot = false, style }) {
  return (
    <div className="eyebrow" style={style}>
      {dot && <span className="pulse-dot" />}
      {children}
    </div>
  );
}

/* ---------- button ---------- */
function Btn({ variant = 'primary', size, full, children, onClick, style }) {
  const cls = `btn btn-${variant}${size ? ' btn-' + size : ''}${full ? ' btn-full' : ''}`;
  return <button className={cls} onClick={onClick} style={style}>{children}</button>;
}

/* ---------- progress bar ---------- */
function ProgressBar({ value = 0, large = false }) {
  return (
    <div className={large ? 'progress-track-lg' : 'progress-track'}>
      <div className={large ? 'progress-fill-lg' : 'progress-fill'} style={{ width: value + '%' }} />
    </div>
  );
}

/* ---------- circular timer ring ---------- */
function TimerRing({ progress = 0, label, size = 150 }) {
  const r = size / 2 - 9;
  const c = 2 * Math.PI * r;
  const off = c * (1 - progress);
  return (
    <div className="timer-ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--surface)" strokeWidth="7" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--red)" strokeWidth="7"
                strokeDasharray={c} strokeDashoffset={off} strokeLinecap="round"
                style={{ transition: 'stroke-dashoffset 1s linear' }} />
      </svg>
      <div className="timer-ring-num" style={{ fontSize: size * 0.29 }}>{label}</div>
    </div>
  );
}

/* ---------- muscle chip ---------- */
function MuscleChip({ children }) {
  return <span className="chip"><span className="pulse-dot" />{children}</span>;
}

/* ---------- selectable option row ---------- */
function OptionRow({ emoji, title, desc, selected, onClick }) {
  return (
    <button className={'opt' + (selected ? ' sel' : '')} onClick={onClick}>
      {emoji && <span className="oe">{emoji}</span>}
      <span className="col">
        <span className="ot">{title}</span>
        {desc && <span className="od">{desc}</span>}
      </span>
      <span className="chk">{selected && <Icon name="check" size={13} strokeWidth={3} />}</span>
    </button>
  );
}

Object.assign(window, { StatusBar, Eyebrow, Btn, ProgressBar, TimerRing, MuscleChip, OptionRow });
