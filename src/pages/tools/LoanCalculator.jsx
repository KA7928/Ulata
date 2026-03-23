import React, { useState } from 'react';
import { Home, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LoanCalculator = () => {
  const navigate = useNavigate();
  const [amt, setAmt] = useState(100000);
  const [rate, setRate] = useState(5);
  const [tenure, setTenure] = useState(12);

  const calculateEMI = () => {
    const r = (rate / 100) / 12;
    const n = tenure;
    const emi = (amt * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return emi.toFixed(2);
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <Home size={50} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '10px' }}>LOAN CALC</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>LOAN AMOUNT ($)</label><input type="number" value={amt} onChange={e => setAmt(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>INTEREST RATE (% P.A.)</label><input type="number" value={rate} onChange={e => setRate(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>TENURE (MONTHS)</label><input type="number" value={tenure} onChange={e => setTenure(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ marginTop: '40px', padding: '30px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px' }}>
          <div style={{ color: 'var(--primary-red)', fontWeight: 800 }}>MONTHLY EMI</div>
          <div style={{ fontSize: '3rem', color: '#fff', fontWeight: 900 }}>${calculateEMI()}</div>
        </div>
      </div>
    </div>
  );
};

export default LoanCalculator;
