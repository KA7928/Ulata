import React, { useState, useEffect } from 'react';
import { Clock, Play, Pause, RefreshCw, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Stopwatch = () => {
  const navigate = useNavigate();
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setTime(prev => prev + 10);
      }, 10);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [running]);

  const formatTime = (t) => {
    const min = Math.floor(t / 60000);
    const sec = Math.floor((t % 60000) / 1000);
    const ms = Math.floor((t % 1000) / 10);
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}.${ms.toString().padStart(2, '0')}`;
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-red)', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '32px', fontWeight: 800 }}>
        <ChevronLeft size={20} /> RETURN TO TOOLS SUITE
      </button>

      <div className="glass-panel" style={{ padding: '80px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
          <div style={{ padding: '20px', borderRadius: '20px', background: 'rgba(255,51,51,0.1)', color: 'var(--primary-red)' }}>
            <Clock size={50} />
          </div>
        </div>
        
        <h1 style={{ color: '#fff', fontSize: '2.5rem', fontWeight: 900, letterSpacing: '4px', marginBottom: '10px' }}>STOPWATCH</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '50px' }}>High-fidelity millisecond event tracking.</p>

        <div style={{ 
          fontSize: '7rem', 
          color: '#fff', 
          fontWeight: 900, 
          fontFamily: 'monospace', 
          letterSpacing: '5px',
          marginBottom: '60px',
          textShadow: '0 0 30px rgba(255,255,255,0.1)',
          background: 'rgba(0,0,0,0.3)',
          padding: '40px',
          borderRadius: '30px',
          border: '1px solid rgba(255,255,255,0.05)'
        }}>
          {formatTime(time)}
        </div>

        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
           <button 
             onClick={() => setRunning(!running)} 
             className="btn-primary" 
             style={{ 
               flex: 2, height: '80px', fontSize: '1.5rem', fontWeight: 900, 
               display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px' 
             }}
           >
             {running ? <Pause size={24} /> : <Play size={24} />}
             {running ? 'HALT PULSE' : 'INITIATE PULSE'}
           </button>
           <button 
             onClick={() => { setTime(0); setRunning(false); }} 
             className="btn-secondary" 
             style={{ flex: 1, height: '80px', fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-muted)' }}
           >
             <RefreshCw size={24} />
           </button>
        </div>
      </div>
    </div>
  );
};

export default Stopwatch;
