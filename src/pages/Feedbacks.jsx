import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, User, AlertCircle, Send, Edit3, Trash2, X, ShieldAlert, WifiOff, CloudSync, Pin, Activity, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { logActivity } from '../utils/activityLogger';
import { auth, db } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, addDoc, onSnapshot, query, orderBy, deleteDoc, doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';

const Feedbacks = () => {
  const navigate = useNavigate();
  const [userProfile, setUserProfile] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [feedbacks, setFeedbacks] = useState([]);
  const [comment, setComment] = useState("");
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [editingId, setEditingId] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(true);
  const [syncError, setSyncError] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [stats, setStats] = useState({ average: 0, total: 0 });
  const [expandedFeedbacks, setExpandedFeedbacks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  const toggleExpand = (id) => {
    setExpandedFeedbacks(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  // Identity Synchronization Protocol
  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      setIsLoggedIn(!!currentUser);
      setIsAdmin(currentUser?.email?.toLowerCase() === "rita48050@gmail.com");
      if (currentUser) {
        try {
          // Downlink operator profile from cloud mainframe
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            setUserProfile(userDoc.data());
          } else {
            // Fallback to local UID cache
            const saved = localStorage.getItem(`ulata_profile_${currentUser.uid}`);
            if (saved) setUserProfile(JSON.parse(saved));
          }
        } catch (err) { console.warn("Identity sync failure:", err); }
      } else {
        setUserProfile(null);
      }
      setAuthLoading(false);
    });
    return () => unsubscribeAuth();
  }, []);

  // Global Feed Downlink
  useEffect(() => {
    let unsubscribeData;
    try {
      const q = query(collection(db, 'feedbacks'), orderBy('timestamp', 'desc'));
      unsubscribeData = onSnapshot(q,
        (snapshot) => {
          const rawFeedbacks = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
          
          // Absolute Hub Prioritization (Pinned > Temporal)
          const sortedFeedbacks = [...rawFeedbacks].sort((a, b) => {
            const aP = a.pinned ? 1 : 0;
            const bP = b.pinned ? 1 : 0;
            if (aP !== bP) return bP - aP;
            return 0;
          });

          // Network Statistics Real-time Matrix
          const totalTransmissions = rawFeedbacks.length;
          const averageSignalRatio = totalTransmissions > 0 
            ? rawFeedbacks.reduce((acc, curr) => acc + (Number(curr.rating) || 0), 0) / totalTransmissions 
            : 0;
          
          setStats({ average: averageSignalRatio, total: totalTransmissions });
          setFeedbacks(sortedFeedbacks);
          setIsSyncing(false);
          setSyncError(null);
        },
        (err) => {
          setSyncError("Cloud Sink Error: " + err.message);
          setIsSyncing(false);
        }
      );
    } catch (err) { 
      setSyncError("Terminal Fault: " + err.message);
      setIsSyncing(false);
    }
    return () => unsubscribeData && unsubscribeData();
  }, []);

  const isProfileComplete = isLoggedIn && userProfile?.fullName && userProfile?.profileImage;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isLoggedIn || !isProfileComplete || rating === 0) return;

    try {
      if (editingId) {
        await updateDoc(doc(db, 'feedbacks', editingId), { rating, comment, updatedAt: serverTimestamp() });
        setEditingId(null);
        logActivity('Cloud-Sync', `Broadcast updated for transmission ${editingId}.`);
      } else {
        await addDoc(collection(db, 'feedbacks'), {
          name: userProfile.fullName,
          username: userProfile.username || userProfile.fullName.replace(/\s+/g, '').toLowerCase(),
          image: userProfile.profileImage,
          rating,
          comment,
          userId: auth.currentUser.uid,
          timestamp: serverTimestamp()
        });
        logActivity('Cloud-Sync', `Identity broadcast deployed successfully.`);
      }
      setComment(""); setRating(0);
    } catch (err) { alert("Broadcast Failure: " + err.message); }
  };

  const handleDelete = async (id) => {
    try {
      await deleteDoc(doc(db, 'feedbacks', id));
      logActivity('Cloud-Sync', `Transmission terminated: ${id}.`);
    } catch (err) { console.error("Deletion failed:", err); }
  };
  
  const handlePin = async (id, currentPinned) => {
    try {
      await updateDoc(doc(db, 'feedbacks', id), { pinned: !currentPinned });
      logActivity('Security', `Transmission ${id} ${currentPinned ? 'unpinned' : 'pinned'} by Hub Admin.`);
    } catch (err) { console.error("Pin Handshake Failure:", err); }
  };

  if (authLoading || isSyncing) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '20px' }}>
      <div className="animate-spin" style={{ width: '40px', height: '40px', border: '4px solid var(--primary-red-dim)', borderTopColor: 'var(--primary-red)', borderRadius: '50%' }}></div>
      <p style={{ color: 'var(--primary-red)', fontWeight: 'bold' }}>LOADING FEEDBACK...</p>
    </div>
  );

  return (
    <div className="feedbacks-container animate-fade-in" style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '40px' }}>
      {syncError && (
        <div style={{ background: 'rgba(255,51,51,0.1)', border: '1px solid var(--primary-red)', color: 'var(--primary-red)', padding: '12px 24px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <WifiOff size={20} /> <span>{syncError}</span>
        </div>
      )}

      <div style={{ textAlign: 'center' }}>
        <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--text-main)', textShadow: 'var(--primary-red-glow)', letterSpacing: '4px' }}>FEEDBACK HUB</h1>
        <p style={{ color: 'var(--text-muted)' }}>Share your thoughts with our community</p>
      </div>

      {/* Real-time Broadcast Statistics Dashboard */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px', borderLeft: '4px solid var(--primary-red)' }}>
          <div style={{ padding: '16px', background: 'rgba(255,51,51,0.1)', borderRadius: '50%' }}>
             <Activity color="var(--primary-red)" size={32} />
          </div>
          <div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Total Feedbacks</div>
            <div style={{ color: '#fff', fontSize: '2.5rem', fontWeight: 800 }}>{stats.total.toLocaleString()}</div>
          </div>
        </div>

        <div className="glass-panel" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '20px', borderRight: '4px solid var(--primary-red)' }}>
          <div style={{ padding: '16px', background: 'rgba(255,180,0,0.1)', borderRadius: '50%' }}>
             <TrendingUp color="#ffb400" size={32} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Average Rating</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <div style={{ color: '#fff', fontSize: '2.5rem', fontWeight: 800 }}>{stats.average.toFixed(1)}</div>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} fill={stats.average >= s ? '#ffb400' : stats.average >= s - 0.5 ? '#ffb400' : 'none'} 
                    color="#ffb400" style={{ opacity: stats.average >= s - 0.5 ? 1 : 0.2 }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '40px', background: 'var(--bg-darker)' }}>
        {!isLoggedIn ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <ShieldAlert size={60} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
            <h2 style={{ color: '#fff' }}>Login Required</h2>
            <button className="btn-primary" onClick={() => navigate('/account')} style={{ padding: '12px 40px', marginTop: '20px' }}>Login</button>
          </div>
        ) : !isProfileComplete ? (
          <div style={{ textAlign: 'center', padding: '40px', border: '1px dashed var(--primary-red-dim)', borderRadius: '16px' }}>
            <User size={60} color="var(--primary-red)" style={{ marginBottom: '20px' }} />
            <h3 style={{ color: '#fff' }}>Profile Incomplete</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Please set your Name and Profile Image in your account settings.</p>
            <button className="btn-primary" onClick={() => navigate('/account')} style={{ padding: '12px 40px' }}>Go to Settings</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', background: 'rgba(255,255,255,0.02)', padding: '12px 20px', borderRadius: '12px', width: 'fit-content', border: '1px solid var(--glass-border)' }}>
              <img src={userProfile.profileImage} alt="Me" style={{ width: '40px', height: '40px', borderRadius: '50%', border: '2px solid var(--primary-red)', boxShadow: 'var(--primary-red-glow)' }} />
              <span style={{ color: '#fff', fontWeight: 600 }}>
                {userProfile.fullName} 
                <span style={{ color: 'var(--primary-red)', fontSize: '0.7rem', marginLeft: '8px', letterSpacing: '2px', background: isAdmin ? 'rgba(255, 51, 51, 0.2)' : 'transparent', padding: '2px 8px', borderRadius: '4px' }}>
                  {isAdmin ? "[Admin]" : "[User]"}
                </span>
              </span>
            </div>
            
            <div style={{ display: 'flex', gap: '8px' }}>
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={32} style={{ cursor: 'pointer' }} onClick={() => setRating(star)} onMouseEnter={() => setHoverRating(star)} onMouseLeave={() => setHoverRating(0)}
                  fill={(hoverRating || rating) >= star ? 'var(--primary-red)' : 'none'} color={(hoverRating || rating) >= star ? 'var(--primary-red)' : 'var(--text-muted)'} />
              ))}
            </div>

            <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Write your feedback here..." required 
              className="input-field" style={{ minHeight: '120px', background: '#000', fontSize: '1.1rem' }} />

            <button type="submit" className="btn-primary" style={{ padding: '16px 40px', alignSelf: 'flex-start' }} disabled={rating === 0}>
               {editingId ? <CloudSync size={20} /> : <Send size={20} />} {editingId ? 'Update Feedback' : 'Post Feedback'}
            </button>
          </form>
        )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        <h2 style={{ color: '#fff', fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '40px', height: '1px', background: 'var(--primary-red)' }}></div> GLOBAL FEEDBACK
        </h2>
        <div id="transmissions-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '24px' }}>
          {feedbacks.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage).map((f) => (
            <div key={f.id} className="glass-panel" style={{ 
              padding: '24px', 
              background: 'var(--bg-darker)', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '20px', 
              borderTop: f.pinned ? '4px solid var(--primary-red)' : '3px solid var(--primary-red-dim)',
              borderColor: f.pinned ? 'var(--primary-red)' : 'var(--primary-red-dim)',
              boxShadow: f.pinned ? 'var(--primary-red-glow)' : 'none',
              transform: f.pinned ? 'scale(1.02)' : 'scale(1)',
              transition: '0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--bg-dark)', border: '1px solid var(--primary-red-dim)', overflow: 'hidden' }}>
                  {f.image ? <img src={f.image} alt={f.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <User size={24} color="var(--primary-red)" />}
                </div>
                <div>
                  <div style={{ color: '#fff', fontWeight: 600 }}>{f.name}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ color: 'var(--primary-red)', fontSize: '0.8rem' }}>@{f.username}</div>
                    {f.pinned && <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'var(--primary-red-dim)', padding: '2px 8px', borderRadius: '10px', fontSize: '0.6rem', color: '#fff', fontWeight: 800 }}><Pin size={10} /> PINNED FEEDBACK</div>}
                  </div>
                </div>
              </div>
              <div style={{ position: 'relative' }}>
                <p style={{ 
                  color: 'var(--text-main)', 
                  margin: 0, 
                  opacity: 0.9, 
                  whiteSpace: 'pre-line', 
                  lineHeight: '1.6',
                  fontSize: '0.95rem'
                }}>
                  {expandedFeedbacks.includes(f.id) || f.comment.length <= 150
                    ? f.comment 
                    : `${f.comment.substring(0, 150)}...`}
                </p>
                {f.comment.length > 150 && (
                  <button 
                    onClick={() => toggleExpand(f.id)}
                    style={{ 
                      background: 'none', 
                      border: 'none', 
                      color: 'var(--primary-red)', 
                      cursor: 'pointer', 
                      fontSize: '0.8rem', 
                      fontWeight: 700,
                      padding: '4px 0',
                      marginTop: '4px',
                      textTransform: 'uppercase',
                      letterSpacing: '1px'
                    }}
                  >
                    {expandedFeedbacks.includes(f.id) ? 'See Less' : 'See More'}
                  </button>
                )}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={14} fill={f.rating >= s ? 'var(--primary-red)' : 'none'} color={f.rating >= s ? 'var(--primary-red)' : 'var(--text-muted)'} />)}
                </div>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  {isAdmin && (
                     <Pin size={18} onClick={() => handlePin(f.id, f.pinned)} 
                       style={{ 
                         color: f.pinned ? 'var(--primary-red)' : 'var(--text-muted)', 
                         cursor: 'pointer', 
                         filter: f.pinned ? 'drop-shadow(0 0 5px var(--primary-red))' : 'none',
                         transition: '0.3s' 
                       }} 
                     />
                  )}
                  {(isLoggedIn && auth.currentUser?.uid === f.userId || isAdmin) && (
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <Edit3 size={16} onClick={() => { setEditingId(f.id); setRating(f.rating); setComment(f.comment); }} style={{ color: 'var(--text-muted)', cursor: 'pointer' }} />
                      <Trash2 size={16} onClick={() => handleDelete(f.id)} style={{ color: 'var(--primary-red)', cursor: 'pointer' }} />
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tactical Pagination Controls */}
        {Math.ceil(feedbacks.length / itemsPerPage) > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '12px', marginTop: '40px', paddingBottom: '20px' }}>
            <button 
              className="btn-secondary" 
              disabled={currentPage === 1}
              onClick={() => { setCurrentPage(prev => prev - 1); document.getElementById('transmissions-grid')?.scrollIntoView({ behavior: 'smooth' }); }}
              style={{ opacity: currentPage === 1 ? 0.4 : 1, padding: '8px 16px' }}
            >
              Previous
            </button>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              {Array.from({ length: Math.ceil(feedbacks.length / itemsPerPage) }, (_, i) => i + 1).map(page => (
                <button 
                  key={page}
                  onClick={() => { setCurrentPage(page); document.getElementById('transmissions-grid')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className={currentPage === page ? 'btn-primary' : 'btn-secondary'}
                  style={{ width: '40px', height: '40px', padding: 0, borderRadius: '10px' }}
                >
                  {page}
                </button>
              ))}
            </div>
            <button 
              className="btn-secondary" 
              disabled={currentPage === Math.ceil(feedbacks.length / itemsPerPage)}
              onClick={() => { setCurrentPage(prev => prev + 1); document.getElementById('transmissions-grid')?.scrollIntoView({ behavior: 'smooth' }); }}
              style={{ opacity: currentPage === Math.ceil(feedbacks.length / itemsPerPage) ? 0.4 : 1, padding: '8px 16px' }}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Feedbacks;
