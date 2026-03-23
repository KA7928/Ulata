import React, { useState } from 'react';
import { Activity, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const IdealWeightCalc = () => {
  const navigate = useNavigate();
  const [h, setH] = useState(175);
  const [g, setG] = useState('M');

  const calc = () => {
    const inchesOver5ft = (h / 2.54) - 60;
    return g === 'M' ? (50 + (2.3 * inchesOver5ft)) : (45.5 + (2.3 * inchesOver5ft));
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>IDEAL WEIGHT</h1>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '40px' }}>
           <div><label style={{ color: 'var(--text-muted)' }}>HEIGHT (CM)</label><input type="number" value={h} onChange={e => setH(e.target.value)} className="input-field" /></div>
           <div><label style={{ color: 'var(--text-muted)' }}>GENDER</label><select value={g} onChange={e => setG(e.target.value)} className="input-field"><option value="M">MALE</option><option value="F">FEMALE</option></select></div>
        </div>
        <div style={{ padding: '30px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px' }}>
           <div style={{ color: 'var(--primary-red)' }}>OPTIMAL MASS MAGNITUDE</div>
           <div style={{ fontSize: '4.5rem', color: '#fff', fontWeight: 900 }}>{calc().toFixed(1)} <span style={{ fontSize: '1.5rem' }}>kg</span></div>
        </div>
      </div>
    </div>
  );
};

export default IdealWeightCalc;
