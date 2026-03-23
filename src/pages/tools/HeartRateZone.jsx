import React, { useState } from 'react';
import { Activity, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HeartRateZone = () => {
  const navigate = useNavigate();
  const [age, setAge] = useState(25);

  const max = 220 - age;

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>HEART ZONES</h1>
        <input type="number" value={age} onChange={e => setAge(e.target.value)} className="input-field" style={{ marginBottom: '30px', textAlign: 'center' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
          <div className="glass-panel" style={{ padding: '15px' }}>
            <div style={{ color: 'var(--primary-red)', fontSize: '1.2rem', fontWeight: 900 }}>{(max * 0.6).toFixed(0)}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.6rem' }}>WARMUP</div>
          </div>
          <div className="glass-panel" style={{ padding: '15px' }}>
            <div style={{ color: 'var(--primary-red)', fontSize: '1.2rem', fontWeight: 900 }}>{(max * 0.75).toFixed(0)}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.6rem' }}>CARDIO</div>
          </div>
          <div className="glass-panel" style={{ padding: '15px' }}>
            <div style={{ color: 'var(--primary-red)', fontSize: '1.2rem', fontWeight: 900 }}>{(max * 0.9).toFixed(0)}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.6rem' }}>EXTREME</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeartRateZone;
