import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './ThemeContext';
import { CoinProvider } from './CoinContext';
import Layout from './components/layout/Layout';

// Pages
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Account from './pages/Account';
import Settings from './pages/Settings';
import Tools from './pages/Tools';


import Health from './pages/Health';
import Marketplace from './pages/Marketplace';
import Developer from './pages/Developer';
import Contact from './pages/Contact';
import About from './pages/About';
import Careers from './pages/Careers';
import Security from './pages/Security';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import Support from './pages/Support';
import Feedbacks from './pages/Feedbacks';
import UlataAIPage from './pages/UlataAIPage';
import UlataCoin from './pages/UlataCoin';
import UlataUsers from './pages/UlataUsers';
import SuggestionIdea from './pages/SuggestionIdea';
import Admin from './pages/Admin';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

function App() {
  return (
    <ThemeProvider>
      <CoinProvider>
        <Router>
          <ScrollToTop />
          <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/tools/*" element={<Tools />} />

            <Route path="/health/*" element={<Health />} />
            <Route path="/marketplace/*" element={<Marketplace />} />
            <Route path="/feedbacks" element={<Feedbacks />} />
            <Route path="/ulata-ai" element={<UlataAIPage />} />
            <Route path="/ulata-coin" element={<UlataCoin />} />
            <Route path="/ulata-users" element={<UlataUsers />} />
            <Route path="/suggestion" element={<SuggestionIdea />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/account/*" element={<Account />} />
            <Route path="/settings/*" element={<Settings />} />
            <Route path="/developer" element={<Developer />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/security" element={<Security />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/support" element={<Support />} />
          </Routes>
        </Layout>
      </Router>
      </CoinProvider>
    </ThemeProvider>
  );
}

export default App;
