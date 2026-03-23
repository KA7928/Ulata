import React, { useState, useEffect } from 'react';
import { Timer, ChevronLeft, Play, Pause, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CountdownTimer = () => {
  const navigate = useNavigate();
  const [inputMinutes, setInputMinutes] = useState(5);
  const [timeLeft, setTimeLeft] = useState(5 * 60);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running && timeLeft > 0) interval = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    else setRunning(false);
    return () => clearInterval(interval);
  }, [running, timeLeft]);

  const startTimer = () => { setTimeLeft(inputMinutes * 60); setRunning(true); };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <Timer size={50} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '10px' }}>COUNTDOWN</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '40px' }}>
          <input type="number" value={inputMinutes} onChange={e => setInputMinutes(e.target.value)} className="input-field" style={{ width: '100px', textAlign: 'center' }} />
          <button onClick={startTimer} className="btn-primary">START</button>
          <button onClick={() => setRunning(!running)} className="btn-secondary">{running ? <Pause /> : <Play />}</button>
        </div>
        <div style={{ fontSize: '6rem', color: '#fff', fontWeight: 900, fontFamily: 'monospace' }}>
          {Math.floor(timeLeft / 60).toString().padStart(2, '0')}:{Math.floor(timeLeft % 60).toString().padStart(2, '0')}
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;
