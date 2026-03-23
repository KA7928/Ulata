import React, { useEffect } from 'react';
import ChatInterface from '../components/layout/ChatInterface';
import { Bot, Sparkles, Cpu, Globe } from 'lucide-react';

const UlataAIPage = () => {
  const isMobile = window.innerWidth <= 768;

  useEffect(() => {
    // Establishing Welcome Audio Protocol
    const audio = new Audio('/welcomaimusic.ogg');
    audio.volume = 0.95; // Loud but not distorted
    
    // Attempt playback - may rely on user interaction before navigation
    const playAudio = () => {
      audio.play().catch(err => console.warn("Audio handshake blocked by browser - waiting for interaction.", err));
    };

    playAudio();
    return () => {
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  return (
    <div className="ulata-ai-page animate-fade-in" style={{
      maxWidth: '1600px', margin: '0 auto', display: 'flex', flexDirection: 'column', 
      height: isMobile ? 'calc(100vh - 80px)' : 'calc(100vh - 120px)',
      gap: isMobile ? '12px' : '24px',
      paddingBottom: isMobile ? '10px' : '30px'
    }}>
      
      {/* Immersive Header (Simplified for Mobile) */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', padding: isMobile ? '0 10px' : '0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? '12px' : '16px' }}>
          <Bot size={isMobile ? 32 : 48} color="var(--primary-red)" />
          <h1 style={{ fontSize: isMobile ? '1.5rem' : '2.5rem', color: 'var(--text-main)', textShadow: 'var(--primary-red-glow)', margin: 0 }}>
            ULATA AI
          </h1>
          {!isMobile && <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginLeft: '12px', opacity: 0.7 }}>[Version 2.0]</span>}
        </div>
        
        {!isMobile && (
          <div style={{ display: 'flex', gap: '24px', border: '1px solid var(--glass-border)', padding: '8px 20px', borderRadius: '16px', background: 'var(--bg-darker)' }}>
            <div style={{ textAlign: 'center' }}><div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>Status</div><div style={{ color: 'var(--primary-red)', fontWeight: 'bold', fontSize: '0.85rem' }}>ONLINE</div></div>
            <div style={{ textAlign: 'center' }}><div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>System</div><div style={{ color: 'var(--text-main)', fontWeight: 'bold', fontSize: '0.85rem' }}>READY</div></div>
          </div>
        )}
      </div>

      {/* Big Chatting Terminal */}
      <div className="glass-panel" style={{
        flex: 1, background: 'var(--bg-dark)', borderRadius: isMobile ? '16px' : '24px', overflow: 'hidden', 
        border: '1px solid var(--primary-red-dim)', boxShadow: 'var(--primary-red-glow)',
        display: 'flex', flexDirection: 'column',
        margin: isMobile ? '0 5px' : '0'
      }}>
        <ChatInterface isFullPage={true} />
      </div>
    </div>
  );
};

export default UlataAIPage;
