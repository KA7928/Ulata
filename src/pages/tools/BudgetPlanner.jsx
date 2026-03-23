import React, { useState } from 'react';
import { ListTodo, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BudgetPlanner = () => {
  const navigate = useNavigate();
  const [inc, setInc] = useState(3000);
  const [exp, setExp] = useState(2500);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>BUDGET PLANNER</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
          <div><label style={{ color: 'var(--text-muted)' }}>INCOME</label><input type="number" value={inc} onChange={e => setInc(e.target.value)} className="input-field" /></div>
          <div><label style={{ color: 'var(--text-muted)' }}>EXPENSES</label><input type="number" value={exp} onChange={e => setExp(e.target.value)} className="input-field" /></div>
        </div>
        <div style={{ color: 'var(--primary-red)', fontSize: '5rem', fontWeight: 900 }}>${inc - exp}</div>
        <p style={{ color: 'var(--text-muted)' }}>NET OPERATIONAL SURPLUS</p>
      </div>
    </div>
  );
};

export default BudgetPlanner;
