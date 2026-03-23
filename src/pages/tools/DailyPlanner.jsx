import React, { useState } from 'react';
import { ListTodo, ChevronLeft, Plus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DailyPlanner = () => {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [txt, setTxt] = useState('');

  const add = () => { if(txt) { setTasks([...tasks, txt]); setTxt(''); } };
  const rem = (i) => setTasks(tasks.filter((_, idx) => idx !== i));

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>DAILY PLANNER</h1>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
           <input type="text" value={txt} onChange={e => setTxt(e.target.value)} className="input-field" placeholder="ADD MISSION OBJECTIVE..." />
           <button onClick={add} className="btn-primary"><Plus /></button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
           {tasks.map((t, i) => (
             <div key={i} className="glass-panel" style={{ padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(5,5,5,0.7)' }}>
                <span style={{ color: '#fff' }}>{t}</span>
                <button onClick={() => rem(i)} style={{ background: 'none', border: 'none', color: 'var(--primary-red)', cursor: 'pointer' }}><X /></button>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default DailyPlanner;
