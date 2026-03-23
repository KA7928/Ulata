import React, { useState } from 'react';
import { Globe, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HTTPStatusCodes = () => {
  const navigate = useNavigate();
  const [q, setQ] = useState('200');

  const getMsg = () => {
    const codes = { '200': 'OK', '201': 'CREATED', '400': 'BAD REQUEST', '401': 'UNAUTHORIZED', '403': 'FORBIDDEN', '404': 'NOT FOUND', '500': 'SERVER ERROR' };
    return codes[q] || 'UNKNOWN STATUS';
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>HTTP STATUS</h1>
        <input type="number" value={q} onChange={e => setQ(e.target.value)} className="input-field" style={{ marginBottom: '30px', textAlign: 'center' }} />
        <div style={{ color: 'var(--primary-red)', fontSize: '3rem', fontWeight: 900 }}>{getMsg()}</div>
      </div>
    </div>
  );
};

export default HTTPStatusCodes;
