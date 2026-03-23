import React, { useState } from 'react';
import { Circle, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SphereVolume = () => {
  const navigate = useNavigate();
  const [r, setR] = useState(5);

  const vol = ((4/3) * Math.PI * Math.pow(r, 3)).toFixed(2);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>SPHERE VOLUME</h1>
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '30px' }}>
          <input type="number" value={r} onChange={e => setR(e.target.value)} className="input-field" placeholder="RADIUS" />
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{vol}</div>
        <p style={{ color: 'var(--text-muted)' }}>SPHERICAL VOLUMETRIC MAGNITUDE</p>
      </div>
    </div>
  );
};

export default SphereVolume;
