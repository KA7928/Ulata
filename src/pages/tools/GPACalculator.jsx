import React, { useState } from 'react';
import { GraduationCap, ChevronLeft, Plus, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const GPACalculator = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([{ grade: 'A', credits: 3 }]);
  
  const points = { 'A': 4, 'B': 3, 'C': 2, 'D': 1, 'F': 0 };
  const add = () => setCourses([...courses, { grade: 'A', credits: 3 }]);
  const rem = (i) => setCourses(courses.filter((_, idx) => idx !== i));
  
  const gpa = () => {
    const totalP = courses.reduce((acc, c) => acc + (points[c.grade] * Number(c.credits)), 0);
    const totalC = courses.reduce((acc, c) => acc + Number(c.credits), 0);
    return totalC ? (totalP / totalC).toFixed(2) : '0.00';
  };

  return (
    <div className="tool-page animate-fade-in" style={{ maxWidth: '800px', margin: '0 auto', padding: '40px' }}>
      <button onClick={() => navigate('/tools')} className="btn-secondary" style={{ border: 'none', marginBottom: '32px' }}><ChevronLeft size={20} /> BACK TO TOOLS</button>
      <div className="glass-panel" style={{ padding: '60px', borderRadius: '40px', border: '1px solid var(--primary-red)', background: 'rgba(255,51,51,0.02)', textAlign: 'center' }}>
        <h1 style={{ color: '#fff', fontSize: '2.5rem', marginBottom: '30px' }}>GPA CALCULATOR</h1>
        {courses.map((c, i) => (
          <div key={i} style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
             <select value={c.grade} onChange={e => { const n = [...courses]; n[i].grade = e.target.value; setCourses(n); }} className="input-field">{Object.keys(points).map(g => <option key={g}>{g}</option>)}</select>
             <input type="number" value={c.credits} onChange={e => { const n = [...courses]; n[i].credits = e.target.value; setCourses(n); }} className="input-field" placeholder="CREDITS" />
             <button onClick={() => rem(i)} style={{ color: 'var(--primary-red)', background: 'none', border: 'none' }}><Trash2 /></button>
          </div>
        ))}
        <button onClick={add} className="btn-secondary" style={{ width: '100%', marginBottom: '30px' }}><Plus /> ADD COURSE</button>
        <div style={{ padding: '30px', background: 'rgba(255,51,51,0.05)', borderRadius: '20px' }}>
           <div style={{ color: 'var(--primary-red)', fontWeight: 800 }}>ACADEMIC MAGNITUDE</div>
           <div style={{ fontSize: '4rem', color: '#fff', fontWeight: 900 }}>{gpa()}</div>
        </div>
      </div>
    </div>
  );
};

export default GPACalculator;
