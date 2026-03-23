import React, { useState } from 'react';
import { Code, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RegexTester = () => {
  const navigate = useNavigate();
  const [txt, setTxt] = useState('Mission status: active, Sector: alpha');
  const [reg, setReg] = useState('alpha');

  const test = () => {
    try { return new RegExp(reg).test(txt) ? 'VALID MATCH' : 'ZERO MATCHES'; }
    catch(e) { return 'INVALID REGEX'; }
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>REGEX TESTER</h1>
        <textarea value={txt} onChange={e => setTxt(e.target.value)} className="input-field" style={{ height: '100px', marginBottom: '15px' }} />
        <input type="text" value={reg} onChange={e => setReg(e.target.value)} className="input-field" placeholder="ENTER PATTERN..." style={{ marginBottom: '30px' }} />
        <div style={{ padding: '30px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', textAlign: 'center', fontSize: '2rem', fontWeight: 900 }}>{test()}</div>
      </div>
    </div>
  );
};

export default RegexTester;
