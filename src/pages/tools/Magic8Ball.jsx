import React, { useState } from 'react';
import { HelpCircle, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Magic8Ball = () => {
  const navigate = useNavigate();
  const [ans, setAns] = useState('...');
  const options = ['DEFINITELY', 'MISSION SUCCESS', 'OUTCOME UNCERTAIN', 'ENGAGE CAUTION', 'NEGATIVE'];

  const think = () => setAns(options[Math.floor(Math.random() * options.length)]);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>STOCHASTIC PROBE</h1>
        <div style={{ width: '200px', height: '200px', borderRadius: '100px', background: '#000', margin: '0 auto 30px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '4px solid var(--primary-red)', boxShadow: '0 0 30px rgba(255,51,51,0.2)' }}>
          <div style={{ color: '#fff', fontSize: '0.8rem', fontWeight: 900, textAlign: 'center', padding: '20px' }}>{ans}</div>
        </div>
        <button onClick={think} className="btn-primary" style={{ padding: '15px 40px', borderRadius: '15px' }}>CONSULT SIGNAL</button>
      </div>
    </div>
  );
};

export default Magic8Ball;
