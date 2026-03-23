import React, { useState, useEffect, useRef } from 'react';
import { Play, Square, RotateCcw, Copy } from 'lucide-react';

export const CalculatorWidget = () => {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');

  const handlePress = (val) => {
    if (val === 'C') {
      setDisplay('0'); setEquation('');
      return;
    }
    if (val === '=') {
      try {
        const res = Function('"use strict";return (' + display + ')')();
        setEquation(display + ' =');
        setDisplay(res.toString());
      } catch (e) {
        setDisplay('Error');
      }
      return;
    }
    if (display === '0' || display === 'Error') setDisplay(val);
    else setDisplay(display + val);
  };

  const btns = ['7','8','9','/','4','5','6','*','1','2','3','-','C','0','=','+'];

  return (
    <div style={{ background: 'var(--bg-darker)', padding: '24px', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--glass-border)' }}>
      <div style={{ textAlign: 'right', color: 'var(--text-muted)', minHeight: '24px', marginBottom: '8px' }}>{equation}</div>
      <div style={{ 
        background: '#000', color: 'var(--primary-red)', fontSize: '2.5rem', 
        padding: '16px', textAlign: 'right', borderRadius: 'var(--border-radius-sm)',
        marginBottom: '24px', overflow: 'hidden', whiteSpace: 'nowrap'
      }}>
        {display}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
        {btns.map(b => (
          <button 
            key={b} onClick={() => handlePress(b)}
            className="glass-panel"
            style={{ 
              padding: '24px', fontSize: '1.5rem', color: 'var(--text-main)', 
              cursor: 'pointer', background: b.match(/[/*\-+=C]/) ? 'var(--primary-red-dim)' : 'rgba(255,255,255,0.05)',
              border: b === '=' ? '1px solid var(--primary-red)' : 'none'
            }}
          >
            {b}
          </button>
        ))}
      </div>
    </div>
  );
};

export const StopwatchWidget = () => {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => setTime(t => t + 10), 10);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const mins = Math.floor((time / 60000) % 60);
  const secs = Math.floor((time / 1000) % 60);
  const ms = Math.floor((time / 10) % 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '32px', padding: '40px 0' }}>
      <div style={{ 
        fontSize: '5rem', fontWeight: 'bold', color: 'var(--primary-red)', 
        fontFamily: 'monospace', textShadow: 'var(--primary-red-glow)' 
      }}>
        {mins.toString().padStart(2, '0')}:{secs.toString().padStart(2, '0')}.{ms.toString().padStart(2, '0')}
      </div>
      <div style={{ display: 'flex', gap: '16px' }}>
        <button className="btn-primary" onClick={() => setRunning(!running)} style={{ padding: '16px 32px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          {running ? <><Square size={20} /> Stop</> : <><Play size={20} /> Start</>}
        </button>
        <button className="btn-secondary" onClick={() => { setRunning(false); setTime(0); }} style={{ padding: '16px 32px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <RotateCcw size={20} /> Reset
        </button>
      </div>
    </div>
  );
};

export const PasswordGenWidget = () => {
  const [length, setLength] = useState(16);
  const [pwd, setPwd] = useState('');

  const generate = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    let p = "";
    for(let i=0; i<length; i++) p += chars[Math.floor(Math.random() * chars.length)];
    setPwd(p);
  };

  useEffect(() => { generate(); }, [length]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <label style={{ color: 'var(--text-main)', fontSize: '1.2rem' }}>Password Length: <span style={{ color: 'var(--primary-red)', fontWeight: 'bold' }}>{length}</span></label>
        <input 
          type="range" min="8" max="64" value={length} onChange={e => setLength(e.target.value)}
          style={{ width: '200px', accentColor: 'var(--primary-red)' }}
        />
      </div>
      
      <div style={{ 
        padding: '32px', background: 'var(--bg-darker)', border: '2px solid var(--primary-red)', 
        borderRadius: 'var(--border-radius-md)', fontSize: '2rem', color: 'var(--text-main)', 
        fontFamily: 'monospace', textAlign: 'center', wordBreak: 'break-all',
        boxShadow: 'inset 0 0 20px rgba(255, 51, 51, 0.2)'
      }}>
        {pwd}
      </div>

      <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
        <button className="btn-primary" onClick={generate} style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
          <RotateCcw size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} /> Regenerate
        </button>
        <button className="btn-secondary" onClick={() => navigator.clipboard.writeText(pwd)} style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
          <Copy size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} /> Copy Password
        </button>
      </div>
    </div>
  );
};

export const ColorPickerWidget = () => {
  const [color, setColor] = useState('#ff3333');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', alignItems: 'center' }}>
      <div style={{ width: '100%', maxWidth: '300px', height: '200px', background: color, borderRadius: 'var(--border-radius-md)', boxShadow: `0 0 40px ${color}80` }} />
      <div style={{ display: 'flex', gap: '16px', width: '100%', maxWidth: '400px', alignItems: 'center' }}>
        <input type="color" value={color} onChange={e => setColor(e.target.value)} style={{ width: '80px', height: '80px', cursor: 'pointer', background: 'transparent', border: 'none' }} />
        <input type="text" className="input-field" value={color.toUpperCase()} readOnly style={{ flex: 1, fontSize: '1.5rem', textAlign: 'center', fontWeight: 'bold' }} />
        <button className="btn-primary" onClick={() => navigator.clipboard.writeText(color)}><Copy size={20} /></button>
      </div>
    </div>
  );
};

export const LiveTextWidget = ({ tool, executeFn }) => {
  const [inputVal, setInputVal] = useState('');
  const [outputVal, setOutputVal] = useState('...');
  
  useEffect(() => {
    let active = true;
    if (!inputVal) { setOutputVal('...'); return; }
    const run = async () => {
      const res = await executeFn(tool.id, { text: inputVal });
      if (active) setOutputVal(res);
    };
    run();
    return () => { active = false; };
  }, [inputVal, tool.id, executeFn]);

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '24px', minHeight: '300px' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label style={{ color: 'var(--primary-red)', fontWeight: 'bold' }}>Input Stream</label>
        <textarea 
          className="input-field" 
          value={inputVal} onChange={e => setInputVal(e.target.value)}
          placeholder={`Enter data for ${tool.title}...`}
          style={{ flex: 1, resize: 'none', background: 'rgba(0,0,0,0.5)', fontFamily: 'monospace' }}
        />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <label style={{ color: 'var(--text-muted)', fontWeight: 'bold' }}>Live Analysis</label>
        <div style={{ 
          flex: 1, padding: '24px', background: 'var(--bg-dark)', 
          border: '1px solid var(--primary-red)', borderRadius: 'var(--border-radius-md)',
          color: 'var(--text-main)', fontSize: '1.2rem', whiteSpace: 'pre-wrap', wordBreak: 'break-all',
          boxShadow: 'inset 0 0 20px rgba(255,51,51,0.1)'
        }}>
          {outputVal}
        </div>
      </div>
    </div>
  );
};

export const LiveCodeWidget = ({ tool, executeFn }) => {
  const [form, setForm] = useState({});
  const [output, setOutput] = useState('');

  const runLogic = async () => {
    if (!tool.fields || tool.fields.length === 0) return;
    const isComplete = tool.fields.every(f => form[f.name] !== undefined && form[f.name] !== '');
    if (!isComplete) {
      setOutput('// Awaiting all parameters...');
      return;
    }
    const res = await executeFn(tool.id, form);
    setOutput(res);
  };
  
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { runLogic(); }, [form]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', background: 'var(--bg-darker)', padding: '16px', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
        {tool.fields?.map(f => (
          <div key={f.name} style={{ flex: 1, minWidth: 'min-content', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--primary-red)', textTransform: 'uppercase' }}>{f.label}</span>
            {f.type === 'textarea' ? (
              <textarea 
                className="input-field" 
                placeholder={f.placeholder || `Enter ${f.label}...`}
                onChange={e => setForm(prev => ({...prev, [f.name]: e.target.value}))}
                style={{ background: 'rgba(0,0,0,0.8)', fontFamily: 'monospace' }}
              />
            ) : (
                <input 
                  className="input-field" 
                  type={f.type === 'number' ? 'number' : 'text'}
                  placeholder={f.placeholder || `Enter ${f.label}...`}
                  onChange={e => setForm(prev => ({...prev, [f.name]: e.target.value}))}
                  style={{ background: 'rgba(0,0,0,0.8)', fontFamily: 'monospace' }}
                />
            )}
          </div>
        ))}
      </div>
      
      <div style={{ 
        minHeight: '200px', background: '#0a0a0a', borderLeft: '4px solid var(--primary-red)', 
        padding: '24px', color: '#00ffcc', fontFamily: 'monospace', overflowX: 'auto',
        position: 'relative', borderRadius: '0 8px 8px 0', whiteSpace: 'pre-wrap'
      }}>
        <div style={{ position: 'absolute', top: 0, right: 0, padding: '4px 12px', background: 'var(--primary-red)', color: 'var(--text-main)', fontSize: '0.7rem', fontWeight: 'bold' }}>COMPILER OUTPUT</div>
        {output || '// Awaiting valid syntax...'}
      </div>
    </div>
  );
};

export const LiveConversionWidget = ({ tool, executeFn }) => {
  const [form, setForm] = useState({});
  const [output, setOutput] = useState('');

  const runLogic = async () => {
    if (!tool.fields || tool.fields.length === 0) return;
    const isComplete = tool.fields.every(f => form[f.name] !== undefined && form[f.name] !== '');
    if (!isComplete) {
      setOutput('= 0');
      return;
    }
    const res = await executeFn(tool.id, form);
    setOutput(res);
  };
  
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { runLogic(); }, [form]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', alignItems: 'center', padding: '24px' }}>
      <div style={{ display: 'flex', gap: '32px', width: '100%', maxWidth: '800px', alignItems: 'center', flexWrap: 'wrap' }}>
        {tool.fields?.map(f => (
          <div key={f.name} style={{ flex: 1, minWidth: '200px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>{f.label}</label>
            {f.type === 'select' ? (
              <select className="input-field" style={{ fontSize: '1.5rem', padding: '16px' }} onChange={e => setForm(p => ({...p, [f.name]: e.target.value}))}>
                <option value="">Select...</option>
                {f.options.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            ) : (
              <input className="input-field" type={f.type} style={{ fontSize: '1.5rem', padding: '16px' }} placeholder={f.placeholder} onChange={e => setForm(p => ({...p, [f.name]: e.target.value}))} />
            )}
          </div>
        ))}
      </div>
      
      <div style={{ fontSize: '4rem', color: 'var(--primary-red)', fontWeight: 'bold', textShadow: 'var(--primary-red-glow)', marginTop: '24px' }}>
        {output || '= 0'}
      </div>
    </div>
  );
};

export const CyberTerminalWidget = ({ tool, executeFn }) => {
  const [form, setForm] = useState({});
  const [lines, setLines] = useState([]);
  const [scanning, setScanning] = useState(false);

  const startScan = async () => {
    if (tool.fields && tool.fields.length > 0) {
      const isComplete = tool.fields.every(f => form[f.name] !== undefined && form[f.name] !== '');
      if (!isComplete) {
        setLines(['> ERROR: MISSING PARAMETERS.']);
        return;
      }
    }
    setScanning(true); setLines(['> INITIATING SECURE UPLINK...', '> BYPASSING FIREWALLS...']);
    setTimeout(async () => {
      setLines(prev => [...prev, '> EXTRACTING PAYLOAD...']);
      const res = await executeFn(tool.id, form);
      setTimeout(() => {
        setLines(prev => [...prev, '> SCAN COMPLETE.', ' ', res.split('\n').map(l => `> ${l}`).join('\n')]);
        setScanning(false);
      }, 1000);
    }, 800);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', gap: '16px', background: 'var(--bg-dark)', padding: '16px', borderRadius: '8px' }}>
        {tool.fields?.map(f => (
          f.type === 'select' ? (
             <select 
               key={f.name} className="input-field" 
               onChange={e => setForm(p => ({...p, [f.name]: e.target.value}))}
               style={{ flex: 1, border: '1px solid #00ff00', color: '#00ff00', background: '#000' }}
             >
               <option value="">Select {f.label}</option>
               {f.options.map(o => <option key={o} value={o}>{o}</option>)}
             </select>
          ) : (
            <input 
              key={f.name} className="input-field" 
              placeholder={`SYS_${f.label.toUpperCase()}`}
              onChange={e => setForm(p => ({...p, [f.name]: e.target.value}))}
              style={{ flex: 1, border: '1px solid #00ff00', color: '#00ff00', background: '#000', fontFamily: 'monospace' }}
            />
          )
        ))}
        <button onClick={startScan} disabled={scanning} style={{ 
          background: scanning ? '#333' : 'var(--primary-red)', color: 'var(--text-main)', 
          padding: '0 32px', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: scanning ? 'default' : 'pointer'
        }}>
          {scanning ? 'SCANNING...' : 'EXECUTE'}
        </button>
      </div>
      
      <div style={{ 
        minHeight: '250px', background: '#000', border: '2px solid #00ff00', 
        padding: '24px', color: '#00ff00', fontFamily: 'monospace', borderRadius: '8px',
        boxShadow: '0 0 20px rgba(0, 255, 0, 0.1)', textShadow: '0 0 5px #00ff00'
      }}>
        {lines.length === 0 ? '> SYSTEM STANDBY. READY FOR INPUT.' : lines.map((l, i) => <div key={i} style={{ marginBottom: '8px', whiteSpace: 'pre-wrap' }}>{l}</div>)}
      </div>
    </div>
  );
};
