import React from 'react';

const Terms = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '60px 40px', maxWidth: '800px', margin: '0 auto', minHeight: '60vh', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <h1 style={{ color: 'var(--text-main)', fontSize: '3rem', textShadow: 'var(--primary-red-glow)', borderBottom: '1px solid var(--glass-border)', paddingBottom: '24px' }}>Terms & Conditions</h1>
      
      <div style={{ color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '24px', lineHeight: '1.8' }}>
        <p style={{ color: 'var(--text-muted)' }}><strong>Effective Date:</strong> March 18, 2026</p>
        
        <div>
          <h2 style={{ color: 'var(--primary-red)', marginBottom: '12px', fontSize: '1.5rem' }}>1. Agreement Framework</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            By connecting your operational client to the Ulata ecosystem, you structurally agree to be bound by these Terms of Service. If you disagree with any portion of these architectural guidelines, you are expressly prohibited from executing modules on this platform.
          </p>
        </div>

        <div>
          <h2 style={{ color: 'var(--primary-red)', marginBottom: '12px', fontSize: '1.5rem' }}>2. AI Liability & Consultation Limits</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Our 15 specialized AI Diagnostic Bots act strictly as sophisticated advisory agents. They operate via heuristic logic frameworks and do NOT replace physical clinical attention. Ulata waives all liability for deterministic actions taken by users purely based on AI consultation outputs.
          </p>
        </div>

        <div>
          <h2 style={{ color: 'var(--primary-red)', marginBottom: '12px', fontSize: '1.5rem' }}>3. Marketplace Transactions</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            All apparel, hardware, and physical shipments ordered via our Quantum Checkout portal are processed through certified third-party logistics integrations. Refunds are unconditionally granted within a 14-day chronological window prior to physical degradation.
          </p>
        </div>

        <div>
          <h2 style={{ color: 'var(--primary-red)', marginBottom: '12px', fontSize: '1.5rem' }}>4. Code Modification Matrix</h2>
          <p style={{ color: 'var(--text-muted)' }}>
            Ulata retains the unilateral right to permanently ban, terminate, or systematically block any identity tokens found injecting malicious payloads or attempting unauthorized DDoS vectors against the central node.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Terms;
