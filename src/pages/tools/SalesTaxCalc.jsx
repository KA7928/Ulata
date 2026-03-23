import React, { useState } from 'react';
import { DollarSign, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SalesTaxCalc = () => {
  const navigate = useNavigate();
  const [price, setPrice] = useState(100);
  const [tax, setTax] = useState(7);

  const amount = (price * tax) / 100;
  const total = price + amount;

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '40px' }}>SALES TAX CALC</h1>
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginBottom: '40px' }}>
           <div><label style={{ color: 'var(--text-muted)' }}>SUBTOTAL</label><input type="number" value={price} onChange={e => setPrice(Number(e.target.value))} className="input-field" /></div>
           <div><label style={{ color: 'var(--text-muted)' }}>TAX (%)</label><input type="number" value={tax} onChange={e => setTax(Number(e.target.value))} className="input-field" /></div>
        </div>
        <div style={{ padding: '30px', background: 'rgba(5,5,5,0.7)', borderRadius: '20px' }}>
           <div style={{ color: 'var(--primary-red)' }}>TOTAL COMMAND MAGNITUDE</div>
           <div style={{ fontSize: '4.5rem', color: '#fff', fontWeight: 900 }}>${total.toFixed(2)}</div>
           <div style={{ color: 'var(--text-muted)' }}>+ ${amount.toFixed(2)} TAX</div>
        </div>
      </div>
    </div>
  );
};

export default SalesTaxCalc;
