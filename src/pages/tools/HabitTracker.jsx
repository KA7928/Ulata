import React, { useState } from 'react';
import { Check, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HabitTracker = () => {
  const navigate = useNavigate();
  const [habits, setHabits] = useState([{ name: 'HYDRATION', done: false }, { name: 'EXERCISE', done: true }, { name: 'LOG MISSION', done: false }]);

  const toggle = (i) => {
    const n = [...habits];
    n[i].done = !n[i].done;
    setHabits(n);
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>HABIT PULSE</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
           {habits.map((h, i) => (
             <div key={i} onClick={() => toggle(i)} className="glass-panel" style={{ padding: '20px', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: h.done ? 'rgba(255,51,51,0.1)' : 'rgba(5,5,5,0.7)', border: h.done ? '1px solid var(--primary-red)' : '1px solid var(--glass-border)' }}>
                <span style={{ color: h.done ? '#fff' : 'var(--text-muted)', fontWeight: 800 }}>{h.name}</span>
                {h.done && <Check color="var(--primary-red)" />}
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default HabitTracker;
