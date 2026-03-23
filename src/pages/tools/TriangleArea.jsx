import React, { useState } from 'react';
import { Triangle, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TriangleArea = () => {
  const navigate = useNavigate();
  const [b, setB] = useState(10);
  const [h, setH] = useState(5);

  const area = (0.5 * b * h).toFixed(2);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>TRIANGLE AREA</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>BASE</label><input type="number" value={b} onChange={e => setB(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>HEIGHT</label><input type="number" value={h} onChange={e => setH(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>{area}</div>
        <p style={{ color: 'var(--text-muted)' }}>TRIANGULAR SPATIAL MAGNITUDE</p>
      </div>
    </div>
  );
};

export default TriangleArea;
