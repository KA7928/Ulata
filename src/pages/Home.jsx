import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container animate-fade-in" style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '75vh',
      textAlign: 'center',
      padding: '24px'
    }}>
      <div className="glass-panel" style={{
        padding: '60px 40px',
        maxWidth: '800px',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px',
        background: 'var(--glass-bg)',
        borderTop: '4px solid var(--primary-red)'
      }}>
        <h1 style={{ 
          fontSize: 'clamp(2.5rem, 5vw, 4rem)', 
          color: 'var(--text-main)', 
          textShadow: 'var(--primary-red-glow)',
          lineHeight: '1.2'
        }}>
          Welcome to Ulata
        </h1>
        
        <h2 style={{ 
          fontSize: 'clamp(1.2rem, 3vw, 2rem)', 
          color: 'var(--text-main)', 
          fontWeight: 'normal',
          maxWidth: '600px',
          opacity: 0.9
        }}>
          Ulata will make you work faster and proper
        </h2>
        
        <p style={{ 
          fontSize: '0.9rem', 
          color: 'var(--primary-red)', 
          fontWeight: 'bold',
          letterSpacing: '2px',
          textTransform: 'uppercase',
          marginTop: '-8px'
        }}>
          By Krish Aryan
        </p>

        <button 
          className="btn-primary" 
          onClick={() => navigate('/dashboard')}
          style={{ 
            marginTop: '32px',
            padding: '16px 40px', 
            fontSize: '1.2rem',
            borderRadius: 'var(--border-radius-lg)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}
        >
          <LayoutDashboard size={24} /> Go to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Home;
