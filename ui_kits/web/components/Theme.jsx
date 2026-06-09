/* ui_kits/web/components/Theme.jsx — dark/light theme provider (mirrors repo ThemeProvider) */
const { useState, useEffect, useContext, createContext, useRef } = React;

const DARK = {
  bg:'#0A0707', surface:'#120D0D', card:'#1A1111', card2:'#201515',
  border:'rgba(255,255,255,0.06)', border2:'rgba(255,255,255,0.10)',
  red:'#C23B3B', redDim:'#6B1F1F', redLight:'rgba(194,59,59,0.12)', redGlow:'rgba(194,59,59,0.20)',
  text:'#F0E8E8', text2:'#9A8585', text3:'#5A4A4A',
};
const LIGHT = {
  bg:'#FAF6F4', surface:'#F2EAE8', card:'#FFFFFF', card2:'#FDF0EE',
  border:'rgba(0,0,0,0.07)', border2:'rgba(0,0,0,0.12)',
  red:'#B83232', redDim:'#E8B4B4', redLight:'rgba(184,50,50,0.08)', redGlow:'rgba(184,50,50,0.15)',
  text:'#1A0E0E', text2:'#6B4B4B', text3:'#A88585',
};
const THEMES = { dark: DARK, light: LIGHT };
const ThemeCtx = createContext(null);

function applyTheme(theme, root) {
  const t = THEMES[theme];
  root.setAttribute('data-theme', theme);
  root.style.setProperty('--bg', t.bg);
  root.style.setProperty('--surface', t.surface);
  root.style.setProperty('--card', t.card);
  root.style.setProperty('--card-2', t.card2);
  root.style.setProperty('--border', t.border);
  root.style.setProperty('--border-2', t.border2);
  root.style.setProperty('--red', t.red);
  root.style.setProperty('--red-dim', t.redDim);
  root.style.setProperty('--red-light', t.redLight);
  root.style.setProperty('--red-glow', t.redGlow);
  root.style.setProperty('--text', t.text);
  root.style.setProperty('--text-2', t.text2);
  root.style.setProperty('--text-3', t.text3);
}

function ThemeProvider({ children }) {
  // scope to the kit container so the preview frame can theme itself
  const [theme, setTheme] = useState('dark');
  const rootRef = useRef(null);
  useEffect(() => {
    const root = rootRef.current || document.documentElement;
    applyTheme(theme, root);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);
  const toggle = () => setTheme(p => (p === 'dark' ? 'light' : 'dark'));
  return (
    <ThemeCtx.Provider value={{ theme, isDark: theme === 'dark', toggle }}>
      <div ref={rootRef} className="neg-root" data-theme={theme}>{children}</div>
    </ThemeCtx.Provider>
  );
}
function useTheme() { return useContext(ThemeCtx); }

Object.assign(window, { ThemeProvider, useTheme });
