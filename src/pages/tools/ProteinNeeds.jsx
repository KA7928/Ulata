import React, { useState } from 'react';
import { Activity, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProteinNeeds = () => {
  const navigate = useNavigate();
  const [kg, setKg] = useState(70);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>PROTEIN NEEDS</h1>
        <input type="number" value={kg} onChange={e => setKg(e.target.value)} className="input-field" style={{ marginBottom: '30px', textAlign: 'center' }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '20px' }}>
             <div style={{ color: 'var(--primary-red)', fontSize: '2rem', fontWeight: 900 }}>{(kg * 2.2).toFixed(0)}g</div>
             <div style={{ color: 'var(--text-muted)' }}>ATHLETE LOAD</div>
          </div>
          <div className="glass-panel" style={{ padding: '20px' }}>
             <div style={{ color: 'var(--primary-red)', fontSize: '2rem', fontWeight: 900 }}>{(kg * 1.2).toFixed(0)}g</div>
             <div style={{ color: 'var(--text-muted)' }}>ACTIVE BASE</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProteinNeeds;
