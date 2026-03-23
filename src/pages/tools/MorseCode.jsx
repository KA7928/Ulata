import React, { useState } from 'react';
import { Radio, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MorseCode = () => {
  const navigate = useNavigate();
  const [txt, setTxt] = useState('');
  const map = { 'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.', 'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..', 'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.', 'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-', 'Y': '-.--', 'Z': '--..', ' ': '/' };

  const encode = () => txt.toUpperCase().split('').map(c => map[c] || '').join(' ');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>MORSE CODE</h1>
        <input type="text" value={txt} onChange={e => setTxt(e.target.value)} className="input-field" style={{ marginBottom: '20px' }} placeholder="ENTER SIGNAL..." />
        <div className="glass-panel" style={{ padding: '30px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', minHeight: '100px', fontSize: '1.5rem', wordBreak: 'break-all' }}>{encode()}</div>
      </div>
    </div>
  );
};

export default MorseCode;
