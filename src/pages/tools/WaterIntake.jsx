import React, { useState } from 'react';
import { Droplet, ChevronLeft, Plus, Minus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const WaterIntake = () => {
  const navigate = useNavigate();
  const [glasses, setGlasses] = useState(0);
  const goal = 8;

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <Droplet size={50} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '10px' }}>WATER INTAKE</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Synchronize your hydration protocols. Daily goal: {goal} glasses.</p>
        <div style={{ display: 'flex', gap: '30px', justifyContent: 'center', alignItems: 'center', marginBottom: '40px' }}>
           <button onClick={() => setGlasses(Math.max(0, glasses-1))} className="btn-secondary" style={{ width: '80px', height: '80px', borderRadius: '50%' }}><Minus /></button>
           <div style={{ fontSize: '6rem', color: '#fff', fontWeight: 900 }}>{glasses} <span style={{ fontSize: '1rem', color: 'var(--primary-red)' }}>/ {goal}</span></div>
           <button onClick={() => setGlasses(glasses+1)} className="btn-primary" style={{ width: '80px', height: '80px', borderRadius: '50%' }}><Plus /></button>
        </div>
        <div style={{ height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', overflow: 'hidden' }}>
           <div style={{ width: `${Math.min(100, (glasses/goal)*100)}%`, height: '100%', background: 'var(--primary-red)', transition: 'width 0.5s' }}></div>
        </div>
      </div>
    </div>
  );
};

export default WaterIntake;
