import React, { useState } from 'react';
import { Hash, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RandomNumGen = () => {
  const navigate = useNavigate();
  const [min, setMin] = useState(1);
  const [max, setMax] = useState(100);
  const [res, setRes] = useState(null);

  const gen = () => setRes(Math.floor(Math.random() * (max - min + 1)) + Number(min));

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '40px' }}>RANDOM NUMBER</h1>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '30px' }}>
           <div><label style={{ color: 'var(--text-muted)' }}>MIN</label><input type="number" value={min} onChange={e => setMin(e.target.value)} className="input-field" style={{ width: '120px', textAlign: 'center' }} /></div>
           <div><label style={{ color: 'var(--text-muted)' }}>MAX</label><input type="number" value={max} onChange={e => setMax(e.target.value)} className="input-field" style={{ width: '120px', textAlign: 'center' }} /></div>
        </div>
        <button onClick={gen} className="btn-primary" style={{ padding: '15px 50px', marginBottom: '30px' }}>GENERATE</button>
        {res !== null && <div className="animate-scale-in" style={{ fontSize: '6rem', color: '#fff', fontWeight: 900 }}>{res}</div>}
      </div>
    </div>
  );
};

export default RandomNumGen;
