import React, { useState } from 'react';
import { Heart, ChevronLeft, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GratitudeJournal = () => {
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [val, setVal] = useState('');

  const add = () => { if(val) { setItems([...items, val]); setVal(''); } };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>GRATITUDE LOG</h1>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
           <input type="text" value={val} onChange={e => setVal(e.target.value)} className="input-field" placeholder="ENTER POSITIVE MAGNITUDE..." />
           <button onClick={add} className="btn-primary"><Plus /></button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
           {items.map((it, i) => <div key={i} className="glass-panel" style={{ padding: '15px', color: '#fff', borderLeft: '4px solid var(--primary-red)' }}>{it}</div>)}
        </div>
      </div>
    </div>
  );
};

export default GratitudeJournal;
