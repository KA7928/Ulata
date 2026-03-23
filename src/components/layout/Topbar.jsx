import React, { useState, useEffect } from 'react';
import { Search, Bell, Sun, Moon, Menu, User } from 'lucide-react';
import { useTheme } from '../../ThemeContext';
import { useNavigate } from 'react-router-dom';
import { auth, db } from '../../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

const Topbar = ({ toggleSidebar }) => {
  const { theme, toggleTheme, t } = useTheme();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('ulata_notifications');
    const defaultNotif = { id: 1, text: 'Welcome to Ulata. Glad to have you here.', time: new Date().toLocaleTimeString() };
    return saved ? JSON.parse(saved) : [defaultNotif];
  });
  const [showNotificationPopup, setShowNotificationPopup] = useState(false);
  const [profileImg, setProfileImg] = useState('');

  useEffect(() => {
    const handleNotify = (e) => {
      const newNotif = {
        id: Date.now(),
        text: e.detail,
        time: new Date().toLocaleTimeString()
      };
      setNotifications(prev => {
        const updated = [newNotif, ...prev].slice(0, 10);
        localStorage.setItem('ulata_notifications', JSON.stringify(updated));
        return updated;
      });
    };

    window.addEventListener('ulata_notify', handleNotify);
    
    // Identity Synchronization Protocol
    const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        try {
          // Check Cloud for profile signature first
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists() && userDoc.data().profileImage) {
            setProfileImg(userDoc.data().profileImage);
          } else {
            // Fallback to UID-specific local cache
            const saved = localStorage.getItem(`ulata_profile_${currentUser.uid}`);
            if (saved) {
              const data = JSON.parse(saved);
              if (data.profileImage) setProfileImg(data.profileImage);
            }
          }
        } catch (err) { console.warn("Identity image downlink failure:", err); }
      } else {
        setProfileImg('');
      }
    });

    const loadLocal = () => {
      if (auth.currentUser) {
        const saved = localStorage.getItem(`ulata_profile_${auth.currentUser.uid}`);
        if (saved) {
          const data = JSON.parse(saved);
          if (data.profileImage) setProfileImg(data.profileImage);
        }
      }
    };
    
    window.addEventListener('profileUpdated', loadLocal);
    window.addEventListener('storage', loadLocal);

    return () => {
      unsubscribeAuth();
      window.removeEventListener('profileUpdated', loadLocal);
      window.removeEventListener('storage', loadLocal);
      window.removeEventListener('ulata_notify', handleNotify);
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!search.trim()) return;
    const s = search.toLowerCase();
    if (s.includes('tool')) navigate('/tools');
    else if (s.includes('ai') || s.includes('bot')) navigate('/ulata-ai');
    else if (s.includes('health')) navigate('/health');
    else if (s.includes('market')) navigate('/marketplace');
    else navigate('/tools');
  };

  return (
    <header className="topbar glass-panel" style={{
      height: 'var(--header-height)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 32px',
      position: 'sticky',
      top: '28px',
      zIndex: 40,
      borderRadius: 0,
      borderTop: 'none', borderLeft: 'none', borderRight: 'none'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <button className="mobile-menu-btn" onClick={toggleSidebar} style={{ display: window.innerWidth <= 768 ? 'block' : 'none', color: 'var(--text-main)' }}>
          <Menu size={24} />
        </button>
      </div>

      <div className="topbar-actions" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
        <div style={{ position: 'relative' }}>
          <button className="btn-secondary" style={{ padding: '8px', position: 'relative' }} onClick={() => setShowNotificationPopup(!showNotificationPopup)}>
            <Bell size={20} />
            {notifications.length > 0 && (
              <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: 'var(--primary-red)', color: '#fff', fontSize: '10px', fontWeight: 'bold', width: '18px', height: '18px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--bg-darker)' }}>
                {notifications.length}
              </span>
            )}
          </button>
          
          {showNotificationPopup && (
            <div className="glass-panel animate-fade-in" style={{
              position: 'absolute',
              top: '55px',
              right: window.innerWidth <= 768 ? '-10px' : '0',
              width: '320px',
              maxWidth: 'calc(100vw - 32px)',
              maxHeight: '400px',
              overflowY: 'auto',
              padding: '16px',
              zIndex: 100,
              background: 'var(--bg-darker)',
              borderTop: '3px solid var(--primary-red)',
              boxShadow: 'var(--primary-red-glow)',
              borderRadius: '12px',
              boxSizing: 'border-box'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px', padding: '0 4px' }}>
                <span style={{ color: 'var(--text-main)', fontWeight: 'bold', fontSize: '0.9rem' }}>{t('notifications')}</span>
                <span style={{ color: 'var(--primary-red)', fontSize: '0.75rem', cursor: 'pointer', fontWeight: 600 }} onClick={() => { setNotifications([]); localStorage.removeItem('ulata_notifications'); }}>{t('clear_core')}</span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {notifications.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', textAlign: 'center', padding: '20px' }}>{t('registry_clear')}</p>
                ) : notifications.map(n => (
                  <div key={n.id} style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', borderLeft: '3px solid var(--primary-red)' }}>
                    <p style={{ color: 'var(--text-main)', fontSize: '0.85rem', marginBottom: '4px', lineHeight: '1.4' }}>{n.text}</p>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>{n.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <button className="btn-secondary" style={{ padding: '8px' }} onClick={toggleTheme}>
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        
        {/* Synchronized Profile Avatar */}
        <div 
          onClick={() => navigate('/account')}
          style={{ 
            width: '40px', height: '40px', borderRadius: '50%', background: 'var(--bg-dark)', 
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-red)',
            overflow: 'hidden', cursor: 'pointer', border: '2px solid var(--primary-red)',
            boxShadow: profileImg ? 'var(--primary-red-glow)' : 'none'
          }}
        >
           {profileImg ? (
             <img src={profileImg} alt="Identity" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
           ) : (
             <User size={20} />
           )}
        </div>
      </div>
    </header>
  );
};

export default Topbar;
