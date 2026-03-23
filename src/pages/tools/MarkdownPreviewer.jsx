import React, { useState } from 'react';
import { Layout, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const MarkdownPreviewer = () => {
  const navigate = useNavigate();
  const [md, setMd] = useState('# Mission Briefing\n\n- Task 1: Initialize System\n- Task 2: Encrypt Data\n\n**STATUS: READY**');

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '1000px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>MARKDOWN PREVIEW</h1>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', height: '500px' }}>
          <textarea value={md} onChange={e => setMd(e.target.value)} className="input-field" style={{ height: '100%', fontFamily: 'monospace', padding: '20px' }} placeholder="ENTER MARKDOWN..." />
          <div className="glass-panel" style={{ height: '100%', overflow: 'auto', padding: '20px', background: 'rgba(5,5,5,0.5)', color: '#fff', fontSize: '0.9rem' }}>
             {/* Simple renderer for demo */}
             {md.split('\n').map((line, i) => {
               if(line.startsWith('# ')) return <h1 key={i} style={{ color: 'var(--primary-red)' }}>{line.substring(2)}</h1>;
               if(line.startsWith('- ')) return <li key={i}>{line.substring(2)}</li>;
               return <p key={i}>{line}</p>;
             })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarkdownPreviewer;
