import React, { useState } from 'react';
import { Activity, ChevronLeft, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BMICalculator = () => {
  const navigate = useNavigate();
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(170);

  const calculateBMI = () => {
    const bmi = (weight / ((height / 100) ** 2)).toFixed(1);
    return bmi;
  };

  const bmiVal = Number(calculateBMI());
  const status = bmiVal < 18.5 ? 'UNDERWEIGHT' : bmiVal < 25 ? 'OPTIMAL' : bmiVal < 30 ? 'OVERWEIGHT' : 'CRITICAL';
  const statusColor = bmiVal < 18.5 ? 'gold' : bmiVal < 25 ? '#00ff00' : bmiVal < 30 ? '#ff8800' : 'var(--primary-red)';

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-red)', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '32px', fontWeight: 800 }}>
        <ChevronLeft size={20} /> RETURN TO TOOLS SUITE
      </button>

      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '40px' }}>
          <div style={{ padding: '20px', borderRadius: '15px', background: 'rgba(255,51,51,0.1)', color: 'var(--primary-red)' }}>
            <Activity size={40} />
          </div>
          <div>
            <h1 style={{ color: '#fff', fontSize: '2.5rem', margin: 0, fontWeight: 900, letterSpacing: '4px' }}>BMI CALCULATOR</h1>
            <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '1.1rem' }}>Calculate Body Mass Index metrics for health tracking.</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
           <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
              <div>
                 <label style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 800, letterSpacing: '2px', display: 'block', marginBottom: '15px' }}>WEIGHT (KG)</label>
                 <input 
                   type="number" 
                   value={weight} 
                   onChange={e => setWeight(e.target.value)} 
                   className="input-field" 
                   style={{ height: '70px', fontSize: '2rem', textAlign: 'center', background: '#000', borderRadius: '20px' }} 
                 />
              </div>
              <div>
                 <label style={{ color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 800, letterSpacing: '2px', display: 'block', marginBottom: '15px' }}>HEIGHT (CM)</label>
                 <input 
                   type="number" 
                   value={height} 
                   onChange={e => setHeight(e.target.value)} 
                   className="input-field" 
                   style={{ height: '70px', fontSize: '2rem', textAlign: 'center', background: '#000', borderRadius: '20px' }} 
                 />
              </div>
           </div>
           
           <div style={{ 
             textAlign: 'center', 
             padding: '60px', 
             background: 'rgba(255,51,51,0.08)', 
             borderRadius: '30px', 
             border: '1px solid var(--primary-red-dim)',
             boxShadow: 'inset 0 0 30px rgba(255,51,51,0.05)',
             position: 'relative',
             overflow: 'hidden'
           }}>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 800, letterSpacing: '3px', marginBottom: '15px' }}>BIOMETRIC INDEX (BMI)</div>
              <div style={{ color: '#fff', fontSize: '6rem', fontWeight: 900, lineHeight: 1 }}>{calculateBMI()}</div>
              
              <div style={{ 
                marginTop: '30px', 
                fontSize: '1.5rem', 
                fontWeight: 900, 
                color: statusColor, 
                letterSpacing: '4px',
                padding: '10px 40px',
                border: `2px solid ${statusColor}`,
                display: 'inline-block',
                borderRadius: '50px',
                background: `${statusColor}11`
              }}>
                {status}
              </div>
           </div>
           
           <div style={{ display: 'flex', gap: '15px', alignItems: 'center', color: 'var(--text-muted)', fontSize: '0.9rem', padding: '20px', background: 'rgba(255,255,255,0.02)', borderRadius: '20px' }}>
              <Info size={20} color="var(--primary-red)" />
              <span>BMI provides a relative indicator of body fatness but does not distinguish between muscle master and fat master.</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default BMICalculator;
