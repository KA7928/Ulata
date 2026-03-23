import React, { useState } from 'react';
import { Zap, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CalorieBurner = () => {
  const navigate = useNavigate();
  const [weight, setWeight] = useState(70);
  const [mins, setMins] = useState(30);
  const [act, setAct] = useState(5); // MET value approx for jogging

  const burn = () => (act * 3.5 * weight / 200) * mins;

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <Zap size={50} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '40px' }}>CALORIE BURNER</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>WEIGHT (KG)</label><input type="number" value={weight} onChange={e => setWeight(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>MINUTES</label><input type="number" value={mins} onChange={e => setMins(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>ACTIVITY</label><select value={act} onChange={e => setAct(Number(e.target.value))} className="input-field"><option value="3">WALKING</option><option value="7">RUNNING</option><option value="8">CYCLING</option><option value="10">SWIMMING</option></select></div>
        </div>
        <div style={{ padding: '40px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px' }}>
           <div style={{ color: 'var(--primary-red)', fontWeight: 800 }}>ESTIMATED DEPLETION</div>
           <div style={{ fontSize: '4.5rem', color: '#fff', fontWeight: 900 }}>{burn().toFixed(0)} <span style={{ fontSize: '1rem' }}>kcal</span></div>
        </div>
      </div>
    </div>
  );
};

export default CalorieBurner;
