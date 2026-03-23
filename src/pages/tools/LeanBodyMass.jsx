import React, { useState } from 'react';
import { Activity, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LeanBodyMass = () => {
  const navigate = useNavigate();
  const [w, setW] = useState(70);
  const [f, setF] = useState(15);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>LEAN SYNC</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>WEIGHT (KG)</label><input type="number" value={w} onChange={e => setW(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>FAT %</label><input type="number" value={f} onChange={e => setF(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{(w * (1 - f/100)).toFixed(1)} KG</div>
        <p style={{ color: 'var(--text-muted)' }}>NON-ADIPOSE TISSUE MAGNITUDE</p>
      </div>
    </div>
  );
};

export default LeanBodyMass;
