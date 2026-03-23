import React, { useState } from 'react';
import { Type, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TextDiffSimple = () => {
  const navigate = useNavigate();
  const [a, setA] = useState('MISSION A');
  const [b, setB] = useState('MISSION B');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>SIGNAL DIFF</h1>
        <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
           <textarea value={a} onChange={e => setA(e.target.value)} className="input-field" style={{ height: '80px' }} />
           <textarea value={b} onChange={e => setB(e.target.value)} className="input-field" style={{ height: '80px' }} />
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '2rem', fontWeight: 900 }}>{a === b ? 'MATCH' : 'VARIANCE'}</div>
        <p style={{ color: 'var(--text-muted)' }}>BINARY SIGNAL COMPARISON PROTOCOL</p>
      </div>
    </div>
  );
};

export default TextDiffSimple;
