import React, { useState } from 'react';
import { Circle, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SimplePoll = () => {
  const navigate = useNavigate();
  const [votes, setVotes] = useState({ OP1: 0, OP2: 0 });

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '40px' }}>TACTICAL POLL</h1>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
           {Object.keys(votes).map(o => (
             <button key={o} onClick={() => setVotes({...votes, [o]: votes[o] + 1})} className="glass-panel" style={{ padding: '30px', border: '1px solid var(--glass-border)', color: '#fff', fontSize: '1.5rem', fontWeight: 900 }}>
                {o}: {votes[o]} VOTES
             </button>
           ))}
        </div>
      </div>
    </div>
  );
};

export default SimplePoll;
