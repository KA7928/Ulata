import React, { useState } from 'react';
import { FileCode, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MimeTypeCheck = () => {
  const navigate = useNavigate();
  const [ext, setExt] = useState('json');

  const getMime = () => {
    const list = { json: 'application/json', html: 'text/html', css: 'text/css', js: 'text/javascript', png: 'image/png', jpg: 'image/jpeg' };
    return list[ext.toLowerCase()] || 'UNKNOWN SIGNATURE';
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>MIME ANALYZER</h1>
        <input type="text" value={ext} onChange={e => setExt(e.target.value)} className="input-field" placeholder="ENTER EXTENSION (e.g. json)..." style={{ marginBottom: '30px' }} />
        <div style={{ padding: '40px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', fontSize: '1.5rem', fontFamily: 'monospace' }}>{getMime()}</div>
      </div>
    </div>
  );
};

export default MimeTypeCheck;
