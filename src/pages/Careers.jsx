import React from 'react';
import { Briefcase, Zap, Globe, Cpu } from 'lucide-react';

const Careers = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '60px 40px', maxWidth: '1000px', margin: '0 auto', minHeight: '60vh', display: 'flex', flexDirection: 'column', gap: '40px' }}>
      <h1 style={{ color: 'var(--text-main)', fontSize: '3.5rem', textShadow: 'var(--primary-red-glow)', textAlign: 'center' }}>Careers at Ulata</h1>
      
      <div style={{ textAlign: 'center', maxWidth: '700px', margin: '0 auto' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: '1.8' }}>
          We don't hire employees. We recruit hackers, dreamers, architects, and pioneers.
          Help us build the most immersive web ecosystem on the planet.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px' }}>
        <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px', background: 'var(--bg-darker)' }}>
          <Zap size={32} color="var(--primary-red)" />
          <h3 style={{ color: 'var(--text-main)', fontSize: '1.4rem' }}>Move Fast</h3>
          <p style={{ color: 'var(--text-muted)' }}>We push code constantly. No red tape, no endless meetings. Just output.</p>
        </div>
        <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px', background: 'var(--bg-darker)' }}>
          <Globe size={32} color="var(--primary-red)" />
          <h3 style={{ color: 'var(--text-main)', fontSize: '1.4rem' }}>Work Anywhere</h3>
          <p style={{ color: 'var(--text-muted)' }}>We are fully distributed across the grid. Connect and build from wherever you are.</p>
        </div>
        <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px', background: 'var(--bg-darker)' }}>
          <Cpu size={32} color="var(--primary-red)" />
          <h3 style={{ color: 'var(--text-main)', fontSize: '1.4rem' }}>Raw Talent</h3>
          <p style={{ color: 'var(--text-muted)' }}>We care about your public github repos, not the degree on your wall.</p>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '40px', borderTop: '4px solid var(--primary-red)', textAlign: 'center' }}>
        <h2 style={{ color: 'var(--text-main)', marginBottom: '16px' }}>Open Bounties</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>
          Currently, the core team is not actively expanding through traditional roles. However, we accept pull requests and freelance module bounties. Contact our engineering uplink for more details.
        </p>
        <button className="btn-primary" style={{ padding: '12px 32px', fontSize: '1.1rem' }} onClick={() => window.location.href='/contact'}>
          <Briefcase style={{ display: 'inline', marginRight: '8px' }} size={20} /> Pitch Yourself
        </button>
      </div>

    </div>
  );
};

export default Careers;
