import React, { useRef, useEffect } from 'react';
import { Edit3, ChevronLeft, Eraser } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SimpleDraw = () => {
  const navigate = useNavigate();
  const canv = useRef(null);
  const ctx = useRef(null);
  let drawing = false;

  useEffect(() => {
    ctx.current = canv.current.getContext('2d');
    ctx.current.strokeStyle = '#FF3333';
    ctx.current.lineWidth = 3;
  }, []);

  const move = (e) => {
    if(!drawing) return;
    const r = canv.current.getBoundingClientRect();
    ctx.current.lineTo(e.clientX - r.left, e.clientY - r.top);
    ctx.current.stroke();
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '20px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', marginBottom: '20px' }}>SKETCH PAD</h1>
        <canvas ref={canv} width="700" height="400" onMouseDown={() => { drawing = true; ctx.current.beginPath(); }} onMouseUp={() => drawing = false} onMouseMove={move} style={{ background: 'rgba(5,5,5,0.8)', border: '1px solid var(--primary-red-dim)', cursor: 'crosshair', borderRadius: '20px' }} />
        <div style={{ marginTop: '20px' }}><button onClick={() => ctx.current.clearRect(0,0,700,400)} className="btn-secondary"><Eraser /> PURGE CANVAS</button></div>
      </div>
    </div>
  );
};

export default SimpleDraw;
