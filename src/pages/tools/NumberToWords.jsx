import React, { useState } from 'react';
import { Type, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NumberToWords = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState(0);

  const convert = (n) => {
    const s = ['ZERO','ONE','TWO','THREE','FOUR','FIVE','SIX','SEVEN','EIGHT','NINE','TEN','ELEVEN','TWELVE','THIRTEEN','FOURTEEN','FIFTEEN','SIXTEEN','SEVENTEEN','EIGHTEEN','NINETEEN'];
    const t = ['', '', 'TWENTY', 'THIRTY', 'FORTY', 'FIFTY', 'SIXTY', 'SEVENTY', 'EIGHTY', 'NINETY'];
    if (n < 20) return s[n];
    if (n < 100) return t[Math.floor(n/10)] + (n%10 !== 0 ? ' ' + s[n%10] : '');
    return "TOO LARGE (>100)";
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>WORD NUMBERS</h1>
        <input type="number" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '30px' }} />
        <div style={{ color: 'var(--primary-red)', fontSize: '2.5rem', fontWeight: 900 }}>{convert(Number(val))}</div>
      </div>
    </div>
  );
};

export default NumberToWords;
