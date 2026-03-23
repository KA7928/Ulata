import React, { useState } from 'react';
import { Clock, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SleepCycle = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('23:00');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>SLEEP CYCLE</h1>
        <input type="time" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ marginBottom: '30px', textAlign: 'center' }} />
        <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>BEST RECOVERY MARKS:</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
          <div className="glass-panel" style={{ padding: '15px', color: 'var(--primary-red)', fontWeight: 900 }}>06:30</div>
          <div className="glass-panel" style={{ padding: '15px', color: 'var(--primary-red)', fontWeight: 900 }}>05:00</div>
          <div className="glass-panel" style={{ padding: '15px', color: 'var(--primary-red)', fontWeight: 900 }}>03:30</div>
        </div>
      </div>
    </div>
  );
};

export default SleepCycle;
