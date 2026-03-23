import React, { useState } from 'react';
import { Search, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const FindReplace = () => {
  const navigate = useNavigate();
  const [txt, setTxt] = useState('Mission status is alpha. Team alpha move.');
  const [f, setF] = useState('alpha');
  const [r, setR] = useState('beta');

  const patch = () => setTxt(txt.replaceAll(f, r));

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>STRING PATCHER</h1>
        <textarea value={txt} onChange={e => setTxt(e.target.value)} className="input-field" style={{ height: '120px', marginBottom: '20px' }} />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '20px' }}>
           <input type="text" value={f} onChange={e => setF(e.target.value)} className="input-field" placeholder="FIND" />
           <input type="text" value={r} onChange={e => setR(e.target.value)} className="input-field" placeholder="REPLACE" />
        </div>
        <button onClick={patch} className="btn-primary" style={{ width: '100%' }}>EXECUTE REPLACEMENT</button>
      </div>
    </div>
  );
};

export default FindReplace;
