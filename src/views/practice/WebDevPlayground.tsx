import React, { useState, useEffect, useMemo } from 'react';
import Editor from '@monaco-editor/react';
import { Icon } from '../../components/ui/Icon';
import { sound } from '../../utils/audio';

interface WebTemplate {
  id: string;
  label: string;
  html: string;
  css: string;
  js: string;
}

const WEB_TEMPLATES: WebTemplate[] = [
  {
    id: 'interactive_card',
    label: 'Interactive Card',
    html: `<div class="card">
  <span class="badge">VYNTAX WEB LAB</span>
  <h1>Interactive Profile Card</h1>
  <p>Edit HTML, CSS, and JavaScript with live preview &amp; console.</p>
  <button id="counter-btn">Clicks: 0</button>
</div>`,
    css: `body {
  font-family: system-ui, sans-serif;
  background: #0f172a;
  color: #f8fafc;
  display: grid;
  place-items: center;
  min-height: 90vh;
  margin: 0;
}
.card {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 28px;
  max-width: 360px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
}
.badge {
  font-size: 11px;
  font-weight: 700;
  color: #38bdf8;
  letter-spacing: 0.08em;
}
button {
  margin-top: 12px;
  padding: 10px 18px;
  border-radius: 8px;
  border: none;
  background: #8EA8FF;
  color: #10131C;
  font-weight: 700;
  cursor: pointer;
}`,
    js: `let count = 0;
const btn = document.getElementById('counter-btn');
btn.addEventListener('click', () => {
  count += 1;
  btn.textContent = \`Clicks: \${count}\`;
  console.log('Button clicked:', count);
});`
  },
  {
    id: 'flexbox_navbar',
    label: 'Flexbox Navbar',
    html: `<header class="navbar">
  <div class="logo">VYNTAX</div>
  <nav class="links">
    <a href="#docs">Docs</a>
    <a href="#pricing">Pricing</a>
    <a href="#start" class="cta">Get Started</a>
  </nav>
</header>
<main class="hero">
  <h2>Responsive Flexbox Navigation</h2>
  <p>Toggle Mobile / Tablet / Desktop viewports above to test responsiveness.</p>
</main>`,
    css: `body { margin: 0; font-family: system-ui, sans-serif; background: #f8fafc; color: #0f172a; }
.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 24px;
  background: #0f172a;
  color: #ffffff;
  flex-wrap: wrap;
  gap: 12px;
}
.logo { font-weight: 800; letter-spacing: 0.06em; color: #8EA8FF; }
.links { display: flex; gap: 16px; align-items: center; }
.links a { color: #cbd5e1; text-decoration: none; font-size: 14px; font-weight: 600; }
.links a.cta { background: #8EA8FF; color: #10131C; padding: 6px 12px; border-radius: 6px; }
.hero { padding: 32px 24px; max-width: 640px; }`,
    js: `console.log('Navbar loaded at width:', window.innerWidth);`
  },
  {
    id: 'grid_dashboard',
    label: 'CSS Grid Dashboard',
    html: `<section class="grid">
  <div class="tile"><h3>Users</h3><p class="num">12,480</p></div>
  <div class="tile"><h3>Revenue</h3><p class="num">$48.2k</p></div>
  <div class="tile"><h3>Uptime</h3><p class="num">99.98%</p></div>
</section>`,
    css: `body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #0b1120; color: #e2e8f0; }
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 14px;
}
.tile {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 16px;
}
.num { font-size: 24px; font-weight: 800; color: #38bdf8; margin: 6px 0 0; }`,
    js: `console.log('Grid tiles:', document.querySelectorAll('.tile').length);`
  }
];

