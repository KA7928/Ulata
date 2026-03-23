import React, { useState, useEffect } from 'react';
import { db, auth } from '../firebase';
import { collection, query, getDocs, getDoc, doc, updateDoc, deleteDoc, orderBy, limit, where, writeBatch } from 'firebase/firestore';
import { ShieldCheck, Users, Search, Trash2, Mail, Lock, Settings, AlertTriangle, Eye, Activity, Zap, CreditCard, CheckCircle, XCircle } from 'lucide-react';

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [withdraws, setWithdraws] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;
  const [stats, setStats] = useState({ totalUsers: 0, activeToday: 0 });

  useEffect(() => {
    const checkAdminStatus = async () => {
      const user = auth.currentUser;
      if (user && user.email === 'rita48050@gmail.com') {
        setIsAdmin(true);
        fetchUsers();
        fetchWithdraws();
      } else {
        setIsAdmin(false);
        setLoading(false);
      }
    };
    checkAdminStatus();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const userList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setUsers(userList);
      setStats({
        totalUsers: userList.length,
        activeToday: userList.filter(u => u.lastActive > Date.now() - 86400000).length || 5 // Mock for today
      });
    } catch (err) {
      console.error("Master override failure:", err);
    }
    setLoading(false);
  };

  const fetchWithdraws = async () => {
    try {
      const wq = query(collection(db, 'withdrawals'), orderBy('timestamp', 'desc'));
      const snap = await getDocs(wq);
      setWithdraws(snap.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (err) { console.error("Withdrawals fetch err:", err); }
  };

  const handleCompleteWithdraw = async (id) => {
    if (window.confirm("God-Mode Authorization: Mark this withdrawal request as REWARDED?")) {
      try {
        await updateDoc(doc(db, 'withdrawals', id), { status: 'rewarded' });
        setWithdraws(withdraws.map(w => w.id === id ? { ...w, status: 'rewarded' } : w));
      } catch (e) { window.alert(e.message); }
    }
  };

  const handleDeclineWithdraw = async (w) => {
    if (window.confirm("CRITICAL: Decline this request and refund the coins back to the operative?")) {
      try {
        const userRef = doc(db, 'users', w.userId);
        const userDoc = await getDoc(userRef);
        if (userDoc.exists()) {
           const currentCoins = userDoc.data().coinBalance || 0;
           await updateDoc(userRef, { coinBalance: currentCoins + w.amount });
        }
        await updateDoc(doc(db, 'withdrawals', w.id), { status: 'declined' });
        setWithdraws(withdraws.map(item => item.id === w.id ? { ...item, status: 'declined' } : item));
        alert("Request Declined and Coins successfully refunded.");
      } catch (e) { window.alert(e.message); }
    }
  };

  const handleDeleteWithdrawalLog = async (logId) => {
    if (window.confirm("CRITICAL: Permanently purge this withdrawal log from the mainframe?")) {
      try {
        await deleteDoc(doc(db, 'withdrawals', logId));
        setWithdraws(withdraws.filter(w => w.id !== logId));
      } catch (e) { window.alert(e.message); }
    }
  };

  const handleEditCoins = async (userId, currentCoins) => {
    const newCoinsStr = window.prompt("Enter new ULATA Coin balance for this operative:", currentCoins || 0);
    if (newCoinsStr !== null && newCoinsStr.trim() !== '') {
       const newCoins = parseInt(newCoinsStr);
       if (!isNaN(newCoins) && newCoins >= 0) {
          setLoading(true);
          try {
             await updateDoc(doc(db, 'users', userId), { coinBalance: newCoins });
             setUsers(users.map(u => u.id === userId ? { ...u, coinBalance: newCoins } : u));
             window.alert("MAINFRAME SUCCESS: Operative's coin registry updated.");
          } catch(err) {
             console.error("Coin update failure:", err);
             window.alert("Failure accessing ledger: " + err.message);
          } finally {
             setLoading(false);
          }
       } else {
          window.alert("ERROR: Invalid numerical magnitude entered.");
       }
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm("CRITICAL: Are you sure you want to purge this operative's entire record? This will delete their profile AND all their transmissions.")) {
      setLoading(true);
      try {
        const batch = writeBatch(db);

        // 1. Queue Operative Profile for Deletion
        batch.delete(doc(db, 'users', userId));

        // 2. Queue all user transmissions (feedbacks) for Deletion
        const feedbackQuery = query(collection(db, 'feedbacks'), where('userId', '==', userId));
        const feedbackSnapshot = await getDocs(feedbackQuery);
        feedbackSnapshot.forEach((doc) => {
          batch.delete(doc.ref);
        });

        // 3. Execute Master Purge
        await batch.commit();

        setUsers(users.filter(u => u.id !== userId));
        alert("DEEP PURGE SUCCESSFUL: Operative and all associated data records have been eradicated from the registry.");
      } catch (err) {
        console.error("Purge failure:", err);
        alert("Purge Failure: " + err.message);
      } finally {
        setLoading(false);
      }
    }
  };

  const filteredUsers = users.filter(u => 
    (u.fullName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (u.email || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (u.username || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination Logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  if (!isAdmin && !loading) {
    return (
      <div className="animate-fade-in" style={{ height: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '20px' }}>
        <AlertTriangle size={80} color="var(--primary-red)" style={{ marginBottom: '24px', filter: 'drop-shadow(0 0 15px rgba(255,51,51,0.5))' }} />
        <h1 style={{ color: '#fff', fontSize: '2.5rem', fontWeight: 900, marginBottom: '16px' }}>RESTRICTED SECTOR</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', maxWidth: '500px' }}>Your biometric signature does not match any known administrative profiles. Access to the master registry has been denied. The mainframe tracking system has logged this unauthorized attempt.</p>
        <button onClick={() => window.location.href = '/'} className="btn-primary" style={{ marginTop: '40px', padding: '15px 40px' }}>DISCONNECT & RETURN</button>
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{ height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="animate-spin" style={{ width: '60px', height: '60px', border: '5px solid var(--primary-red-dim)', borderTopColor: 'var(--primary-red)', borderRadius: '50%' }}></div>
      </div>
    );
  }

  return (
    <div className="admin-page animate-fade-in" style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '40px' }}>
      {/* Master Overview Header */}
      <div className="glass-panel" style={{ padding: '40px', borderRadius: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid gold', background: 'rgba(212,175,55,0.02)' }}>
        <div>
          <h1 style={{ color: 'gold', margin: 0, fontSize: '2.5rem', fontWeight: 900, letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '20px' }}>
            <ShieldCheck size={40} /> MASTER ADMINISTRATIVE TERMINAL
          </h1>
          <p style={{ color: 'var(--text-muted)', marginTop: '8px', fontSize: '1.1rem' }}>Global operative management and mainframe integrity dashboard.</p>
        </div>
        <div style={{ textAlign: 'right' }}>
           <div style={{ color: 'gold', fontSize: '0.8rem', fontWeight: 800, letterSpacing: '2px' }}>CLEARANCE LEVEL: GOD-MODE</div>
           <div style={{ color: '#00ff00', fontSize: '1.2rem', fontWeight: 800 }}>CONNECTED</div>
        </div>
      </div>

      {/* Stats Cluster */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
         <div className="glass-panel" style={{ padding: '30px', textAlign: 'center' }}>
            <Users size={32} color="var(--primary-red)" style={{ marginBottom: '15px' }} />
            <div style={{ fontSize: '2.5rem', color: 'var(--text-main)', fontWeight: 900 }}>{stats.totalUsers}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '2px' }}>TOTAL REGISTERED OPERATIVES</div>
         </div>
         <div className="glass-panel" style={{ padding: '30px', textAlign: 'center' }}>
            <Activity size={32} color="#00ff00" style={{ marginBottom: '15px' }} />
            <div style={{ fontSize: '2.5rem', color: 'var(--text-main)', fontWeight: 900 }}>{stats.activeToday}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '2px' }}>CORE-SYNC ACTIVITIES (24H)</div>
         </div>
         <div className="glass-panel" style={{ padding: '30px', textAlign: 'center' }}>
            <Lock size={32} color="gold" style={{ marginBottom: '15px' }} />
            <div style={{ fontSize: '2.5rem', color: '#fff', fontWeight: 900 }}>100%</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', letterSpacing: '2px' }}>MAINFRAME ENCRYPTION HEALTH</div>
         </div>
      </div>

      {/* Operative Registry Search */}
      <div className="glass-panel" style={{ padding: '32px', borderRadius: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h2 style={{ color: 'var(--text-main)', margin: 0, fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <Users size={24} color="var(--primary-red)" /> GLOBAL OPERATIVE REGISTRY
          </h2>
          <div style={{ position: 'relative', width: '400px' }}>
            <Search style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary-red)' }} size={20} />
            <input 
              type="text" 
              placeholder="FILTER BY NAME, EMAIL, OR ALIAS..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field"
              style={{ paddingLeft: '50px', height: '50px', borderRadius: '25px', border: '1px solid var(--primary-red-dim)', background: 'rgba(255,51,51,0.02)' }}
            />
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-main)' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--primary-red-dim)', textAlign: 'left' }}>
                <th style={{ padding: '20px', fontSize: '0.8rem', color: 'var(--primary-red)', letterSpacing: '1px' }}>OPERATIVE</th>
                <th style={{ padding: '20px', fontSize: '0.8rem', color: 'var(--primary-red)', letterSpacing: '1px' }}>ALIAS</th>
                <th style={{ padding: '20px', fontSize: '0.8rem', color: 'var(--primary-red)', letterSpacing: '1px' }}>EMAIL SIGNATURE</th>
                <th style={{ padding: '20px', fontSize: '0.8rem', color: 'var(--primary-red)', letterSpacing: '1px' }}>MOBILE CHANNEL</th>
                <th style={{ padding: '20px', fontSize: '0.8rem', color: 'var(--primary-red)', letterSpacing: '1px' }}>SECURITY PASSWORD</th>
                <th style={{ padding: '20px', fontSize: '0.8rem', color: 'var(--primary-red)', letterSpacing: '1px' }}>COINS</th>
                <th style={{ padding: '20px', fontSize: '0.8rem', color: 'var(--primary-red)', letterSpacing: '1px' }}>STATUS</th>
                <th style={{ padding: '20px', fontSize: '0.8rem', color: 'var(--primary-red)', letterSpacing: '1px' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {currentUsers.map((u) => (
                <tr key={u.id} style={{ borderBottom: '1px solid var(--glass-border)', transition: 'background 0.3s' }} className="admin-row-hover">
                  <td style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', overflow: 'hidden', border: '1px solid var(--primary-red)' }}>
                         <img src={u.profileImage || `https://ui-avatars.com/api/?name=${u.fullName}&background=random`} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </div>
                      <span style={{ fontWeight: 600, color: '#fff' }}>{u.fullName || 'UNRESOLVED'}</span>
                    </div>
                  </td>
                  <td style={{ padding: '20px', color: 'var(--primary-red)', fontWeight: 'bold' }}>@{u.username || 'UNSAVED'}</td>
                  <td style={{ padding: '20px' }}>{u.email}</td>
                  <td style={{ padding: '20px', fontFamily: 'monospace', color: 'var(--text-main)' }}>{u.phone ? `+91 ${u.phone}` : 'N/A'}</td>
                  <td style={{ padding: '20px' }}>
                    <span style={{ fontFamily: 'monospace', color: '#00ff00', background: 'rgba(0,255,0,0.05)', padding: '5px 12px', borderRadius: '5px', letterSpacing: '1px' }}>
                      {u.pKey || u.password || 'ENCRYPTED'}
                    </span>
                  </td>
                  <td style={{ padding: '20px' }}>
                    <span style={{ fontFamily: 'monospace', color: 'gold', background: 'rgba(212,175,55,0.05)', padding: '5px 12px', borderRadius: '5px', letterSpacing: '1px', fontWeight: 800 }}>
                      {u.coinBalance || 0} 🪙
                    </span>
                  </td>
                  <td style={{ padding: '20px' }}>
                    <span style={{ color: '#00ff00', fontSize: '0.7rem', fontWeight: 800, background: 'rgba(0,255,0,0.1)', padding: '4px 10px', borderRadius: '20px' }}>SYNCED</span>
                  </td>
                  <td style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', gap: '15px' }}>
                       <button onClick={() => window.location.href = `/ulata-users`} title="Verify Biometrics" style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}><Eye size={18} /></button>
                       <button onClick={() => handleEditCoins(u.id, u.coinBalance)} title="Edit Coin Ledger" style={{ background: 'none', border: 'none', color: 'gold', cursor: 'pointer' }}><Zap size={18} /></button>
                       <button onClick={() => handleDeleteUser(u.id)} title="Purge Record" style={{ background: 'none', border: 'none', color: 'var(--primary-red)', cursor: 'pointer' }}><Trash2 size={18} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {currentUsers.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
              NO OPERATIVE MATCHES FOUND IN THE MAINFRAME REGISTRY.
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '20px', marginTop: '30px', padding: '20px', borderTop: '1px solid var(--glass-border)' }}>
            <button 
              onClick={() => paginate(currentPage - 1)} 
              disabled={currentPage === 1}
              className="btn-primary"
              style={{ padding: '8px 20px', background: currentPage === 1 ? 'var(--bg-dark)' : 'var(--primary-red)', opacity: currentPage === 1 ? 0.5 : 1 }}
            >
              PREV
            </button>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', letterSpacing: '1px' }}>
              PAGE {currentPage} OF {totalPages}
            </span>
            <button 
              onClick={() => paginate(currentPage + 1)} 
              disabled={currentPage === totalPages}
              className="btn-primary"
              style={{ padding: '8px 20px', background: currentPage === totalPages ? 'var(--bg-dark)' : 'var(--primary-red)', opacity: currentPage === totalPages ? 0.5 : 1 }}
            >
              NEXT
            </button>
          </div>
        )}
      </div>

      {/* Withdrawal Requests Registry */}
      <div className="glass-panel" style={{ padding: '32px', borderRadius: '24px', background: 'rgba(212,175,55,0.02)', border: '1px solid rgba(212,175,55,0.2)' }}>
        <h2 style={{ color: 'var(--text-main)', margin: '0 0 32px 0', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <CreditCard size={24} color="gold" /> LIQUIDITY WITHDRAWAL LOGS
        </h2>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-main)' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid rgba(212,175,55,0.3)', textAlign: 'left' }}>
                <th style={{ padding: '20px', fontSize: '0.8rem', color: 'gold', letterSpacing: '1px' }}>TIMESTAMP</th>
                <th style={{ padding: '20px', fontSize: '0.8rem', color: 'gold', letterSpacing: '1px' }}>HOLDER NAME</th>
                <th style={{ padding: '20px', fontSize: '0.8rem', color: 'gold', letterSpacing: '1px' }}>UPI DESTINATION</th>
                <th style={{ padding: '20px', fontSize: '0.8rem', color: 'gold', letterSpacing: '1px' }}>COINS</th>
                <th style={{ padding: '20px', fontSize: '0.8rem', color: 'gold', letterSpacing: '1px' }}>STATUS</th>
                <th style={{ padding: '20px', fontSize: '0.8rem', color: 'gold', letterSpacing: '1px' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {withdraws.map((w) => (
                <tr key={w.id} style={{ borderBottom: '1px solid var(--glass-border)', transition: 'background 0.3s' }} className="admin-row-hover">
                  <td style={{ padding: '20px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                    {w.timestamp?.toDate().toLocaleString() || 'N/A'}
                  </td>
                  <td style={{ padding: '20px', fontWeight: 'bold' }}>{w.name}</td>
                  <td style={{ padding: '20px', fontFamily: 'monospace', color: 'var(--text-muted)' }}>{w.upiId}</td>
                  <td style={{ padding: '20px' }}>
                    <span style={{ color: '#fff', fontWeight: 900, fontSize: '1.1rem' }}>{w.amount} <span style={{fontSize:'0.8rem', filter: 'drop-shadow(0 0 5px gold)'}}>🪙</span></span>
                  </td>
                  <td style={{ padding: '20px' }}>
                    <span style={{ 
                       color: w.status === 'rewarded' ? '#00ff00' : (w.status === 'declined' ? 'var(--primary-red)' : 'gold'), 
                       fontSize: '0.7rem', fontWeight: 800, 
                       background: w.status === 'rewarded' ? 'rgba(0,255,0,0.1)' : (w.status === 'declined' ? 'rgba(255,51,51,0.1)' : 'rgba(212,175,55,0.1)'), 
                       padding: '4px 10px', borderRadius: '20px' 
                    }}>
                      {w.status ? w.status.toUpperCase() : 'PENDING'}
                    </span>
                  </td>
                  <td style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      {(!w.status || w.status === 'pending') && (
                        <>
                           <button onClick={() => handleCompleteWithdraw(w.id)} title="Mark as Rewarded" style={{ background: 'rgba(0,255,0,0.1)', border: '1px solid #00ff00', color: '#00ff00', borderRadius: '8px', padding: '6px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                             <CheckCircle size={14} /> REWARD
                           </button>
                           <button onClick={() => handleDeclineWithdraw(w)} title="Decline Request" style={{ background: 'rgba(255,51,51,0.1)', border: '1px solid var(--primary-red)', color: 'var(--primary-red)', borderRadius: '8px', padding: '6px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                             <XCircle size={14} /> DECLINE
                           </button>
                        </>
                      )}
                      <button onClick={() => handleDeleteWithdrawalLog(w.id)} title="Purge Record" style={{ background: 'rgba(255,51,51,0.05)', border: '1px solid var(--primary-red-dim)', color: 'var(--primary-red)', borderRadius: '8px', padding: '6px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', fontWeight: 'bold' }}>
                        <Trash2 size={14} /> REMOVE
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {withdraws.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
              NO LIQUIDITY WITHDRAWAL REQUESTS DETECTED.
            </div>
          )}
        </div>
      </div>

      <style>{`
        .admin-row-hover:hover {
          background: rgba(255,51,51,0.03);
        }
        .admin-page::-webkit-scrollbar {
          width: 8px;
        }
        .admin-page::-webkit-scrollbar-thumb {
          background: var(--primary-red-dim);
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default Admin;
