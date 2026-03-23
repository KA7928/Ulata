import React, { useState } from 'react';
import { Type, Copy, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TextConverter = () => {
  const navigate = useNavigate();
  const [textInput, setTextInput] = useState('');
  const [copySuccess, setCopySuccess] = useState('');

  const convertCase = (type) => {
    if (type === 'up') setTextInput(textInput.toUpperCase());
    if (type === 'low') setTextInput(textInput.toLowerCase());
    if (type === 'title') setTextInput(textInput.replace(/\w\S*/g, (txt) => txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()));
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopySuccess('Copied!');
    setTimeout(() => setCopySuccess(''), 2000);
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-red)', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '32px', fontWeight: 800 }}>
        <ChevronLeft size={20} /> RETURN TO TOOLS SUITE
      </button>

      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
          <div style={{ padding: '20px', borderRadius: '20px', background: 'rgba(255,51,51,0.1)', color: 'var(--primary-red)' }}>
            <Type size={40} />
          </div>
          <div>
            <h1 style={{ color: '#fff', fontSize: '2.5rem', margin: 0, fontWeight: 900, letterSpacing: '4px' }}>TEXT CONVERTER</h1>
            <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '1.1rem' }}>Transform case and textual signatures instantly.</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
           <textarea 
             value={textInput} 
             onChange={e => setTextInput(e.target.value)} 
             placeholder="ENTER TEXT SIGNATURE FOR TRANSFORMATION..." 
             className="input-field" 
             style={{ 
               height: '300px', 
               padding: '40px', 
               fontSize: '1.2rem', 
               lineHeight: 1.6, 
               resize: 'none', 
               background: 'rgba(5,5,5,0.7)', 
               borderRadius: '30px', 
               border: '1px solid var(--primary-red-dim)' 
             }} 
           />
           
           <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <button onClick={() => convertCase('up')} className="btn-secondary" style={{ flex: 1, height: '70px', fontSize: '1rem', fontWeight: 800 }}>UPPERCASE SIGNATURE</button>
              <button onClick={() => convertCase('low')} className="btn-secondary" style={{ flex: 1, height: '70px', fontSize: '1.1rem', fontWeight: 800 }}>lowercase signature</button>
              <button onClick={() => convertCase('title')} className="btn-secondary" style={{ flex: 1, height: '70px', fontSize: '1.1rem', fontWeight: 800 }}>Title Case Signature</button>
           </div>
           
           <button 
             onClick={() => handleCopy(textInput)} 
             className="btn-primary" 
             style={{ height: '80px', fontSize: '1.3rem', fontWeight: 900, letterSpacing: '2px', boxShadow: 'var(--primary-red-glow)' }}
           >
             SYNCHRONIZE TO CLIPBOARD
           </button>
        </div>

        {copySuccess && (
          <div style={{ position: 'absolute', bottom: '20px', left: '50%', transform: 'translateX(-50%)', background: '#00ff00', color: '#000', padding: '10px 30px', borderRadius: '30px', fontWeight: 900, fontSize: '0.9rem', letterSpacing: '1px' }}>
            {copySuccess.toUpperCase()}
          </div>
        )}
      </div>
    </div>
  );
};

export default TextConverter;
