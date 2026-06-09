/* ui_kits/app/components/Icons.jsx
   Line icons in the Lucide style (1.9 stroke, round caps) — the README's
   recommended substitute set. Pure SVG, no dependency. <Icon name="home" /> */

const NEG_ICON_PATHS = {
  home:      'M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z|M9 22V12h6v10',
  activity:  'M22 12h-4l-3 9L9 3l-3 9H2',
  body:      'M9 20l3-6 3 6|M6 8l6 2 6-2|M12 10v4',     // + circle head added separately
  back:      'M12 19l-7-7 7-7|M19 12H5',
  play:      'M6 3l14 9-14 9z',
  pause:     'M14 4h3v16h-3z|M7 4h3v16H7z',
  check:     'M20 6 9 17l-5-5',
  flame:     'M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z',
  x:         'M18 6 6 18|M6 6l12 12',
  chevron:   'M9 18l6-6-6-6',
  bell:      'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9|M10.3 21a1.94 1.94 0 0 0 3.4 0',
  clock:     'M12 12V6|M12 12l4 2',
  info:      'M12 16v-4|M12 8h.01',
  target:    '',  // circles only
  sunrise:   'M12 2v6|M5.6 11l1 1|M2 16h2|M20 16h2|M17.4 12l1-1|M22 20H2|M8 8l4-4 4 4|M16 16a4 4 0 0 0-8 0',
  sun:       'M12 2v2|M12 20v2|M4.9 4.9l1.4 1.4|M17.7 17.7l1.4 1.4|M2 12h2|M20 12h2|M6.3 17.7l-1.4 1.4|M19.1 4.9l-1.4 1.4',
  moon:      'M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z',
  sparkle:   'M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17l-1.9-5.1L4.5 10l5.6-1.4z',
  share:     'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8|M16 6l-4-4-4 4|M12 2v13',
};

function Icon({ name, size = 22, color = 'currentColor', fill = 'none', strokeWidth = 1.9, style }) {
  const raw = NEG_ICON_PATHS[name] || '';
  const paths = raw ? raw.split('|') : [];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={color}
         strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" style={style}>
      {name === 'body'   && <circle cx="12" cy="5" r="1.4" />}
      {name === 'clock'  && <circle cx="12" cy="12" r="10" />}
      {name === 'info'   && <circle cx="12" cy="12" r="10" />}
      {name === 'play'   && null}
      {name === 'target' && <><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.4" fill={color} /></>}
      {paths.map((d, i) => <path key={i} d={d} fill={name === 'play' ? color : fill} />)}
    </svg>
  );
}

window.Icon = Icon;
