import React, { useState, useEffect } from 'react';
import { Music, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Metronome = () => {
  const navigate = useNavigate();
  const [bpm, setBpm] = useState(120);
  const [on, setOn] = useState(false);
  const [tick, setTick] = useState(false);

  useEffect(() => {
    let int;
    if (on) int = setInterval(() => { setTick(true); setTimeout(() => setTick(false), 100); }, (60 / bpm) * 1000);
    return () => clearInterval(int);
  }, [on, bpm]);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>METRONOME</h1>
        <div style={{ fontSize: '6rem', color: tick ? 'var(--primary-red)' : '#fff', fontWeight: 900, transition: 'color 0.1s' }}>{bpm}</div>
        <input type="range" min="40" max="220" value={bpm} onChange={e => setBpm(e.target.value)} className="input-field" style={{ margin: '30px 0' }} />
        <button onClick={() => setOn(!on)} className="btn-primary" style={{ height: '70px', width: '200px', fontWeight: 900 }}>{on ? 'SILENCE' : 'ACTIVATE'}</button>
      </div>
    </div>
  );
};

export default Metronome;
