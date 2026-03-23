import React, { useState } from 'react';
import { QrCode, ChevronLeft, Download, Hash } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QRGenerator = () => {
  const navigate = useNavigate();
  const [text, setText] = useState('https://ulata.com');
  const [qrUrl, setQrUrl] = useState('');

  const generateQR = () => {
    if (!text) return;
    const url = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(text)}`;
    setQrUrl(url);
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-red)', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '32px', fontWeight: 800 }}>
        <ChevronLeft size={20} /> BACK TO TOOLS
      </button>

      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '30px' }}>
          <div style={{ padding: '20px', borderRadius: '20px', background: 'rgba(255,51,51,0.1)', color: 'var(--primary-red)' }}>
            <QrCode size={50} />
          </div>
        </div>
        
        <h1 style={{ color: '#fff', fontSize: '2.5rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '10px' }}>QR GENERATOR</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '50px' }}>Generate QR codes for links, text, or data instantly.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
           <div style={{ display: 'flex', gap: '15px' }}>
              <input 
                type="text" 
                value={text} 
                onChange={e => setText(e.target.value)} 
                placeholder="ENTER URL OR TEXT..." 
                className="input-field" 
                style={{ flex: 1, height: '70px', fontSize: '1.2rem', padding: '0 25px', borderRadius: '20px' }} 
              />
              <button 
                onClick={generateQR} 
                className="btn-primary" 
                style={{ width: '200px', height: '70px', fontWeight: 900, borderRadius: '20px' }}
              >
                GENERATE
              </button>
           </div>

           {qrUrl && (
             <div className="animate-scale-in" style={{ 
               padding: '40px', 
               background: '#fff', 
               borderRadius: '30px', 
               display: 'inline-block', 
               margin: '0 auto',
               boxShadow: '0 0 30px rgba(255,51,51,0.1)'
             }}>
                <img src={qrUrl} alt="Generated QR" style={{ width: '250px', height: '250px' }} />
                <div style={{ marginTop: '20px' }}>
                   <a 
                     href={qrUrl} 
                     download="qr-code.png" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--primary-red)', fontWeight: 800, textDecoration: 'none' }}
                   >
                     <Download size={20} /> DOWNLOAD QR
                   </a>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default QRGenerator;
