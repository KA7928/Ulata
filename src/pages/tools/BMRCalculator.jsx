import React, { useState } from 'react';
import { Activity, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BMRCalculator = () => {
  const navigate = useNavigate();
  const [w, setW] = useState(70);
  const [h, setH] = useState(175);
  const [a, setA] = useState(25);
  const [g, setG] = useState('M');

  const bmr = () => {
    if (g === 'M') return (10 * w) + (6.25 * h) - (5 * a) + 5;
    return (10 * w) + (6.25 * h) - (5 * a) - 161;
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>BMR CALCULATOR</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', textAlign: 'left', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>WEIGHT (KG)</label><input type="number" value={w} onChange={e => setW(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>HEIGHT (CM)</label><input type="number" value={h} onChange={e => setH(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>AGE</label><input type="number" value={a} onChange={e => setA(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>GENDER</label><select value={g} onChange={e => setG(e.target.value)} className="input-field"><option value="M">MALE</option><option value="F">FEMALE</option></select></div>
        </div>
        <div style={{ padding: '30px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px' }}>
          <div style={{ color: 'var(--primary-red)', fontWeight: 800 }}>DAILY CALORIC BASELINE</div>
          <div style={{ fontSize: '3.5rem', color: '#fff', fontWeight: 900 }}>{bmr().toFixed(0)} <span style={{ fontSize: '1rem' }}>kcal/day</span></div>
        </div>
      </div>
    </div>
  );
};

export default BMRCalculator;
