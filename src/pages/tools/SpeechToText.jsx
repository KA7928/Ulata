import React, { useState } from 'react';
import { Mic, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SpeechToText = () => {
  const navigate = useNavigate();
  const [res, setRes] = useState('LISTENING FOR INPUT...');
  
  const listen = () => {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) { setRes('CLIENT PROTOCOL NOT SUPPORTED'); return; }
    const rec = new Recognition();
    rec.onresult = (e) => setRes(e.results[0][0].transcript.toUpperCase());
    rec.start();
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>SIGNAL DECODER</h1>
        <div style={{ width: '100px', height: '100px', background: 'rgba(255,51,51,0.2)', borderRadius: '50%', margin: '0 auto 30px auto', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }} onClick={listen}>
           <Mic size={40} color="var(--primary-red)" className="animate-pulse" />
        </div>
        <div className="glass-panel" style={{ padding: '40px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', minHeight: '100px', fontSize: '1.5rem', fontWeight: 900 }}>{res}</div>
        <p style={{ color: 'var(--text-muted)', marginTop: '20px' }}>TRIGGER AUDIO CAPTURE MODULE</p>
      </div>
    </div>
  );
};

export default SpeechToText;
