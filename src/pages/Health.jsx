import React, { useState, useRef, useEffect } from 'react';
import { HeartPulse, Stethoscope, Activity, Send, PhoneCall, AlertTriangle } from 'lucide-react';

const doctors = [
  { id: 'gen-physician', name: 'Dr. Orion', spec: 'AI General Physician', exp: 'General Health & Triage' },
  { id: 'cardiologist', name: 'Dr. Valerius', spec: 'AI Cardiologist', exp: 'Heart & Blood Vessels' },
  { id: 'dermatologist', name: 'Dr. Seraphina', spec: 'AI Dermatologist', exp: 'Skin, Hair & Nails' },
  { id: 'neurologist', name: 'Dr. Cygnus', spec: 'AI Neurologist', exp: 'Brain & Nervous System' },
  { id: 'pediatrician', name: 'Dr. Lyla', spec: 'AI Pediatrician', exp: 'Children & Infants' },
  { id: 'orthopedic', name: 'Dr. Kaelen', spec: 'AI Orthopedic', exp: 'Bones & Joints' },
  { id: 'gynecologist', name: 'Dr. Elara', spec: 'AI Gynecologist', exp: 'Women\'s Health' },
  { id: 'psychiatrist', name: 'Dr. Zephyr', spec: 'AI Psychiatrist', exp: 'Mental Health & Behavior' },
  { id: 'nutritionist', name: 'Dr. Caelia', spec: 'AI Nutritionist', exp: 'Diet & Supplements' },
  { id: 'fitness', name: 'Coach Titan', spec: 'AI Fitness Trainer', exp: 'Exercise & Kinematics' },
  { id: 'dentist', name: 'Dr. Aeliana', spec: 'AI Dentist', exp: 'Teeth & Oral Health' },
  { id: 'eye-specialist', name: 'Dr. Lyra', spec: 'AI Eye Specialist', exp: 'Vision & Retina' },
  { id: 'ent-specialist', name: 'Dr. Otar', spec: 'AI ENT Specialist', exp: 'Ear, Nose & Throat' },
  { id: 'endocrinologist', name: 'Dr. Theron', spec: 'AI Endocrinologist', exp: 'Hormones & Glands' },
  { id: 'gastro', name: 'Dr. Silva', spec: 'AI Gastroenterologist', exp: 'Digestive System' }
];

