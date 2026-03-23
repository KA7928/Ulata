import React, { useState } from 'react';
import { ListIcon, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ParagraphCounter = () => {
  const navigate = useNavigate();
  const [val, setVal] = useState('Block one.\n\nBlock two.');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '30px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '30px' }}>PARAGRAPH COUNT</h1>
        <textarea value={val} onChange={e => setVal(e.target.value)} className="input-field" style={{ height: '150px', marginBottom: '30px' }} />
        <div style={{ color: 'var(--primary-red)', fontSize: '6rem', fontWeight: 900 }}>{val.split(/\n\s*\n/).filter(p => p.trim().length > 0).length}</div>
        <p style={{ color: 'var(--text-muted)' }}>STRUCTURAL BLOCK MAGNITUDE</p>
      </div>
    </div>
  );
};

export default ParagraphCounter;
