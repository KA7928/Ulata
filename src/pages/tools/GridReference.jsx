import React, { useState } from 'react';
import { Map, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GridReference = () => {
  const navigate = useNavigate();
  const [x, setX] = useState(1234);
  const [y, setY] = useState(5678);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>GRID REFERENCE</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>EASTING</label><input type="number" value={x} onChange={e => setX(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>NORTHING</label><input type="number" value={y} onChange={e => setY(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '3rem', fontWeight: 900, fontFamily: 'monospace' }}>GR {x} {y}</div>
        <p style={{ color: 'var(--text-muted)' }}>CARTOGRAPHIC MISSION SYNC</p>
      </div>
    </div>
  );
};

export default GridReference;
