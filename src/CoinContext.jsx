import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { auth, db } from './firebase';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp, collection, addDoc, query, where, orderBy, limit, getDocs } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';

const CoinContext = createContext();

export const useCoin = () => useContext(CoinContext);

export const CoinProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [coins, setCoins] = useState(0);
  const [activeSeconds, setActiveSeconds] = useState(0);
  const [lastRewardTime, setLastRewardTime] = useState(null);
  const [isEligible, setIsEligible] = useState(false);
  const [loading, setLoading] = useState(true);

  const REQUIRED_SECONDS = 15 * 60; // 15 mins
  const REWARD_AMOUNT = 10;
  
  const timerRef = useRef(null);
  const lastActivityRef = useRef(Date.now());

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (userAuth) => {
      setUser(userAuth);
      if (userAuth) {
        try {
          const docRef = doc(db, 'users', userAuth.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            
            // Welcome Bonus Initialization if older un-synced profile
            let currentBalance = data.coinBalance;
            if (currentBalance === undefined) {
              currentBalance = 15;
              try { updateDoc(docRef, { coinBalance: 15 }); } catch (e) {}
            }
            setCoins(currentBalance);
            
            const lastTime = data.lastRewardTime ? data.lastRewardTime.toDate() : null;
            setLastRewardTime(lastTime);
            // Restore active time if previously ongoing, prioritizing the highest saved value
            const savedSec = localStorage.getItem(`ulata_coin_sec_${userAuth.uid}`);
            const localSec = savedSec ? parseInt(savedSec, 10) : 0;
            const dbSec = data.activeSeconds || 0;
            const bestSec = Math.max(localSec, dbSec);
            
            setActiveSeconds(bestSec);
            checkEligibility(lastTime, userAuth.uid);
          } else {
            // Initiate wallet with sign-up bonus
            await setDoc(docRef, { coinBalance: 15, lastRewardTime: null, activeSeconds: 0 }, { merge: true });
            setCoins(15);
            setIsEligible(true);
          }
        } catch (e) {
          console.warn('Wallet data downlink failure:', e);
        }
      } else {
        setCoins(0);
        setActiveSeconds(0);
        setIsEligible(false);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const checkEligibility = (lastTime, uid) => {
    if (!lastTime) {
      setIsEligible(true);
      return;
    }
    const now = new Date();
    const diffHours = Math.abs(now - lastTime) / 36e5;
    if (diffHours >= 24) {
      setIsEligible(true);
      setActiveSeconds(0); // reset timer
      if (uid) {
        localStorage.removeItem(`ulata_coin_sec_${uid}`);
        try { updateDoc(doc(db, 'users', uid), { activeSeconds: 0 }); } catch (e) {}
      }
    } else {
      setIsEligible(false);
    }
  };

  // Activity Tracker
  useEffect(() => {
    if (!user || !isEligible) return;

    // Reset ref to avoid initial jump
    lastActivityRef.current = Date.now();

    const tick = () => {
      if (document.visibilityState === 'visible') {
        const now = Date.now();
        // If last tick was too long ago (e.g. system suspended), don't count it
        if (now - lastActivityRef.current <= 3000) {
           setActiveSeconds(prev => {
             const next = prev + 1;
             const finalNext = next > REQUIRED_SECONDS ? REQUIRED_SECONDS : next;
             localStorage.setItem(`ulata_coin_sec_${user.uid}`, finalNext);
             return finalNext;
           });
        }
        lastActivityRef.current = now;
      } else {
        lastActivityRef.current = Date.now();
      }
    };

    timerRef.current = setInterval(tick, 1000);

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        lastActivityRef.current = Date.now();
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      clearInterval(timerRef.current);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [user, isEligible]);

  // Master Cloud Syncer
  useEffect(() => {
    if (!user || !isEligible || activeSeconds === 0) return;
    
    // Periodically upload the exact progress to Firestore to handle aggressive signouts/reloads
    if (activeSeconds % 30 === 0 || activeSeconds === REQUIRED_SECONDS) {
       updateDoc(doc(db, 'users', user.uid), { activeSeconds: activeSeconds }).catch(() => {});
    }
  }, [activeSeconds, user, isEligible]);

  const claimReward = async () => {
    if (!user || !isEligible || activeSeconds < REQUIRED_SECONDS) return;
    try {
       const userRef = doc(db, 'users', user.uid);
       const docSnap = await getDoc(userRef);
       let currentCoins = 0;
       if (docSnap.exists() && docSnap.data().coinBalance) {
           currentCoins = docSnap.data().coinBalance;
       }

       await updateDoc(userRef, {
         coinBalance: currentCoins + REWARD_AMOUNT,
         lastRewardTime: serverTimestamp(),
         activeSeconds: 0
       });
       
       setCoins(currentCoins + REWARD_AMOUNT);
       setLastRewardTime(new Date());
       setIsEligible(false);
       setActiveSeconds(0);
       localStorage.removeItem(`ulata_coin_sec_${user.uid}`);
       
       // UI feedback
       window.dispatchEvent(new CustomEvent('ulata_notify', { detail: `SUCCESS: Extracted ${REWARD_AMOUNT} ULATA Coins!` }));
    } catch(err) {
       console.error("Failed to claim coins", err);
       window.dispatchEvent(new CustomEvent('ulata_notify', { detail: `WARNING: Secure transaction failed.` }));
    }
  };

  const withdrawCoins = async (amount, upiId, fullName) => {
    if (!user || amount < 100 || amount > coins) return { success: false, msg: 'Invalid transaction: Minimum 100 coins required.' };
    if (amount > 1000) return { success: false, msg: 'Invalid transaction: Maximum 1000 coins allowed per withdrawal.' };

    try {
      // Daily Limit Validation Protocol
      const q = query(
        collection(db, 'withdrawals'),
        where('userId', '==', user.uid),
        orderBy('timestamp', 'desc'),
        limit(1)
      );
      
      const snap = await getDocs(q);
      if (!snap.empty) {
         const lastW = snap.docs[0].data();
         if (lastW.timestamp) {
            const lastDate = lastW.timestamp.toDate();
            const today = new Date();
            if (lastDate.toDateString() === today.toDateString()) {
               return { success: false, msg: 'Operation Denied: Only 1 withdrawal transaction is allowed per day.' };
            }
         }
      }

      const userRef = doc(db, 'users', user.uid);
      await updateDoc(userRef, { coinBalance: coins - amount });
      
      setCoins(prev => prev - amount);
      
      await addDoc(collection(db, 'withdrawals'), {
         userId: user.uid,
         name: fullName,
         upiId: upiId,
         amount: amount,
         status: 'pending',
         timestamp: serverTimestamp()
      });
      
      window.dispatchEvent(new CustomEvent('ulata_notify', { detail: `Withdrawal of ${amount} Coins initiated to ${upiId}.` }));
      return { success: true, msg: 'Withdrawal Request Submitted.' };
    } catch (err) {
      console.error("Withdrawal error", err);
      return { success: false, msg: 'Transaction failed.' };
    }
  };

  return (
    <CoinContext.Provider value={{
      coins,
      activeSeconds,
      isEligible,
      claimReward,
      withdrawCoins,
      REQUIRED_SECONDS,
      REWARD_AMOUNT,
      lastRewardTime,
      loading
    }}>
      {children}
    </CoinContext.Provider>
  );
};
