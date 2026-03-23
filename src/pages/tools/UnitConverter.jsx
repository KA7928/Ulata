import React, { useState } from 'react';
import { RefreshCw, ChevronLeft, ArrowRightLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const UnitConverter = () => {
  const navigate = useNavigate();
  const [unitVal, setUnitVal] = useState(0);
  const [unitFrom, setUnitFrom] = useState('meters');
  const [unitTo, setUnitTo] = useState('feet');

  const convertUnits = () => {
    const conversion = { meters: 1, feet: 3.28084, inches: 39.3701, km: 0.001 };
    return (unitVal * (conversion[unitTo] / conversion[unitFrom])).toFixed(2);
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-red)', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '32px', fontWeight: 800 }}>
        <ChevronLeft size={20} /> RETURN TO TOOLS SUITE
      </button>

      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
          <div style={{ padding: '20px', borderRadius: '20px', background: 'rgba(255,51,51,0.1)', color: 'var(--primary-red)' }}>
            <RefreshCw size={40} />
          </div>
          <div>
            <h1 style={{ color: '#fff', fontSize: '2.5rem', margin: 0, fontWeight: 900, letterSpacing: '4px' }}>UNIT CONVERTER</h1>
            <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '1.1rem' }}>Convert length and spatial parameters in real-time.</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
           <input 
             type="number" 
             value={unitVal} 
             onChange={e => setUnitVal(e.target.value)} 
             className="input-field" 
             style={{ height: '80px', fontSize: '2.5rem', background: '#000', borderRadius: '20px', textAlign: 'center' }} 
           />
           
           <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
              <select value={unitFrom} onChange={e => setUnitFrom(e.target.value)} className="input-field" style={{ flex: 1, height: '60px', borderRadius: '15px' }}>
                 {['meters','feet','inches','km'].map(u => <option key={u} value={u}>{u.toUpperCase()}</option>)}
              </select>
              <ArrowRightLeft size={24} color="var(--primary-red)" />
              <select value={unitTo} onChange={e => setUnitTo(e.target.value)} className="input-field" style={{ flex: 1, height: '60px', borderRadius: '15px' }}>
                 {['meters','feet','inches','km'].map(u => <option key={u} value={u}>{u.toUpperCase()}</option>)}
              </select>
           </div>
           
           <div style={{ 
             textAlign: 'center', 
             padding: '50px', 
             background: 'rgba(255,51,51,0.08)', 
             borderRadius: '30px', 
             border: '1px solid var(--primary-red-dim)',
             boxShadow: 'inset 0 0 20px rgba(255,51,51,0.05)'
           }}>
              <div style={{ color: 'var(--primary-red)', fontSize: '0.8rem', fontWeight: 900, letterSpacing: '3px', marginBottom: '10px' }}>SYNCHRONIZED OUTPUT</div>
              <div style={{ color: '#fff', fontSize: '4rem', fontWeight: 900, letterSpacing: '2px' }}>
                {convertUnits()} <span style={{ fontSize: '1.5rem', color: 'var(--primary-red)' }}>{unitTo.toUpperCase()}</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default UnitConverter;
