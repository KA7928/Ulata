import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Bot, ShoppingCart, User, Settings, Sparkles, Wrench } from 'lucide-react';

const BottomNav = ({ onAIClick }) => {
  const navItems = [
    { path: '/', label: 'Home', icon: <Home size={22} />, isLink: true },
    { path: '/tools', label: 'Tools', icon: <Wrench size={22} />, isLink: true },
    { path: '/ulata-ai', label: 'AI Prime', icon: <Sparkles size={22} />, isLink: true },
    { path: '/marketplace', label: 'Market', icon: <ShoppingCart size={22} />, isLink: true },
    { path: '/account', label: 'Account', icon: <User size={22} />, isLink: true },
    { path: '/settings', label: 'Settings', icon: <Settings size={22} />, isLink: true },
  ];

  const baseStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '2px',
    flex: 1,
    padding: '8px 4px',
    fontSize: '0.65rem',
    fontWeight: 500,
    letterSpacing: '0.3px',
    color: 'var(--text-muted)',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    position: 'relative',
    cursor: 'pointer',
    border: 'none',
    background: 'none',
  };

  const activeStyle = {
    ...baseStyle,
    color: 'var(--primary-red)',
    fontWeight: 700,
  };

  return (
    <nav className="bottom-nav" style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      width: '100%',
      height: '64px',
      display: 'none', /* shown via CSS media query */
      alignItems: 'stretch',
      background: 'var(--glass-bg)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderTop: '1px solid var(--glass-border)',
      zIndex: 9999,
      paddingBottom: 'env(safe-area-inset-bottom, 0px)',
    }}>
      {navItems.map((item, i) => (
        item.isLink ? (
          <NavLink
            key={i}
            to={item.path}
            end={item.path === '/'}
            style={({ isActive }) => isActive ? activeStyle : baseStyle}
          >
            {({ isActive }) => (
              <>
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: isActive ? '24px' : '0px',
                  height: '3px',
                  borderRadius: '0 0 4px 4px',
                  background: 'var(--primary-red)',
                  transition: 'width 0.3s ease',
                  boxShadow: isActive ? 'var(--primary-red-glow)' : 'none',
                }} />
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '36px',
                  height: '36px',
                  borderRadius: '12px',
                  background: isActive ? 'var(--primary-red-dim)' : 'transparent',
                  transition: 'background 0.2s ease',
                }}>
                  {item.icon}
                </div>
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        ) : (
          <button
            key={i}
            onClick={item.action}
            style={baseStyle}
          >
            <div style={{
              position: 'absolute',
              top: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '0px',
              height: '3px',
              borderRadius: '0 0 4px 4px',
              background: 'var(--primary-red)',
            }} />
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--primary-red), #cc0000)',
              color: '#fff',
              boxShadow: 'var(--primary-red-glow)',
              transition: 'transform 0.2s ease',
            }}>
              {item.icon}
            </div>
            <span style={{ color: 'var(--primary-red)', fontWeight: 600 }}>{item.label}</span>
          </button>
        )
      ))}
    </nav>
  );
};

export default BottomNav;
