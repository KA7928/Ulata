import React, { useState } from 'react';
import { useTheme } from '../ThemeContext';
import { Palette, Settings as SettingsIcon, Globe, Volume2, Shield, Database } from 'lucide-react';

const Settings = () => {
  const { 
    theme, toggleTheme, 
    particlesEnabled, toggleParticles, 
    uiDensity, setUiDensity, 
    accentHue, setAccentHue,
    blurIntensity, setBlurIntensity,
    glowIntensity, setGlowIntensity,
    fontFamily, setFontFamily,
    notificationPrefs, setNotificationPrefs,
    language, setLanguage,
    soundEffects, setSoundEffects,
    autoSave, setAutoSave,
    privacyLevel, setPrivacyLevel,
    t
  } = useTheme();
  const [activeTab, setActiveTab] = useState('theme');

  return (
    <div className="settings-dashboard animate-fade-in" style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
      {/* Sidebar Settings Navigation */}
      <div className="account-nav glass-panel" style={{ width: '100%', maxWidth: '280px', padding: '24px', flexShrink: 0, height: 'fit-content' }}>
        <h2 style={{ color: 'var(--text-main)', marginBottom: '24px', paddingLeft: '8px' }}>{t('platform_settings')}</h2>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {[
            { id: 'theme', icon: <Palette size={18} />, label: t('theme_customization') },
            { id: 'general', icon: <SettingsIcon size={18} />, label: t('general_settings') },
          ].map(tab => (
            <li 
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                padding: '12px 16px', borderRadius: 'var(--border-radius-sm)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '12px',
                background: activeTab === tab.id ? 'var(--primary-red-dim)' : 'transparent',
                color: activeTab === tab.id ? '#fff' : 'var(--text-muted)',
                fontWeight: activeTab === tab.id ? 600 : 400,
                transition: 'all var(--transition-fast)'
              }}
            >
              {tab.icon} {tab.label}
            </li>
          ))}
        </ul>
      </div>

      {/* Main Content Area */}
      <div className="account-content glass-panel" style={{ flex: '1 1 300px', padding: 'var(--spacing-lg, 32px)', width: '100%' }}>
        {activeTab === 'theme' && (
          <div>
            <h2 style={{ marginBottom: '24px', color: 'var(--text-main)' }}>{t('theme_customization')}</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              <div className="glass-panel" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ color: 'var(--text-main)', marginBottom: '8px' }}>Appearance Mode</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Toggle between Light and Dark futuristic mode.</p>
                </div>
                <button className="btn-secondary" onClick={toggleTheme}>
                  Switch to {theme === 'dark' ? 'Light' : 'Dark'} Mode
                </button>
              </div>

              <div className="glass-panel" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h4 style={{ color: 'var(--text-main)', marginBottom: '8px' }}>Particle Background</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Toggle the glowing animated background effects.</p>
                </div>
                <button className={particlesEnabled ? 'btn-primary' : 'btn-secondary'} onClick={toggleParticles}>
                  {particlesEnabled ? 'Enabled' : 'Disabled'}
                </button>
              </div>

              <div className="glass-panel" style={{ padding: '24px' }}>
                <h4 style={{ color: 'var(--text-main)', marginBottom: '16px' }}>Accent Intensity (Hue Shift)</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>Slide to shift the primary neon red into different vibrant colors.</p>
                <input 
                  type="range" min="0" max="360" value={accentHue} 
                  onChange={e => setAccentHue(e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--primary-red)' }} 
                />
              </div>

              <div className="glass-panel" style={{ padding: '24px' }}>
                <h4 style={{ color: 'var(--text-main)', marginBottom: '16px' }}>Glass Diffusion (Blur)</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>Calibrate the backdrop-filter depth of the glass panels.</p>
                <input 
                  type="range" min="0" max="40" value={blurIntensity} 
                  onChange={e => setBlurIntensity(e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--primary-red)' }} 
                />
              </div>

              <div className="glass-panel" style={{ padding: '24px' }}>
                <h4 style={{ color: 'var(--text-main)', marginBottom: '16px' }}>Neon Glow Magnitude</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '16px' }}>Adjust the luminosity and spread of the primary interface glow.</p>
                <input 
                  type="range" min="0" max="60" value={glowIntensity} 
                  onChange={e => setGlowIntensity(e.target.value)}
                  style={{ width: '100%', accentColor: 'var(--primary-red)' }} 
                />
              </div>

              <div className="glass-panel" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ color: 'var(--text-main)', marginBottom: '8px' }}>Font Interface Selection</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Shift the platform's core identity between professional and futuristic typography.</p>
                </div>
                <select 
                  className="input-field" 
                  style={{ width: '220px', maxWidth: '100%' }}
                  value={fontFamily}
                  onChange={(e) => setFontFamily(e.target.value)}
                >
                  {[
                    { id: 'inter', label: 'Inter (Geometric)' },
                    { id: 'space', label: 'Space Grotesk (Tech)' },
                    { id: 'orbitron', label: 'Orbitron (Neon-SciFi)' },
                    { id: 'montserrat', label: 'Montserrat (Clean)' },
                    { id: 'poppins', label: 'Poppins (Friendly)' },
                    { id: 'opensans', label: 'Open Sans (Classic)' },
                    { id: 'roboto', label: 'Roboto (Industrial)' },
                    { id: 'lato', label: 'Lato (Soft)' },
                    { id: 'playfair', label: 'Playfair Display (Elegance)' },
                    { id: 'oswald', label: 'Oswald (Bold)' },
                    { id: 'raleway', label: 'Raleway (Sophisticated)' },
                    { id: 'ubuntu', label: 'Ubuntu (Modern)' },
                    { id: 'merriweather', label: 'Merriweather (Traditional)' },
                    { id: 'nunito', label: 'Nunito (Rounded)' },
                    { id: 'quicksand', label: 'Quicksand (Minimalist)' }
                  ].map(font => (
                    <option key={font.id} value={font.id}>{font.label}</option>
                  ))}
                </select>
              </div>

              <div className="glass-panel" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
                <div style={{ flex: 1 }}>
                  <h4 style={{ color: 'var(--text-main)', marginBottom: '8px' }}>Viewport Density</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>Recalibrate the graphical interface spacing for your viewing terminal.</p>
                </div>
                <select 
                  className="input-field" 
                  style={{ width: '220px', maxWidth: '100%' }}
                  value={uiDensity}
                  onChange={(e) => setUiDensity(e.target.value)}
                >
                  <option value="compact">Compact (High Efficiency)</option>
                  <option value="comfortable">Comfortable (Standard)</option>
                  <option value="spacious">Spacious (Immersive)</option>
                </select>
              </div>

            </div>
          </div>
        )}

        {activeTab === 'general' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
            <div>
              <h2 style={{ marginBottom: '24px', color: 'var(--text-main)' }}>{t('general_settings')}</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '0' }}>Manage core platform behaviors and identity protocols.</p>
            </div>

            {/* Notification Section */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h4 style={{ color: 'var(--primary-red)', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <SettingsIcon size={14} /> {t('notification_registry').toUpperCase()}
              </h4>
              {[
                { id: 'system', label: t('system_updates'), desc: 'Alerts for theme shifts and status.' },
                { id: 'suggestion', label: t('suggestion_hub'), desc: 'Real-time group chat signals.' },
                { id: 'profile', label: t('profile_updates'), desc: 'Biography change confirmations.' }
              ].map(pref => (
                <div key={pref.id} className="glass-panel" style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ flex: 1 }}>
                    <h5 style={{ color: 'var(--text-main)', marginBottom: '2px', fontSize: '0.95rem' }}>{pref.label}</h5>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{pref.desc}</p>
                  </div>
                  <button 
                    className={notificationPrefs[pref.id] ? 'btn-primary' : 'btn-secondary'}
                    onClick={() => setNotificationPrefs({ ...notificationPrefs, [pref.id]: !notificationPrefs[pref.id] })}
                    style={{ minWidth: '90px', padding: '6px 12px', fontSize: '0.8rem' }}
                  >
                    {notificationPrefs[pref.id] ? t('active') : t('muted')}
                  </button>
                </div>
              ))}
            </section>

            {/* Linguistic Config */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h4 style={{ color: 'var(--primary-red)', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Globe size={14} /> {t('language').toUpperCase()}
              </h4>
              <div className="glass-panel" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
                <div style={{ flex: 1 }}>
                  <h5 style={{ color: 'var(--text-main)', marginBottom: '2px', fontSize: '0.95rem' }}>Linguistic Calibration</h5>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Set the platform's primary semiotic protocol.</p>
                </div>
                <select 
                  className="input-field" 
                  style={{ width: '220px', maxWidth: '100%' }}
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                >
                  <option value="en">English (Standard Operating Protocol)</option>
                  <option value="hi">Hindi (Prakrit Protocol)</option>
                  <option value="fr">French (Protocole Français)</option>
                  <option value="ru">Russian (Русский Протокол)</option>
                  <option value="bn">Bangla (বাংলা প্রোটোকল)</option>
                </select>
              </div>
            </section>

            {/* Operational Behavior */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h4 style={{ color: 'var(--primary-red)', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Volume2 size={14} /> OPERATIONAL BEHAVIORS
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                <div className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h5 style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>{t('auditory_feedback')}</h5>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Toggle sonar interface sounds.</p>
                  </div>
                  <button className={soundEffects ? 'btn-primary' : 'btn-secondary'} onClick={() => setSoundEffects(!soundEffects)}>
                    {soundEffects ? t('active').toUpperCase() : t('muted').toUpperCase()}
                  </button>
                </div>
                <div className="glass-panel" style={{ padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <h5 style={{ color: 'var(--text-main)', fontSize: '0.95rem' }}>{t('predictive_autosave')}</h5>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>Binary cloud synchronization.</p>
                  </div>
                  <button className={autoSave ? 'btn-primary' : 'btn-secondary'} onClick={() => setAutoSave(!autoSave)}>
                    {autoSave ? t('active').toUpperCase() : 'MANUAL'}
                  </button>
                </div>
              </div>
            </section>

            {/* Privacy Level */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h4 style={{ color: 'var(--primary-red)', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '2px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Shield size={14} /> TACTICAL PRIVACY
              </h4>
              <div className="glass-panel" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px' }}>
                <div style={{ flex: 1 }}>
                  <h5 style={{ color: 'var(--text-main)', marginBottom: '2px', fontSize: '0.95rem' }}>Identity Obfuscation</h5>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Control your visibility signature on the public grid.</p>
                </div>
                <select 
                  className="input-field" 
                  style={{ width: '220px', maxWidth: '100%' }}
                  value={privacyLevel}
                  onChange={(e) => setPrivacyLevel(e.target.value)}
                >
                  <option value="standard">Standard (Visible to Hub)</option>
                  <option value="stealth">Stealth (Shadow Operative)</option>
                  <option value="ghost">Ghost (Encrypted Identity)</option>
                </select>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

export default Settings;
