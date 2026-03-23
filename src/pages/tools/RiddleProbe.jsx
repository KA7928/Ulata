import React, { useState } from 'react';
import { HelpCircle, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RiddleProbe = () => {
  const navigate = useNavigate();
  const [r, setR] = useState('I HAVE KEYS BUT NO LOCKS. WHAT AM I?');

  const riddles = [
    'WHAT HAS TO BE BROKEN BEFORE YOU CAN USE IT? (EGG)',
    'I SPEAK WITHOUT A MOUTH. (ECHO)',
    'THE MORE YOU TAKE, THE MORE YOU LEAVE BEHIND. (FOOTSTEPS)',
    'I HAVE CITIES BUT NO HOUSES. (MAP)'
  ];

  const probe = () => setR(riddles[Math.floor(Math.random() * riddles.length)]);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>RIDDLE PROBE</h1>
        <div style={{ color: 'var(--primary-red)', fontSize: '1.5rem', fontWeight: 900, marginBottom: '30px' }}>{r}</div>
        <button onClick={probe} className="btn-primary" style={{ padding: '15px 40px', borderRadius: '15px' }}>CONSULT ENIGMA</button>
      </div>
    </div>
  );
};

export default RiddleProbe;
