import React, { useState, useEffect, useRef } from 'react';
import { Wrench, Bot, HeartPulse, ShoppingCart, Search, Clock, Activity } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const quickLinks = [
  { title: 'Basic Tools', desc: 'Access over 200+ professional tools.', path: '/tools', icon: <Wrench size={40} /> },

  { title: 'Health Clinic', desc: 'Talk to AI doctors for quick health advice.', path: '/health', icon: <HeartPulse size={40} /> },
  { title: 'Marketplace', desc: 'Shop for modern clothing and accessories.', path: '/marketplace', icon: <ShoppingCart size={40} /> },
];

// Pre-defined hints for autocomplete
const searchHints = [

  { text: 'Modern Cargo Jeans', path: '/marketplace' },
  { text: 'Format JSON', path: '/tools' }
];

const Dashboard = () => {
  const [search, setSearch] = useState('');
  const [showHints, setShowHints] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef(null);
  const [isMobileSize, setIsMobileSize] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobileSize(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Handle click outside to close hints
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowHints(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const [activities, setActivities] = useState(() => {
    const saved = localStorage.getItem('ulata_activity');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    const handleUpdate = () => {
      const saved = localStorage.getItem('ulata_activity');
      if (saved) setActivities(JSON.parse(saved));
    };
    window.addEventListener('activityUpdated', handleUpdate);
    return () => window.removeEventListener('activityUpdated', handleUpdate);
  }, []);

  const filteredHints = search.trim() ? searchHints.filter(hint => 
    hint.text.toLowerCase().includes(search.toLowerCase())
  ) : [];

  const handleSearch = (e, explicitPath = null) => {
    if (e) e.preventDefault();
    if (explicitPath) {
      navigate(explicitPath);
      return;
    }
    
    if (!search.trim()) return;
    
    // Simple routing heuristic based on search terms
    const s = search.toLowerCase();
    if (s.includes('tool')) navigate('/tools');
    else if (s.includes('ai') || s.includes('bot') || s.includes('gen')) navigate('/ulata-ai');
    else if (s.includes('health') || s.includes('doctor') || s.includes('medical')) navigate('/health');
    else if (s.includes('shop') || s.includes('buy') || s.includes('market') || s.includes('clothes')) navigate('/marketplace');
    else {
      // Fallback behavior based on the first matched hint if available
      if (filteredHints.length > 0) {
         navigate(filteredHints[0].path);
      } else {
         navigate('/tools');
      }
    }
  };

  return (
    <div className="dashboard animate-fade-in" style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      gap: 'var(--spacing-lg, 40px)',
      alignItems: 'center',
      padding: 'var(--spacing-lg, 40px) 24px'
    }}>
      
      <div style={{ textAlign: 'center', maxWidth: '600px', width: '100%' }}>
        <h1 style={{ color: 'var(--text-main)', fontSize: 'clamp(2rem, 10vw, 3.5rem)', marginBottom: '16px', textShadow: 'var(--primary-red-glow)' }}>
          Dashboard
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '32px' }}>
          Choose a service or search for tools and products.
        </p>

        {/* Big Global Search Bar with Autocomplete */}
        <div ref={searchRef} style={{ position: 'relative', width: '100%', zIndex: 10 }}>
          <form onSubmit={handleSearch}>
            <Search size={24} style={{ position: 'absolute', left: '20px', top: '24px', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => { if(search.trim()) setShowHints(true) }}
              placeholder="Search tools, AI doctors, products..." 
              className="input-field glass-panel"
              style={{ 
                width: '100%', 
                padding: 'var(--spacing-md, 24px) 24px var(--spacing-md, 24px) 60px', 
                fontSize: 'clamp(1rem, 4vw, 1.2rem)',
                borderRadius: showHints && filteredHints.length > 0 ? 'var(--border-radius-lg) var(--border-radius-lg) 0 0' : 'var(--border-radius-lg)',
                border: '1px solid var(--primary-red-dim)',
                borderBottom: showHints && filteredHints.length > 0 ? 'none' : '1px solid var(--primary-red-dim)'
              }}
            />
            <button type="submit" style={{ display: 'none' }}>Search</button>
          </form>
          
          {/* Autocomplete Dropdown */}
          {showHints && filteredHints.length > 0 && (
            <div className="glass-panel" style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              width: '100%',
              background: 'var(--bg-darker)',
              border: '1px solid var(--primary-red-dim)',
              borderTop: 'none',
              borderRadius: '0 0 var(--border-radius-lg) var(--border-radius-lg)',
              overflow: 'hidden',
              boxShadow: '0 10px 30px rgba(0,0,0,0.8)'
            }}>
              {filteredHints.map((hint, i) => (
                <div 
                  key={i}
                  onClick={() => handleSearch(null, hint.path)}
                  style={{
                    padding: '16px 24px',
                    color: 'var(--text-main)',
                    cursor: 'pointer',
                    textAlign: 'left',
                    borderBottom: i < filteredHints.length - 1 ? '1px solid var(--glass-border)' : 'none',
                    transition: 'background 0.2s'
                  }}
                  onMouseOver={(e) => e.target.style.background = 'var(--primary-red-dim)'}
                  onMouseOut={(e) => e.target.style.background = 'transparent'}
                >
                  <Search size={14} style={{ display: 'inline', marginRight: '12px', color: 'var(--primary-red)' }} />
                  {hint.text}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main 4 Modules Grid */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: isMobileSize ? 'repeat(2, 1fr)' : 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: isMobileSize ? '12px' : '32px',
        width: '100%',
        maxWidth: '1200px'
      }}>
        {quickLinks.map((link, i) => (
          <Link to={link.path} key={i}>
            <div className="glass-panel" style={{
              padding: isMobileSize ? '16px 12px' : 'var(--spacing-lg, 40px) 24px', 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center',
              textAlign: 'center',
              gap: isMobileSize ? '8px' : '20px', 
              height: '100%',
              cursor: 'pointer', 
              transition: 'all 0.3s', 
              borderTop: isMobileSize ? '2px solid transparent' : '4px solid transparent',
              background: 'var(--glass-bg)'
            }}
            onMouseOver={e => { 
              if(!isMobileSize) {
                e.currentTarget.style.transform = 'translateY(-10px)'; 
                e.currentTarget.style.borderTopColor = 'var(--primary-red)'; 
                e.currentTarget.style.boxShadow = 'var(--primary-red-glow)';
              }
            }}
            onMouseOut={e => { 
              if(!isMobileSize) {
                e.currentTarget.style.transform = 'translateY(0)'; 
                e.currentTarget.style.borderTopColor = 'transparent'; 
                e.currentTarget.style.boxShadow = 'none';
              }
            }}
            >
              <div style={{ 
                color: 'var(--primary-red)', 
                background: 'var(--primary-red-dim)',
                padding: isMobileSize ? '10px' : '20px',
                borderRadius: '50%'
              }}>
                {React.cloneElement(link.icon, { size: isMobileSize ? 24 : 40 })}
              </div>
              <h2 style={{ color: 'var(--text-main)', fontSize: isMobileSize ? '0.9rem' : '1.5rem', fontWeight: 800 }}>{link.title}</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: isMobileSize ? '0.7rem' : '1.1rem', lineHeight: '1.4' }}>{link.desc}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Recent Activity Log Section */}
      <div className="glass-panel" style={{ 
        width: '100%', 
        maxWidth: '1200px', 
        padding: '32px',
        marginTop: '20px'
      }}>
        <h3 style={{ borderBottom: '1px solid var(--glass-border)', paddingBottom: '16px', marginBottom: '16px', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Activity size={20} color="var(--primary-red)" /> Recent Activity
        </h3>
        {activities.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px' }}>No recent activity found.</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {activities.map((act) => (
              <div key={act.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', borderRadius: '8px', background: 'rgba(255,51,51,0.03)', border: '1px solid rgba(255,51,51,0.1)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--primary-red)', padding: '4px 8px', borderRadius: '4px', background: 'var(--primary-red-dim)', minWidth: '80px', textAlign: 'center' }}>
                    {act.type.toUpperCase()}
                  </span>
                  <span style={{ color: 'var(--text-main)' }}>{act.description}</span>
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                   <Clock size={14} /> {new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};

export default Dashboard;
