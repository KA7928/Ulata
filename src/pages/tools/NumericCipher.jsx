import React from 'react';
import { Hash, ChevronLeft, ShieldAlert, Zap, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NumericCipher = () => {
  const navigate = useNavigate();

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary-red)', background: 'none', border: 'none', cursor: 'pointer', marginBottom: '32px', fontWeight: 800 }}>
        <ChevronLeft size={20} /> RETURN TO TOOLS SUITE
      </button>

      <div className="glass-panel" style={{ padding: '80px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center', boxShadow: '0 0 50px rgba(255,51,51,0.1)' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
          <div style={{ padding: '20px', borderRadius: '20px', background: 'rgba(255,51,51,0.1)', color: 'var(--primary-red)' }}>
            <Hash size={60} />
          </div>
        </div>
        
        <h1 style={{ color: '#fff', fontSize: '3rem', fontWeight: 900, letterSpacing: '4px', marginBottom: '16px' }}>NUMERIC CIPHER</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '60px' }}>Advanced mathematical operations and algorithmic numeric ciphering.</p>

        <div style={{ 
          padding: '60px', 
          background: 'rgba(255,51,51,0.05)', 
          borderRadius: '30px', 
          border: '1px solid var(--primary-red-dim)',
          position: 'relative',
          overflow: 'hidden'
        }}>
           <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(45deg, transparent 40%, rgba(255,51,51,0.05) 50%, transparent 60%)', backgroundSize: '200% 200%', animation: 'sweep 3s infinite' }}></div>
           <ShieldAlert size={64} color="var(--primary-red)" style={{ marginBottom: '24px', filter: 'drop-shadow(0 0 10px var(--primary-red))' }} />
           <h2 style={{ color: '#fff', fontSize: '1.5rem', fontWeight: 900, letterSpacing: '2px', marginBottom: '12px' }}>CLEARANCE RESTRICTED</h2>
           <p style={{ color: 'var(--text-muted)', fontSize: '1rem', maxWidth: '400px', margin: '0 auto' }}>This utility module is currently undergoing high-clearance re-calibration. Expected decryption window: Next Hive Sync.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginTop: '40px' }}>
           <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
              <Zap size={20} color="var(--primary-red)" />
              <div style={{ textAlign: 'left' }}>
                 <div style={{ color: 'var(--primary-red)', fontSize: '0.7rem', fontWeight: 900, letterSpacing: '1px' }}>STATUS</div>
                 <div style={{ color: '#fff', fontSize: '0.9rem' }}>SYNCHRONIZING</div>
              </div>
           </div>
           <div className="glass-panel" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
              <Lock size={20} color="var(--primary-red)" />
              <div style={{ textAlign: 'left' }}>
                 <div style={{ color: 'var(--primary-red)', fontSize: '0.7rem', fontWeight: 900, letterSpacing: '1px' }}>SECURITY</div>
                 <div style={{ color: '#fff', fontSize: '0.9rem' }}>ENCRYPTED</div>
              </div>
           </div>
        </div>
      </div>

      <style>{`
        @keyframes sweep {
          0% { background-position: -200% -200%; }
          100% { background-position: 200% 200%; }
        }
      `}</style>
    </div>
  );
};

export default NumericCipher;
