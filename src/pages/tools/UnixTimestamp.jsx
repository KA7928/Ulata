import React, { useState, useEffect } from 'react';
import { Clock, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UnixTimestamp = () => {
  const navigate = useNavigate();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const int = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>UNIX CLOCK</h1>
        <div style={{ padding: '40px', background: 'rgba(5,5,5,0.7)', borderRadius: '20px', color: 'var(--primary-red)', fontSize: '4rem', fontWeight: 900, fontFamily: 'monospace' }}>{Math.floor(now / 1000)}</div>
        <div style={{ marginTop: '20px', color: 'var(--text-muted)' }}>TOTAL ELAPSED SECONDS (EPOCH)</div>
      </div>
    </div>
  );
};

export default UnixTimestamp;