export const WebDevPlayground: React.FC = () => {
  const [activeFile, setActiveFile] = useState<'html' | 'css' | 'js'>('html');
  const [viewport, setViewport] = useState<'mobile' | 'tablet' | 'desktop'>('desktop');
  const [html, setHtml] = useState<string>(() => localStorage.getItem('vyntax_web_html') || WEB_TEMPLATES[0].html);
  const [css, setCss] = useState<string>(() => localStorage.getItem('vyntax_web_css') || WEB_TEMPLATES[0].css);
  const [js, setJs] = useState<string>(() => localStorage.getItem('vyntax_web_js') || WEB_TEMPLATES[0].js);
  const [logs, setLogs] = useState<Array<{ type: 'log' | 'error'; text: string }>>([]);
  const [runNonce, setRunNonce] = useState<number>(0);

  useEffect(() => {
    try {
      localStorage.setItem('vyntax_web_html', html);
      localStorage.setItem('vyntax_web_css', css);
      localStorage.setItem('vyntax_web_js', js);
    } catch {}
  }, [html, css, js]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.data && event.data.__vyntaxWebLog) {
        setLogs(prev => [...prev.slice(-49), { type: event.data.level === 'error' ? 'error' : 'log', text: String(event.data.text) }]);
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const srcDoc = useMemo(() => {
    const safeJs = js.replace(/<\/script>/gi, '<\\/script>');
    return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<style>${css}</style>
</head>
<body>
${html}
<script>
(function() {
  const send = (level, args) => {
    try {
      parent.postMessage({ __vyntaxWebLog: true, level, text: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }, '*');
    } catch (e) {}
  };
  const origLog = console.log;
  const origErr = console.error;
  console.log = function(...args) { send('log', args); origLog.apply(console, args); };
  console.error = function(...args) { send('error', args); origErr.apply(console, args); };
  window.onerror = function(msg, url, line) {
    send('error', [msg + ' (line ' + line + ')']);
    return false;
  };
  try {
    ${safeJs}
  } catch (err) {
    send('error', [err.name + ': ' + err.message]);
  }
})();
</script>
</body>
</html>`;
  }, [html, css, js, runNonce]);

  const handleLoadTemplate = (tpl: WebTemplate) => {
    sound.playClick();
    setLogs([]);
    setHtml(tpl.html);
    setCss(tpl.css);
    setJs(tpl.js);
    setRunNonce(n => n + 1);
  };

  const handleReset = () => {
    sound.playClick();
    handleLoadTemplate(WEB_TEMPLATES[0]);
  };

  const viewportWidth = viewport === 'mobile' ? '375px' : viewport === 'tablet' ? '768px' : '100%';

  return (
    <div style={{ display: 'flex', flex: 1, minHeight: 0, backgroundColor: '#0D1117' }}>
      {/* Left: HTML / CSS / JS Editor */}
      <div style={{ flex: '1 1 50%', display: 'flex', flexDirection: 'column', borderRight: '1px solid #21262D', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 12px', backgroundColor: '#161B22', borderBottom: '1px solid #21262D', gap: '8px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', gap: '6px' }}>
            {([
              { id: 'html', label: 'index.html' },
              { id: 'css', label: 'styles.css' },
              { id: 'js', label: 'app.js' }
            ] as const).map(tab => (
              <button
                key={tab.id}
                onClick={() => { sound.playClick(); setActiveFile(tab.id); }}
                style={{
                  padding: '5px 12px',
                  borderRadius: '6px',
                  border: activeFile === tab.id ? '1px solid #58A6FF' : '1px solid transparent',
                  backgroundColor: activeFile === tab.id ? '#0D1117' : 'transparent',
                  color: activeFile === tab.id ? '#F0F6FC' : '#8B949E',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <select
              aria-label="Starter template"
              onChange={(e) => {
                const found = WEB_TEMPLATES.find(t => t.id === e.target.value);
                if (found) handleLoadTemplate(found);
              }}
              style={{
                backgroundColor: '#21262D',
                color: '#C9D1D9',
                border: '1px solid #30363D',
                borderRadius: '6px',
                padding: '4px 8px',
                fontSize: '0.75rem'
              }}
            >
              {WEB_TEMPLATES.map(t => (
                <option key={t.id} value={t.id}>Template: {t.label}</option>
              ))}
            </select>
            <button
              onClick={handleReset}
              style={{ backgroundColor: '#21262D', border: '1px solid #30363D', color: '#C9D1D9', borderRadius: '6px', padding: '4px 10px', fontSize: '0.75rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <Icon name="refresh" size={12} /> Reset
            </button>
          </div>
        </div>

        <div style={{ flex: 1, minHeight: 0 }}>
          <Editor
            height="100%"
            language={activeFile === 'html' ? 'html' : activeFile === 'css' ? 'css' : 'javascript'}
            theme="vs-dark"
            value={activeFile === 'html' ? html : activeFile === 'css' ? css : js}
            onChange={(val) => {
              const v = val || '';
              if (activeFile === 'html') setHtml(v);
              else if (activeFile === 'css') setCss(v);
              else setJs(v);
            }}
            options={{ minimap: { enabled: false }, fontSize: 13.5, wordWrap: 'on', tabSize: 2, automaticLayout: true }}
          />
        </div>
      </div>

      {/* Right: Live Preview + Console */}
      <div style={{ flex: '1 1 50%', display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 12px', backgroundColor: '#161B22', borderBottom: '1px solid #21262D' }}>
          <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#8B949E', fontFamily: 'var(--font-mono)' }}>
            LIVE PREVIEW ({viewport.toUpperCase()})
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            {(['mobile', 'tablet', 'desktop'] as const).map(vp => (
              <button
                key={vp}
                onClick={() => { sound.playClick(); setViewport(vp); }}
                style={{
                  padding: '3px 9px',
                  borderRadius: '6px',
                  border: '1px solid #30363D',
                  backgroundColor: viewport === vp ? '#238636' : '#21262D',
                  color: '#F0F6FC',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                {vp === 'mobile' ? '375px' : vp === 'tablet' ? '768px' : '100%'}
              </button>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, backgroundColor: '#161B22', display: 'flex', justifyContent: 'center', overflow: 'auto', padding: viewport === 'desktop' ? '0' : '12px' }}>
          <iframe
            key={runNonce}
            title="Web Live Preview"
            sandbox="allow-scripts"
            srcDoc={srcDoc}
            style={{
              width: viewportWidth,
              height: '100%',
              border: viewport === 'desktop' ? 'none' : '2px solid #30363D',
              borderRadius: viewport === 'desktop' ? '0' : '10px',
              backgroundColor: '#FFFFFF'
            }}
          />
        </div>

        {/* Mini Console */}
        <div style={{ height: '140px', borderTop: '1px solid #21262D', backgroundColor: '#0D1117', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '4px 12px', backgroundColor: '#161B22', borderBottom: '1px solid #21262D' }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 700, color: '#8B949E', fontFamily: 'var(--font-mono)' }}>CONSOLE</span>
            <button onClick={() => setLogs([])} style={{ background: 'none', border: 'none', color: '#8B949E', fontSize: '0.72rem', cursor: 'pointer' }}>Clear</button>
          </div>
          <div style={{ flex: 1, overflowY: 'auto', padding: '8px 12px', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
            {logs.length === 0 ? (
              <span style={{ color: '#484F58' }}>Console output and runtime errors appear here...</span>
            ) : (
              logs.map((l, idx) => (
                <div key={idx} style={{ color: l.type === 'error' ? '#F85149' : '#79C0FF', marginBottom: '2px' }}>
                  {l.type === 'error' ? '✖ ' : '› '}
                  {l.text}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
