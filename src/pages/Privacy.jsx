import React from 'react';

const Privacy = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '60px 40px', maxWidth: '800px', margin: '0 auto', minHeight: '60vh', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <h1 style={{ color: 'var(--text-main)', fontSize: '3rem', textShadow: 'var(--primary-red-glow)', borderBottom: '1px solid var(--glass-border)', paddingBottom: '24px' }}>Privacy Policy</h1>
      
      <div style={{ color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '24px', lineHeight: '1.8' }}>
        <p style={{ color: 'var(--text-muted)' }}><strong>Effective Date:</strong> March 18, 2026</p>
        
        <div>
          <h2 style={{ color: 'var(--primary-red)', marginBottom: '12px', fontSize: '1.5rem' }}>1. Information Synthesis</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            When you utilize the Ulata ecosystem (including our AI Diagnostics, Standard Tools, and Marketplace), we only log data structurally vital to execute the immediate function requested. Profile identity data is stored securely in your browser's local cache. 
          </p>
        </div>

        <div>
          <h2 style={{ color: 'var(--primary-red)', marginBottom: '12px', fontSize: '1.5rem' }}>2. AI Diagnostic Memory</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Symptoms and medical queries submitted to our AI Specialists are processed anonymously. Conversations are wiped systematically from active memory upon closing the session module unless you explicitly command the AI to archive the log to your private medical hub.
          </p>
        </div>

        <div>
          <h2 style={{ color: 'var(--primary-red)', marginBottom: '12px', fontSize: '1.5rem' }}>3. Third-Party Marketplace Partners</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            When engaging in Quantum Checkout for apparel and tech fragments, payment payloads are fully structurally isolated. Ulata never stores physical credit card digits on our internal mainframes.
          </p>
        </div>

        <div>
          <h2 style={{ color: 'var(--primary-red)', marginBottom: '12px', fontSize: '1.5rem' }}>4. Your Rights</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            You possess immediate functional rights to erase your footprint. By executing a system purge in the Settings module, your identity array, referral codes, and saved data are irreversibly destroyed across all nodes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
