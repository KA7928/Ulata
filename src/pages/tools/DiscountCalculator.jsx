import React, { useState } from 'react';
import { Tag, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DiscountCalculator = () => {
  const navigate = useNavigate();
  const [price, setPrice] = useState(100);
  const [off, setOff] = useState(20);

  const saved = (price * off) / 100;
  const final = price - saved;

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '40px' }}>DISCOUNT CALC</h1>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '40px' }}>
           <div><label style={{ color: 'var(--text-muted)' }}>PRICE</label><input type="number" value={price} onChange={e => setPrice(e.target.value)} className="input-field" /></div>
           <div><label style={{ color: 'var(--text-muted)' }}>OFF (%)</label><input type="number" value={off} onChange={e => setOff(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
           <div className="glass-panel" style={{ padding: '20px' }}><div style={{ color: 'var(--primary-red)' }}>SAVINGS</div><div style={{ fontSize: '2.5rem', color: '#fff' }}>${saved.toFixed(2)}</div></div>
           <div className="glass-panel" style={{ padding: '20px' }}><div style={{ color: 'var(--primary-red)' }}>FINAL</div><div style={{ fontSize: '2.5rem', color: '#fff' }}>${final.toFixed(2)}</div></div>
        </div>
      </div>
    </div>
  );
};

export default DiscountCalculator;
