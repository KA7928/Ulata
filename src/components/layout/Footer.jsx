import React, { useState } from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [newsEmail, setNewsEmail] = useState('');

  const handleSubscribe = () => {
    if (!newsEmail.trim() || !newsEmail.includes('@')) return;
    
    // Dispatch event to Topbar
    window.dispatchEvent(new CustomEvent('ulata_notify', { 
      detail: 'Newsletter is successfully updated for getting news about Ulata' 
    }));

    // Simulation: "send this text to the gmail"
    console.log(`Transmission sent to ${newsEmail}: Newsletter is successfully update for getting news about ulata`);
    
    setNewsEmail('');
  };
  return (
    <footer className="footer glass-panel" style={{
      marginTop: 'auto',
      padding: '40px 32px',
      borderBottom: 'none', borderLeft: 'none', borderRight: 'none', borderRadius: 0,
      borderTop: '1px solid var(--glass-border)',
      display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px'
    }}>
      <div className="footer-brand">
        <h2 style={{ color: 'var(--primary-red)', marginBottom: '16px', textShadow: 'var(--primary-red-glow)' }}>Ulata</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>
          A modern and professional platform for tools, shopping, and AI health advice.
        </p>
        <div style={{ display: 'flex', gap: '12px', color: 'var(--text-main)' }}>
          <a href="https://www.facebook.com/profile.php?id=61579482605790" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}><Facebook size={20} style={{ cursor: 'pointer' }} /></a>
          <a href="https://x.com/Ulata163071" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}><Twitter size={20} style={{ cursor: 'pointer' }} /></a>
          <a href="https://www.instagram.com/ulata_india?igsh=cnBnejc0OTJ6ZDB3" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}><Instagram size={20} style={{ cursor: 'pointer' }} /></a>
          <a href="https://in.linkedin.com/in/krish-aryan-7306a03b8" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}><Linkedin size={20} style={{ cursor: 'pointer' }} /></a>
          <a href="https://github.com/KA7928" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit' }}><Github size={20} style={{ cursor: 'pointer' }} /></a>
        </div>
      </div>

      <div>
        <h4 style={{ color: 'var(--text-main)', fontSize: '1.2rem', marginBottom: '20px', textShadow: 'var(--primary-red-glow)' }}>Platform</h4>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <li><Link to="/tools" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color var(--transition-fast)' }}>Basic Tools</Link></li>

          <li><Link to="/health" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color var(--transition-fast)' }}>Health Clinic</Link></li>
          <li><Link to="/marketplace" style={{ color: 'var(--text-muted)', textDecoration: 'none', transition: 'color var(--transition-fast)' }}>Marketplace</Link></li>
          <li><Link to="/developer" style={{ color: 'var(--primary-red)', fontWeight: 'bold', textDecoration: 'none', transition: 'color var(--transition-fast)' }}>Developer Info</Link></li>
        </ul>
      </div>

      <div className="footer-links">
        <h4 style={{ marginBottom: '16px', color: 'var(--text-main)' }}>Company</h4>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-muted)' }}>
          <li><Link to="/about" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }}>About Us</Link></li>
          <li><Link to="/careers" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }}>Careers</Link></li>
          <li><Link to="/contact" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }}>Contact</Link></li>
          <li><Link to="/developer" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }}>Developer</Link></li>
        </ul>
      </div>

      <div className="footer-links">
        <h4 style={{ marginBottom: '16px', color: 'var(--text-main)' }}>Legal</h4>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--text-muted)' }}>
          <li><Link to="/security" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }}>Security</Link></li>
          <li><Link to="/privacy" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }}>Privacy Policy</Link></li>
          <li><Link to="/terms" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }}>Terms & Conditions</Link></li>
          <li><Link to="/support" style={{ color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }}>Support</Link></li>
        </ul>
      </div>

      <div className="footer-newsletter">
        <h4 style={{ marginBottom: '16px', color: 'var(--text-main)' }}>Newsletter</h4>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '12px' }}>Subscribe to get the latest news and updates.</p>
        <div style={{ display: 'flex', gap: '8px' }}>
          <input 
            type="email" 
            placeholder="Your email address" 
            className="input-field" 
            style={{ flex: 1 }} 
            value={newsEmail}
            onChange={(e) => setNewsEmail(e.target.value)}
          />
          <button className="btn-primary" onClick={handleSubscribe}>Subscribe</button>
        </div>
      </div>

      <div className="footer-bottom" style={{ gridColumn: '1 / -1', textAlign: 'center', marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--glass-border)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
        &copy; {new Date().getFullYear()} Ulata. All rights reserved. Thank you for visiting.
      </div>
    </footer>
  );
};

export default Footer;
