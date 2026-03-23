import React, { useState } from 'react';
import { Activity, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BSACalculator = () => {
  const navigate = useNavigate();
  const [w, setW] = useState(70);
  const [h, setH] = useState(175);

  const bsa = () => Math.sqrt((w * h) / 3600); // Mosteller formula

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>SURFACE AREA</h1>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '40px' }}>
           <div><label style={{ color: 'var(--text-muted)' }}>WEIGHT (KG)</label><input type="number" value={w} onChange={e => setW(e.target.value)} className="input-field" /></div>
           <div><label style={{ color: 'var(--text-muted)' }}>HEIGHT (CM)</label><input type="number" value={h} onChange={e => setH(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ padding: '30px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px' }}>
           <div style={{ color: 'var(--primary-red)', fontWeight: 800 }}>BODY SURFACE MAGNITUDE</div>
           <div style={{ fontSize: '4.5rem', color: '#fff', fontWeight: 900 }}>{bsa().toFixed(2)} <span style={{ fontSize: '1.5rem' }}>m²</span></div>
        </div>
      </div>
    </div>
  );
};

export default BSACalculator;
