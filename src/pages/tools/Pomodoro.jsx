import React, { useState, useEffect } from 'react';
import { Timer, Play, Pause, RefreshCw, ChevronLeft, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Pomodoro = () => {
  const navigate = useNavigate();
  const [pomoTime, setPomoTime] = useState(25 * 60);
  const [pomoRunning, setPomoRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (pomoRunning && pomoTime > 0) {
      interval = setInterval(() => {
        setPomoTime(prev => prev - 1);
      }, 1000);
    } else {
      setPomoRunning(false);
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [pomoRunning, pomoTime]);

  const formatTime = (t) => {
    const min = Math.floor(t / 60);
    const sec = Math.floor(t % 60);
    return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const progress = ((25 * 60 - pomoTime) / (25 * 60)) * 100;

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-red)', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '32px', fontWeight: 800 }}>
        <ChevronLeft size={20} /> RETURN TO TOOLS SUITE
      </button>

      <div className="glass-panel" style={{ padding: '80px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
          <div style={{ padding: '20px', borderRadius: '20px', background: 'rgba(255,51,51,0.1)', color: 'var(--primary-red)' }}>
            <Timer size={50} />
          </div>
        </div>
        
        <h1 style={{ color: '#fff', fontSize: '2.5rem', fontWeight: 900, letterSpacing: '4px', marginBottom: '10px' }}>POMODORO TIMER</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '50px' }}>Optimized productivity cycle management for tactical focus.</p>

        <div style={{ position: 'relative', width: '300px', height: '300px', margin: '0 auto 60px auto', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
           <svg style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
              <circle cx="150" cy="150" r="140" stroke="rgba(255,51,51,0.1)" strokeWidth="12" fill="none" />
              <circle 
                cx="150" cy="150" r="140" 
                stroke="var(--primary-red)" strokeWidth="12" fill="none" 
                strokeDasharray="880" strokeDashoffset={880 - (880 * progress / 100)}
                style={{ transition: 'stroke-dashoffset 1s linear' }}
              />
           </svg>
           <div style={{ position: 'absolute', fontSize: '5rem', fontWeight: 900, color: '#fff', fontFamily: 'monospace' }}>
             {formatTime(pomoTime)}
           </div>
           <div style={{ position: 'absolute', bottom: '60px', color: 'var(--primary-red)', fontWeight: 800, fontSize: '0.8rem', letterSpacing: '2px' }}>TACTICAL CYCLE</div>
        </div>

        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
           <button 
             onClick={() => setPomoRunning(!pomoRunning)} 
             className="btn-primary" 
             style={{ 
               flex: 2, height: '80px', fontSize: '1.5rem', fontWeight: 900, 
               display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px',
               boxShadow: 'var(--primary-red-glow)'
             }}
           >
             {pomoRunning ? <Pause size={24} /> : <Play size={24} />}
             {pomoRunning ? 'PAUSE CYCLE' : 'ENGAGE FOCUS'}
           </button>
           <button 
             onClick={() => { setPomoTime(25*60); setPomoRunning(false); }} 
             className="btn-secondary" 
             style={{ width: '100px', height: '80px', fontSize: '1.2rem', fontWeight: 800, color: 'var(--text-muted)' }}
           >
             <RefreshCw size={24} />
           </button>
        </div>
        
        <div style={{ marginTop: '40px', display: 'flex', gap: '12px', justifyContent: 'center', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
           <Target size={18} color="var(--primary-red)" />
           <span>CURRENT MISSION: 25 MINUTE FOCUS DEPLOYMENT</span>
        </div>
      </div>
    </div>
  );
};

export default Pomodoro;
