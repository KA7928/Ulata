import React, { useState } from 'react';
import { Activity, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BodyDensity = () => {
  const navigate = useNavigate();
  const [f, setF] = useState(20);

  const dense = (1.1 - 0.0005 * f).toFixed(4);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>BODY DENSITY</h1>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '30px' }}>
          <input type="number" value={f} onChange={e => setF(e.target.value)} className="input-field" placeholder="FAT %" />
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '4rem', fontWeight: 900 }}>{dense}</div>
        <p style={{ color: 'var(--text-muted)' }}>APPROXIMATE PARTIAL DENSITY INDEX</p>
      </div>
    </div>
  );
};

export default BodyDensity;
