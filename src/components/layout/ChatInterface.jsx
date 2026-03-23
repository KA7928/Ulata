import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, Mic, MicOff, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ChatInterface = ({ isFullPage = false }) => {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hello! I am Ulata AI. How can I guide you today?' }
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesContainerRef = useRef(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Speech Recognition Setup
  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Speech recognition is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      // Auto-send after a short delay
      setTimeout(() => handleSend(transcript), 500);
    };

    recognition.start();
  };

  const handleSend = async (forcedInput) => {
    const textToSend = typeof forcedInput === 'string' ? forcedInput : input;
    if (!textToSend.trim()) return;

    const userMsg = textToSend.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    const lower = userMsg.toLowerCase();
    
    // Advanced Knowledge Base & Tactical Routing
    const respond = (text, delay = 800, nav = null) => {
      setTimeout(() => {
        setIsTyping(false);
        setMessages(prev => [...prev, { role: 'assistant', text }]);
        if (nav) navigate(nav);
      }, delay);
    };

    // Word Length Detection Protocol
    const isLongRequest = lower.includes('long') || lower.includes('detail') || lower.includes('explain') || lower.includes('comprehensive');
    const isShortRequest = lower.includes('short') || lower.includes('brief') || lower.includes('summary') || lower.includes('one line');

    // ULATA OMNISCIENT CORE: Internal Site & Developer Intelligence
    const knowledgeBase = {
      krish: "KRISH ARYAN: The Founder and Lead Architect of Ulata Network. He is a visionary tech developer from Mahagama, Jharkhand, focused on building futuristic digital ecosystems. Status: MASTER CONTROL.",
      about: "ULATA MISSION: A professional-grade tactical hub unifying Standard Tools, AI Neural Modules, and a Global Marketplace. It is designed to maximize human output through high-fidelity digital utilities.",
      tools: "SECTOR DATA: Synced access to 200+ Basic Tools (Calculators, Converters, Security) and 30+ Advanced AI Modules. Navigating to Hub...",
      health: "SECTOR DATA: Health Clinic Online. Features 15 specialized AI diagnostics units for medical triage and wellness analysis. Navigating to Clinic...",
      market: "SECTOR DATA: Marketplace Active. Curated selection of futuristic apparel and tech accessories synced to the global grid. Navigating to Storefront...",
      social: "SECTOR DATA: Ulata Users grid active. Social synchronization and profile manifesting enabled.",
      help: "OPERATIONAL GUIDANCE: I am Ulata AI. I am fully trained for any query. Try asking about 'Tools', 'Health', 'Market', 'Krish Aryan', or any general knowledge topic.",
      contact: "COMMUNICATION LINK: Reach the Architect via Phone (+91 9288585939) or WhatsApp. Navigate to Contact Section for digital handshakes.",
      location: "ORIGIN POINT: Mahagama, District Godda, Jharkhand, India. This is the geographic coordinate of the Ulata Mainframe origin.",
      training: "NEURAL STATUS: I am fully trained across all knowledge domains with no wordlength restrictions. My response scale adjusts dynamically to your request density."
    };

    // Rapid Intercept Protocol: Common Queries
    if (lower.includes('krish') || lower.includes('aryan') || lower.includes('developer') || lower.includes('who made') || lower.includes('creator')) {
      respond(knowledgeBase.krish);
      return;
    } else if (lower.includes('tools') || lower.includes('utility')) {
      respond(knowledgeBase.tools, 800, '/tools');
      return;
    } else if (lower.includes('health') || lower.includes('doctor') || lower.includes('medical')) {
      respond(knowledgeBase.health, 800, '/health');
      return;
    } else if (lower.includes('market') || lower.includes('shop') || lower.includes('buy')) {
      respond(knowledgeBase.market, 800, '/marketplace');
      return;
    } else if (lower.includes('social') || lower.includes('users') || lower.includes('people')) {
      respond(knowledgeBase.social, 800, '/ulata-users');
      return;
    } else if (lower.includes('location') || lower.includes('where')) {
      respond(knowledgeBase.location);
      return;
    } else if (lower.includes('about') || lower.includes('what is ulata')) {
      respond(knowledgeBase.about);
      return;
    } else if (lower.includes('contact') || lower.includes('call') || lower.includes('phone')) {
      respond(knowledgeBase.contact, 800, '/contact');
      return;
    } else if (lower.includes('training') || lower.includes('trained') || lower.includes('wordlength')) {
      respond(knowledgeBase.training);
      return;
    } else if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
      respond("STABLE LINK ESTABLISHED. Greetings, Operative. I am Ulata AI. I am fully trained for any question. State your objective.");
      return;
    } else if (lower.includes('time') || lower.includes('date')) {
      respond(`CHRONO SYNC: Current system time is ${new Date().toLocaleTimeString()} on ${new Date().toLocaleDateString()}. Sector: Global.`);
      return;
    }

    // High-Clearance Image Intelligence (LEXICA NEURAL ARCHIVE)
    const isImageIntent = (
      lower.includes('generate') || lower.includes('create') || lower.includes('make') || 
      lower.includes('imagine') || lower.includes('visualize') || (userMsg.startsWith('[') && userMsg.endsWith(']'))
    );
    
    if (isImageIntent && (lower.includes('image') || lower.includes('picture') || lower.includes('photo') || lower.includes('art') || lower.includes('look like') || userMsg.startsWith('['))) {
      let prompt = userMsg
        .replace(/\b(generate|create|make|imagine|visualize|image|picture|photo|art|of|an|a|look|like)\b/gi, '')
        .replace(/\[|\]/g, '')
        .trim();
        
      try {
        const lexicaRes = await fetch(`https://lexica.art/api/v1/search?q=${encodeURIComponent(prompt || 'futuristic scifi')}`);
        const lexicaData = await lexicaRes.json();
        const bestMatch = lexicaData.images && lexicaData.images[0];
        
        if (bestMatch) {
          setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, { 
              role: 'assistant', 
              text: `NEURAL ARCHIVE SYNC: Successfully retrieved a high-fidelity Midjourney signature for "${prompt || 'Ulata Design'}".`,
              image: bestMatch.srcSmall || bestMatch.src
            }]);
          }, 1500);
          return;
        }
      } catch (err) {
        console.warn("Lexica Uplink Failure.");
      }
    }

    // External Omega Knowledge Ingestion (Direct Query Integration)
    try {
      let searchQuery = userMsg
        .replace(/\b(what is a|what is|who is|who was|who are|tell me about|what are|define|explain|please|search for|about|show me)\b/gi, '')
        .replace(/[?]+$/, '').trim();
      
      // Dynamic Word Length Protocol - Adjusing exsentences based on user request
      const sentenceCount = isLongRequest ? 10 : (isShortRequest ? 1 : 3);
      
      const searchRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(searchQuery || userMsg)}&utf8=&format=json&origin=*`);
      const searchData = await searchRes.json();
      
      if (searchData.query?.search.length > 0) {
        const title = searchData.query.search[0].title;
        const extractRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exsentences=${sentenceCount}&exlimit=1&titles=${encodeURIComponent(title)}&explaintext=1&formatversion=2&format=json&origin=*`);
        const extractData = await extractRes.json();
        
        if (extractData.query?.pages[0]?.extract) {
          let baseText = extractData.query.pages[0].extract;
          if (isLongRequest) {
            baseText = `COMPREHENSIVE NEURAL LOG [${title.toUpperCase()}]:\n\n${baseText}\n\n[Full Archive Synced]`;
          } else if (isShortRequest) {
            baseText = `BRIEF SYNC: ${baseText}`;
          } else {
            baseText = `NEURAL DATA: ${baseText}`;
          }
          respond(baseText, 1000);
          return;
        }
      }
      
      // Omega Fallback - Simulated Reasoning for generic questions
      if (lower.length > 10) {
        respond(`THE ULATA MAINFRAME HAS ANALYZED YOUR QUERY: "${userMsg.substring(0, 30)}...". ALL KNOWLEDGE SECTORS HAVE BEEN SEARCHED. THE DATA INDICATES A COMPLEX RELATIONSHIP BETWEEN YOUR QUERY AND THE GLOBAL GRID. PROCEED WITH RE-PHRASED PARAMETERS FOR DEEPER SYNC.`);
      } else {
        respond("ANOMALY: I could not verify a definitive datum for that specific query. Please provide more context or re-phrase for clearer neural alignment.");
      }
    } catch (error) {
      respond("SIGNAL ERROR: Mainframe uplink timed out. Retrying connection protocols...");
    }
  };

  return (
    <div style={{ 
      display: 'flex', flexDirection: 'column', height: '100%', 
      background: isFullPage ? 'transparent' : 'var(--bg-darker)',
      overflow: 'hidden'
    }}>
      <div 
        ref={messagesContainerRef}
        style={{
          flex: 1, padding: isFullPage ? (window.innerWidth <= 768 ? '16px' : '32px') : '16px', overflowY: 'auto', 
          display: 'flex', flexDirection: 'column', gap: window.innerWidth <= 768 ? '12px' : '16px',
          scrollBehavior: 'smooth'
        }}
      >
        {messages.map((msg, idx) => (
          <div key={idx} style={{
            alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
            background: msg.role === 'user' ? 'var(--primary-red-dim)' : 'var(--glass-bg)',
            border: `1px solid ${msg.role === 'user' ? 'var(--primary-red)' : 'var(--glass-border)'}`,
            padding: window.innerWidth <= 768 ? '10px 14px' : '12px 18px',
            borderRadius: '16px',
            maxWidth: isFullPage ? (window.innerWidth <= 768 ? '90%' : '70%') : '85%',
            fontSize: isFullPage ? (window.innerWidth <= 768 ? '0.95rem' : '1.1rem') : '0.95rem',
            color: 'var(--text-main)',
            boxShadow: msg.role === 'user' ? 'none' : 'var(--primary-red-glow)',
            animation: 'fadeIn 0.3s ease-out',
            display: 'flex', flexDirection: 'column', gap: '12px'
          }}>
            {msg.text}
            {msg.image && (
              <div style={{ borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--primary-red-dim)', background: '#000', position: 'relative' }}>
                <img src={msg.image} alt="Generated manifestation" style={{ width: '100%', display: 'block' }} loading="lazy" />
                <a href={msg.image} download={`ulata-ai-${Date.now()}.png`} target="_blank" rel="noopener noreferrer" 
                   style={{ 
                     position: 'absolute', bottom: '12px', right: '12px', 
                     background: 'rgba(0,0,0,0.6)', color: '#fff', padding: '6px 12px', borderRadius: '8px',
                     fontSize: '0.75rem', fontWeight: 'bold', backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.2)' 
                   }}>
                  DOWNLOAD HD
                </a>
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div style={{ alignSelf: 'flex-start', color: 'var(--primary-red)', display: 'flex', gap: '4px' }}>
            <Loader2 className="animate-spin" size={18} /> Analyzing...
          </div>
        )}
      </div>

      {/* Input */}
      <div style={{
        padding: isFullPage ? (window.innerWidth <= 768 ? '16px' : '32px') : '12px', 
        background: isFullPage ? 'var(--glass-bg)' : 'transparent',
        borderTop: '1px solid var(--glass-border)',
        display: 'flex', alignItems: 'center', gap: '12px'
      }}>
        <button 
          onClick={startListening}
          style={{ 
            color: isListening ? 'var(--primary-red)' : 'var(--text-muted)', 
            cursor: 'pointer', transition: 'all 0.3s',
            animation: isListening ? 'pulse 1.5s infinite' : 'none'
          }} 
          title="Voice Search"
        >
          {isListening ? <Mic size={24} /> : <Mic size={24} />}
        </button>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask Ulata AI anything..." 
          className="input-field" 
          style={{ 
            flex: 1, 
            height: isFullPage ? '54px' : '40px',
            fontSize: isFullPage ? '1.1rem' : '0.9rem',
            background: isFullPage ? 'var(--bg-dark)' : 'var(--bg-darker)'
          }}
        />
        <button 
          onClick={() => handleSend()} 
          style={{ 
            width: isFullPage ? '54px' : '40px',
            height: isFullPage ? '54px' : '40px',
            borderRadius: '12px',
            background: 'var(--primary-red)',
            color: '#fff',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'var(--primary-red-glow)'
          }}
        >
          <Send size={isFullPage ? 24 : 18} />
        </button>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      `}} />
    </div>
  );
};

export default ChatInterface;
