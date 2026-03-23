import React from 'react';
import { Shield, Lock, EyeOff, Server } from 'lucide-react';

const Security = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '60px 40px', maxWidth: '1000px', margin: '0 auto', minHeight: '60vh', display: 'flex', flexDirection: 'column', gap: '40px' }}>
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
        <Shield size={64} color="var(--primary-red)" style={{ marginBottom: '24px' }} />
        <h1 style={{ color: 'var(--text-main)', fontSize: '3.5rem', textShadow: 'var(--primary-red-glow)', marginBottom: '16px' }}>Platform Security</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: '1.6' }}>
          Your data is your property. We employ military-grade, zero-knowledge architectural protocols across the entire Ulata ecosystem to ensure it stays that way.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        <div className="glass-panel" style={{ padding: '32px', background: 'var(--bg-darker)' }}>
          <Lock size={32} color="var(--primary-red)" style={{ marginBottom: '16px' }} />
          <h3 style={{ color: 'var(--text-main)', fontSize: '1.4rem', marginBottom: '12px' }}>End-to-End Encryption</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
            All incoming and outgoing payloads across our tool suite are encrypted using 256-bit AES protocols. Data at rest is structurally impossible to decrypt without authorized authentication tokens.
          </p>
        </div>
        
        <div className="glass-panel" style={{ padding: '32px', background: 'var(--bg-darker)' }}>
          <EyeOff size={32} color="var(--primary-red)" style={{ marginBottom: '16px' }} />
          <h3 style={{ color: 'var(--text-main)', fontSize: '1.4rem', marginBottom: '12px' }}>Zero Telemetry</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
            We do not sell underlying user behavioral telemetry to third-party ad platforms. Tools process data locally in-browser whenever theoretically possible before touching a server.
          </p>
        </div>

        <div className="glass-panel" style={{ padding: '32px', background: 'var(--bg-darker)', gridColumn: '1 / -1' }}>
          <Server size={32} color="var(--primary-red)" style={{ marginBottom: '16px' }} />
          <h3 style={{ color: 'var(--text-main)', fontSize: '1.4rem', marginBottom: '12px' }}>Decentralized Architecture</h3>
          <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>
            Our frontend is structurally detached from our database systems. Session management is localized through `localStorage` and complex cryptographic tokens heavily defending against XSS and CSRF injection attacks.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Security;
