import React, { useState } from 'react';
import { Calendar, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const AgeCalculator = () => {
  const navigate = useNavigate();
  const [birthDate, setBirthDate] = useState('');
  const [age, setAge] = useState(null);

  const calculateAge = () => {
    if (!birthDate) return;
    const diff = new Date() - new Date(birthDate);
    const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365.25));
    const months = Math.floor((diff % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24 * 30.44));
    const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30.44)) / (1000 * 60 * 60 * 24));
    setAge({ years, months, days });
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <Calendar size={50} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '10px' }}>AGE CALCULATOR</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '40px' }}>
          <input type="date" value={birthDate} onChange={e => setBirthDate(e.target.value)} className="input-field" style={{ width: '300px' }} />
          <button onClick={calculateAge} className="btn-primary" style={{ padding: '0 40px' }}>CALCULATE</button>
        </div>
        {age && (
          <div className="animate-scale-in" style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <div className="glass-panel" style={{ padding: '20px', minWidth: '100px' }}><div style={{ color: 'var(--primary-red)', fontSize: '0.8rem' }}>YEARS</div><div style={{ fontSize: '2rem', color: '#fff', fontWeight: 900 }}>{age.years}</div></div>
            <div className="glass-panel" style={{ padding: '20px', minWidth: '100px' }}><div style={{ color: 'var(--primary-red)', fontSize: '0.8rem' }}>MONTHS</div><div style={{ fontSize: '2rem', color: '#fff', fontWeight: 900 }}>{age.months}</div></div>
            <div className="glass-panel" style={{ padding: '20px', minWidth: '100px' }}><div style={{ color: 'var(--primary-red)', fontSize: '0.8rem' }}>DAYS</div><div style={{ fontSize: '2rem', color: '#fff', fontWeight: 900 }}>{age.days}</div></div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AgeCalculator;
