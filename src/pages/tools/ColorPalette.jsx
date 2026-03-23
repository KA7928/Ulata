import React, { useState } from 'react';
import { Palette, Copy, RefreshCw, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ColorPalette = () => {
  const navigate = useNavigate();
  const [palette, setPalette] = useState(['#FF3333', '#1A1A1A', '#050505', '#D4AF37', '#00FF00']);
  const [copySuccess, setCopySuccess] = useState('');

  const generatePalette = () => {
    const colors = Array.from({ length: 5 }, () => `#${Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')}`);
    setPalette(colors);
  };

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    setCopySuccess(`Copied Hex: ${text.toUpperCase()}`);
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
            <Palette size={40} />
          </div>
          <div>
            <h1 style={{ color: '#fff', fontSize: '2.5rem', margin: 0, fontWeight: 900, letterSpacing: '4px' }}>COLOR PALETTE</h1>
            <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '1.1rem' }}>Generate aesthetic spectral palettes for design and creative synthesis.</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
           <div style={{ display: 'flex', height: '350px', borderRadius: '30px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}>
              {palette.map((c, i) => (
                 <div 
                   key={i} 
                   onClick={() => handleCopy(c)}
                   style={{ 
                     flex: 1, 
                     background: c, 
                     display: 'flex', 
                     alignItems: 'flex-end', 
                     justifyContent: 'center', 
                     paddingBottom: '30px', 
                     color: '#fff', 
                     fontSize: '0.8rem', 
                     fontWeight: 900,
                     letterSpacing: '1px',
                     textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                     cursor: 'pointer',
                     transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                     position: 'relative'
                   }}
                   className="color-swatch-hover"
                 >
                   <span style={{ 
                     background: 'rgba(0,0,0,0.5)', 
                     padding: '8px 16px', 
                     borderRadius: '20px',
                     border: '1px solid rgba(255,255,255,0.1)',
                     backdropFilter: 'blur(5px)'
                   }}>{c.toUpperCase()}</span>
                 </div>
              ))}
           </div>
           
           <button 
             onClick={generatePalette} 
             className="btn-primary" 
             style={{ 
               height: '80px', fontSize: '1.5rem', fontWeight: 900, letterSpacing: '3px',
               boxShadow: 'var(--primary-red-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px'
             }}
           >
             <RefreshCw size={24} /> RE-SEED CHROMA CORE
           </button>
           
           <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
             TIP: CLICK ANY COLOR SWATCH TO SYNCHRONIZE ITS HEX DATA TO CLIPBOARD.
           </div>
        </div>

        {copySuccess && (
          <div style={{ position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)', background: '#00ff00', color: '#000', padding: '12px 30px', borderRadius: '30px', fontWeight: 900, fontSize: '0.9rem', letterSpacing: '1px' }}>
            {copySuccess.toUpperCase()}
          </div>
        )}
      </div>

      <style>{`
        .color-swatch-hover:hover {
          flex: 1.5 !important;
        }
      `}</style>
    </div>
  );
};

export default ColorPalette;
