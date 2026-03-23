import React, { useState } from 'react';
import { Mail, Phone, Clock, MapPin, Send, Instagram, Twitter, Facebook, Linkedin, Github, MessageSquare } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate sending
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setStatus(''), 5000);
    }, 1500);
  };

  return (
    <div className="contact-page animate-fade-in" style={{ padding: 'var(--spacing-lg, 40px)', maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '48px' }}>
      
      {/* Header Section */}
      <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
        <h1 style={{ color: 'var(--text-main)', fontSize: 'clamp(2rem, 8vw, 3.5rem)', textShadow: 'var(--primary-red-glow)', marginBottom: '16px' }}>
          Contact Us
        </h1>
        <h2 style={{ color: 'var(--primary-red)', fontSize: '1.5rem', marginBottom: '24px' }}>
          We’d love to hear from you!
        </h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', lineHeight: '1.6' }}>
          Whether you have a question about our services, pricing, partnerships, or anything else, our team is ready to answer all your questions.
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
        
        {/* Left Column - Get in Touch */}
        <div style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div className="glass-panel" style={{ padding: '32px', background: 'var(--bg-darker)', borderTop: '4px solid var(--primary-red)' }}>
            <h3 style={{ color: 'var(--text-main)', fontSize: '1.8rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <MessageSquare color="var(--primary-red)" /> Get in Touch
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ padding: '12px', background: 'var(--primary-red-dim)', borderRadius: '50%', color: 'var(--primary-red)' }}>
                  <Mail size={24} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--text-main)', fontSize: '1.1rem', marginBottom: '4px' }}>Email</h4>
                  <p style={{ color: 'var(--text-muted)' }}>ulatawork@gmail.com</p>
                  <p style={{ color: 'var(--text-muted)' }}>hello Ulata</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ padding: '12px', background: 'var(--primary-red-dim)', borderRadius: '50%', color: 'var(--primary-red)' }}>
                  <Phone size={24} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--text-main)', fontSize: '1.1rem', marginBottom: '4px' }}>Phone</h4>
                  <p style={{ color: 'var(--text-muted)', fontFamily: 'monospace', fontSize: '1.1rem' }}>+91 9288585939</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ padding: '12px', background: 'var(--primary-red-dim)', borderRadius: '50%', color: 'var(--primary-red)' }}>
                  <Clock size={24} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--text-main)', fontSize: '1.1rem', marginBottom: '4px' }}>Business Hours</h4>
                  <p style={{ color: 'var(--text-muted)' }}>24x7</p>
                  <p style={{ color: 'var(--primary-red)', marginTop: '4px', fontSize: '0.9rem' }}>Sunday: Closed due to mentenence</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
                <div style={{ padding: '12px', background: 'var(--primary-red-dim)', borderRadius: '50%', color: 'var(--primary-red)' }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 style={{ color: 'var(--text-main)', fontSize: '1.1rem', marginBottom: '4px' }}>Office Address</h4>
                  <p style={{ color: 'var(--text-muted)', lineHeight: '1.5' }}>
                    Near Petrolpump Mahagama<br />
                    Godda, Jharkhand, 814154<br />
                    India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media Block */}
          <div className="glass-panel" style={{ padding: '24px', background: 'var(--bg-darker)' }}>
            <h3 style={{ color: 'var(--text-main)', fontSize: '1.5rem', marginBottom: '16px' }}>Follow Us</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>Stay connected through social media for updates, news, and announcements.</p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <a href="https://www.facebook.com/profile.php?id=61579482605790" target="_blank" rel="noopener noreferrer">
                <div style={{ cursor: 'pointer', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', color: 'var(--primary-red)', transition: 'all 0.3s' }} onMouseOver={e => e.currentTarget.style.background = 'var(--primary-red-dim)'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}><Facebook size={24} /></div>
              </a>
              <a href="https://x.com/Ulata163071" target="_blank" rel="noopener noreferrer">
                <div style={{ cursor: 'pointer', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', color: 'var(--primary-red)', transition: 'all 0.3s' }} onMouseOver={e => e.currentTarget.style.background = 'var(--primary-red-dim)'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}><Twitter size={24} /></div>
              </a>
              <a href="https://www.instagram.com/ulata_india?igsh=cnBnejc0OTJ6ZDB3" target="_blank" rel="noopener noreferrer">
                <div style={{ cursor: 'pointer', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', color: 'var(--primary-red)', transition: 'all 0.3s' }} onMouseOver={e => e.currentTarget.style.background = 'var(--primary-red-dim)'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}><Instagram size={24} /></div>
              </a>
              <a href="https://in.linkedin.com/in/krish-aryan-7306a03b8" target="_blank" rel="noopener noreferrer">
                <div style={{ cursor: 'pointer', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', color: 'var(--primary-red)', transition: 'all 0.3s' }} onMouseOver={e => e.currentTarget.style.background = 'var(--primary-red-dim)'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}><Linkedin size={24} /></div>
              </a>
              <a href="https://github.com/KA7928" target="_blank" rel="noopener noreferrer">
                <div style={{ cursor: 'pointer', padding: '12px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', color: 'var(--primary-red)', transition: 'all 0.3s' }} onMouseOver={e => e.currentTarget.style.background = 'var(--primary-red-dim)'} onMouseOut={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}><Github size={24} /></div>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column - Form */}
        <div style={{ flex: '1 1 300px' }}>
          <div className="glass-panel" style={{ padding: 'var(--spacing-md, 40px)', background: 'var(--bg-darker)', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ color: 'var(--text-main)', fontSize: '1.8rem', marginBottom: '12px' }}>Send Us a Message</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '32px' }}>Fill out the form below and we’ll get back to you as soon as possible (usually within 24 hours).</p>
            
            {status === 'sent' ? (
              <div className="animate-fade-in" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '16px', background: 'rgba(0, 255, 100, 0.1)', border: '1px solid #00ff66', borderRadius: '12px', padding: '32px' }}>
                <Send size={48} color="#00ff66" />
                <h3 style={{ color: '#00ff66' }}>Message Transmitted</h3>
                <p style={{ color: 'var(--text-muted)', textAlign: 'center' }}>Our team has securely received your encrypted message. We will respond shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 'bold' }}>Full Name *</label>
                  <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} required className="input-field" placeholder="John Doe" />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 'bold' }}>Email Address *</label>
                  <input type="email" name="email" value={formData.email} onChange={handleChange} required className="input-field" placeholder="john@example.com" />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 'bold' }}>Phone Number <span style={{ color: 'var(--text-muted)', fontWeight: 'normal', fontSize: '0.8rem' }}>(optional)</span></label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="input-field" placeholder="+1..." />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 'bold' }}>Subject *</label>
                  <input type="text" name="subject" value={formData.subject} onChange={handleChange} required className="input-field" placeholder="Partnership Inquiry" />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                  <label style={{ color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 'bold' }}>Message *</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} required className="input-field" rows="6" placeholder="Your message details here..." style={{ resize: 'vertical', minHeight: '120px' }}></textarea>
                </div>

                <button type="submit" className="btn-primary" disabled={status === 'sending'} style={{ marginTop: 'auto', padding: '16px', fontSize: '1.1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '12px', opacity: status === 'sending' ? 0.7 : 1 }}>
                  {status === 'sending' ? 'Transmitting...' : 'Send Message'} <Send size={20} />
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
