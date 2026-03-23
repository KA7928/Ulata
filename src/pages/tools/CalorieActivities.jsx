import React, { useState } from 'react';
import { Zap, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CalorieActivities = () => {
  const navigate = useNavigate();
  const [kg, setKg] = useState(70);
  const [dur, setDur] = useState(60);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>ENERGY DEPLETION</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>KG</label><input type="number" value={kg} onChange={e => setKg(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>MINUTES</label><input type="number" value={dur} onChange={e => setDur(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
           <div className="glass-panel" style={{ padding: '15px' }}>
              <div style={{ color: 'var(--primary-red)', fontSize: '1.2rem', fontWeight: 900 }}>{(kg * 8 * dur/60).toFixed(0)}</div>
              <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>RUNNING</div>
           </div>
           <div className="glass-panel" style={{ padding: '15px' }}>
              <div style={{ color: 'var(--primary-red)', fontSize: '1.2rem', fontWeight: 900 }}>{(kg * 6 * dur/60).toFixed(0)}</div>
              <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>CYCLING</div>
           </div>
           <div className="glass-panel" style={{ padding: '15px' }}>
              <div style={{ color: 'var(--primary-red)', fontSize: '1.2rem', fontWeight: 900 }}>{(kg * 3 * dur/60).toFixed(0)}</div>
              <div style={{ fontSize: '0.6rem', color: 'var(--text-muted)' }}>WALKING</div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CalorieActivities;
