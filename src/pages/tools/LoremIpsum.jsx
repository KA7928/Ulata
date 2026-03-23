import React, { useState } from 'react';
import { Type, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const LoremIpsum = () => {
  const navigate = useNavigate();
  const [paras, setParas] = useState(3);
  const text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ";

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>LOREM IPSUM</h1>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', marginBottom: '30px' }}>
           <input type="number" value={paras} onChange={e => setParas(e.target.value)} className="input-field" style={{ width: '80px', textAlign: 'center' }} />
           <label style={{ color: 'var(--text-muted)', alignSelf: 'center' }}>PARAGRAPHS</label>
        </div>
        <div className="glass-panel" style={{ padding: '30px', background: 'rgba(5,5,5,0.7)', color: 'var(--text-muted)', textAlign: 'left', minHeight: '100px' }}>
           {Array.from({length: paras}).map((_, i) => <p key={i} style={{ marginBottom: '15px' }}>{text}</p>)}
        </div>
      </div>
    </div>
  );
};

export default LoremIpsum;
