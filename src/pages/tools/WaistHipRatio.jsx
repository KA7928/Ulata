import React, { useState } from 'react';
import { Activity, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WaistHipRatio = () => {
  const navigate = useNavigate();
  const [w, setW] = useState(30);
  const [h, setH] = useState(35);

  const ratio = (w / h).toFixed(2);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>WAIST-HIP RATIO</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>WAIST</label><input type="number" value={w} onChange={e => setW(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>HIP</label><input type="number" value={h} onChange={e => setH(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{ratio}</div>
        <p style={{ color: 'var(--text-muted)' }}>BIOLOGICAL SHAPE INDEX</p>
      </div>
    </div>
  );
};

export default WaistHipRatio;
