import React, { useState } from 'react';
import { Map, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GridMapperTool = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('0.0, 0.0');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>GRID MAPPER</h1>
        <input type="text" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ marginBottom: '30px' }} />
        <div style={{ height: '200px', background: '#000', borderRadius: '15px', border: '1px solid var(--primary-red)', position: 'relative', overflow: 'hidden' }}>
           <div style={{ position: 'absolute', left: '50%', top: '50%', width: '10px', height: '10px', background: 'var(--primary-red)', borderRadius: '5px', transform: 'translate(-50%, -50%)', boxShadow: '0 0 10px var(--primary-red)' }}></div>
           <div style={{ position: 'absolute', left: 0, top: '50%', width: '100%', height: '1px', background: 'rgba(255,51,51,0.2)' }}></div>
           <div style={{ position: 'absolute', left: '50%', top: 0, width: '1px', height: '100%', background: 'rgba(255,51,51,0.2)' }}></div>
        </div>
        <p style={{ marginTop: '10px', color: 'var(--text-muted)' }}>CARTOGRAPHIC COORDINATE SYNC ACTIVE</p>
      </div>
    </div>
  );
};

export default GridMapperTool;
