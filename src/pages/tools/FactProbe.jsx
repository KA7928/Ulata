import React, { useState } from 'react';
import { HelpCircle, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FactProbe = () => {
  const navigate = useNavigate();
  const [f, setF] = useState('THE CORE IS ARTIFICIAL.');

  const facts = [
    'LIGHT TRAVELS AT 299,792,458 M/S.',
    'THE GRID IS GLOBAL.',
    'OXYGEN IS 21% OF THE SPECTRAL FIELD.',
    'DATA IS THE NEW CURRENCY.',
    'THE VOID IS EXPANDING.'
  ];

  const probe = () => setF(facts[Math.floor(Math.random() * facts.length)]);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>FACT PROBE</h1>
        <div style={{ color: 'var(--primary-red)', fontSize: '1.5rem', fontWeight: 900, marginBottom: '30px' }}>{f}</div>
        <button onClick={probe} className="btn-primary" style={{ padding: '15px 40px', borderRadius: '15px' }}>SCAN DATABASE</button>
      </div>
    </div>
  );
};

export default FactProbe;
