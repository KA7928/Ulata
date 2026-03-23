import React, { useState } from 'react';
import { Calculator, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TacticalCalculator = () => {
  const navigate = useNavigate();
  const [calcInput, setCalcInput] = useState('');

  const calculate = () => {
    try { setCalcInput(eval(calcInput).toString()); } 
    catch { setCalcInput('Error'); }
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-red)', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '32px', fontWeight: 800 }}>
        <ChevronLeft size={20} /> RETURN TO TOOLS SUITE
      </button>

      <div className="glass-panel" style={{ padding: '40px', borderRadius: '32px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
          <div style={{ padding: '15px', borderRadius: '15px', background: 'rgba(255,51,51,0.1)', color: 'var(--primary-red)' }}>
            <Calculator size={32} />
          </div>
          <div>
            <h1 style={{ color: '#fff', fontSize: '2rem', margin: 0, letterSpacing: '2px' }}>CALCULATOR</h1>
            <p style={{ color: 'var(--text-muted)', margin: 0 }}>High-precision arithmetic for rapid on-site calculations.</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
           <input 
             value={calcInput} 
             onChange={e => setCalcInput(e.target.value)} 
             placeholder="0" 
             className="input-field" 
             style={{ textAlign: 'right', fontSize: '3rem', height: '100px', background: '#000', borderRadius: '20px', padding: '0 30px' }} 
           />
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '15px' }}>
              {['7','8','9','/','4','5','6','*','1','2','3','-','0','.','C','+'].map(btn => (
                 <button 
                   key={btn} 
                   onClick={() => btn === 'C' ? setCalcInput('') : setCalcInput(prev => prev + btn)} 
                   style={{ padding: '25px', fontSize: '1.5rem', borderRadius: '15px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.02)', color: '#fff', cursor: 'pointer', transition: 'all 0.2s' }}
                   className="calc-btn-hover"
                 >
                   {btn}
                 </button>
              ))}
              <button onClick={calculate} style={{ gridColumn: 'span 4', padding: '25px', background: 'var(--primary-red)', color: '#fff', borderRadius: '15px', fontWeight: 900, fontSize: '1.2rem', cursor: 'pointer', border: 'none', boxShadow: 'var(--primary-red-glow)' }}>EXECUTE CALCULATION</button>
           </div>
        </div>
      </div>

      <style>{`
        .calc-btn-hover:hover { background: rgba(255,51,51,0.1) !important; border-color: var(--primary-red) !important; color: var(--primary-red) !important; }
      `}</style>
    </div>
  );
};

export default TacticalCalculator;
