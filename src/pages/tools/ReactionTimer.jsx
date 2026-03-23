import React, { useState, useEffect } from 'react';
import { Zap, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ReactionTimer = () => {
  const navigate = useNavigate();
  const [state, setState] = useState('WAIT');
  const [start, setStart] = useState(0);
  const [res, setRes] = useState(null);

  const trigger = () => {
    if(state === 'WAIT') return;
    if(state === 'READY') { setState('GO'); setStart(Date.now()); }
    else if(state === 'GO') { setRes(Date.now() - start); setState('WAIT'); }
  };

  useEffect(() => {
    if(state === 'WAIT') {
       const t = setTimeout(() => setState('READY'), 2000 + Math.random() * 3000);
       return () => clearTimeout(t);
    }
  }, [state]);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" onClick={state === 'GO' ? trigger : null} style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: state === 'GO' ? 'var(--primary-red)' : 'rgba(255,51,51,0.02)', textAlign: 'center', cursor: 'pointer', transition: 'background 0.1s' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>REACTION TEST</h1>
        <div style={{ fontSize: '3rem', color: '#fff', fontWeight: 900 }}>{state === 'READY' ? 'STEADY...' : state === 'GO' ? 'PUSH NOW!' : 'WAITING FOR SIGNAL...'}</div>
        {res && <div style={{ marginTop: '40px', fontSize: '5rem', color: '#fff' }}>{res}ms</div>}
        <button onClick={() => { setRes(null); setState('WAIT'); }} className="btn-secondary" style={{ marginTop: '30px' }}>RESET</button>
      </div>
    </div>
  );
};

export default ReactionTimer;
