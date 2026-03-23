import React, { useState } from 'react';
import { Type, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WordCounter = () => {
  const navigate = useNavigate();
  const [txt, setTxt] = useState('');

  const stats = {
    chars: txt.length,
    words: txt.trim() ? txt.trim().split(/\s+/).length : 0,
    lines: txt.split('\n').filter(l => l).length
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>WORD COUNTER</h1>
        <textarea value={txt} onChange={e => setTxt(e.target.value)} className="input-field" style={{ height: '200px', marginBottom: '30px' }} placeholder="PASTE MISSION DATA..." />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
           <div className="glass-panel" style={{ padding: '20px' }}><div style={{ color: 'var(--primary-red)' }}>WORDS</div><div style={{ fontSize: '2rem', color: '#fff' }}>{stats.words}</div></div>
           <div className="glass-panel" style={{ padding: '20px' }}><div style={{ color: 'var(--primary-red)' }}>CHARS</div><div style={{ fontSize: '2rem', color: '#fff' }}>{stats.chars}</div></div>
           <div className="glass-panel" style={{ padding: '20px' }}><div style={{ color: 'var(--primary-red)' }}>LINES</div><div style={{ fontSize: '2rem', color: '#fff' }}>{stats.lines}</div></div>
        </div>
      </div>
    </div>
  );
};

export default WordCounter;
