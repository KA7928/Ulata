import React, { useState, useEffect } from 'react';
import { Search, User, Briefcase, Heart, Info, X, MessageSquare, ShieldCheck, MapPin, Globe, Phone, Calendar, Mail as MailIcon } from 'lucide-react';
import { db, auth } from '../firebase';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';

const UlataUsers = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [searchResults, setSearchResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [windowWidth, setWindowWidth] = useState(window.innerWidth);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const isMobile = windowWidth <= 768;

    const handleSearch = async (e) => {
        e.preventDefault();
        const rawSearch = searchTerm.trim();
        // Silent Discovery Threshold: Minimum of 4 characters required to activate search
        if (rawSearch.length < 4) return;
        
        setIsLoading(true);
        try {
            const rawSearch = searchTerm.trim();
            const canonicalSearch = rawSearch.toLowerCase().replace('@', '');
            const capitalizedSearch = rawSearch.charAt(0).toUpperCase() + rawSearch.slice(1).toLowerCase();
            
            // Dual-Channel Discovery Downlink: Username + Multiple Name Case Matches
            const qUsername = query(
                collection(db, "users"), 
                where("username", "==", canonicalSearch)
            );
            
            // Name Prefix Discovery: Case-sensitive prefix matches
            const qFullNameRaw = query(
                collection(db, "users"), 
                where("fullName", ">=", rawSearch),
                where("fullName", "<=", rawSearch + '\uf8ff'),
                limit(10)
            );

            const qFullNameCap = query(
                collection(db, "users"), 
                where("fullName", ">=", capitalizedSearch),
                where("fullName", "<=", capitalizedSearch + '\uf8ff'),
                limit(10)
            );
            
            // Execute parallel acquisition
            const [snapUsername, snapFullNameRaw, snapFullNameCap] = await Promise.all([
                getDocs(qUsername),
                getDocs(qFullNameRaw),
                getDocs(qFullNameCap)
            ]);
            
            // Consolidate results into a single unique identity map
            const resultMap = new Map();
            
            [snapUsername, snapFullNameRaw, snapFullNameCap].forEach(snap => {
                snap.forEach(doc => resultMap.set(doc.id, { id: doc.id, ...doc.data() }));
            });
            
            setSearchResults(Array.from(resultMap.values()));

        } catch (err) {
            console.error("Discovery Failure:", err);
            if (err.code === 'permission-denied') {
                alert("Security Protocol Active: You must be logged in to access the Operative Registry.");
            } else {
                alert("Downlink Anomaly: " + err.message);
            }
        }
        setIsLoading(false);
    };

    return (
        <div className="ulata-users-page animate-fade-in" style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {/* Tactical Discovery Header */}
            <div className="glass-panel" style={{ padding: isMobile ? '24px' : '40px', borderRadius: '24px', textAlign: 'center' }}>
                <h1 style={{ color: 'var(--primary-red)', marginBottom: '12px', fontSize: isMobile ? '1.8rem' : '3.5rem', textShadow: 'var(--primary-red-glow)', fontWeight: 800 }}>OPERATIVE DISCOVERY</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '40px', fontSize: isMobile ? '0.9rem' : '1.1rem' }}>Locate other practitioners across the synchronized Ulata mainframe by their unique alias.</p>
                
                <form onSubmit={handleSearch} style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
                    <Search style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: 'var(--primary-red)' }} size={24} />
                    <input 
                        type="text" 
                        placeholder="ENTER ALIAS (@USERNAME)..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-field"
                        style={{ paddingLeft: '60px', height: isMobile ? '60px' : '80px', fontSize: isMobile ? '1rem' : '1.4rem', borderRadius: '40px', border: '2px solid var(--primary-red-dim)', background: 'rgba(5,5,5,0.7)', color: '#fff', boxShadow: 'inset 0 0 15px rgba(255,51,51,0.1)' }}
                    />
                    <button type="submit" className="btn-primary" style={{ position: 'absolute', right: '12px', top: '12px', bottom: '12px', padding: isMobile ? '0 16px' : '0 32px', borderRadius: '30px', fontWeight: 800, letterSpacing: '2px', fontSize: isMobile ? '0.75rem' : '0.9rem' }}>
                        DISCOVER
                    </button>
                </form>
            </div>

            {/* Results Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
                {isLoading ? (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '100px' }}>
                        <div className="animate-spin" style={{ width: '60px', height: '60px', border: '5px solid var(--primary-red-dim)', borderTopColor: 'var(--primary-red)', borderRadius: '50%', margin: '0 auto' }}></div>
                    </div>
                ) : searchResults.length > 0 ? (
                    searchResults.map(u => (
                        <div key={u.id} className="glass-panel animate-scale-in" style={{ padding: '24px', display: 'flex', alignItems: 'center', gap: '24px', cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', border: '1px solid var(--primary-red-dim)', position: 'relative', overflow: 'hidden' }} onClick={() => setSelectedUser(u)}>
                            <div style={{ position: 'absolute', top: 0, right: 0, padding: '10px 15px', background: 'var(--primary-red-dim)', color: '#fff', fontSize: '0.6rem', fontWeight: 800, borderRadius: '0 0 0 12px', letterSpacing: '1px' }}>CERTIFIED</div>
                            <div style={{ width: '80px', height: '80px', borderRadius: '50%', border: '2px solid var(--primary-red)', boxShadow: 'var(--primary-red-glow)', overflow: 'hidden', flexShrink: 0 }}>
                                {u.profileImage ? <img src={u.profileImage} alt="Signature Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <User color="var(--primary-red)" style={{ padding: '20px' }} size={40} />}
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                                <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.25rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{u.fullName || 'Operative'}</h3>
                                <div style={{ color: 'var(--primary-red)', fontSize: '0.9rem', fontWeight: 'bold' }}>@{u.username}</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '4px' }}>{u.job || 'Role: Unassigned'}</div>
                            </div>
                        </div>
                    ))
                ) : searchTerm && (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '80px', color: 'var(--text-muted)', background: 'rgba(255,51,51,0.02)', borderRadius: '24px', border: '1px dashed var(--primary-red-dim)' }}>
                        NO OPERATIVE SIGNATURE FOUND FOR ALIAS: <span style={{ color: 'var(--primary-red)', fontWeight: 'bold' }}>{searchTerm}</span>
                    </div>
                )}
            </div>

            {/* Holographic Biometric Profile Modal */}
            {selectedUser && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(2,2,2,0.96)', zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: isMobile ? '10px' : '20px' }}>
                    <div className="glass-panel animate-slide-up" style={{ 
                        width: '100%', maxWidth: '700px', background: 'var(--bg-darker)', borderRadius: '24px', 
                        border: '2px solid var(--primary-red)', boxShadow: '0 0 50px rgba(255,51,51,0.2)', overflowX: 'hidden',
                        maxHeight: '95vh', overflowY: 'auto'
                    }}>
                        <div style={{ padding: '20px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,51,51,0.08)', borderBottom: '1px solid var(--primary-red-dim)' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <ShieldCheck size={24} color="var(--primary-red)" />
                                <span style={{ color: '#fff', fontWeight: 800, fontSize: '0.9rem', letterSpacing: '2px' }}>BIOMETRIC MAINFRAME SIGNATURE</span>
                            </div>
                            <X size={28} style={{ cursor: 'pointer', color: '#fff' }} onClick={() => setSelectedUser(null)} />
                        </div>

                        <div style={{ padding: isMobile ? '24px' : '48px', display: 'flex', flexDirection: 'column', gap: '40px' }}>
                             <div style={{ display: 'flex', flexWrap: 'wrap', gap: '32px', alignItems: 'center', justifyContent: isMobile ? 'center' : 'flex-start', textAlign: isMobile ? 'center' : 'left' }}>
                                <div style={{ width: '160px', height: '160px', borderRadius: '50%', border: '4px solid var(--primary-red)', boxShadow: 'var(--primary-red-glow)', overflow: 'hidden', flexShrink: 0 }}>
                                     {selectedUser.profileImage ? <img src={selectedUser.profileImage} alt="Biometric Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <User size={70} color="var(--primary-red)" style={{ padding: '45px' }} />}
                                </div>
                                <div style={{ flex: 1, minWidth: isMobile ? '100%' : '250px' }}>
                                    <h2 style={{ fontSize: isMobile ? '2.2rem' : '3.5rem', color: '#fff', margin: 0, lineHeight: 1 }}>{selectedUser.fullName}</h2>
                                    <div style={{ color: 'var(--primary-red)', fontSize: isMobile ? '1.2rem' : '1.5rem', fontWeight: 800, letterSpacing: '2px', marginTop: '8px' }}>@{selectedUser.username}</div>
                                </div>
                             </div>

                             <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '32px' }}>
                                <div className="glass-panel" style={{ padding: '20px', background: 'rgba(255,51,51,0.03)' }}>
                                    <div style={{ color: 'var(--primary-red)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}><Briefcase size={14} /> CURRENT ROLE</div>
                                    <div style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: 600 }}>{selectedUser.job || 'NOT REGISTERED'}</div>
                                </div>
                                <div className="glass-panel" style={{ padding: '20px', background: 'rgba(255,51,51,0.03)' }}>
                                    <div style={{ color: 'var(--primary-red)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}><Heart size={14} /> CORE INTEREST</div>
                                    <div style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: 600 }}>{selectedUser.hobby || 'NOT REGISTERED'}</div>
                                </div>
                                <div className="glass-panel" style={{ padding: '20px', background: 'rgba(255,51,51,0.03)' }}>
                                    <div style={{ color: 'var(--primary-red)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '8px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}><User size={14} /> GENDER</div>
                                    <div style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: 600, textTransform: 'capitalize' }}>{selectedUser.gender || 'UNDISCLOSED'}</div>
                                </div>
                             </div>

                             <div>
                                <div style={{ color: 'var(--primary-red)', fontSize: '0.7rem', textTransform: 'uppercase', marginBottom: '12px', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}><Info size={14} /> BIOGRAPHICAL SYNTHESIS</div>
                                <div className="glass-panel" style={{ padding: '28px', background: 'rgba(5,5,5,0.7)', color: '#ccc', fontSize: '1.05rem', lineHeight: 1.8, border: '1px solid var(--glass-border)' }}>
                                    {selectedUser.bio || 'THIS OPERATIVE HAS NOT YET SYNCED THEIR BIOGRAPHY TO THE MAINFRAME.'}
                                </div>
                             </div>

                             {/* Administrative Access: High-Clearance Registry Data */}
                             {auth.currentUser?.email === "rita48050@gmail.com" && (
                                <div className="glass-panel" style={{ padding: '32px', border: '1px solid gold', background: 'rgba(212,175,55,0.05)' }}>
                                    <div style={{ color: 'gold', fontWeight: 800, fontSize: '0.8rem', letterSpacing: '2px', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <ShieldCheck size={18} /> ADMINISTRATIVE MASTER DECRYPT: ALL PARAMETERS VISIBLE
                                    </div>
                                    <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '20px' }}>
                                        <div style={{ fontSize: '0.9rem', color: '#fff' }}><MailIcon size={14} color="gold" style={{ marginRight: '8px' }} /> {selectedUser.email || "N/A"}</div>
                                        <div style={{ fontSize: '0.9rem', color: '#fff' }}><Phone size={14} color="gold" style={{ marginRight: '8px' }} /> {selectedUser.phone || "N/A"}</div>
                                        <div style={{ fontSize: '0.9rem', color: '#fff' }}><MapPin size={14} color="gold" style={{ marginRight: '8px' }} /> {selectedUser.location || "N/A"}</div>
                                        <div style={{ fontSize: '0.9rem', color: '#fff' }}><Calendar size={14} color="gold" style={{ marginRight: '8px' }} /> {selectedUser.dob || "N/A"}</div>
                                        <div style={{ fontSize: '0.9rem', color: 'gold', gridColumn: '1 / -1', marginTop: '10px' }}>SIGNATURE ID: {selectedUser.referralId || "UNASSIGNED"}</div>
                                    </div>
                                </div>
                             )}

                             <div style={{ display: 'flex', gap: '16px' }}>
                                <button className="btn-primary" style={{ flex: 1, padding: '20px', fontSize: '1.1rem', fontWeight: 800, borderRadius: '40px', background: 'linear-gradient(to right, var(--primary-red), #cc0000)' }} onClick={() => setSelectedUser(null)}>SECURE PORTAL DISCONNECT</button>
                             </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UlataUsers;
