import React, { useState } from 'react';
import { Box, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DiceRoller = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState(1);
  const [roll, setRoll] = useState(false);

  const performRoll = () => {
    setRoll(true);
    setTimeout(() => {
      setVal(Math.floor(Math.random() * 6) + 1);
      setRoll(false);
    }, 500);
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '40px' }}>DICE ROLLER</h1>
        <div style={{ width: '120px', height: '120px', background: '#fff', borderRadius: '20px', margin: '0 auto 40px auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '5rem', color: 'var(--primary-red)', fontWeight: 900, transition: 'all 0.5s', transform: roll ? 'rotate(360deg) scale(1.2)' : 'none', boxShadow: '0 0 40px rgba(255,255,255,0.1)' }}>{val}</div>
        <button onClick={performRoll} className="btn-primary" style={{ padding: '20px 60px' }}>ROLL INITIATIVE</button>
      </div>
    </div>
  );
};

export default DiceRoller;
