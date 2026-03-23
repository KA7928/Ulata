import React, { createContext, useState, useEffect, useContext } from 'react';
import { logActivity } from './utils/activityLogger';
import { translations } from './utils/translations';

const ThemeContext = createContext();

// Tactical Storage Access: Prevent crashes in Restricted Environments (Incognito/Private)
const safeStorage = {
  getItem: (key) => {
    try { 
      if (typeof window !== 'undefined' && window.localStorage) {
        return localStorage.getItem(key); 
      }
      return null;
    } catch (e) { console.warn("Storage Read Intercepted:", e); return null; }
  },
  setItem: (key, val) => {
    try { 
      if (typeof window !== 'undefined' && window.localStorage) {
        localStorage.setItem(key, val); 
      }
    } catch (e) { console.warn("Storage Write Intercepted:", e); }
  }
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => safeStorage.getItem('ulata_theme') || 'dark');
  const [particlesEnabled, setParticlesEnabled] = useState(() => safeStorage.getItem('ulata_particles') !== 'false');
  const [accentHue, setAccentHue] = useState(() => safeStorage.getItem('ulata_accent') || '0');
  const [uiDensity, setUiDensity] = useState(() => safeStorage.getItem('ulata_density') || 'comfortable');
  const [blurIntensity, setBlurIntensity] = useState(() => safeStorage.getItem('ulata_blur') || '12');
  const [glowIntensity, setGlowIntensity] = useState(() => safeStorage.getItem('ulata_glow') || '20');
  const [fontFamily, setFontFamily] = useState(() => safeStorage.getItem('ulata_font') || 'inter');
  const [notificationPrefs, setNotificationPrefs] = useState(() => {
    try {
      const saved = safeStorage.getItem('ulata_notification_prefs');
      return saved ? JSON.parse(saved) : { system: true, suggestion: true, profile: true };
    } catch (e) { return { system: true, suggestion: true, profile: true }; }
  });

  const [language, setLanguage] = useState(() => safeStorage.getItem('ulata_language') || 'en');
  const [soundEffects, setSoundEffects] = useState(() => safeStorage.getItem('ulata_sounds') !== 'false');
  const [autoSave, setAutoSave] = useState(() => safeStorage.getItem('ulata_autosave') !== 'false');
  const [privacyLevel, setPrivacyLevel] = useState(() => safeStorage.getItem('ulata_privacy') || 'standard');

  const notify = (msg, category = 'system') => {
    if (notificationPrefs[category]) {
      window.dispatchEvent(new CustomEvent('ulata_notify', { detail: msg }));
    }
  };

  const t = (key) => {
    return translations[language]?.[key] || translations['en']?.[key] || key;
  };

  useEffect(() => {
    safeStorage.setItem('ulata_notification_prefs', JSON.stringify(notificationPrefs));
    safeStorage.setItem('ulata_language', language);
    safeStorage.setItem('ulata_sounds', soundEffects);
    safeStorage.setItem('ulata_autosave', autoSave);
    safeStorage.setItem('ulata_privacy', privacyLevel);
  }, [notificationPrefs, language, soundEffects, autoSave, privacyLevel]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('data-density', uiDensity);
    document.documentElement.setAttribute('data-font', fontFamily);
    
    document.documentElement.style.setProperty('--accent-hue', accentHue);
    document.documentElement.style.setProperty('--glass-blur', `${blurIntensity}px`);
    document.documentElement.style.setProperty('--glow-radius', `${glowIntensity}px`);
    
    // Industrial Typography Mapping
    const fonts = {
      'inter': "'Inter', sans-serif",
      'space': "'Space Grotesk', sans-serif",
      'orbitron': "'Orbitron', sans-serif",
      'montserrat': "'Montserrat', sans-serif",
      'roboto': "'Roboto', sans-serif",
      'poppins': "'Poppins', sans-serif",
      'lato': "'Lato', sans-serif",
      'playfair': "'Playfair Display', serif",
      'oswald': "'Oswald', sans-serif",
      'raleway': "'Raleway', sans-serif",
      'ubuntu': "'Ubuntu', sans-serif",
      'merriweather': "'Merriweather', serif",
      'nunito': "'Nunito', sans-serif",
      'quicksand': "'Quicksand', sans-serif",
      'opensans': "'Open Sans', sans-serif"
    };
    
    document.documentElement.style.setProperty('--font-main', fonts[fontFamily] || fonts['inter']);
    
    safeStorage.setItem('ulata_theme', theme);
    safeStorage.setItem('ulata_particles', particlesEnabled);
    safeStorage.setItem('ulata_accent', accentHue);
    safeStorage.setItem('ulata_density', uiDensity);
    safeStorage.setItem('ulata_blur', blurIntensity);
    safeStorage.setItem('ulata_glow', glowIntensity);
    safeStorage.setItem('ulata_font', fontFamily);
  }, [theme, particlesEnabled, accentHue, uiDensity, blurIntensity, glowIntensity, fontFamily]);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    logActivity('System', `Theme changed to ${newTheme}`);
    setTheme(newTheme);
    notify(`System: Visual theme shift to ${newTheme.toUpperCase()} complete`);
  };

  const toggleParticles = () => {
    const newState = !particlesEnabled;
    logActivity('System', `Particles ${newState ? 'enabled' : 'disabled'}`);
    setParticlesEnabled(newState);
    notify(`System: Molecular particle background ${newState ? 'ENERGIZED' : 'DISSIPATED'}`);
  };

  return (
    <ThemeContext.Provider value={{ 
      theme, toggleTheme, 
      particlesEnabled, toggleParticles,
      accentHue, setAccentHue: (v) => { setAccentHue(v); notify(`System: Primary accent hue adjusted to ${v} degrees`); },
      uiDensity, setUiDensity: (v) => { setUiDensity(v); notify(`System: Interface density recalibrated to ${v.toUpperCase()}`); },
      blurIntensity, setBlurIntensity: (v) => { setBlurIntensity(v); notify(`System: Glass diffusion depth set to ${v}px`); },
      glowIntensity, setGlowIntensity: (v) => { setGlowIntensity(v); notify(`System: Neon glow magnitude stabilized at ${v}px`); },
      fontFamily, setFontFamily: (v) => { setFontFamily(v); notify(`System: Core typography identity shifted to ${v.toUpperCase()}`); },
      notificationPrefs, setNotificationPrefs,
      language, setLanguage: (v) => { 
        setLanguage(v); 
        const langName = translations[v]?.language || v.toUpperCase();
        notify(`System: Linguistic core recalibrated to ${langName}`, 'system'); 
      },
      soundEffects, setSoundEffects: (v) => { setSoundEffects(v); notify(`System: Auditory feedback ${v ? 'ENERGIZED' : 'DISSIPATED'}`); },
      autoSave, setAutoSave: (v) => { setAutoSave(v); notify(`System: Predictive data preservation ${v ? 'ACTIVE' : 'DEACTIVATED'}`); },
      privacyLevel, setPrivacyLevel: (v) => { setPrivacyLevel(v); notify(`System: Stealth profile clearance set to ${v.toUpperCase()}`); },
      notify, t
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
