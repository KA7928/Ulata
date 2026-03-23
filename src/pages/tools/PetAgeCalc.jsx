import React, { useState } from 'react';
import { Activity, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PetAgeCalc = () => {
  const navigate = useNavigate();
  const [age, setAge] = useState(1);
  const [type, setType] = useState('DOG');

  const getAge = () => {
    if(type === 'DOG') return age <= 1 ? age * 15 : 15 + (age-1) * 7;
    return age * 7; // Simple cat conversion
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>PET AGE CALC</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '40px' }}>
          <input type="number" value={age} onChange={e => setAge(e.target.value)} className="input-field" style={{ width: '120px' }} />
          <select value={type} onChange={e => setType(e.target.value)} className="input-field"><option value="DOG">DOG</option><option value="CAT">CAT</option></select>
        </div>
        <div style={{ padding: '40px', background: 'rgba(5,5,5,0.7)', borderRadius: '20px' }}>
           <div style={{ color: 'var(--primary-red)' }}>EQUIVALENT HUMAN MAGNITUDE</div>
           <div style={{ fontSize: '5rem', color: '#fff', fontWeight: 900 }}>{getAge()} <span style={{ fontSize: '1.5rem' }}>YEARS</span></div>
        </div>
      </div>
    </div>
  );
};

export default PetAgeCalc;
