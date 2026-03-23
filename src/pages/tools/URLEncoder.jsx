import React, { useState } from 'react';
import { Link, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const URLEncoder = () => {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');
  const [res, setRes] = useState('');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>URL ENCODER</h1>
        <textarea value={url} onChange={e => setUrl(e.target.value)} className="input-field" style={{ height: '100px', marginBottom: '20px' }} />
        <div style={{ display: 'flex', gap: '15px' }}>
          <button onClick={() => setRes(encodeURIComponent(url))} className="btn-primary" style={{ flex: 1 }}>ENCODE</button>
          <button onClick={() => setRes(decodeURIComponent(url))} className="btn-secondary" style={{ flex: 1 }}>DECODE</button>
        </div>
        <pre className="glass-panel" style={{ marginTop: '20px', padding: '20px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', whiteSpace: 'pre-wrap' }}>{res}</pre>
      </div>
    </div>
  );
};

export default URLEncoder;
