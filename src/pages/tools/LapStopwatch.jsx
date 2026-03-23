import React, { useState, useEffect } from 'react';
import { Clock, ChevronLeft, Flag } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LapStopwatch = () => {
  const navigate = useNavigate();
  const [time, setTime] = useState(0);
  const [on, setOn] = useState(false);
  const [laps, setLaps] = useState([]);

  useEffect(() => {
    let int;
    if (on) int = setInterval(() => setTime(t => t + 10), 10);
    return () => clearInterval(int);
  }, [on]);

  const fmt = (t) => {
    const m = Math.floor(t / 60000).toString().padStart(2, '0');
    const s = Math.floor((t % 60000) / 1000).toString().padStart(2, '0');
    const ms = Math.floor((t % 1000) / 10).toString().padStart(2, '0');
    return `${m}:${s}.${ms}`;
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '20px' }}>LAP TIMER</h1>
        <div style={{ fontSize: '5rem', color: '#fff', fontWeight: 900, marginBottom: '30px', fontFamily: 'monospace' }}>{fmt(time)}</div>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
           <button onClick={() => setOn(!on)} className="btn-primary" style={{ width: '120px' }}>{on ? 'PAUSE' : 'START'}</button>
           <button onClick={() => setLaps([...laps, time])} className="btn-secondary" style={{ width: '120px' }}><Flag /></button>
           <button onClick={() => { setTime(0); setLaps([]); setOn(false); }} className="btn-secondary">RESET</button>
        </div>
        <div style={{ maxHeight: '200px', overflow: 'auto', display: 'flex', flexDirection: 'column', gap: '5px' }}>
           {laps.slice().reverse().map((l, i) => <div key={i} className="glass-panel" style={{ padding: '10px', color: 'var(--primary-red)' }}>LAP {laps.length - i}: {fmt(l)}</div>)}
        </div>
      </div>
    </div>
  );
};

export default LapStopwatch;
