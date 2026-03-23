import React, { useState } from 'react';
import { Type, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RomanNumerals = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState(1);

  const convert = (n) => {
    const list = { M:1000, CM:900, D:500, CD:400, C:100, XC:90, L:50, XL:40, X:10, IX:9, V:5, IV:4, I:1 };
    let res = '';
    for (let k in list) { while(n >= list[k]) { res += k; n -= list[k]; } }
    return res;
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>ROMAN SYMBOLS</h1>
        <input type="number" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '30px' }} />
        <div style={{ color: 'var(--primary-red)', fontSize: '4rem', fontWeight: 900, wordBreak: 'break-all' }}>{convert(Number(val))}</div>
      </div>
    </div>
  );
};

export default RomanNumerals;
