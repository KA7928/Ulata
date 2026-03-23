import React, { useState } from 'react';
import { Circle, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CoinFlipper = () => {
  const navigate = useNavigate();
  const [res, setRes] = useState('RESULT');
  const [flip, setFlip] = useState(false);

  const performFlip = () => {
    setFlip(true);
    setTimeout(() => {
      setRes(Math.random() > 0.5 ? 'HEADS' : 'TAILS');
      setFlip(false);
    }, 600);
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '40px' }}>COIN FLIPPER</h1>
        <div style={{ width: '150px', height: '150px', background: 'linear-gradient(45deg, #ffd700, #ff8c00)', borderRadius: '50%', margin: '0 auto 40px auto', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '4rem', color: '#fff', fontWeight: 900, transition: 'transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)', transform: flip ? 'rotateY(720deg) scale(1.1)' : 'none', border: '5px solid #fff', boxShadow: '0 0 30px rgba(255,215,0,0.3)' }}>{res[0]}</div>
        <div style={{ fontSize: '2rem', color: 'var(--primary-red)', fontWeight: 900, marginBottom: '30px' }}>{res}</div>
        <button onClick={performFlip} className="btn-primary" style={{ padding: '20px 60px' }}>FLIP SIGNAL</button>
      </div>
    </div>
  );
};

export default CoinFlipper;
