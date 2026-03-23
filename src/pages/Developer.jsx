import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const Developer = () => {
  return (
    <div className="developer-dashboard animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '40px', alignItems: 'center', paddingTop: '40px' }}>
      
      <div style={{ textAlign: 'center', maxWidth: '800px', width: '100%' }}>
        <div style={{ 
          width: '180px', height: '180px', borderRadius: '50%', background: 'var(--bg-darker)', 
          border: '4px solid var(--primary-red)', margin: '0 auto 24px', display: 'flex', 
          alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', 
          boxShadow: 'var(--primary-red-glow)', overflow: 'hidden'
        }}>
          <img src="/devprofile.jpeg" alt="Krish Aryan Profile" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        
        <h1 style={{ color: 'var(--text-main)', fontSize: '3.5rem', marginBottom: '32px', textShadow: 'var(--primary-red-glow)' }}>
          Krish Aryan
        </h1>
        
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'left', marginBottom: '40px' }}>
          <p style={{ color: 'var(--text-main)', fontSize: '1.15rem', lineHeight: '1.9', marginBottom: '24px' }}>
            Hello! My name is Krish Aryan, and I am from Mahagama, District Godda, Jharkhand, India. I am a passionate student who is deeply involved in the world of technology and software development. Along with my studies, I work as an Android Application Developer, Website Developer, Frontend and Backend Developer, constantly learning and building new digital solutions.
          </p>

          <p style={{ color: 'var(--text-main)', fontSize: '1.15rem', lineHeight: '1.9', marginBottom: '24px' }}>
            I believe in self-learning and practical experience, which is why I often describe myself as an Engineer without a degree. My journey in technology has been driven by curiosity, dedication, and the desire to create useful applications and systems. Over time, I have expanded my work into multiple fields including trading, digital marketing, promotion, lead generation, tutoring, and mentoring, helping individuals and businesses grow in the digital space.
          </p>

          <p style={{ color: 'var(--text-main)', fontSize: '1.15rem', lineHeight: '1.9', marginBottom: '24px' }}>
            My technical expertise includes several programming languages such as Kotlin, C, C++, JavaScript, and Python, with Kotlin being my primary specialization for Android development. I regularly use modern development tools like Android Studio, Cursor, Google Antigravity, and other advanced software to build efficient and scalable applications.
          </p>

          <p style={{ color: 'var(--text-main)', fontSize: '1.15rem', lineHeight: '1.9', marginBottom: '24px' }}>
            Throughout my learning journey, I have also completed various certifications and training programs from respected platforms such as GeeksforGeeks, Oracle, SAP, and other professional learning platforms. These experiences have helped me strengthen both my theoretical knowledge and practical development skills.
          </p>

          <p style={{ color: 'var(--text-main)', fontSize: '1.15rem', lineHeight: '1.9' }}>
            I am always eager to explore new technologies, build innovative products, and share knowledge with others through mentoring and teaching. My goal is to keep improving, create impactful digital solutions, and contribute positively to the technology community.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
          <a href="tel:+919288585939" className="btn-primary" style={{ padding: '16px 32px', display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', fontSize: '1.1rem' }}>
            <Phone size={24} /> Call Krish
          </a>
          <a href="https://wa.me/919288585939" target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ padding: '16px 32px', display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', fontSize: '1.1rem', borderColor: '#25D366', color: '#25D366' }}>
            <MessageCircle size={24} /> WhatsApp
          </a>
        </div>

      </div>
      
    </div>
  );
};

export default Developer;
