import React, { useState, useEffect } from 'react';
import { useCoin } from '../CoinContext';
import CoinRewardWidget from '../components/CoinRewardWidget';
import { Coins, ShieldCheck, Zap, Star, Activity, ArrowUpRight, Send, User, CreditCard, Clock, CheckCircle, XCircle } from 'lucide-react';
import { auth, db } from '../firebase';
import { collection, query, where, onSnapshot } from 'firebase/firestore';

const UlataCoin = () => {
  const { coins, withdrawCoins } = useCoin();
  
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [upiId, setUpiId] = useState('');
  const [fullName, setFullName] = useState('');
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const user = auth.currentUser;
    if (!user) return;
    
    // Create live real-time subscription to the user's withdrawal data
    const q = query(collection(db, 'withdrawals'), where('userId', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      // Sort in-memory latest first
      const sorted = data.sort((a, b) => (b.timestamp?.seconds || 0) - (a.timestamp?.seconds || 0));
      setHistory(sorted);
    });

    return () => unsubscribe(); // Cleanup listener when leaving page
  }, []);

  const handleWithdraw = async (e) => {
    e.preventDefault();
    const amount = parseInt(withdrawAmount);
    if (!amount || amount < 100) return alert("Form Error: Minimum 100 🪙 required to process a withdrawal.");
    if (amount > 1000) return alert("Form Error: Maximum 1000 🪙 allowed per day.");
    if (amount > coins) return alert(`Form Error: Insufficient coin balance. Max available: ${coins} 🪙`);
    if (!upiId) return alert("Form Error: Enter precise destination UPI ID.");
    if (!fullName) return alert("Form Error: Name resolution required.");

    setIsWithdrawing(true);
    const res = await withdrawCoins(amount, upiId, fullName);
    alert(res.msg);
    if (res.success) {
       setWithdrawAmount('');
       setUpiId('');
       setFullName('');
    }
    setIsWithdrawing(false);
  };

  return (
    <div className="animate-fade-in" style={{ 
      maxWidth: '1200px', 
      margin: '0 auto', 
      padding: '40px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: '40px'
    }}>
      {/* Header Panel */}
      <div className="glass-panel" style={{ 
        padding: '50px 40px', 
        borderRadius: '24px', 
        position: 'relative', 
        overflow: 'hidden', 
        background: 'rgba(255, 51, 51, 0.05)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '40px',
        border: '1px solid var(--primary-red-dim)'
      }}>
        <div style={{ position: 'absolute', right: '-50px', top: '-50px', opacity: 0.05, transform: 'rotate(15deg)' }}>
           <Coins size={350} color="var(--primary-red)" />
        </div>

        <div style={{ zIndex: 1, flex: '1 1 400px' }}>
          <h1 style={{ color: '#fff', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 900, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '15px', textShadow: 'var(--primary-red-glow)' }}>
            <Coins color="var(--primary-red)" /> ULATA COIN
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: '1.6', maxWidth: '600px' }}>
             The centralized tactical currency. Earn coins daily through persistent interaction with the Ulata Mainframe and utilize them across the high-clearance sectors.
          </p>
        </div>

        {/* Master Balance Block */}
        <div style={{ zIndex: 1, display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center', background: 'var(--bg-darker)', padding: '30px', borderRadius: '20px', border: '1px solid var(--primary-red)', boxShadow: '0 0 40px rgba(255, 51, 51, 0.2)' }}>
           <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 800, letterSpacing: '2px' }}>TOTAL ACCUMULATION</span>
           <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <span style={{ fontSize: '3rem', filter: 'drop-shadow(0 0 10px gold)' }}>🪙</span>
              <span style={{ color: '#fff', fontSize: '4.5rem', fontWeight: 900, lineHeight: 1 }}>{coins}</span>
           </div>
           <span style={{ color: '#4caf50', fontSize: '0.85rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '5px', marginTop: '10px' }}>
              <ShieldCheck size={16} /> SECURELY SYNCED TO FIREBASE
           </span>
        </div>
      </div>

      {/* Reward Extraction Module */}
      <div style={{ marginTop: '20px' }}>
         <h2 style={{ color: 'var(--text-main)', fontSize: '1.5rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
           <Zap color="var(--primary-red)" /> COMMAND CENTER REWARDS
         </h2>
         <CoinRewardWidget />
      </div>

      {/* Withdrawal Module */}
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '24px', background: 'rgba(255, 51, 51, 0.03)', border: '1px solid var(--primary-red-dim)' }}>
         <h2 style={{ color: 'var(--text-main)', fontSize: '1.5rem', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
           <CreditCard color="var(--primary-red)" /> WITHDRAW LIQUIDITY
         </h2>
         <p style={{ color: 'var(--text-muted)', marginBottom: '30px', maxWidth: '700px', lineHeight: '1.5' }}>
           Convert your Ulata Coins into real-world currency directly sent to your preferred UPI account. Standard processing protocol applies based on clearance levels.
         </p>
         
         <form onSubmit={handleWithdraw} style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '600px' }}>
             <div style={{ position: 'relative' }}>
                <User size={20} color="var(--primary-red)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                <input 
                  type="text" 
                  placeholder="Account Holder Full Name" 
                  value={fullName}
                  onChange={e => setFullName(e.target.value)}
                  required
                  className="input-field" 
                  style={{ width: '100%', paddingLeft: '50px' }} 
                />
             </div>
             
             <div style={{ position: 'relative' }}>
                <ArrowUpRight size={20} color="var(--primary-red)" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                <input 
                  type="text" 
                  placeholder="Destination UPI ID (e.g. name@bank)" 
                  value={upiId}
                  onChange={e => setUpiId(e.target.value)}
                  required
                  className="input-field" 
                  style={{ width: '100%', paddingLeft: '50px' }} 
                />
             </div>

             <div style={{ position: 'relative' }}>
                <Coins size={20} color="gold" style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }} />
                <input 
                  type="number" 
                  min="100"
                  max={Math.min(coins, 1000)}
                  placeholder="Amount of Coins (100 - 1000)" 
                  value={withdrawAmount}
                  onChange={e => setWithdrawAmount(e.target.value)}
                  required
                  className="input-field" 
                  style={{ width: '100%', paddingLeft: '50px' }} 
                />
                <span style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 800 }}>
                   MAX: {Math.min(coins, 1000)}
                </span>
             </div>

             <button type="submit" disabled={isWithdrawing || coins < 100} className="btn-primary" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '16px', fontSize: '1.1rem', fontWeight: 800, marginTop: '10px', opacity: (isWithdrawing || coins < 100) ? 0.5 : 1 }}>
                {isWithdrawing ? 'PROCESSING REQUEST...' : <><Send size={20} /> INITIATE WITHDRAWAL TRANSACTION</>}
             </button>
         </form>
      </div>

      {/* History Grid */}
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
          <h2 style={{ color: 'var(--text-main)', fontSize: '1.5rem', marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Activity color="var(--primary-red)" /> MY WITHDRAWAL HISTORY
          </h2>
          {history.length === 0 ? (
             <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>No ongoing transaction signatures detected in the ledger.</p>
          ) : (
             <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                {history.map(item => (
                   <div key={item.id} style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', padding: '20px', background: 'rgba(0,0,0,0.2)', borderRadius: '12px', borderLeft: `8px solid ${item.status === 'rewarded' ? '#00ff00' : (item.status === 'declined' ? 'var(--primary-red)' : 'gold')}` }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                         <div style={{ color: '#fff', fontSize: '1.3rem', fontWeight: 900 }}>{item.amount} 🪙 <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 600, marginLeft: '10px' }}>DESTINATION: {item.upiId}</span></div>
                         <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '5px', letterSpacing: '1px' }}>
                            <Clock size={12} /> {item.timestamp?.toDate().toLocaleString()}
                         </div>
                      </div>
                      <div style={{ 
                         color: item.status === 'rewarded' ? '#00ff00' : (item.status === 'declined' ? 'var(--primary-red)' : 'gold'), 
                         fontSize: '0.8rem', fontWeight: 900, letterSpacing: '1px',
                         background: item.status === 'rewarded' ? 'rgba(0,255,0,0.1)' : (item.status === 'declined' ? 'rgba(255,51,51,0.1)' : 'rgba(212,175,55,0.1)'), 
                         padding: '8px 16px', borderRadius: '20px',
                         display: 'flex', alignItems: 'center', gap: '6px',
                         marginTop: '10px'
                      }}>
                        {item.status === 'rewarded' && <CheckCircle size={15} />}
                        {item.status === 'declined' && <XCircle size={15} />}
                        {(!item.status || item.status === 'pending') && <Clock size={15} />}
                        {item.status ? item.status.toUpperCase() : 'PENDING'}
                      </div>
                   </div>
                ))}
             </div>
          )}
      </div>

      {/* Information Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
         <div className="glass-panel" style={{ padding: '30px', borderRadius: '20px' }}>
            <div style={{ padding: '15px', background: 'rgba(255,51,51,0.1)', borderRadius: '12px', display: 'inline-block', marginBottom: '20px' }}>
               <Activity size={28} color="var(--primary-red)" />
            </div>
            <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '10px', fontWeight: 800 }}>Proof of Activity</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
               The Ulata Mainframe automatically tracks your active session presence. Simply remain within the UI sectors and process tasks to satisfy the algorithm's daily requirements.
            </p>
         </div>

         <div className="glass-panel" style={{ padding: '30px', borderRadius: '20px' }}>
            <div style={{ padding: '15px', background: 'rgba(212,175,55,0.1)', borderRadius: '12px', display: 'inline-block', marginBottom: '20px' }}>
               <Star size={28} color="gold" />
            </div>
            <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '10px', fontWeight: 800 }}>Premium Utility</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
               ULATA Coins represent direct value within the ecosystem. Future updates will allow you to bypass high-clearance paywalls, extract deeper analytics, and deploy advanced AI models.
            </p>
         </div>

         <div className="glass-panel" style={{ padding: '30px', borderRadius: '20px' }}>
            <div style={{ padding: '15px', background: 'rgba(76,175,80,0.1)', borderRadius: '12px', display: 'inline-block', marginBottom: '20px' }}>
               <ArrowUpRight size={28} color="#4caf50" />
            </div>
            <h3 style={{ color: '#fff', fontSize: '1.2rem', marginBottom: '10px', fontWeight: 800 }}>Ledger Integrity</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>
               All coin modifications are bound strictly to your UID within the secure Google Cloud Firestore logic. Administrative oversight guarantees fairness and mitigates exploitation.
            </p>
         </div>
      </div>
    </div>
  );
};

export default UlataCoin;
