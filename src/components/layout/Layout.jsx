import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import Footer from './Footer';
import ParticlesBackground from './ParticlesBackground';
import UlataAI from './UlataAI';
import BottomNav from './BottomNav';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [aiToggle, setAiToggle] = useState(0);
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="app-container">
      <ParticlesBackground />
      {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}
      <Sidebar isOpen={sidebarOpen} closeSidebar={closeSidebar} />
      <div className="main-content">
        <div className="announcement-bar">
          <div className="marquee-content">
            This Website Is Under a Developing Phase ___ Please Be Patient ____By ~ Krish Aryan_____Contact - +91 9288585939  Email - ulatawork@gmail.com 
             &nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;
            This Website Is Under a Developing Phase ___ Please Be Patient ____By ~ Krish Aryan_____Contact - +91 9288585939  Email - ulatawork@gmail.com 
          </div>
        </div>
        <Topbar toggleSidebar={toggleSidebar} />
        <main style={{ flex: 1, padding: 'var(--spacing-lg, 2rem)', position: 'relative', zIndex: 10 }}>
          {children}
        </main>
        <Footer />
      </div>
      <UlataAI externalOpen={aiToggle} />
      <BottomNav onAIClick={() => setAiToggle(prev => prev + 1)} />
    </div>
  );
};

export default Layout;
