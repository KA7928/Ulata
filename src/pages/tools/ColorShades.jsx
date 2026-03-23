import React, { useState } from 'react';
import { Palette, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ColorShades = () => {
  const navigate = useNavigate();
  const [hex, setHex] = useState('#FF3333');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', marginBottom: '30px' }}>COLOR SHADES</h1>
        <input type="text" value={hex} onChange={e => setHex(e.target.value)} className="input-field" style={{ textAlign: 'center', width: '200px', margin: '0 auto 30px auto' }} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '10px' }}>
           {[0.2, 0.4, 0.6, 0.8, 1.0].map(o => <div key={o} style={{ height: '100px', background: hex, opacity: o, borderRadius: '15px' }}></div>)}
        </div>
      </div>
    </div>
  );
};

export default ColorShades;
