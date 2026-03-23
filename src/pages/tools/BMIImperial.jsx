import React, { useState } from 'react';
import { Activity, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BMIImperial = () => {
  const navigate = useNavigate();
  const [lb, setLb] = useState(150);
  const [inch, setInch] = useState(70);

  const bmi = () => (703 * lb) / (inch * inch);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>BMI (IMPERIAL)</h1>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '40px' }}>
           <div><label style={{ color: 'var(--text-muted)' }}>WEIGHT (LBS)</label><input type="number" value={lb} onChange={e => setLb(e.target.value)} className="input-field" /></div>
           <div><label style={{ color: 'var(--text-muted)' }}>HEIGHT (IN)</label><input type="number" value={inch} onChange={e => setInch(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ padding: '40px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px', fontSize: '5rem', color: '#fff', fontWeight: 900 }}>{bmi().toFixed(1)}</div>
      </div>
    </div>
  );
};

export default BMIImperial;
