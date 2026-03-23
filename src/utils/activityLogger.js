import { auth, db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export const logActivity = async (type, description) => {
  const saved = localStorage.getItem('ulata_activity');
  const activities = saved ? JSON.parse(saved) : [];
  
  const newActivity = {
    id: Date.now(),
    type,
    description,
    timestamp: new Date().toISOString()
  };
  
  // 1. Maintain Local Cache (Last 20)
  const updatedActivities = [newActivity, ...activities].slice(0, 20);
  localStorage.setItem('ulata_activity', JSON.stringify(updatedActivities));
  
  // Dispatch local event for UI updates
  window.dispatchEvent(new Event('activityUpdated'));

  // 2. Synchronize with Cloud Mainframe (Only if logged in)
  if (auth.currentUser) {
    try {
      await addDoc(collection(db, 'users', auth.currentUser.uid, 'activities'), {
        type,
        description,
        timestamp: serverTimestamp()
      });
    } catch (err) {
      console.warn("Cloud Activity Log Failure (Check Rules):", err);
    }
  }
};
