import React, { useState } from 'react';
import { Baby, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ChildBMI = () => {
  const navigate = useNavigate();
  const [kg, setKg] = useState(20);
  const [m, setM] = useState(1.1);

  const bmi = (kg / (m * m)).toFixed(1);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>CHILD BMI SYNC</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>MASS (KG)</label><input type="number" value={kg} onChange={e => setKg(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>HEIGHT (M)</label><input type="number" value={m} onChange={e => setM(e.target.value)} className="input-field" step="0.1" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{bmi}</div>
        <p style={{ color: 'var(--text-muted)' }}>DEVELOPMENTAL MASS SYNC</p>
      </div>
    </div>
  );
};

export default ChildBMI;
