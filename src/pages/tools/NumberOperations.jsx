import React, { useState } from 'react';
import { Hash, ChevronLeft, RefreshCw, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NumberOperations = () => {
  const navigate = useNavigate();
  const [num, setNum] = useState(0);
  const [results, setResults] = useState(null);

  const calculateOperations = () => {
    const n = Number(num);
    if (isNaN(n)) return;

    // Is Prime logic
    let isPrime = n > 1;
    for (let i = 2; i <= Math.sqrt(n); i++) if (n % i === 0) isPrime = false;

    // Factorial
    let factorial = 1;
    if (n < 0) factorial = 'Error (Negative)';
    else if (n > 20) factorial = 'Too Large (>20)';
    else for (let i = 2; i <= n; i++) factorial *= i;

    setResults({
      isPrime: isPrime ? 'YES (PRIME)' : 'NO (NOT PRIME)',
      factorial: factorial.toString(),
      sqrt: Math.sqrt(n).toFixed(4),
      square: (n * n).toFixed(0)
    });
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-red)', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '32px', fontWeight: 800 }}>
        <ChevronLeft size={20} /> BACK TO TOOLS
      </button>

      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '30px' }}>
          <div style={{ padding: '20px', borderRadius: '20px', background: 'rgba(255,51,51,0.1)', color: 'var(--primary-red)' }}>
            <Hash size={50} />
          </div>
        </div>
        
        <h1 style={{ color: '#fff', fontSize: '2.5rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '10px' }}>NUMBER OPERATIONS</h1>
        <p style={{ color: 'var(--text-muted)', marginBottom: '50px' }}>Perform advanced mathematical operations and algorithmic calculations.</p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
           <div style={{ display: 'flex', gap: '15px' }}>
              <input 
                type="number" 
                value={num} 
                onChange={e => setNum(e.target.value)} 
                placeholder="ENTER MAGNITUDE..." 
                className="input-field" 
                style={{ flex: 1, height: '70px', fontSize: '2rem', textAlign: 'center', borderRadius: '20px' }} 
              />
              <button 
                onClick={calculateOperations} 
                className="btn-primary" 
                style={{ width: '200px', height: '70px', fontWeight: 900, borderRadius: '20px' }}
              >
                CALCULATE
              </button>
           </div>

           {results && (
             <div className="animate-scale-in" style={{ 
               display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginTop: '20px' 
             }}>
                <div className="glass-panel" style={{ padding: '30px', background: 'rgba(255,51,51,0.05)' }}>
                   <div style={{ color: 'var(--primary-red)', fontSize: '0.7rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>IS PRIME?</div>
                   <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 900 }}>{results.isPrime}</div>
                </div>
                <div className="glass-panel" style={{ padding: '30px', background: 'rgba(255,51,51,0.05)' }}>
                   <div style={{ color: 'var(--primary-red)', fontSize: '0.7rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>FACTORIAL (!n)</div>
                   <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 900 }}>{results.factorial}</div>
                </div>
                <div className="glass-panel" style={{ padding: '30px', background: 'rgba(255,51,51,0.05)' }}>
                   <div style={{ color: 'var(--primary-red)', fontSize: '0.7rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>SQUARE ROOT (√n)</div>
                   <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 900 }}>{results.sqrt}</div>
                </div>
                <div className="glass-panel" style={{ padding: '30px', background: 'rgba(255,51,51,0.05)' }}>
                   <div style={{ color: 'var(--primary-red)', fontSize: '0.7rem', fontWeight: 900, letterSpacing: '1px', marginBottom: '8px' }}>SQUARE (n²)</div>
                   <div style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 900 }}>{results.square}</div>
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default NumberOperations;
