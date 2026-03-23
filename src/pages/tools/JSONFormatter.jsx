import React, { useState } from 'react';
import { Brackets, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const JSONFormatter = () => {
  const navigate = useNavigate();
  const [json, setJson] = useState('{"id":"MISSION_01","status":"ACTIVE","nodes":[1,2,3]}');
  const [result, setResult] = useState('');

  const format = () => {
    try { setResult(JSON.stringify(JSON.parse(json), null, 4)); }
    catch (e) { setResult('INVALID JSON SIGNATURE'); }
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>JSON FORMATTER</h1>
        <textarea value={json} onChange={e => setJson(e.target.value)} className="input-field" style={{ height: '150px', marginBottom: '20px' }} placeholder="PASTE JSON RAW DATA..." />
        <button onClick={format} className="btn-primary" style={{ width: '100%', marginBottom: '20px' }}>BEAUTIFY SIGNATURE</button>
        <pre className="glass-panel" style={{ padding: '20px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', overflow: 'auto', minHeight: '100px' }}>{result}</pre>
      </div>
    </div>
  );
};

export default JSONFormatter;
