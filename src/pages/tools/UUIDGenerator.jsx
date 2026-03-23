import React, { useState } from 'react';
import { Key, ChevronLeft, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UUIDGenerator = () => {
  const navigate = useNavigate();
  const [uuid, setUuid] = useState('00000000-0000-0000-0000-000000000000');

  const gen = () => setUuid(crypto.randomUUID());

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '40px' }}>UUID GENERATOR</h1>
        <div style={{ padding: '30px', background: 'rgba(5,5,5,0.7)', borderRadius: '20px', color: 'var(--primary-red)', fontSize: '1.2rem', fontFamily: 'monospace', position: 'relative', marginBottom: '30px' }}>{uuid}</div>
        <button onClick={gen} className="btn-primary" style={{ height: '70px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}><RefreshCw /> GENERATE SIGNATURE</button>
      </div>
    </div>
  );
};

export default UUIDGenerator;
