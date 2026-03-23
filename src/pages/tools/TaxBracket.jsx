import React, { useState } from 'react';
import { DollarSign, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TaxBracket = () => {
  const navigate = useNavigate();
  const [income, setIncome] = useState(50000);

  const tax = (income * 0.22).toFixed(0);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>TAX BRACKET</h1>
        <input type="number" value={income} onChange={e => setIncome(e.target.value)} className="input-field" style={{ marginBottom: '30px', textAlign: 'center' }} />
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>${tax}</div>
        <p style={{ color: 'var(--text-muted)' }}>ESTIMATED FISCAL LEVY (22% BASE)</p>
      </div>
    </div>
  );
};

export default TaxBracket;
