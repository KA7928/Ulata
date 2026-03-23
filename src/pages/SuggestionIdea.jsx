import React, { useState, useEffect, useRef } from 'react';
import { Send, User, Clock, MessageSquare, ShieldCheck, Sparkles, Trash2 } from 'lucide-react';
import { useTheme } from '../ThemeContext';
import { db, auth } from '../firebase';
import { 
    collection, addDoc, query, orderBy, onSnapshot, 
    serverTimestamp, where, Timestamp, doc, getDoc, deleteDoc, setDoc 
} from 'firebase/firestore';

const SuggestionIdea = () => {
    const { notify } = useTheme();
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const [isSending, setIsSending] = useState(false);
    const [user, setUser] = useState(null);
    const [profileData, setProfileData] = useState(null);
    const [retention, setRetention] = useState(24); // Hours
    const [chatEnabled, setChatEnabled] = useState(true);
    const [onlineCount, setOnlineCount] = useState(0);
    const scrollRef = useRef(null);
    const [adminUid, setAdminUid] = useState(null);

    const isAdmin = (email) => email === "rita48050@gmail.com";

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(async (u) => {
            setUser(u);
            if (u) {
                // Mainframe Identity Downlink
                const userDoc = await getDoc(doc(db, 'users', u.uid));
                if (userDoc.exists()) setProfileData(userDoc.data());
                
                // Fetch Admin Identity (for badge logic)
                const adminQuery = query(collection(db, 'users'), where('email', '==', 'rita48050@gmail.com'), limit(1));
                const adminSnapshot = await getDocs(adminQuery);
                if(!adminSnapshot.empty) setAdminUid(adminSnapshot.docs[0].id);
            }
        });
        return () => unsubscribe();
    }, []);

    useEffect(() => {
        // Fetch retention config from Cloud
        const fetchConfig = async () => {
            try {
                const configDoc = await getDoc(doc(db, 'settings', 'suggestion_config'));
                if (configDoc.exists()) {
                    setRetention(configDoc.data().retention || 24);
                    setChatEnabled(configDoc.data().chatEnabled !== false);
                }
            } catch (err) { console.warn("Retention config fetch failed:", err); }
        };
        fetchConfig();

        // Listen for real-time config updates
        const unsubscribe = onSnapshot(doc(db, 'settings', 'suggestion_config'), (snapshot) => {
            if (snapshot.exists()) {
                setRetention(snapshot.data().retention || 24);
                setChatEnabled(snapshot.data().chatEnabled !== false);
            }
        });

        return () => unsubscribe();
    }, []);

    useEffect(() => {
        if (!user) return;
        
        // Presence Tracking System
        const presenceRef = doc(db, "presence", user.uid);
        const setOnline = async () => {
            try {
                await setDoc(presenceRef, {
                    uid: user.uid,
                    displayName: profileData?.fullName || user.displayName || "Unknown",
                    status: "online",
                    lastActive: serverTimestamp()
                }, { merge: true });
            } catch (err) { console.warn("Presence login fail:", err); }
        };

        const setOffline = async () => {
            try {
                const { updateDoc } = await import('firebase/firestore');
                await updateDoc(presenceRef, {
                    status: "offline",
                    lastActive: serverTimestamp()
                });
            } catch (err) { console.warn("Presence logout fail:", err); }
        };

        setOnline();
        
        const handleUnload = () => {
            setOffline();
        };

        window.addEventListener('beforeunload', handleUnload);
        
        // Mark offline on unmount
        return () => {
            setOffline();
            window.removeEventListener('beforeunload', handleUnload);
        };
    }, [user, profileData]);

    useEffect(() => {
        // Real-time Online Counter
        const q = query(collection(db, "presence"), where("status", "==", "online"));
        const unsubscribe = onSnapshot(q, (snapshot) => {
            setOnlineCount(snapshot.size);
        });
        return () => unsubscribe();
    }, []);

    const isInitialLoad = useRef(true);

    useEffect(() => {
        // Temporal Purge Protocol
        let q;
        if (retention === -1) {
            // Never Delete
            q = query(
                collection(db, "suggestions"),
                orderBy("timestamp", "asc")
            );
        } else {
            const cutoff = new Date(Date.now() - retention * 60 * 60 * 1000);
            q = query(
                collection(db, "suggestions"),
                where("timestamp", ">=", Timestamp.fromDate(cutoff)),
                orderBy("timestamp", "asc")
            );
        }

        const unsubscribe = onSnapshot(q, (snapshot) => {
            snapshot.docChanges().forEach((change) => {
                if (change.type === "added" && !isInitialLoad.current) {
                    const msg = change.doc.data();
                    // Avoid notifying for our own transmissions
                    if (msg.uid !== auth.currentUser?.uid) {
                        notify("you have a message in suggestion", 'suggestion');
                    }
                }
            });

            const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
            setMessages(msgs);
            isInitialLoad.current = false;
            
            // Auto-Scroll to Latest Intel
            setTimeout(() => {
                if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
            }, 100);
        });

        return () => unsubscribe();
    }, [retention]);

    const updateRetention = async (newVal) => {
        setRetention(newVal);
        if (isAdmin(user?.email)) {
            try {
                await setDoc(doc(db, 'settings', 'suggestion_config'), { retention: newVal }, { merge: true });
                if(notify) notify(`Retention period updated to ${newVal === -1 ? 'Never' : newVal + ' hours'}`, 'success');
            } catch (err) { console.error("Retention update failure:", err); }
        }
    };

    const toggleChat = async (enabled) => {
        setChatEnabled(enabled);
        if (isAdmin(user?.email)) {
            try {
                await setDoc(doc(db, 'settings', 'suggestion_config'), { chatEnabled: enabled }, { merge: true });
                if(notify) notify(`Group chat ${enabled ? 'Unlocked' : 'Locked'}`, 'success');
            } catch (err) { console.error("Toggle failure:", err); }
        }
    };
    
    const deleteMessage = async (id) => {
        if (!isAdmin(user?.email)) return;
        try {
            await deleteDoc(doc(db, "suggestions", id));
        } catch (err) { console.error("Purge failure:", err); }
    };

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!newMessage.trim() || !user || isSending) return;

        setIsSending(true);
        try {
            // Manifest transmission using validated Ulata Identity
            await addDoc(collection(db, "suggestions"), {
                text: newMessage,
                uid: user.uid,
                displayName: profileData?.fullName || user.displayName || "Unknown Operative",
                photoURL: profileData?.profileImage || user.photoURL || "",
                timestamp: serverTimestamp()
            });
            setNewMessage('');
        } catch (err) {
            console.error("Transmission Failure:", err);
            alert("Message not sent. Please check your connection.");
        }
        setIsSending(false);
    };

    const renderTextWithLinks = (text) => {
        if (!text) return '';
        const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/g;
        return text.split(urlRegex).map((part, i) => {
            if (part && part.match(urlRegex)) {
                return (
                    <a 
                        key={i} 
                        href={part.startsWith('http') ? part : `https://${part}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{ color: 'var(--primary-red)', textDecoration: 'underline', fontWeight: 600, textUnderlineOffset: '3px' }}
                    >
                        {part}
                    </a>
                );
            }
            return part;
        });
    };

    return (
        <div className="suggestion-chat-page animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Mission Briefing Header */}
            <div className="glass-panel" style={{ padding: '20px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid var(--primary-red-dim)' }}>
                <div>
                    <h1 style={{ color: 'var(--primary-red)', margin: 0, fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
                      <Sparkles size={24} /> Suggestion Group Chat
                    </h1>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '4px' }}>
                        {retention === -1 ? "Messages are stored permanently." : `Messages are deleted every ${retention >= 24 ? (retention/24) + ' day(s)' : retention + ' hours'}.`}
                    </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    {isAdmin(user?.email) && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 'bold' }}>RETENTION:</span>
                            <select 
                                value={retention} 
                                onChange={(e) => updateRetention(Number(e.target.value))}
                                style={{ 
                                    background: 'var(--bg-dark)', color: 'var(--primary-red)', border: '1px solid var(--primary-red-dim)', 
                                    borderRadius: '4px', fontSize: '0.75rem', padding: '4px 8px', outline: 'none' 
                                }}
                            >
                                <option value={12}>12 Hours</option>
                                <option value={24}>24 Hours</option>
                                <option value={72}>3 Days</option>
                                <option value={168}>7 Days</option>
                                <option value={-1}>Never</option>
                            </select>
                        </div>
                    )}
                    {isAdmin(user?.email) && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 'bold' }}>CHAT:</span>
                            <button 
                                onClick={() => toggleChat(!chatEnabled)}
                                style={{ 
                                    background: chatEnabled ? 'var(--primary-red-dim)' : 'var(--bg-dark)', 
                                    color: chatEnabled ? '#fff' : 'var(--primary-red)', 
                                    border: '1px solid var(--primary-red-dim)',
                                    borderRadius: '4px', fontSize: '0.65rem', padding: '4px 10px', fontWeight: 900, cursor: 'pointer'
                                }}
                            >
                                {chatEnabled ? 'ON' : 'OFF'}
                            </button>
                        </div>
                    )}
                    <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <div style={{ color: 'var(--primary-red)', fontWeight: 'bold', fontSize: '0.7rem', letterSpacing: '2px' }}>ONLINE</div>
                        <div style={{ color: '#00ff00', fontSize: '1rem', fontWeight: 900, textAlign: 'center' }}>{onlineCount}</div>
                    </div>
                </div>
            </div>

            {/* Chat Downlink Mainframe: Adjustable Resizable Interface */}
            <div className="glass-panel" style={{ 
                height: '600px', minHeight: '400px', display: 'flex', flexDirection: 'column', 
                overflow: 'hidden', padding: 0, resize: 'vertical'
            }}>
                <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: '8px', scrollBehavior: 'smooth' }}>
                    {messages.length === 0 ? (
                        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', textAlign: 'center' }}>
                            <Clock size={48} style={{ marginBottom: '20px', opacity: 0.3 }} />
                            <p>NO MESSAGES YET.</p>
                            <p style={{ fontSize: '0.8rem' }}>Be the first to share your thoughts!</p>
                        </div>
                    ) : (
                        messages.map((msg) => (
                            <div key={msg.id} style={{ alignSelf: msg.uid === user?.uid ? 'flex-end' : 'flex-start', maxWidth: '85%', display: 'flex', gap: '10px', flexDirection: msg.uid === user?.uid ? 'row-reverse' : 'row' }}>
                                {/* User Info & Bubble Row */}
                                <div style={{ width: '30px', height: '30px', flexShrink: 0, borderRadius: '50%', border: '1px solid var(--primary-red)', overflow: 'hidden', marginTop: '4px' }}>
                                    {msg.photoURL ? <img src={msg.photoURL} alt="Op" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <User size={14} color="var(--primary-red)" style={{ padding: '8px' }} />}
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: msg.uid === user?.uid ? 'flex-end' : 'flex-start' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                        <span style={{ fontSize: '0.65rem', color: 'var(--primary-red)', fontWeight: 'bold', textTransform: 'uppercase' }}>{msg.displayName}</span>
                                        {msg.uid === adminUid && (
                                            <span style={{ fontSize: '0.55rem', background: 'var(--primary-red)', color: '#fff', padding: '1px 6px', borderRadius: '4px', fontWeight: 900, letterSpacing: '1px' }}>ADMIN</span>
                                        )}
                                    </div>
                                    <div style={{ 
                                        padding: '6px 14px', 
                                        borderRadius: '8px', 
                                        background: msg.uid === user?.uid ? 'linear-gradient(to bottom right, var(--primary-red), #cc0000)' : 'var(--glass-bg-soft)',
                                        color: msg.uid === user?.uid ? '#fff' : 'var(--text-main)',
                                        border: msg.uid === user?.uid ? 'none' : '1px solid var(--primary-red-dim)',
                                        boxShadow: msg.uid === user?.uid ? 'var(--primary-red-glow)' : 'none',
                                        position: 'relative',
                                        fontSize: '0.9rem',
                                        lineHeight: '1.4'
                                    }}>
                                        {isAdmin(user?.email) && (
                                            <div 
                                                onClick={() => deleteMessage(msg.id)}
                                                style={{ position: 'absolute', top: '-8px', right: '-8px', background: 'var(--bg-dark)', border: '1px solid var(--primary-red)', borderRadius: '50%', padding: '5px', cursor: 'pointer', zIndex: 10 }}
                                            >
                                                <Trash2 size={10} color="var(--primary-red)" />
                                            </div>
                                        )}
                                        {renderTextWithLinks(msg.text)}
                                        <div style={{ fontSize: '0.55rem', opacity: 0.6, marginTop: '4px', textAlign: 'right' }}>
                                            {msg.timestamp?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Input Area */}
                <div style={{ padding: '24px', borderTop: '1px solid var(--glass-border)', background: 'rgba(5,5,5,0.4)' }}>
                    {user ? (
                        chatEnabled || isAdmin(user?.email) ? (
                            <form onSubmit={sendMessage} style={{ display: 'flex', gap: '16px' }}>
                                <input 
                                    type="text"
                                    placeholder="TYPE YOUR MESSAGE..."
                                    value={newMessage}
                                    onChange={(e) => setNewMessage(e.target.value)}
                                    className="input-field"
                                    style={{ flex: 1, height: '44px', borderRadius: '30px', background: 'var(--bg-dark)', border: '1px solid var(--primary-red-dim)' }}
                                />
                                <button type="submit" disabled={isSending} className="btn-primary" style={{ borderRadius: '50%', width: '44px', height: '44px', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                    <Send size={18} />
                                </button>
                            </form>
                        ) : (
                            <div style={{ textAlign: 'center', color: 'var(--primary-red)', fontWeight: 600, padding: '10px', fontSize: '0.9rem' }}>
                                 <ShieldCheck size={20} style={{ display: 'inline', marginRight: '8px' }} />
                                 THIS GROUP CHAT IS CURRENTLY LOCKED BY ADMIN.
                            </div>
                        )
                    ) : (
                        <div style={{ textAlign: 'center', color: 'var(--primary-red)', fontWeight: 600, padding: '10px' }}>
                             PLEASE LOGIN TO SEND MESSAGES.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SuggestionIdea;
