import React, { useState } from 'react';
import { Type, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WordWrapTool = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('This is a long mission log that needs wrapping.');
  const [limit, setLimit] = useState(10);

  const wrap = () => {
    let res = '', line = '';
    val.split(' ').forEach(w => {
      if((line + w).length > limit) { res += line.trim() + '\n'; line = w + ' '; }
      else line += w + ' ';
    });
    return res + line.trim();
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>WORD WRAP SYNC</h1>
        <textarea value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ height: '100px', marginBottom: '20px' }} />
        <input type="number" value={limit} onChange={e => setLimit(e.target.value)} className="input-field" style={{ marginBottom: '20px', width: '80px', textAlign: 'center' }} />
        <pre style={{ padding: '20px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', borderRadius: '15px', textAlign: 'left', whiteSpace: 'pre-wrap', fontFamily: 'monospace' }}>{wrap()}</pre>
        <p style={{ marginTop: '10px', color: 'var(--text-muted)' }}>STRUCTURAL WIDTH CONSTRAINTS ENGAGED</p>
      </div>
    </div>
  );
};

export default WordWrapTool;
