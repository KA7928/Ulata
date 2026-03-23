import React, { useState } from 'react';
import { DollarSign, ChevronLeft, ArrowRightLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CurrencyConverter = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState(1);
  const [from, setFrom] = useState('USD');
  const [to, setTo] = useState('EUR');

  const rates = { USD: 1, EUR: 0.92, GBP: 0.79, INR: 83.12, JPY: 150.34 };
  const convert = () => (val * (rates[to] / rates[from])).toFixed(2);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <DollarSign size={50} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '10px' }}>CURRENCY</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '400px', margin: '0 auto' }}>
          <input type="number" value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ fontSize: '2rem', textAlign: 'center' }} />
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <select value={from} onChange={e => setFrom(e.target.value)} className="input-field">{Object.keys(rates).map(c => <option key={c}>{c}</option>)}</select>
            <ArrowRightLeft color="var(--primary-red)" />
            <select value={to} onChange={e => setTo(e.target.value)} className="input-field">{Object.keys(rates).map(c => <option key={c}>{c}</option>)}</select>
          </div>
          <div style={{ padding: '30px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px', fontSize: '2.5rem', color: '#fff', fontWeight: 900 }}>{convert()} {to}</div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;
