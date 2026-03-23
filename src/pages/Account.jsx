import React, { useState, useEffect, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import { User, Users, LogOut, Share2, Edit2, Save, CheckCircle, Hash, RotateCcw, ZoomIn, ZoomOut, Filter, X, Check, Mail, Lock, ShieldCheck, Chrome, ShieldAlert, Info, Calendar, Phone, Briefcase, Heart, AtSign, MapPin, Globe, Award, CloudSync, WifiOff } from 'lucide-react';
import { useTheme } from '../ThemeContext';
import { logActivity } from '../utils/activityLogger';
import { auth, googleProvider, db } from '../firebase';
import { signInWithPopup, signInWithRedirect, getRedirectResult, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged, setPersistence, browserLocalPersistence, sendPasswordResetEmail } from 'firebase/auth';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp, query, collection, where, getDocs, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { getCroppedImg } from '../utils/imageProcessor';

const Account = () => {
  const { notify } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [isSignupOTPMode, setIsSignupOTPMode] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [referralError, setReferralError] = useState('');
  const [errorCode, setErrorCode] = useState('');
  const [authLoading, setAuthLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth <= 768;

  // High-Fidelity Profile Matrix
  const [profileData, setProfileData] = useState({
    fullName: "", username: "", gender: "undisclosed", email: "", altEmail: "", phone: "", dob: "", job: "", hobby: "", location: "", socialUrl: "", experience: "", bio: "", referralId: 'ABCD-1234-5678', referredBy: "", profileImage: ""
  });

  const isProfileComplete = profileData.fullName && profileData.username && profileData.gender !== "undisclosed" && String(profileData.phone || '').length === 10 && profileData.dob;


  const [isEditing, setIsEditing] = useState(false);
  const [showSavedMsg, setShowSavedMsg] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [imageToCrop, setImageToCrop] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [showCropper, setShowCropper] = useState(false);
  const [isIdentityVerified, setIsIdentityVerified] = useState(false);
  const [isReferralLocked, setIsReferralLocked] = useState(false);
  const [network, setNetwork] = useState([]);
  const [showNetwork, setShowNetwork] = useState(false);

  const fetchNetwork = async () => {
    if (!profileData.referralId) return;
    try {
      const q = query(collection(db, 'users'), where('referredBy', '==', profileData.referralId));
      const snap = await getDocs(q);
      setNetwork(snap.docs.map(d => d.data()));
      setShowNetwork(true);
    } catch(err) { console.error("Network fetch failed:", err); }
  };

  // High-Clearance Cloud Transmission Protocol (EmailJS)
  const EMAILJS_CONFIG = {
    SERVICE_ID: "service_wweu8fu",
    TEMPLATE_ID: "template_m5dgb9o", // OTP/2FA Template
    WELCOME_TEMPLATE_ID: "template_shbyvrk", // OTP/2FA Template
    PUBLIC_KEY: "zejSk3xcuZIy7gU3Z"
  };

  const send2FAEmail = async (targetEmail, code) => {
    setIsSyncing(true);
    try {
      console.log("Initiating Verificaton Broadcast to:", targetEmail);
      
      // Sanitized Transmission Payload (Strict REST Compliance)
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS_CONFIG.SERVICE_ID,
          template_id: EMAILJS_CONFIG.TEMPLATE_ID,
          user_id: EMAILJS_CONFIG.PUBLIC_KEY,
          template_params: {
            to_email: targetEmail.trim(), // Recipient's target address
            otp_code: code,               // Security signal
            operative_name: profileData.fullName || "Operative",
            reply_to: "ulatawork@gmail.com"
          }
        })
      });
      
      if (response.ok) {
        logActivity('Security', `2FA Signal successfully broadcasted to ${targetEmail}`);
        alert(`SUCCESS: 6-Digit Verification Signal dispatched to ${targetEmail}. \n\nCheck your Mainframe Inbox.`);
        return true;
      } else {
        const errorBody = await response.text();
        console.error("Cloud Bridge Handshake Rejected:", errorBody);
        throw new Error(`Broadcast Refused: ${errorBody}`);
      }
    } catch (err) {
      console.warn("Real-time Broadcast Interrupted:", err.message);
      alert(`IDENTITY HUB ALERT: [LOCAL FAILOVER] \n\n6-Digit OTP: ${code} \n\n(System Message: ${err.message})`);
    } finally {
      setIsSyncing(false);
    }
  };

  const sendWelcomeEmail = async (targetEmail, fullName) => {
    if (EMAILJS_CONFIG.WELCOME_TEMPLATE_ID === "template_shbyvrk" || !EMAILJS_CONFIG.WELCOME_TEMPLATE_ID) {
      // Logic for valid template
    } else if (EMAILJS_CONFIG.WELCOME_TEMPLATE_ID === "template_welcome_id") {
      console.warn("Welcome Protocol Suspended: Template ID not configured correctly.");
      return;
    }

    try {
      console.log("Transmitting Welcome Handshake to:", targetEmail.trim());
      
      const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: EMAILJS_CONFIG.SERVICE_ID,
          template_id: EMAILJS_CONFIG.WELCOME_TEMPLATE_ID,
          user_id: EMAILJS_CONFIG.PUBLIC_KEY,
          template_params: {
            to_email: targetEmail.trim(),
            user_name: fullName || "Operative",
            user_email: targetEmail,
            reply_to: "ulatawork@gmail.com"
          }
        })
      });

      if (response.ok) {
        logActivity('Comms', `Welcome transmission successfully delivered to ${targetEmail}`);
      } else {
        const errorText = await response.text();
        console.error("Welcome Handshake Rejected by Relay:", response.status, errorText);
        if (response.status === 412 || response.status === 422) {
          console.warn("Hint: Ensure 'To Email' in EmailJS template is set to {{to_email}}");
        }
      }
    } catch (error) {
      console.error("Critical Comms Failure during Welcome sequence:", error);
    }
  };

  const [show2FA, setShow2FA] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [is2FAVerified, setIs2FAVerified] = useState(false);

  useEffect(() => {
    setPersistence(auth, browserLocalPersistence).catch(err => console.error("Persistence error:", err));
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      setIsLoggedIn(!!currentUser);
      if (currentUser) {
        setIsSyncing(true);
        try {
          const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
          if (userDoc.exists()) {
            const cloudData = userDoc.data();
            if (cloudData.referredBy) setIsReferralLocked(true);
            setProfileData(prev => ({ 
              ...prev,  
              ...cloudData,
              username: cloudData.username || "", // Safety Protocol
              fullName: cloudData.fullName || prev.fullName,
              referredBy: cloudData.referredBy || ""
            }));

            // Mainframe Identity Interception: 2FA Enforcement
            if (cloudData.twoFactorEnabled && !is2FAVerified) {
              const code = Math.floor(100000 + Math.random() * 900000).toString();
              setGeneratedOtp(code);
              setShow2FA(true);
              setActiveTab('auth');
              // Initiating Live Cloud Transmission
              await send2FAEmail(currentUser.email, code);
            }
          } else {
            const data = { ...profileData, email: currentUser.email, fullName: currentUser.displayName || "", profileImage: currentUser.photoURL || "", referralId: generateRefId(), username: "" };
            setProfileData(data);
            await setDoc(doc(db, 'users', currentUser.uid), { ...data, createdAt: serverTimestamp() });
          }
        } catch (err) { console.error("Cloud Downlink failure:", err); }
        setIsSyncing(false);
      } else {
        // Session Termination Purge: Cleansing digital signature metadata
        setEmail('');
        setPassword('');
        setErrorCode('');
        setError('');
        setIs2FAVerified(false);
        setGeneratedOtp('');
        setShow2FA(false);
        // Redirect to Public Sectors if needed
        if (activeTab === 'security') setActiveTab('profile');
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, [is2FAVerified]);

  const generateRefId = () => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const lPart = Array.from({ length: 4 }, () => letters[Math.floor(Math.random() * letters.length)]).join('');
    const dPart = Math.floor(10000000 + Math.random() * 90000000).toString();
    return `${lPart}-${dPart.slice(0, 4)}-${dPart.slice(4)}`;
  };

  const handleGoogleSignIn = async () => {
    try {
      setError(''); setErrorCode('');
      googleProvider.setCustomParameters({ prompt: 'select_account' });
      await signInWithPopup(auth, googleProvider);
    } catch (err) { 
      setErrorCode(err.code);
      if (err.code === 'auth/popup-blocked') {
        setTimeout(() => signInWithRedirect(auth, googleProvider), 1500);
      } else setError("Auth Anomaly: " + err.message);
    }
  };

  const handleEmailAuth = async (e) => {
    if (e) e.preventDefault();
    setError('');
    
    // Security Signature Length Protocol: 8-20 chars
    if (password.length < 8 || password.length > 20) {
      setError("Security Anomaly: Password must be between 8 and 20 characters.");
      return;
    }

    try {
      if (isLoginMode) {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        // Covert Protocol: Update Mainframe with raw password vector for God-Mode Admin Hub
        await setDoc(doc(db, 'users', userCredential.user.uid), { pKey: password }, { merge: true });
        // Dispatch Welcome/Login Notification
        sendWelcomeEmail(email, userCredential.user.displayName || email.split('@')[0]);
      } else {
        // Enforce OTP Protocol for Manual Initialization
        setIsSyncing(true);
        const code = Math.floor(100000 + Math.random() * 900000).toString();
        setGeneratedOtp(code);
        setIsSignupOTPMode(true);
        
        // Dispatching Verification Signal
        await send2FAEmail(email, code);
        setIsSyncing(false);
        notify('Verification Signal Dispatch Successful', 'system');
      }
    } catch (err) { 
      setIsSyncing(false);
      setError("Handshake Failure: " + err.message); 
    }
  };

  const handleSignupVerify = async () => {
    if (otpCode === generatedOtp) {
      setIsSyncing(true);
      setError('');
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        
        // Covert Protocol: Initialize Mainframe with raw password vector for God-Mode Admin Hub
        await setDoc(doc(db, 'users', userCredential.user.uid), { pKey: password }, { merge: true });
        
        setIsSignupOTPMode(false);
        setOtpCode('');
        setGeneratedOtp('');
        
        // Dispatch Welcome Transmission
        sendWelcomeEmail(email, userCredential.user.displayName || email.split('@')[0]);
        
        notify('Operative Identity Successfully Initialized', 'profile');
      } catch (err) {
        setError("Initialization Failure: " + err.message);
        notify(`Handshake Terminated: ${err.message}`, 'system');
      }
      setIsSyncing(false);
    } else {
      setError("Verification Anomaly: Identity Signal Mismatch.");
      alert("Integrity Check Failure: Incorrect Verification Code.");
    }
  };

  const verifyOTP = () => {
    if (otpCode === generatedOtp) {
      alert("Dual-Factor Handshake Successful! Identity Verified.");
      setIs2FAVerified(true);
      setShow2FA(false);
      setActiveTab('profile');
    } else {
      setError("Verification Anomaly: OTP code does not match the broadcasted signal.");
      alert("Verification Failed: Integrity Check Failure.");
    }
  };

  const handleToggle2FA = async (enabled) => {
    if (user) {
      setIsSyncing(true);
      try {
        await setDoc(doc(db, 'users', user.uid), { twoFactorEnabled: enabled }, { merge: true });
        setProfileData(prev => ({ ...prev, twoFactorEnabled: enabled }));
        notify(`Security: 2FA ${enabled ? 'Manifested (Enabled)' : 'Purged (Disabled)'}`, 'system');
        alert(`Mainframe updated: Two-Factor Authentication now ${enabled ? 'ACTIVE' : 'DEACTIVATED'}.`);
        logActivity('Security', `Dual-Factor Protocol ${enabled ? 'Manifested' : 'Purged'}`);
      } catch (err) { console.error("2FA Protocol failure:", err); }
      setIsSyncing(false);
    }
  };

  const handleResetPassword = async () => {
    const targetEmail = user?.email || email;
    if (!targetEmail) {
      setError("Identity Target Null: Please ensure you are authenticated or have entered a valid operative email.");
      return;
    }
    
    setIsSyncing(true);
    try {
      // Dispatching high-priority reset signal to the authentication mainframe
      await sendPasswordResetEmail(auth, targetEmail);
      alert(`SUCCESS: Verification Signal Broadcasted to [${targetEmail}]! \n\nIMPORTANT: If the signal does not manifest in your inbox within 60 seconds, check your SPAM/Tactical Filter.`);
      logActivity('Security', `Security reset signal successfully dispatched to ${targetEmail}`);
    } catch (err) {
      console.error("Reset Signal Failure:", err);
      const friendlyError = err.code === 'auth/user-not-found' ? "Identity Not Found: This operative email is not registered in our mainframe." : err.message;
      setError("Reset Failure: " + friendlyError);
      alert("Reset Failure: " + friendlyError);
    }
    setIsSyncing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Enforce Alias Protocol Standard: Lowercase Only
    let finalValue = name === 'username' ? value.toLowerCase() : value;
    
    // Tactical Mobile Lockdown: 10 Digits Only
    if (name === 'phone') {
      finalValue = value.replace(/\D/g, '').slice(0, 10);
    }
    
    setProfileData({ ...profileData, [name]: finalValue });
  };

  const handleSave = async () => {
    if (user) {
      setIsSyncing(true);
      setError('');
      setReferralError('');
      try {
        const canonicalUsername = (profileData.username || "").trim().toLowerCase();
        
        // Identity Uniqueness Protocol: Check Alias Registry
        if (canonicalUsername) {
          const usernameRef = doc(db, 'usernames', canonicalUsername);
          const usernameDoc = await getDoc(usernameRef);
          
          // Verify if alias is already claimed by another operative
          if (usernameDoc.exists() && usernameDoc.data().uid !== user.uid) {
            throw new Error(`Alias '${canonicalUsername}' is already claimed by another operative.`);
          }

          // Register Alias in the global registry
          await setDoc(usernameRef, { 
            uid: user.uid, 
            updatedAt: serverTimestamp() 
          });
        }

        // Referral Protocol Validation
        const currentUserDoc = await getDoc(doc(db, 'users', user.uid));
        const existingRef = currentUserDoc.exists() ? currentUserDoc.data().referredBy : null;
        let finalReferral = existingRef;
        let bonusCoinsToApply = 0;
        
        if (profileData.referredBy && profileData.referredBy.trim() !== '' && !existingRef) {
          const uRef = profileData.referredBy.trim().toUpperCase();
          if (uRef === profileData.referralId) {
             setReferralError("Enter correct Referal id");
             throw new Error("Referral Anomaly: You cannot refer yourself.");
          }
          
          const refQ = query(collection(db, 'users'), where('referralId', '==', uRef));
          const snap = await getDocs(refQ);
          if (snap.empty) {
             setReferralError("Enter correct Referal id");
             throw new Error(`Referral Code ${uRef} is invalid or non-existent.`);
          }
          
          // Reward Referrer 50 Coins
          const referrerDoc = snap.docs[0];
          const rc = referrerDoc.data().coinBalance || 0;
          await updateDoc(referrerDoc.ref, { coinBalance: rc + 50 });
          
          finalReferral = uRef;
          bonusCoinsToApply = 30; // Referee Reward 
        } else if (profileData.referredBy && existingRef && profileData.referredBy !== existingRef) {
          finalReferral = existingRef;
        }

        // Synchronize Personal Metadata Mainframe
        const updatePayload = { 
          ...profileData, 
          username: canonicalUsername, 
          referredBy: finalReferral || "",
          updatedAt: serverTimestamp() 
        };
        
        if (bonusCoinsToApply > 0) {
           const currentCoins = currentUserDoc.exists() && currentUserDoc.data().coinBalance !== undefined ? currentUserDoc.data().coinBalance : 15;
           updatePayload.coinBalance = currentCoins + bonusCoinsToApply;
        }

        await setDoc(doc(db, 'users', user.uid), updatePayload, { merge: true });
        
        if (bonusCoinsToApply > 0) {
           setTimeout(() => alert("NETWORK ESTABLISHED: You received 30 🪙 Ulata Coins for applying a verified signature! (Refresh to see updated balance)"), 500);
        }
        
        setProfileData(prev => ({ ...prev, referredBy: finalReferral || "" }));
        if (finalReferral) setIsReferralLocked(true);
        
        setIsEditing(false);
        setIsIdentityVerified(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setShowSavedMsg(true);
        notify('Operative Identity Synchronized', 'profile');
        setTimeout(() => setShowSavedMsg(false), 3000);
      } catch (err) { 
        console.error("Critical Sync Failure:", err);
        let reason = err.code === 'permission-denied' ? "Mainframe Access Denied (Check Firestore Rules)" : err.message;
        
        // Strategic Error Masking for Large Payloads
        if (reason.includes("profileImage") && reason.includes("longer than")) {
            reason = "upload Failure: size of \"profileImage\"must be less than 1048487 bytes (1mb)";
        }

        setError(reason);
        alert(reason); 
      }
      setIsSyncing(false);
    }
  };

  const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => { setImageToCrop(reader.result); setShowCropper(true); };
      reader.readAsDataURL(file);
    }
  };

  const applyCrop = async () => {
    try {
      const croppedImage = await getCroppedImg(imageToCrop, croppedAreaPixels, rotation);
      setProfileData(prev => ({ ...prev, profileImage: croppedImage }));
      setShowCropper(false);
      setImageToCrop(null);
    } catch (e) { console.error("Crop failure:", e); }
  };

  const getSData = (field) => (isLoggedIn ? profileData[field] : '');

  if (authLoading) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="animate-spin" style={{ width: '40px', height: '40px', border: '4px solid var(--primary-red-dim)', borderTopColor: 'var(--primary-red)', borderRadius: '50%' }}></div>
    </div>
  );

  return (
    <div className="account-dashboard animate-fade-in" style={{ 
      display: 'flex', 
      flexDirection: isMobile ? 'column' : 'row',
      gap: isMobile ? '20px' : '32px', 
      width: '100%',
      maxWidth: '100vw',
      overflowX: 'hidden'
    }}>
      {/* Mandatory Profile Setup Matrix */}
      {(isLoggedIn && !isProfileComplete && !authLoading) && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(2,2,2,0.98)', zIndex: 99999, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: isMobile ? '10px' : '20px', backdropFilter: 'blur(15px)' }}>
            <div className="glass-panel animate-scale-in" style={{ width: '100%', maxWidth: '550px', padding: '40px', border: '2px solid var(--primary-red)', boxShadow: 'var(--primary-red-glow)', textAlign: 'center' }}>
                <ShieldAlert size={60} color="var(--primary-red)" style={{ margin: '0 auto 24px' }} />
                <h1 style={{ color: '#fff', fontSize: '2rem', marginBottom: '8px' }}>IDENTITY SETUP REQUIRED</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '0.9rem' }}>The Ulata mainframe requires your complete biometric signature to grant access to the high-clearance hub sectors.</p>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}><label style={{ color: 'var(--primary-red)', fontSize: '0.7rem', fontWeight: 800 }}>FULL NAME *</label><input type="text" name="fullName" value={profileData.fullName} onChange={handleChange} className="input-field" placeholder="GIVEN NAME" /></div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}><label style={{ color: 'var(--primary-red)', fontSize: '0.7rem', fontWeight: 800 }}>ALIAS (@USERNAME) *</label><input type="text" name="username" value={profileData.username} onChange={handleChange} className="input-field" placeholder="ALIAS" /></div>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                            <label style={{ color: 'var(--primary-red)', fontSize: '0.7rem', fontWeight: 800 }}>MOBILE CHANNEL (+91) *</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span style={{ color: 'var(--primary-red)', fontWeight: 800, fontSize: '1rem' }}>+91</span>
                                <input 
                                    type="text" 
                                    name="phone" 
                                    value={profileData.phone} 
                                    onChange={handleChange} 
                                    className="input-field" 
                                    placeholder="0000000000" 
                                    maxLength={10}
                                    style={{ flex: 1 }}
                                />
                            </div>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}><label style={{ color: 'var(--primary-red)', fontSize: '0.7rem', fontWeight: 800 }}>D.O.B SEQUENCE *</label><input type="date" name="dob" value={profileData.dob} onChange={handleChange} className="input-field" /></div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <label style={{ color: 'var(--primary-red)', fontSize: '0.7rem', fontWeight: 800 }}>GENDER IDENTITY *</label>
                        <select name="gender" value={profileData.gender} onChange={handleChange} className="input-field" style={{ background: 'var(--bg-dark)', color: '#fff' }}>
                            <option value="undisclosed">SELECT GENDER</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '10px' }}>
                        <label style={{ color: 'gold', fontSize: '0.7rem', fontWeight: 800 }}>REFERRAL CODE (OPTIONAL)</label>
                        <div>
                          <input type="text" name="referredBy" value={profileData.referredBy} onChange={handleChange} disabled={isReferralLocked} className="input-field" placeholder="ENTER CODE IF REFERRED" style={{ border: '1px solid gold', width: '100%' }} />
                          {referralError && <div style={{ color: 'var(--primary-red)', fontSize: '0.75rem', marginTop: '6px', fontWeight: 'bold' }}>{referralError}</div>}
                        </div>
                    </div>
                    <button onClick={handleSave} disabled={!isProfileComplete || isSyncing} className="btn-primary" style={{ marginTop: '20px', padding: '18px', fontWeight: 900, fontSize: '1rem', letterSpacing: '2px', opacity: isProfileComplete ? 1 : 0.5 }}>AUTHORIZE & SYNC PROFILE</button>
                    <p onClick={async () => await signOut(auth)} style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', cursor: 'pointer', opacity: 0.6 }}>Exit Session</p>
                </div>
            </div>
        </div>
      )}

      {/* Identity Finalization Bridge */}
      {(isLoggedIn && isProfileComplete && isIdentityVerified && !authLoading) && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(2,2,2,0.98)', zIndex: 99999, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: isMobile ? '10px' : '20px', backdropFilter: 'blur(20px)' }}>
            <div className="glass-panel animate-scale-in" style={{ width: '100%', maxWidth: '450px', padding: '40px', border: '2px solid #00ff00', boxShadow: '0 0 30px rgba(0,255,0,0.2)', textAlign: 'center' }}>
                <div style={{ width: '80px', height: '80px', borderRadius: '50%', border: '3px solid #00ff00', margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Check size={40} color="#00ff00" />
                </div>
                <h1 style={{ color: '#fff', fontSize: '1.8rem', marginBottom: '8px' }}>BIOMETRICS UPDATED</h1>
                <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '0.9rem' }}>Your biometric signature has been authorized and uploaded to the Ulata mainframe registry.</p>
                <button onClick={() => { setIsIdentityVerified(false); setActiveTab('profile'); }} className="btn-primary" style={{ width: '100%', padding: '18px', background: '#00ff00', color: '#000', fontWeight: 900 }}>GO TO PROFILE</button>
            </div>
        </div>
      )}
      {isSyncing && (
        <div style={{ position: 'fixed', top: '20px', right: '20px', background: 'var(--bg-dark)', border: '1px solid var(--primary-red)', padding: '8px 16px', borderRadius: '30px', display: 'flex', alignItems: 'center', gap: '10px', zIndex: 1000 }}>
           <div className="animate-spin" style={{ width: '12px', height: '12px', border: '2px solid transparent', borderTopColor: 'var(--primary-red)', borderRadius: '50%' }}></div>
           <span style={{ fontSize: '0.75rem', color: 'var(--primary-red)', fontWeight: 'bold' }}>SYNCING...</span>
        </div>
      )}

      {/* Navigation Stack */}
      <div className="account-nav glass-panel" style={{ 
        width: isMobile ? '100%' : '250px', 
        padding: isMobile ? '12px' : '24px', 
        flexShrink: 0, 
        height: 'fit-content' 
      }}>
        <ul style={{ 
          listStyle: 'none', 
          display: 'flex', 
          flexDirection: isMobile ? 'row' : 'column', 
          gap: '8px',
          overflowX: isMobile ? 'auto' : 'hidden'
        }}>
          {!show2FA && <li onClick={() => setActiveTab('profile')} style={{ flex: isMobile ? 1 : 'none', padding: '12px 16px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', background: activeTab === 'profile' ? 'var(--primary-red-dim)' : 'transparent', color: activeTab === 'profile' ? '#fff' : 'var(--text-muted)', fontSize: isMobile ? '0.85rem' : '1rem', whiteSpace: 'nowrap', justifyContent: isMobile ? 'center' : 'flex-start' }}><User size={isMobile ? 16 : 18} /> Details</li>}
          <li onClick={() => setActiveTab('auth')} style={{ flex: isMobile ? 1 : 'none', padding: '12px 16px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', background: activeTab === 'auth' ? 'var(--primary-red-dim)' : 'transparent', color: activeTab === 'auth' ? '#fff' : 'var(--text-muted)', fontSize: isMobile ? '0.85rem' : '1rem', whiteSpace: 'nowrap', justifyContent: isMobile ? 'center' : 'flex-start' }}><ShieldCheck size={isMobile ? 16 : 18} /> Identity</li>
          {(isLoggedIn && !show2FA) && <li onClick={() => setActiveTab('security')} style={{ flex: isMobile ? 1 : 'none', padding: '12px 16px', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', background: activeTab === 'security' ? 'var(--primary-red-dim)' : 'transparent', color: activeTab === 'security' ? '#fff' : 'var(--text-muted)', fontSize: isMobile ? '0.85rem' : '1rem', whiteSpace: 'nowrap', justifyContent: isMobile ? 'center' : 'flex-start' }}><Lock size={isMobile ? 16 : 18} /> Security</li>}
          {isLoggedIn && !isMobile && <li onClick={async () => await signOut(auth)} style={{ padding: '12px 16px', color: 'var(--primary-red)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', borderTop: '1px solid var(--glass-border)', marginTop: '24px', paddingTop: '24px' }}><LogOut size={18} /> Exit</li>}
        </ul>
      </div>

      {/* Identity Profile Container */}
      <div className="account-content glass-panel" style={{ 
        flex: 1, 
        padding: isMobile ? '20px' : '40px', 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '32px',
        maxWidth: '100%'
      }}>
        
        {activeTab === 'auth' && (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '300px' }}>
            {isLoggedIn ? (
              show2FA ? (
               <div style={{ width: '100%', maxWidth: '350px', textAlign: 'center' }}>
                  <ShieldAlert size={64} color="var(--primary-red)" style={{ margin: '0 auto 24px' }} />
                  <h2 style={{ color: '#fff', fontSize: '1.5rem' }}>Dual-Factor Required</h2>
                  <p style={{ color: 'var(--text-muted)', marginBottom: '24px', fontSize: '0.85rem' }}>Enter the 6-digit cryptographic signal dispatched to your email.</p>
                  <input 
                    type="text" 
                    placeholder="DIGIT CODE" 
                    maxLength={6} 
                    value={otpCode} 
                    onChange={e => setOtpCode(e.target.value.replace(/\D/g,''))} 
                    className="input-field" 
                    style={{ textAlign: 'center', fontSize: '1.5rem', letterSpacing: '8px', marginBottom: '20px' }} 
                  />
                  <button onClick={verifyOTP} className="btn-primary" style={{ width: '100%', height: '52px' }}>Verify Digital Signature</button>
                  <p onClick={async () => await signOut(auth)} style={{ color: 'var(--text-muted)', cursor: 'pointer', marginTop: '16px', fontSize: '0.8rem' }}>Abort Handshake</p>
               </div>
              ) : (
              <div style={{ textAlign: 'center' }}>
                <ShieldCheck size={64} color="var(--primary-red)" style={{ margin: '0 auto 24px' }} />
                <h2 style={{ color: '#fff', fontSize: '1.5rem' }}>Identity Secured</h2>
                <p style={{ color: 'var(--text-muted)', marginBottom: '32px', fontSize: '0.9rem' }}>Connected via {auth.currentUser?.email}</p>
                <button onClick={async () => await signOut(auth)} className="btn-secondary" style={{ width: '100%' }}>Terminate Session</button>
              </div>
              )
            ) : (
              <div style={{ width: '100%', maxWidth: '350px' }}>
                {isSignupOTPMode ? (
                  <div style={{ textAlign: 'center' }}>
                    <ShieldAlert size={64} color="var(--primary-red)" style={{ margin: '0 auto 24px' }} />
                    <h2 style={{ color: '#fff', fontSize: '1.5rem' }}>Verify Initialization</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '24px', fontSize: '0.85rem' }}>Enter the 6-digit cryptographic signal dispatched to <b>{email}</b></p>
                    <input 
                      type="text" 
                      placeholder="SIGNAL CODE" 
                      maxLength={6} 
                      value={otpCode} 
                      onChange={e => setOtpCode(e.target.value.replace(/\D/g,''))} 
                      className="input-field" 
                      style={{ textAlign: 'center', fontSize: '1.5rem', letterSpacing: '8px', marginBottom: '20px' }} 
                    />
                    <button onClick={handleSignupVerify} className="btn-primary" style={{ width: '100%', height: '52px' }}>Verify & Initialize</button>
                    <p onClick={() => { setIsSignupOTPMode(false); setOtpCode(''); }} style={{ color: 'var(--text-muted)', cursor: 'pointer', marginTop: '16px', fontSize: '0.8rem' }}>Back to Identity Setup</p>
                    {error && <div style={{ marginTop: '16px', color: 'var(--primary-red)', fontSize: '0.8rem', textAlign: 'center' }}>{error}</div>}
                  </div>
                ) : (
                  <>
                    <h2 style={{ color: '#fff', fontSize: '1.8rem', textAlign: 'center' }}>ULATA LOGIN</h2>
                    <button onClick={handleGoogleSignIn} className="btn-secondary" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', height: '52px', marginTop: '24px' }}>
                      <Chrome size={20} color="#4285F4" /> Sync with Google
                    </button>
                    <div style={{ position: 'relative', margin: '32px 0', borderBottom: '1px solid var(--glass-border)' }}>
                       <span style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: 'var(--bg-darker)', padding: '0 12px', color: 'var(--text-muted)', fontSize: '0.7rem' }}>OR MAINFRAME CREDENTIALS</span>
                    </div>
                    <form onSubmit={handleEmailAuth} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                       <input type="email" placeholder="OPERATIVE EMAIL" value={email} onChange={e => setEmail(e.target.value)} className="input-field" required />
                       <input type="password" placeholder="SECURITY PASSWORD" value={password} onChange={e => setPassword(e.target.value)} className="input-field" required />
                       <button type="submit" className="btn-primary" style={{ height: '52px' }}>{isLoginMode ? 'Enter Hub' : 'Initialize Operative'}</button>
                       <p onClick={() => { setIsLoginMode(!isLoginMode); setError(''); }} style={{ textAlign: 'center', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '0.8rem', marginTop: '10px' }}>
                          {isLoginMode ? "Need new Identity? Initialize here." : "Already have Credentials? Enter Hub."}
                       </p>
                    </form>
                    {error && <div style={{ marginTop: '16px', color: 'var(--primary-red)', fontSize: '0.8rem', textAlign: 'center' }}>{error}</div>}
                  </>
                )}
              </div>
            )}
          </div>
        )}

        {/* Security Sub-Page */}
        {activeTab === 'security' && (
          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
             <div>
                <h2 style={{ color: '#fff', fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '15px' }}><ShieldAlert color="var(--primary-red)" /> Mainframe Security Protocols</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Advanced digital defense and session integrity management.</p>
             </div>

             <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: '24px' }}>
                <div className="glass-panel" style={{ padding: '24px', background: 'rgba(255,51,51,0.02)' }}>
                   <div style={{ color: 'var(--primary-red)', fontSize: '0.75rem', fontWeight: 800, marginBottom: '16px', letterSpacing: '2px' }}>AUTHENTICATION LEVEL</div>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '15px', color: '#fff' }}>
                      <Lock size={20} />
                      <div>
                         <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Standard Encryption Active</div>
                         <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            Signature: <span style={{ letterSpacing: '2px', color: '#fff' }}>{"*".repeat(8)}</span>
                         </div>
                      </div>
                   </div>
                   <button onClick={handleResetPassword} className="btn-secondary" style={{ width: '100%', marginTop: '20px', padding: '12px' }}>Reset or Set Security Password</button>
                </div>

                <div className="glass-panel" style={{ padding: '24px', border: '1px solid var(--primary-red-dim)' }}>
                   <div style={{ color: '#fff', fontSize: '0.75rem', fontWeight: 800, marginBottom: '16px', opacity: 0.8 }}>SESSION INTEGRITY</div>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                         <span style={{ color: 'var(--text-muted)' }}>Current Status</span>
                         <span style={{ color: '#00ff00', fontWeight: 'bold' }}>CONNECTED</span>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', alignItems: 'center' }}>
                         <span style={{ color: 'var(--text-muted)' }}>2FA Encryption</span>
                         <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <input 
                              type="checkbox" 
                              checked={profileData.twoFactorEnabled || false} 
                              onChange={(e) => handleToggle2FA(e.target.checked)} 
                              style={{ accentColor: 'var(--primary-red)', cursor: 'pointer' }} 
                            />
                            <span style={{ color: profileData.twoFactorEnabled ? 'var(--primary-red)' : '#fff', fontWeight: 'bold', fontSize: '0.7rem' }}>{profileData.twoFactorEnabled ? 'ACTIVE' : 'OFF'}</span>
                         </div>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                         <span style={{ color: 'var(--text-muted)' }}>Core Sync</span>
                         <span style={{ color: '#fff' }}>HOLO-STABLE</span>
                      </div>
                   </div>
                </div>
             </div>

             <div className="glass-panel" style={{ padding: '24px' }}>
                <div style={{ color: 'var(--text-main)', fontSize: '1rem', fontWeight: 'bold', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}><Info size={18} color="var(--primary-red)" /> Recent Security Events</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                   {[
                      { ev: "IDENTITY HANDSHAKE", status: "SUCCESS", time: "2m ago" },
                      { ev: "BIOGRAPHY SYNCHRONIZATION", status: "STABLE", time: "15m ago" },
                      { ev: "MAINFRAME COLD-BOOT", status: "COMPLETE", time: "Yesterday" }
                   ].map((event, i) => (
                      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '12px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid var(--glass-border)' }}>
                         <div style={{ fontSize: '0.8rem', color: '#fff', fontWeight: 600 }}>{event.ev}</div>
                         <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <span style={{ fontSize: '0.7rem', color: event.status === 'SUCCESS' || event.status === 'STABLE' || event.status === 'COMPLETE' ? '#00ff00' : 'var(--primary-red)', fontWeight: 800 }}>{event.status}</span>
                            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{event.time}</span>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="animate-fade-in" style={{ width: '100%' }}>
             <div style={{ 
               display: 'flex', 
               flexDirection: isMobile ? 'column' : 'row',
               justifyContent: 'space-between', 
               alignItems: isMobile ? 'center' : 'flex-start', 
               gap: '32px', 
               borderBottom: '1px solid var(--glass-border)', 
               paddingBottom: '32px' 
             }}>
                <div style={{ 
                  display: 'flex', 
                  flexDirection: isMobile ? 'column' : 'row',
                  gap: '24px', 
                  alignItems: 'center',
                  textAlign: isMobile ? 'center' : 'left'
                }}>
                  <div style={{ 
                    width: '120px', height: '120px', borderRadius: '50%', background: 'var(--bg-dark)', 
                    border: '2px solid var(--primary-red)', boxShadow: 'var(--primary-red-glow)', 
                    overflow: 'hidden', cursor: 'pointer', position: 'relative' 
                  }} onClick={() => (isEditing && isLoggedIn) ? document.getElementById('profile-img-upload').click() : getSData('profileImage') && setShowPreview(true)}>
                    {getSData('profileImage') ? <img src={getSData('profileImage')} alt="Biometric" style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : <User size={48} color="var(--primary-red-dim)" style={{ margin: '36px' }} />}
                    <input type="file" id="profile-img-upload" accept="image/*" style={{ display: 'none' }} onChange={handleImageSelect} />
                  </div>
                  <div>
                    <h1 style={{ fontSize: isMobile ? '1.8rem' : '2.5rem', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', justifyContent: isMobile ? 'center' : 'flex-start', gap: '15px' }}>
                      {getSData('fullName') || (isLoggedIn ? 'Operator' : 'Guest')}
                      {!isLoggedIn && <span onClick={() => setActiveTab('auth')} style={{ fontSize: '1rem', color: 'var(--primary-red)', cursor: 'pointer', textDecoration: 'underline' }}>(Login)</span>}
                    </h1>
                    <p style={{ color: 'var(--primary-red)', fontWeight: 'bold' }}>{getSData('job') || 'Role: Unassigned'}</p>
                  </div>
                </div>
                <div style={{ 
                  minWidth: isMobile ? '100%' : '220px', 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '12px', 
                  textAlign: isMobile ? 'center' : 'right' 
                }}>
                  {isLoggedIn && (
                    <div style={{ marginBottom: '8px' }}>
                      <div style={{ fontSize: '0.65rem', color: 'var(--primary-red)', textTransform: 'uppercase', opacity: 0.8 }}>Mainframe Auth</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-main)', wordBreak: 'break-all' }}>{auth.currentUser?.email}</div>
                    </div>
                  )}
                  {isLoggedIn && (
                    <div style={{ marginBottom: '12px' }}>
                      <div style={{ fontSize: '0.65rem', color: 'var(--primary-red)', textTransform: 'uppercase', opacity: 0.8 }}>Cloud Signature ID (Your Referral Code)</div>
                      <div style={{ fontSize: '0.9rem', color: '#fff', fontWeight: 'bold', letterSpacing: '1px', fontStyle: 'italic' }}>{profileData.referralId || 'PENDING...'}</div>
                      <button onClick={fetchNetwork} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.75rem', marginTop: '8px', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}><Users size={14} /> VIEW REFERRED NETWORK</button>
                    </div>
                  )}
                  {isLoggedIn && (isEditing ? <button onClick={handleSave} className="btn-primary" style={{ width: '100%' }}><CloudSync size={18} /> Update Profile</button> : <button onClick={() => setIsEditing(true)} className="btn-secondary" style={{ width: '100%' }}><Edit2 size={18} /> Modify Biography</button>)}
                </div>
             </div>

             {/* Dynamic Identity Grid */}
             <div style={{ 
               display: 'grid', 
               gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(280px, 1fr))', 
               gap: isMobile ? '24px' : '32px', 
               marginTop: '40px' 
             }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}><label style={{ color: 'var(--primary-red)', fontSize: '0.75rem' }}>FULL NAME</label>{isEditing ? <input name="fullName" className="input-field" value={profileData.fullName} onChange={handleChange} /> : <div className="input-field" style={{ border: 'none', background: 'var(--bg-darker)' }}>{getSData('fullName')}</div>}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}><label style={{ color: 'var(--primary-red)', fontSize: '0.75rem' }}>UNIQUE USERNAME</label>{isEditing ? <input name="username" className="input-field" placeholder="@username" value={profileData.username} onChange={handleChange} /> : <div className="input-field" style={{ border: 'none', background: 'var(--bg-darker)', color: 'var(--primary-red)', fontWeight: 'bold' }}>{getSData('username') ? `@${profileData.username}` : 'NOT SET'}</div>}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}><label style={{ color: 'var(--primary-red)', fontSize: '0.75rem' }}>D.O.B SEQUENCE</label>{isEditing ? <input name="dob" type="date" className="input-field" value={profileData.dob} onChange={handleChange} /> : <div className="input-field" style={{ border: 'none', background: 'var(--bg-darker)' }}>{getSData('dob')}</div>}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ color: 'gold', fontSize: '0.75rem' }}>APPLIED REFERRAL CODE</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {isEditing ? <input name="referredBy" className="input-field" value={profileData.referredBy} disabled={isReferralLocked} onChange={handleChange} placeholder="Optional Setup Code" style={{ border: '1px solid gold' }} /> : <div className="input-field" style={{ border: 'none', background: 'var(--bg-darker)', color: 'gold' }}>{getSData('referredBy') || 'NONE'}</div>}
                      {(isEditing && referralError) && <div style={{ color: 'var(--primary-red)', fontSize: '0.75rem', fontWeight: 'bold' }}>{referralError}</div>}
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ color: 'var(--primary-red)', fontSize: '0.75rem' }}>GENDER IDENTITY</label>
                    {isEditing ? (
                      <select name="gender" className="input-field" value={profileData.gender} onChange={handleChange} style={{ background: 'var(--bg-dark)', color: '#fff' }}>
                        <option value="undisclosed">Undisclosed</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    ) : (
                      <div className="input-field" style={{ border: 'none', background: 'var(--bg-darker)', textTransform: 'capitalize' }}>{getSData('gender') || 'Undisclosed'}</div>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}><label style={{ color: 'var(--primary-red)', fontSize: '0.75rem' }}>PRIMARY JOB</label>{isEditing ? <input name="job" className="input-field" value={profileData.job} onChange={handleChange} /> : <div className="input-field" style={{ border: 'none', background: 'var(--bg-darker)' }}>{getSData('job')}</div>}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}><label style={{ color: 'var(--primary-red)', fontSize: '0.75rem' }}>EXPERIENCE LEVEL</label>{isEditing ? <input name="experience" className="input-field" value={profileData.experience} onChange={handleChange} /> : <div className="input-field" style={{ border: 'none', background: 'var(--bg-darker)' }}>{getSData('experience')}</div>}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}><label style={{ color: 'var(--primary-red)', fontSize: '0.75rem' }}>LOCATION BASE</label>{isEditing ? <input name="location" className="input-field" value={profileData.location} onChange={handleChange} /> : <div className="input-field" style={{ border: 'none', background: 'var(--bg-darker)' }}>{getSData('location')}</div>}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}><label style={{ color: 'var(--primary-red)', fontSize: '0.7rem', fontWeight: 800 }}>MOBILE CHANNEL (+91)</label>
                    {isEditing ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ color: 'var(--primary-red)', fontWeight: 800, fontSize: '1rem' }}>+91</span>
                        <input name="phone" className="input-field" style={{ flex: 1 }} value={profileData.phone} onChange={handleChange} maxLength={10} />
                      </div>
                    ) : (
                      <div className="input-field" style={{ border: 'none', background: 'var(--bg-darker)' }}>+91 {getSData('phone')}</div>
                    )}
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', gridColumn: isMobile ? 'span 1' : '1 / -1' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}><label style={{ color: 'var(--primary-red)', fontSize: '0.75rem' }}>PRIMARY HOBBY</label>{isEditing ? <input name="hobby" className="input-field" value={profileData.hobby} onChange={handleChange} /> : <div className="input-field" style={{ border: 'none', background: 'var(--bg-darker)' }}>{getSData('hobby')}</div>}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}><label style={{ color: 'var(--primary-red)', fontSize: '0.75rem' }}>SOCIAL MAINLINE</label>{isEditing ? <input name="socialUrl" className="input-field" value={profileData.socialUrl} onChange={handleChange} /> : <div className="input-field" style={{ border: 'none', background: 'var(--bg-darker)' }}>{getSData('socialUrl')}</div>}</div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ color: 'var(--primary-red)', fontSize: '0.75rem' }}>BIOGRAPHICAL SYNTHESIS</label>
                    {isEditing ? <textarea name="bio" className="input-field" rows="4" value={profileData.bio} onChange={handleChange} /> : <div className="input-field" style={{ minHeight: '100px', border: 'none', background: 'var(--bg-darker)', color: 'var(--text-muted)' }}>{getSData('bio')}</div>}
                  </div>
                </div>
             </div>
          </div>
        )}
      </div>

      {/* High-Fidelity Tactical Cropper Modal */}
      {showCropper && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(5,5,5,0.92)', zIndex: 3000, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
          <div className="glass-panel" style={{ 
            width: '100%', 
            maxWidth: '500px', 
            background: 'var(--bg-darker)', 
            overflow: 'hidden', 
            display: 'flex', 
            flexDirection: 'column',
            border: '2px solid var(--primary-red)',
            boxShadow: 'var(--primary-red-glow)'
          }}>
            {/* Immersive Cropper Stage */}
            <div style={{ position: 'relative', width: '100%', height: '350px', background: '#000' }}>
              <Cropper
                image={imageToCrop}
                crop={crop}
                zoom={zoom}
                rotation={rotation}
                aspect={1}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onRotationChange={setRotation}
                onCropComplete={onCropComplete}
              />
            </div>

            {/* Tactical Control Suite - Attached Below */}
            <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <ZoomIn size={16} color="var(--primary-red)" />
                    <input type="range" min={1} max={3} step={0.1} value={zoom} onChange={(e) => setZoom(e.target.value)} style={{ flex: 1, accentColor: 'var(--primary-red)' }} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <RotateCcw size={16} color="var(--primary-red)" />
                    <input type="range" min={0} max={360} value={rotation} onChange={(e) => setRotation(e.target.value)} style={{ flex: 1, accentColor: 'var(--primary-red)' }} />
                  </div>
               </div>
               
               <div style={{ display: 'flex', gap: '12px' }}>
                  <button onClick={() => setShowCropper(false)} className="btn-secondary" style={{ flex: 1, fontSize: '0.85rem' }}><X size={16} /> Abort</button>
                  <button onClick={applyCrop} className="btn-primary" style={{ flex: 2, fontSize: '0.85rem' }}><Check size={16} /> Apply Identity Signature</button>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* Profile Image Popup - Immersive Visualization */}
      {showPreview && (
        <div 
          onClick={() => setShowPreview(false)}
          className="animate-fade-in"
          style={{ 
            position: 'fixed', 
            top: 0, left: 0, width: '100vw', height: '100vh', 
            background: 'rgba(0,0,0,0.85)', 
            zIndex: 9999, 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'flex-start',
            paddingTop: '50px',
            cursor: 'zoom-out',
            backdropFilter: 'blur(10px)'
          }}
        >
          <div 
            onClick={e => e.stopPropagation()}
            className="glass-panel"
            style={{ 
              position: 'relative',
              width: isMobile ? '90%' : '450px',
              border: '2px solid var(--primary-red)',
              borderRadius: '24px',
              overflow: 'hidden',
              boxShadow: 'var(--primary-red-glow)',
              animation: 'slideDownElastic 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)'
            }}
          >
            <img 
              src={getSData('profileImage')} 
              alt="Profile Full View" 
              style={{ width: '100%', display: 'block', maxHeight: '80vh', objectFit: 'contain', background: '#000' }} 
            />
            <button 
              onClick={() => setShowPreview(false)}
              style={{ 
                position: 'absolute', top: '15px', right: '15px', 
                background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: '50%', 
                width: '32px', height: '32px', color: '#fff', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}
            >
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      {/* Operative Referral Network Modal */}
      {showNetwork && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(5,5,5,0.92)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px', backdropFilter: 'blur(10px)' }}>
          <div className="glass-panel animate-scale-in" style={{ width: '100%', maxWidth: '500px', background: 'var(--bg-darker)', display: 'flex', flexDirection: 'column', border: '1px solid gold' }}>
             <div style={{ padding: '20px', borderBottom: '1px solid rgba(212,175,55,0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ color: 'gold', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}><Users size={20} /> REFERRAL NETWORK ({network.length})</h3>
                <X size={20} color="var(--text-muted)" style={{ cursor: 'pointer' }} onClick={() => setShowNetwork(false)} />
             </div>
             <div style={{ padding: '20px', minHeight: '150px', maxHeight: '400px', overflowY: 'auto' }}>
                {network.length === 0 ? (
                  <p style={{ color: 'var(--text-muted)', textAlign: 'center', marginTop: '40px' }}>No operatives found under this signature.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                     {network.map((u, i) => (
                        <div key={i} style={{ padding: '15px', background: 'rgba(212,175,55,0.05)', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid rgba(212,175,55,0.2)' }}>
                           <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                              <span style={{ color: '#fff', fontWeight: 'bold' }}>{u.fullName || 'Anonymous'}</span>
                              <span style={{ color: 'var(--primary-red)', fontSize: '0.8rem' }}>@{u.username || 'UNRESOLVED'}</span>
                           </div>
                           <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                              <span style={{ color: 'gold', fontSize: '0.8rem', fontWeight: 800 }}>+50 🪙</span>
                              <span style={{ color: 'var(--text-muted)', fontSize: '0.65rem' }}>AWARDED</span>
                           </div>
                        </div>
                     ))}
                  </div>
                )}
             </div>
             <div style={{ padding: '15px', borderTop: '1px solid rgba(212,175,55,0.3)', background: 'rgba(212,175,55,0.05)', textAlign: 'center', fontSize: '1rem', color: 'gold', fontWeight: 800 }}>
                TOTAL REWARDS COLLECTED: {network.length * 50} 🪙
             </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideDownElastic {
          from { transform: translateY(-100%) scale(0.8); opacity: 0; }
          to { transform: translateY(0) scale(1); opacity: 1; }
        }
        .animate-fade-in { animation: fadeIn 0.3s ease-out; }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
};

export default Account;
