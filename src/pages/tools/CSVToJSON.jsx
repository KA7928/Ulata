import React, { useState } from 'react';
import { FileCode, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CSVToJSON = () => {
  const navigate = useNavigate();
  const [csv, setCsv] = useState('name,age,status\nADMIN,25,ACTIVE\nUSER,30,STANDBY');
  const [res, setRes] = useState('');

  const convert = () => {
    const lines = csv.split('\n');
    const headers = lines[0].split(',');
    const json = lines.slice(1).map(line => {
      const vals = line.split(',');
      return headers.reduce((acc, h, i) => { acc[h.trim()] = vals[i]?.trim(); return acc; }, {});
    });
    setRes(JSON.stringify(json, null, 2));
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>CSV TO JSON</h1>
        <textarea value={csv} onChange={e => setCsv(e.target.value)} className="input-field" style={{ height: '120px', marginBottom: '20px' }} />
        <button onClick={convert} className="btn-primary" style={{ width: '100%', marginBottom: '20px' }}>TRANSFORM PAYLOAD</button>
        <pre className="glass-panel" style={{ padding: '20px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', overflow: 'auto' }}>{res}</pre>
      </div>
    </div>
  );
};

export default CSVToJSON;
