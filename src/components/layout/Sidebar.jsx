import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Wrench, Bot, ShoppingCart, User, Settings, Mail, Share2, MessageSquare, Sparkles, Globe, Lightbulb, ShieldAlert, Coins } from 'lucide-react';
import { auth } from '../../firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { useTheme } from '../../ThemeContext';

const Sidebar = ({ isOpen, closeSidebar }) => {
  const { t } = useTheme();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const navItems = [
    { path: '/', label: t('dashboard'), icon: <LayoutDashboard size={20} color="var(--primary-red)" /> },
    { path: '/tools', label: t('tools'), icon: <Wrench size={20} color="var(--primary-red)" /> },
    { path: '/ulata-coin', label: 'Ulata Coin', icon: <Coins size={20} color="var(--primary-red)" /> },
    { path: '/ulata-ai', label: t('ai_prime'), icon: <Sparkles size={20} color="var(--primary-red)" /> },
    { path: '/ulata-users', label: t('users'), icon: <Globe size={20} color="var(--primary-red)" /> },
    { path: '/suggestion', label: t('suggestions'), icon: <Lightbulb size={20} color="var(--primary-red)" /> },
    { path: '/marketplace', label: t('marketplace'), icon: <ShoppingCart size={20} color="var(--primary-red)" /> },
    { path: '/feedbacks', label: t('feedbacks'), icon: <MessageSquare size={20} color="var(--primary-red)" /> },
    { path: '/account', label: t('account'), icon: <User size={20} color="var(--primary-red)" /> },
    { path: '/contact', label: t('contact'), icon: <Mail size={20} color="var(--primary-red)" /> },
  ];

  // High-Clearance Admin Sector Manifestation
  if (user && user.email === 'rita48050@gmail.com') {
    navItems.splice(navItems.length - 2, 0, { 
      path: '/admin', 
      label: 'Admin Hub', 
      icon: <ShieldAlert size={20} color="gold" /> 
    });
  }

  const handleShare = async () => {
    const shareData = {
      title: 'Ulata Platform',
      text: 'Check out Ulata - The futuristic workspace for professionals.',
      url: window.location.origin
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.log('Share failed', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.origin);
      alert('Platform link copied to clipboard!');
    }
  };

  return (
    <aside className={`sidebar glass-panel ${isOpen ? 'open' : ''}`} style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: 'var(--sidebar-width)',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 50,
      borderRight: '1px solid var(--glass-border)',
      borderTop: 'none', borderBottom: 'none', borderLeft: 'none',
      borderRadius: 0
    }}>
      <div className="sidebar-header" style={{
        height: 'var(--header-height)',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '0 24px',
        borderBottom: '1px solid var(--glass-border)',
      }}>
        <img 
          src="/ulata-logo.png" 
          alt="Ulata Logo" 
          style={{ 
            width: '36px', 
            height: '36px', 
            objectFit: 'contain',
            borderRadius: '6px'
          }} 
        />
        <h1 style={{ color: 'var(--primary-red)', fontSize: '1.8rem', fontWeight: 800, textShadow: 'var(--primary-red-glow)', margin: 0 }}>
          ULATA
        </h1>
      </div>

      <nav className="sidebar-nav" style={{ padding: '24px 16px', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', overflowY: 'auto' }}>
        {navItems.map((item) => (
          <NavLink 
            key={item.path}
            to={item.path}
            onClick={closeSidebar}
            style={({ isActive }) => ({
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '12px 16px',
              borderRadius: 'var(--border-radius-sm)',
              color: isActive ? '#fff' : (item.path === '/admin' ? 'gold' : 'var(--text-muted)'),
              background: isActive ? (item.path === '/admin' ? 'rgba(212,175,55,0.8)' : 'var(--primary-red)') : 'transparent',
              boxShadow: isActive ? (item.path === '/admin' ? '0 0 15px rgba(212,175,55,0.4)' : 'var(--primary-red-glow)') : 'none',
              transition: 'all var(--transition-fast)',
              fontWeight: isActive ? 600 : 400,
              border: (item.path === '/admin' && !isActive) ? '1px solid rgba(212,175,55,0.2)' : 'none'
            })}
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer" style={{ padding: '16px', borderTop: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div 
          onClick={handleShare}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px 16px',
            borderRadius: 'var(--border-radius-sm)',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            transition: 'all var(--transition-fast)',
            fontWeight: 400
          }}
          onMouseOver={e => { e.currentTarget.style.color = 'var(--primary-red)'; e.currentTarget.style.background = 'rgba(255,51,51,0.05)'; }}
          onMouseOut={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}
        >
          <Share2 size={20} />
          <span>Share Platform</span>
        </div>
        
        <NavLink to="/settings" onClick={closeSidebar} style={({ isActive }) => ({
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          width: '100%',
          padding: '12px 16px',
          borderRadius: 'var(--border-radius-sm)',
          color: isActive ? '#fff' : 'var(--text-muted)',
          background: isActive ? 'var(--primary-red)' : 'transparent',
          boxShadow: isActive ? 'var(--primary-red-glow)' : 'none',
          transition: 'all var(--transition-fast)',
          fontWeight: isActive ? 600 : 400
        })}
        onMouseOver={e => { if(!e.currentTarget.classList.contains('active')) e.currentTarget.style.color = 'var(--primary-red)' }}
        onMouseOut={e => { if(!e.currentTarget.classList.contains('active')) e.currentTarget.style.color = 'var(--text-muted)' }}
        >
          <Settings size={20} />
          {t('settings')}
        </NavLink>
      </div>
    </aside>
  );
};

export default Sidebar;
