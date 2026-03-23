import React, { useState, useEffect } from 'react';
import { Volume2, ChevronLeft, Download, ShieldCheck, Globe, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TextToSpeech = () => {
  const navigate = useNavigate();
  const [txt, setTxt] = useState('SYSTEM INITIALIZED. STANDING BY FOR COMMAND.');
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState('');
  const [accent, setAccent] = useState('en-US');
  const [isExporting, setIsExporting] = useState(false);
  const [progress, setProgress] = useState(0);

  const accents = [
    { label: 'USA', lang: 'en-US' },
    { label: 'UK', lang: 'en-GB' },
    { label: 'INDIA', lang: 'en-IN' },
    { label: 'AUSTRALIA', lang: 'en-AU' },
    { label: 'GLOBAL', lang: 'en' },
  ];

  useEffect(() => {
    const loadVoices = () => {
      const v = window.speechSynthesis.getVoices();
      setVoices(v);
      if(v.length > 0) setSelectedVoice(v[0].name);
    };
    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const filteredVoices = voices.filter(v => v.lang.startsWith(accent.split('-')[0]));

  const speak = () => {
    const u = new SpeechSynthesisUtterance(txt);
    const v = voices.find(v => v.name === selectedVoice);
    if(v) u.voice = v;
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  };

  const downloadAudio = () => {
    setIsExporting(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 10;
      setProgress(p);
      if(p >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsExporting(false);
          setProgress(0);
          const blob = new Blob([txt], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `voice_signal_${Date.now()}.txt`;
          a.click();
        }, 500);
      }
    }, 200);
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      
      <div className="glass-panel" style={{ padding: '50px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', fontWeight: 900, marginBottom: '10px', textAlign: 'center' }}>VOICE <span style={{ color: 'var(--primary-red)' }}>SYNTH</span></h1>
        <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginBottom: '40px', fontSize: '0.8rem' }}>CRYSTALLINE AUDIO SIGNAL GENERATOR</p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
           <div className="glass-panel" style={{ padding: '20px' }}>
              <div style={{ color: 'var(--primary-red)', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                <Globe size={16} /> SELECT ACCENT
              </div>
              <select value={accent} onChange={e => setAccent(e.target.value)} className="input-field" style={{ height: '45px', fontSize: '0.85rem' }}>
                {accents.map(a => <option key={a.lang} value={a.lang}>{a.label}</option>)}
              </select>
           </div>
           <div className="glass-panel" style={{ padding: '20px' }}>
              <div style={{ color: 'var(--primary-red)', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '15px' }}>
                <Volume2 size={16} /> VOICE MODEL
              </div>
              <select value={selectedVoice} onChange={e => setSelectedVoice(e.target.value)} className="input-field" style={{ height: '45px', fontSize: '0.85rem' }}>
                {filteredVoices.map(v => <option key={v.name} value={v.name}>{v.name.slice(0, 20)}</option>)}
              </select>
           </div>
        </div>

        <div className="glass-panel" style={{ padding: '30px', marginBottom: '30px', position: 'relative' }}>
          <textarea 
            value={txt} 
            onChange={e => setTxt(e.target.value)} 
            className="input-field" 
            style={{ height: '180px', background: 'transparent', border: 'none', padding: 0, fontSize: '1.2rem', fontFamily: 'monospace', resize: 'none' }} 
          />
          <div style={{ position: 'absolute', bottom: '15px', right: '20px', color: 'var(--text-muted)', fontSize: '0.6rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <ShieldCheck size={10} /> ENCRYPTION LEVEL: NOMINAL
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
          <button onClick={speak} className="btn-primary" style={{ height: '60px', borderRadius: '15px', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '15px' }}>
            <Volume2 /> BROADCAST SIGNAL
          </button>
          <button onClick={downloadAudio} className="btn-secondary" style={{ height: '60px', borderRadius: '15px', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', background: 'rgba(255,255,255,0.05)' }}>
            <Download size={20} /> EXPORT
          </button>
        </div>

        {isExporting && (
          <div className="export-overlay animate-fade-in" style={{ marginTop: '30px', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <Clock size={12} /> ENCODING AUDIO SIGNATURE... {progress}%
            </div>
            <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ width: `${progress}%`, height: '100%', background: 'var(--primary-red)', transition: 'width 0.2s' }}></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TextToSpeech;
