import React, { useState } from 'react';
import { HelpCircle, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FortuneTeller = () => {
  const navigate = useNavigate();
  const [res, setRes] = useState('PROBE THE MAINBOARD');
  const [q, setQ] = useState('');

  const tell = () => {
    const list = ['AFFIRMATIVE', 'UNLIKELY', 'SIGNALS UNCLEAR', 'EXECUTING SUCCESS', 'MISSION FAIL RISK', 'INITIATE PROTOCOL', 'STANDBY', 'DATA CORRUPTED'];
    setRes(list[Math.floor(Math.random() * list.length)]);
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '40px' }}>FORTUNE PROBE</h1>
        <input type="text" value={q} onChange={e => setQ(e.target.value)} className="input-field" placeholder="INPUT MISSION QUERY..." style={{ marginBottom: '30px' }} />
        <button onClick={tell} className="btn-primary" style={{ width: '100%', marginBottom: '40px' }}>EXECUTE PROBE</button>
        <div style={{ padding: '40px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', fontSize: '2rem', fontWeight: 900, border: '1px solid var(--primary-red-dim)' }}>{res}</div>
      </div>
    </div>
  );
};

export default FortuneTeller;
