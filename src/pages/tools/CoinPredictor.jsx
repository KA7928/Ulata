import React, { useState } from 'react';
import { Circle, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CoinPredictor = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('...');

  const predict = () => setVal(Math.random() > 0.5 ? 'HEADS' : 'TAILS');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>COIN PREDICTOR</h1>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900, marginBottom: '30px' }}>{val}</div>
        <button onClick={predict} className="btn-primary" style={{ padding: '15px 40px', borderRadius: '15px' }}>EXTRACT OUTCOME</button>
      </div>
    </div>
  );
};

export default CoinPredictor;
