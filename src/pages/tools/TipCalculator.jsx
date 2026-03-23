import React, { useState } from 'react';
import { CreditCard, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TipCalculator = () => {
  const navigate = useNavigate();
  const [bill, setBill] = useState(100);
  const [tipP, setTipP] = useState(15);
  const [people, setPeople] = useState(1);

  const total = (Number(bill) * (1 + Number(tipP)/100));
  const perPerson = total / Number(people);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <CreditCard size={50} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '10px' }}>TIP CALCULATOR</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', textAlign: 'left' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>BILL ($)</label><input type="number" value={bill} onChange={e => setBill(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>TIP (%)</label><input type="number" value={tipP} onChange={e => setTipP(e.target.value)} className="input-field" /></div>
          <div style={{ gridColumn: 'span 2' }}><label style={{ color: 'var(--text-muted)' }}>PEOPLE</label><input type="number" value={people} onChange={e => setPeople(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ marginTop: '40px', display: 'flex', gap: '20px' }}>
          <div className="glass-panel" style={{ flex: 1, padding: '20px' }}><div style={{ color: 'var(--primary-red)' }}>TOTAL</div><div style={{ fontSize: '2rem', color: '#fff' }}>${total.toFixed(2)}</div></div>
          <div className="glass-panel" style={{ flex: 1, padding: '20px' }}><div style={{ color: 'var(--primary-red)' }}>PER PERSON</div><div style={{ fontSize: '2rem', color: '#fff' }}>${perPerson.toFixed(2)}</div></div>
        </div>
      </div>
    </div>
  );
};

export default TipCalculator;
