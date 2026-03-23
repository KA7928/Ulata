import React, { useState } from 'react';
import { StickyNote, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DailyQuote = () => {
  const navigate = useNavigate();
  const [q, setQ] = useState('MISSION SUCCESS IS NO ACCIDENT.');

  const quotes = [
    'ADAPT OR PERISH.',
    'INTEL IS POWER.',
    'SECTORS REMAIN ALPHA.',
    'DECRYPT THE FUTURE.',
    'SIGNAL STRENGTH NOMINAL.'
  ];

  const roll = () => setQ(quotes[Math.floor(Math.random() * quotes.length)]);

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>MISSION QUOTE</h1>
        <div style={{ color: 'var(--primary-red)', fontSize: '2rem', fontWeight: 900, marginBottom: '30px', fontStyle: 'italic' }}>"{q}"</div>
        <button onClick={roll} className="btn-primary" style={{ padding: '15px 40px', borderRadius: '15px' }}>EXTRACT NEXT LOG</button>
      </div>
    </div>
  );
};

export default DailyQuote;
