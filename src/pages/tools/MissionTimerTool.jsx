import React, { useState, useEffect } from 'react';
import { Timer, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MissionTimerTool = () => {
  const navigate = useNavigate();
  const [sec, setSec] = useState(0);
  const [run, setRun] = useState(false);

  useEffect(() => {
    let t;
    if(run) t = setInterval(() => setSec(s => s + 1), 1000);
    return () => clearInterval(t);
  }, [run]);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>MISSION TIMER</h1>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900, marginBottom: '30px' }}>{new Date(sec * 1000).toISOString().substr(11, 8)}</div>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
          <button onClick={() => setRun(!run)} className="btn-primary" style={{ padding: '12px 30px', borderRadius: '15px' }}>{run ? 'HALT' : 'ENGAGE'}</button>
          <button onClick={() => {setSec(0); setRun(false)}} className="btn-secondary" style={{ padding: '12px 30px', borderRadius: '15px' }}>RESET</button>
        </div>
      </div>
    </div>
  );
};

export default MissionTimerTool;
