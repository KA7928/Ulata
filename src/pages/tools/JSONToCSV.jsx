import React, { useState } from 'react';
import { FileJson, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const JSONToCSV = () => {
  const navigate = useNavigate();
  const [json, setJson] = useState('[{"name":"ADMIN","age":25},{"name":"USER","age":30}]');
  const [res, setRes] = useState('');

  const convert = () => {
    try {
      const arr = JSON.parse(json);
      const heads = Object.keys(arr[0]);
      const csv = [heads.join(','), ...arr.map(obj => heads.map(h => obj[h]).join(','))].join('\n');
      setRes(csv);
    } catch(e) { setRes('PAYLOAD CORRUPTED'); }
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', textAlign: 'center', marginBottom: '30px' }}>JSON TO CSV</h1>
        <textarea value={json} onChange={e => setJson(e.target.value)} className="input-field" style={{ height: '120px', marginBottom: '20px' }} />
        <button onClick={convert} className="btn-primary" style={{ width: '100%', marginBottom: '20px' }}>FLATTEN SIGNATURE</button>
        <pre className="glass-panel" style={{ padding: '20px', background: 'rgba(5,5,5,0.7)', color: 'var(--primary-red)', overflow: 'auto' }}>{res}</pre>
      </div>
    </div>
  );
};

export default JSONToCSV;
