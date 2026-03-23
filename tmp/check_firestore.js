
import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import fs from "fs";

// Load firebase config from src/firebase.js
const firebaseContent = fs.readFileSync("c:/Users/krish/OneDrive/Desktop/nasc/nascent-ride/nascent-ride/src/firebase.js", "utf8");
const configMatch = firebaseContent.match(/const firebaseConfig = ({[\s\S]+?});/);

if (!configMatch) {
    console.error("Could not find firebaseConfig in firebase.js");
    process.exit(1);
}

const firebaseConfig = eval(`(${configMatch[1]})`);

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function checkFeedbacks() {
    const querySnapshot = await getDocs(collection(db, "feedbacks"));
    console.log(`Total Feedbacks: ${querySnapshot.size}`);
    querySnapshot.forEach((doc) => {
        console.log(`${doc.id} => `, doc.data());
    });
}

checkFeedbacks().catch(console.error);
