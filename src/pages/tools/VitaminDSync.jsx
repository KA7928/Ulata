import React, { useState } from 'react';
import { Sun, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VitaminDSync = () => {
  const navigate = useNavigate();
  const [min, setMin] = useState(15);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>SOLAR SYNC</h1>
        <input type="number" value={min} onChange={e => setMin(e.target.value)} className="input-field" style={{ marginBottom: '30px', textAlign: 'center' }} />
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{(min * 100).toFixed(0)} IU</div>
        <p style={{ color: 'var(--text-muted)' }}>ESTIMATED PHOTO-BIOSYNTHESIS YIELD</p>
      </div>
    </div>
  );
};

export default VitaminDSync;
