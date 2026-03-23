import React from 'react';

const About = () => {
  return (
    <div className="animate-fade-in" style={{ padding: '60px 40px', maxWidth: '1000px', margin: '0 auto', minHeight: '60vh', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <h1 style={{ color: 'var(--text-main)', fontSize: '3.5rem', textShadow: 'var(--primary-red-glow)', textAlign: 'center' }}>About Ulata</h1>
      
      <div className="glass-panel" style={{ padding: '40px', background: 'var(--bg-darker)', borderTop: '4px solid var(--primary-red)' }}>
        <h2 style={{ color: 'var(--text-main)', marginBottom: '16px' }}>Our Genesis</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '24px' }}>
          Ulata was founded by Krish Aryan in Mahagama, District Godda, Jharkhand, India. Starting as a solo-developer vision by an "Engineer without a degree", it was built on a singular premise: the web feels too slow and too pedestrian. We wanted to build something that felt like a command center from the year 2045.
        </p>
        
        <h2 style={{ color: 'var(--text-main)', marginBottom: '16px' }}>The Ecosystem</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '24px' }}>
          Today, Ulata isn't just an application—it's an ecosystem. From our quantum-encrypted Professional Tools suite bypassing standard computational bottlenecks, to our network of 15 highly specialized AI Medical Diagnostics bots, we are building infrastructure that augments human capability.
        </p>
        
        <h2 style={{ color: 'var(--text-main)', marginBottom: '16px' }}>Our Mission</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: '1.8', borderLeft: '4px solid var(--primary-red)', paddingLeft: '16px' }}>
          To synthesize cutting-edge UI design with raw functional utility. We believe that professional software doesn't have to be boring. It can be visually stunning, heavily animated, and still perfectly retain 100% of its utility. Welcome to the future of interaction.
        </p>
      </div>
    </div>
  );
};

export default About;
