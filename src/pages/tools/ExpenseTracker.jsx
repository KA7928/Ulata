import React, { useState } from 'react';
import { Wallet, ChevronLeft, Plus, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ExpenseTracker = () => {
  const navigate = useNavigate();
  const [exps, setExps] = useState([]);
  const [title, setTitle] = useState('');
  const [amt, setAmt] = useState('');

  const add = () => { if(title && amt) { setExps([...exps, {title, amt: Number(amt)}]); setTitle(''); setAmt(''); } };
  const tot = exps.reduce((acc, curr) => acc + curr.amt, 0);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>EXPENSE TRACKER</h1>
        <div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
           <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="input-field" placeholder="DESCRIPTION" />
           <input type="number" value={amt} onChange={e => setAmt(e.target.value)} className="input-field" placeholder="AMOUNT" style={{ width: '120px' }} />
           <button onClick={add} className="btn-primary"><Plus /></button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
           {exps.map((e, i) => (
             <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', background: 'rgba(255,51,51,0.05)', borderRadius: '15px', color: '#fff' }}>
                <span>{e.title}</span>
                <span style={{ color: 'var(--primary-red)', fontWeight: 800 }}>${e.amt.toFixed(2)}</span>
             </div>
           ))}
        </div>
        <div style={{ marginTop: '30px', textAlign: 'right', borderTop: '1px solid var(--primary-red-dim)', paddingTop: '20px' }}>
           <div style={{ color: 'var(--text-muted)' }}>TOTAL MAGNITUDE</div>
           <div style={{ fontSize: '2.5rem', color: '#fff', fontWeight: 900 }}>${tot.toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseTracker;
