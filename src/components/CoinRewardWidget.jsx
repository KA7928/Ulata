import React from 'react';
import { useCoin } from '../CoinContext';
import { Clock, ShieldCheck, Zap, AlertCircle } from 'lucide-react';

const CoinRewardWidget = () => {
  const { activeSeconds, isEligible, claimReward, REQUIRED_SECONDS, REWARD_AMOUNT, lastRewardTime, loading } = useCoin();

  if (loading) return null; // Don't show while fetching wallet state

  const progressPercentage = Math.min((activeSeconds / REQUIRED_SECONDS) * 100, 100);
  const minutesLeft = Math.ceil((REQUIRED_SECONDS - activeSeconds) / 60);
  const isReady = activeSeconds >= REQUIRED_SECONDS;

  // Next claim time
  let nextClaimText = '';
  if (!isEligible && lastRewardTime) {
      const nextDate = new Date(lastRewardTime);
      nextDate.setHours(nextDate.getHours() + 24);
      nextClaimText = nextDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) + ' (' + nextDate.toLocaleDateString() + ')';
  }

  return (
    <div className="glass-panel" style={{ 
      padding: '30px', 
      borderRadius: '24px', 
      position: 'relative', 
      overflow: 'hidden', 
      background: 'rgba(255, 51, 51, 0.04)',
      border: '1px solid var(--primary-red-dim)',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px',
      width: '100%',
      maxWidth: '1200px',
      margin: '0 auto'
    }}>
      <div style={{ position: 'absolute', right: '-20px', top: '-20px', opacity: 0.1, transform: 'rotate(15deg)' }}>
         <ShieldCheck size={180} color="var(--primary-red)" />
      </div>

      <div style={{ zIndex: 1 }}>
         <h2 style={{ color: 'var(--text-main)', fontSize: '1.4rem', fontWeight: 900, marginBottom: '5px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={24} color="var(--primary-red)" /> 
            DAILY ACTIVITY REWARD
         </h2>
         <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0 }}>
           Maintain active session presence to extract secure ULATA Coins.
         </p>
      </div>

      {isEligible ? (
        <div style={{ zIndex: 1, display: 'flex', flexDirection: 'column', gap: '15px' }}>
           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end' }}>
              <span style={{ color: 'var(--text-main)', fontWeight: 600 }}>MISSION PROGRESS</span>
              <span style={{ color: isReady ? '#4caf50' : 'var(--primary-red)', fontWeight: 900, fontSize: '1.2rem' }}>
                {isReady ? 'MISSION COMPLETE' : `${minutesLeft} MINS REMAINING`}
              </span>
           </div>

           {/* Progress Bar */}
           <div style={{ width: '100%', height: '16px', background: 'rgba(0,0,0,0.5)', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--glass-border)' }}>
             <div style={{ 
                 width: `${progressPercentage}%`, 
                 height: '100%', 
                 background: isReady ? '#4caf50' : 'linear-gradient(90deg, var(--primary-red-dim), var(--primary-red))',
                 transition: 'width 1s linear',
                 boxShadow: isReady ? '0 0 10px #4caf50' : 'none'
              }} />
           </div>

           <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: 'rgba(255,51,51,0.1)', borderRadius: '8px' }}>
                <span style={{ fontSize: '1.2rem' }}>🪙</span>
                <span style={{ color: '#fff', fontWeight: 800 }}>+ {REWARD_AMOUNT} COINS</span>
              </div>
              
              <button 
                 onClick={claimReward}
                 disabled={!isReady}
                 className="btn-primary"
                 style={{ 
                     opacity: isReady ? 1 : 0.5, 
                     cursor: isReady ? 'pointer' : 'not-allowed', 
                     background: isReady ? '#4caf50' : '',
                     borderColor: isReady ? '#4caf50' : '',
                     color: isReady ? '#000' : '',
                     padding: '12px 24px',
                     fontWeight: 800,
                     letterSpacing: '1px'
                  }}
              >
                  {isReady ? 'EXTRACT REWARD NOW' : 'GATHERING SIGNAL...'}
              </button>
           </div>
        </div>
      ) : (
        <div style={{ zIndex: 1, display: 'flex', alignItems: 'center', gap: '15px', padding: '20px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
            <div style={{ color: '#4caf50', padding: '10px', background: 'rgba(76,175,80,0.1)', borderRadius: '50%' }}>
               <ShieldCheck size={28} />
            </div>
            <div>
               <h3 style={{ color: '#4caf50', margin: '0 0 5px', fontSize: '1.1rem', fontWeight: 800, letterSpacing: '1px' }}>REWARD ALREADY EXTRACTED</h3>
               <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.85rem' }}>
                  Your next intelligence drop will be available after <strong style={{ color: '#fff' }}>24 Hours</strong>.
                  <br/>
                  <span style={{ color: 'var(--primary-red)', display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '6px', fontWeight: 600 }}>
                    <Clock size={12} /> AVAILABLE AT: {nextClaimText}
                  </span>
               </p>
            </div>
        </div>
      )}
    </div>
  );
};

export default CoinRewardWidget;
