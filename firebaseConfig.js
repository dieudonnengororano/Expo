// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyDYyBa8prScOxavkcX80O1Nz4bfJNw4g7s",
  authDomain: "user-profile-d0427.firebaseapp.com",
  projectId: "user-profile-d0427",
  storageBucket: "user-profile-d0427.appspot.com",
  messagingSenderId: "159021630284",
  appId: "1:159021630284:web:0e0e0772958fea2526c5e9",
};

const app = initializeApp(firebaseConfig);

// Export auth and firestore so you can use them in your app
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
