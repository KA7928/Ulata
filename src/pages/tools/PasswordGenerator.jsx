import React, { useState } from 'react';
import { Lock, Copy, RefreshCw, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PasswordGenerator = () => {
  const navigate = useNavigate();
  const [passLength, setPassLength] = useState(16);
  const [generatedPass, setGeneratedPass] = useState('');
  const [copySuccess, setCopySuccess] = useState('');

  const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+";
    let pass = "";
    for (let i = 0; i < passLength; i++) pass += chars.charAt(Math.floor(Math.random() * chars.length));
    setGeneratedPass(pass);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopySuccess('Copied!');
    setTimeout(() => setCopySuccess(''), 2000);
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-red)', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '32px', fontWeight: 800 }}>
        <ChevronLeft size={20} /> RETURN TO TOOLS SUITE
      </button>

      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
          <div style={{ padding: '20px', borderRadius: '20px', background: 'rgba(255,51,51,0.1)', color: 'var(--primary-red)' }}>
            <Lock size={40} />
          </div>
          <div>
            <h1 style={{ color: '#fff', fontSize: '2.5rem', margin: 0, fontWeight: 900, letterSpacing: '4px' }}>PASSWORD GENERATOR</h1>
            <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '1.1rem' }}>Generate high-entropy security signatures.</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
           <div style={{ 
             padding: '40px', 
             background: 'rgba(5,5,5,0.8)', 
             borderRadius: '24px', 
             border: '1px solid var(--primary-red)', 
             borderStyle: 'dashed',
             position: 'relative',
             minHeight: '120px',
             display: 'flex',
             alignItems: 'center',
             justifyContent: 'center'
           }}>
              <span style={{ fontSize: '1.5rem', color: '#fff', fontFamily: 'monospace', letterSpacing: '2px', wordBreak: 'break-all', textAlign: 'center' }}>
                {generatedPass || '••••••••••••••••'}
              </span>
              <button 
                onClick={() => handleCopy(generatedPass)} 
                title="Copy Signature"
                style={{ 
                  position: 'absolute', right: '30px', top: '50%', transform: 'translateY(-50%)', 
                  cursor: 'pointer', color: 'var(--primary-red)', background: 'none', border: 'none'
                }}
              >
                <Copy size={24} />
              </button>
           </div>
           
           <div style={{ padding: '20px 0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px' }}>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 800, letterSpacing: '2px' }}>ENTROPY LENGTH</span>
                <span style={{ color: 'var(--primary-red)', fontSize: '1.2rem', fontWeight: 900 }}>{passLength} CHARS</span>
              </div>
              <input 
                type="range" 
                min="8" 
                max="64" 
                value={passLength} 
                onChange={e => setPassLength(e.target.value)} 
                style={{ width: '100%', accentColor: 'var(--primary-red)', height: '10px', borderRadius: '5px' }} 
              />
           </div>

           <button 
             onClick={generatePassword} 
             className="btn-primary" 
             style={{ 
               height: '80px', fontSize: '1.3rem', fontWeight: 900, letterSpacing: '2px',
               boxShadow: 'var(--primary-red-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px' 
             }}
           >
             <RefreshCw size={24} /> GENETIC SIGNATURE CORE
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

export default PasswordGenerator;
