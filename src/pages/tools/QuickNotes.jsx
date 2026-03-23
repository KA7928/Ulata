import React, { useState } from 'react';
import { StickyNote, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QuickNotes = () => {
  const navigate = useNavigate();
  const [note, setNote] = useState('ENTER TACTICAL NOTES HERE...');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>QUICK NOTES</h1>
        <textarea value={note} onChange={e => setNote(e.target.value)} className="input-field" style={{ height: '400px', fontSize: '1.2rem', padding: '30px', background: 'rgba(5,5,5,0.5)', border: '1px solid var(--primary-red-dim)' }} />
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '15px', fontSize: '0.8rem' }}>AUTOSAVE ACTIVE (SESSION ONLY)</p>
      </div>
    </div>
  );
};

export default QuickNotes;
