import React, { useState } from 'react';
import { Star, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ZodiacSign = () => {
  const navigate = useNavigate();
  const [d, setD] = useState(new Date().toISOString().substring(0, 10));

  const getZ = () => {
    const dt = new Date(d);
    const m = dt.getMonth() + 1;
    const day = dt.getDate();
    if ((m === 3 && day >= 21) || (m === 4 && day <= 19)) return 'ARIES';
    if ((m === 4 && day >= 20) || (m === 5 && day <= 20)) return 'TAURUS';
    if ((m === 5 && day >= 21) || (m === 6 && day <= 20)) return 'GEMINI';
    if ((m === 6 && day >= 21) || (m === 7 && day <= 22)) return 'CANCER';
    if ((m === 7 && day >= 23) || (m === 8 && day <= 22)) return 'LEO';
    if ((m === 8 && day >= 23) || (m === 9 && day <= 22)) return 'VIRGO';
    if ((m === 9 && day >= 23) || (m === 10 && day <= 22)) return 'LIBRA';
    if ((m === 10 && day >= 23) || (m === 11 && day <= 21)) return 'SCORPIO';
    return 'OTHER';
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <Star size={50} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '40px' }}>ZODIAC SIGN</h1>
        <input type="date" value={d} onChange={e => setD(e.target.value)} className="input-field" style={{ marginBottom: '40px' }} />
        <div style={{ padding: '40px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px', fontSize: '5rem', color: '#fff', fontWeight: 900, letterSpacing: '4px' }}>{getZ()}</div>
      </div>
    </div>
  );
};

export default ZodiacSign;