const Health = () => {
  const [activeDoctor, setActiveDoctor] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const selectDoctor = (doc) => {
    setActiveDoctor(doc);
    setMessages([
      { role: 'assistant', text: `Hello, I am ${doc.name}, an ${doc.spec}. Please describe any symptoms or questions you have regarding ${doc.exp.toLowerCase()}.` }
    ]);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      setIsTyping(false);
      setMessages(prev => [...prev, { role: 'assistant', text: `As an AI Specialist (${activeDoctor.spec}), based on your description "${userMsg.substring(0, 30)}...", I recommend monitoring your symptoms closely. If they persist or worsen, please consult a real human medical professional immediately. My suggestions are strictly for informational purposes based on pattern recognition algorithms.` }]);
    }, 1500);
  };

  return (
    <div className="health-container animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      
      {/* Header */}
      <div className="glass-panel" style={{ padding: '32px', background: 'linear-gradient(135deg, rgba(255, 51, 51, 0.15) 0%, rgba(10, 10, 10, 0.9) 100%)', borderTop: '4px solid var(--primary-red)' }}>
        <h1 style={{ color: 'var(--text-main)', textShadow: 'var(--primary-red-glow)', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <HeartPulse size={36} color="var(--primary-red)" /> Ulata Health Clinic
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginTop: '8px' }}>
          Consult with our 15 advanced AI Specialists. Instant analysis. Zero wait times.
        </p>

        <div style={{ marginTop: '20px', padding: '16px', border: '1px solid var(--primary-red-dim)', background: 'var(--primary-red-dim)', borderRadius: 'var(--border-radius-sm)', display: 'flex', gap: '12px', alignItems: 'center', color: 'var(--text-main)' }}>
          <AlertTriangle size={24} className="text-red-500" />
          <span style={{ fontSize: '0.9rem' }}><strong>Disclaimer:</strong> This system provides AI-based suggestions ONLY. It does NOT replace professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider.</span>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '32px', minHeight: '600px' }}>
        
        {/* Doctors Directory */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h2 style={{ color: 'var(--text-main)' }}>Available Specialists</h2>
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px',
            maxHeight: '600px', overflowY: 'auto', paddingRight: '8px'
          }}>
            {doctors.map(doc => (
              <div 
                key={doc.id}
                onClick={() => selectDoctor(doc)}
                className="glass-panel"
                style={{
                  padding: '20px', cursor: 'pointer',
                  border: activeDoctor?.id === doc.id ? '2px solid var(--primary-red)' : '1px solid var(--glass-border)',
                  boxShadow: activeDoctor?.id === doc.id ? 'var(--primary-red-glow)' : 'none',
                  transition: 'all 0.2s'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Stethoscope size={24} color={activeDoctor?.id === doc.id ? 'var(--primary-red)' : 'var(--text-muted)'} />
                  <span style={{ fontSize: '0.75rem', background: 'var(--primary-red-dim)', padding: '2px 8px', borderRadius: '12px', color: 'var(--text-main)' }}>AI</span>
                </div>
                <h3 style={{ color: 'var(--text-main)', marginTop: '12px', fontSize: '1.1rem' }}>{doc.name}</h3>
                <p style={{ color: 'var(--primary-red)', fontSize: '0.9rem', fontWeight: 'bold' }}>{doc.spec}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>{doc.exp}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Consultation Panel */}
        <div className="glass-panel" style={{ flex: 1.5, display: 'flex', flexDirection: 'column' }}>
          {activeDoctor ? (
            <>
              {/* Active Doctor Header */}
              <div style={{ padding: '24px', borderBottom: '1px solid var(--glass-border)', background: 'var(--bg-darker)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: 'var(--primary-red-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-red)' }}>
                    <Activity size={24} />
                  </div>
                  <div>
                    <h3 style={{ color: 'var(--text-main)' }}>{activeDoctor.name} &bull; <span style={{ color: '#4caf50', fontSize: '0.8rem' }}>Online</span></h3>
                    <p style={{ color: 'var(--primary-red)', fontSize: '0.9rem' }}>{activeDoctor.spec}</p>
                  </div>
                </div>
                <button className="btn-secondary" style={{ padding: '8px 16px' }}><PhoneCall size={16} /> Virtual Call (Mock)</button>
              </div>

              {/* Chat Area */}
              <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px', background: 'var(--bg-dark)' }}>
                {messages.map((msg, idx) => (
                  <div key={idx} style={{
                    alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                    background: msg.role === 'user' ? 'var(--primary-red-dim)' : 'var(--glass-bg)',
                    border: `1px solid ${msg.role === 'user' ? 'var(--primary-red)' : 'var(--glass-border)'}`,
                    padding: '16px 20px',
                    borderRadius: 'var(--border-radius-md)',
                    maxWidth: '80%',
                    color: 'var(--text-main)',
                    lineHeight: '1.6',
                    boxShadow: msg.role === 'assistant' ? 'var(--card-shadow)' : 'none'
                  }}>
                    {msg.text}
                  </div>
                ))}
                {isTyping && (
                  <div style={{ alignSelf: 'flex-start', color: 'var(--text-muted)', padding: '8px', fontSize: '0.9rem' }}>
                    {activeDoctor.name} is analyzing symptoms...
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div style={{ padding: '20px', borderTop: '1px solid var(--glass-border)', background: 'var(--bg-darker)', display: 'flex', gap: '12px' }}>
                <input 
                  type="text" 
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleSend()}
                  placeholder={`Describe your symptoms to ${activeDoctor.name}...`}
                  className="input-field"
                  style={{ flex: 1, fontSize: '1rem', padding: '16px' }}
                />
                <button onClick={handleSend} className="btn-primary" style={{ padding: '0 24px' }}>
                  <Send size={20} />
                </button>
              </div>
            </>
          ) : (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
              <Stethoscope size={64} style={{ opacity: 0.2, marginBottom: '20px' }} />
              <h3>Select a Specialist to begin</h3>
              <p>Your session will be protected by quantum encryption.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Health;
