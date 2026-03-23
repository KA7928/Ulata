import React, { useState } from 'react';
import { Shield, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Base64Tool = () => {
  const navigate = useNavigate();
  const [txt, setTxt] = useState('');
  const [enc, setEnc] = useState('');

  const encode = () => setEnc(btoa(txt));
  const decode = () => { try { setTxt(atob(enc)); } catch(e) { setTxt('DECODE FAIL'); } };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>BASE64 CIPHER</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
           <div><label style={{ color: 'var(--text-muted)' }}>PLAIN TEXT</label><textarea value={txt} onChange={e => setTxt(e.target.value)} className="input-field" style={{ height: '100px' }} /><button onClick={encode} className="btn-primary" style={{ width: '100%', marginTop: '10px' }}>ENCODE</button></div>
           <div><label style={{ color: 'var(--text-muted)' }}>BASE64 DATA</label><textarea value={enc} onChange={e => setEnc(e.target.value)} className="input-field" style={{ height: '100px' }} /><button onClick={decode} className="btn-secondary" style={{ width: '100%', marginTop: '10px' }}>DECODE</button></div>
        </div>
      </div>
    </div>
  );
};

export default Base64Tool;
