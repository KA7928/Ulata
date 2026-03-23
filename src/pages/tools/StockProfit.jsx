import React, { useState } from 'react';
import { TrendingUp, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const StockProfit = () => {
  const navigate = useNavigate();
  const [shr, setShr] = useState(10);
  const [buy, setBuy] = useState(150);
  const [sel, setSel] = useState(200);

  const profit = (shr * (sel - buy)).toFixed(2);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>STOCK PROFIT</h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', marginBottom: '30px' }}>
          <input type="number" value={shr} onChange={e => setShr(e.target.value)} className="input-field" placeholder="SHARES" title="SHARES" />
          <input type="number" value={buy} onChange={e => setBuy(e.target.value)} className="input-field" placeholder="BUY $" title="BUY PRICE" />
          <input type="number" value={sel} onChange={e => setSel(e.target.value)} className="input-field" placeholder="SELL $" title="SELL PRICE" />
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>${profit}</div>
        <p style={{ color: 'var(--text-muted)' }}>NET EQUITY SURPLUS</p>
      </div>
    </div>
  );
};

export default StockProfit;
