// firebaseConfig.js
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDYyBa8prScOxavkcX80O1Nz4bfJNw4g7s", // your real API key
  authDomain: "user-profile-d0427.firebaseapp.com",
  projectId: "user-profile-d0427",
  storageBucket: "user-profile-d0427.appspot.com", // fixed
  messagingSenderId: "159021630284",
  appId: "1:159021630284:web:0e0e0772958fea2526c5e9",
  // measurementId is optional and not needed in Expo
};


const app = initializeApp(firebaseConfig);

export default app;
