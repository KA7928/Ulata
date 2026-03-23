import React, { useState, useEffect } from 'react';
import { Bot, X, Maximize2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import ChatInterface from './ChatInterface';

const UlataAI = ({ externalOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (externalOpen) setIsOpen(true);
  }, [externalOpen]);

  return (
    <>
      {/* Expanding Chat Window */}
      {isOpen && (
        <div className="ulata-ai-window glass-panel animate-fade-in" style={{
          position: 'fixed',
          bottom: '90px',
          right: '30px',
          width: '350px',
          height: '500px',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5), var(--primary-red-glow)',
          overflow: 'hidden',
          borderRadius: '24px'
        }}>
          {/* Header */}
          <div style={{
            padding: '16px', background: 'var(--primary-red)', color: 'var(--text-main)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold' }}>
              <Bot size={24} />
              Ulata AI
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <button 
                onClick={() => { navigate('/ulata-ai'); setIsOpen(false); }} 
                style={{ color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center' }} 
                title="Open Full AI Page"
              >
                <Maximize2 size={18} />
              </button>
              <button onClick={() => setIsOpen(false)} style={{ color: 'var(--text-main)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
          </div>

          <ChatInterface isFullPage={false} />
        </div>
      )}

      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="ulata-ai-btn ulata-ai-fab"
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'var(--primary-red)',
          color: 'var(--text-main)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 0 20px var(--primary-red)',
          zIndex: 100,
          cursor: 'pointer',
          border: 'none',
          animation: 'pulse 2s infinite'
        }}
      >
        {isOpen ? <X size={28} /> : <Bot size={28} />}
        
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes pulse {
            0% { box-shadow: 0 0 0 0 rgba(255, 51, 51, 0.7); transform: scale(1); }
            70% { box-shadow: 0 0 0 15px rgba(255, 51, 51, 0); transform: scale(1.05); }
            100% { box-shadow: 0 0 0 0 rgba(255, 51, 51, 0); transform: scale(1); }
          }
        `}} />
      </button>
    </>
  );
};

export default UlataAI;
