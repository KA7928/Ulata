import React, { useState } from 'react';
import { Activity, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HealthyWeight = () => {
  const navigate = useNavigate();
  const [h, setH] = useState(175);

  const m = (h / 100);
  const min = (18.5 * m * m).toFixed(0);
  const max = (24.9 * m * m).toFixed(0);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>TARGET MASS SYNC</h1>
        <input type="number" value={h} onChange={e => setH(e.target.value)} className="input-field" style={{ marginBottom: '30px', textAlign: 'center' }} />
        <div style={{ color: 'var(--primary-red)', fontSize: '4rem', fontWeight: 900 }}>{min} - {max} KG</div>
        <p style={{ color: 'var(--text-muted)' }}>OPTIMAL MISSION MASS RANGE</p>
      </div>
    </div>
  );
};

export default HealthyWeight;
