import React, { useState } from 'react';
import { Activity, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BodyFatCalculator = () => {
  const navigate = useNavigate();
  const [bmi, setBmi] = useState(25);
  const [age, setAge] = useState(30);
  const [gen, setGen] = useState(1); // 1 male, 0 female

  const bodyFat = () => (1.20 * bmi) + (0.23 * age) - (10.8 * gen) - 5.4;

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>BODY FAT CALC</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>BMI</label><input type="number" value={bmi} onChange={e => setBmi(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>AGE</label><input type="number" value={age} onChange={e => setAge(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>GENDER</label><select onChange={e => setGen(Number(e.target.value))} className="input-field"><option value="1">MALE</option><option value="0">FEMALE</option></select></div>
        </div>
        <div style={{ marginTop: '40px', padding: '30px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px' }}>
           <div style={{ color: 'var(--primary-red)', fontWeight: 800 }}>ESTIMATED BODY FAT</div>
           <div style={{ fontSize: '4rem', color: '#fff', fontWeight: 900 }}>{bodyFat().toFixed(1)}%</div>
        </div>
      </div>
    </div>
  );
};

export default BodyFatCalculator;
