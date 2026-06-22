import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from "firebase/auth";

// values copied from google-services.json
//   project_info and client[0].client_info
const firebaseConfig = {
    apiKey: "AIzaSyA9u40qb8-Bx755UJtEjaOlsbwzLTnTIpc",
    authDomain: "stageradhi.firebaseapp.com",    // <projectId>.firebaseapp.com
    projectId: "stageradhi",
    storageBucket: "stageradhi.firebasestorage.app",
    messagingSenderId: "658036278421",
    appId: "1:658036278421:android:ea80a1bd03e0e0e5ed479c", // mobilesdk_app_id
};

// if you use analytics you could also export app and pass it here
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
