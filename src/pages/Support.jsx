import React from 'react';
import { HelpCircle, Mail, MessageSquare, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

const Support = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '60px 40px', maxWidth: '1000px', margin: '0 auto', minHeight: '60vh', display: 'flex', flexDirection: 'column', gap: '40px' }}>
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: 'var(--text-main)', fontSize: '3.5rem', textShadow: 'var(--primary-red-glow)', marginBottom: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px' }}>
          <HelpCircle size={48} color="var(--primary-red)" /> Support Protocol
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: '1.6', marginBottom: '40px' }}>
          Welcome to the Global Support Nexus. How can the system assist you today?
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
        
        <Link to="/contact" style={{ textDecoration: 'none' }}>
          <div className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '16px', height: '100%', cursor: 'pointer', transition: 'all 0.3s' }}
            onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--primary-red)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--primary-red-glow)'; }}
            onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <Mail size={32} color="var(--primary-red)" />
            <h3 style={{ color: 'var(--text-main)', fontSize: '1.5rem' }}>Direct Uplink (Email)</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.6' }}>Send highly critical inquiries directly to the engineering team. Encrypted responses usually dispatch within 24 standard hours.</p>
          </div>
        </Link>

        <div className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '16px', height: '100%', cursor: 'pointer', transition: 'all 0.3s' }}
          onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--primary-red)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--primary-red-glow)'; }}
          onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
        >
          <BookOpen size={32} color="var(--primary-red)" />
          <h3 style={{ color: 'var(--text-main)', fontSize: '1.5rem' }}>Documentation Matrix</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.6' }}>Browse exhaustive operational manuals covering the Standard Tool suite, AI node generation logic, and Marketplace integration protocols.</p>
        </div>

        <Link to="/contact" style={{ textDecoration: 'none' }}>
          <div className="glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', gap: '16px', height: '100%', cursor: 'pointer', transition: 'all 0.3s' }}
            onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--primary-red)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--primary-red-glow)'; }}
            onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
          >
            <MessageSquare size={32} color="var(--primary-red)" />
            <h3 style={{ color: 'var(--text-main)', fontSize: '1.5rem' }}>Submit Ticket</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.6' }}>Open an immediate priority support line directly into the database. Fill out the form matrix available via our standard Contact array.</p>
          </div>
        </Link>

      </div>
    </div>
  );
};

export default Support;
