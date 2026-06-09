// ⚠️ FIREBASE CONFIGURATION
// আপনার Firebase project এর config এখানে বসান
// Firebase Console > Project Settings > General > Your Apps > Firebase SDK snippet

const firebaseConfig = {
  apiKey: "AIzaSyDI88nm2y_QYefeDR35zZTwaxGUPb76PPI",
  authDomain: "betzone-3cef5.firebaseapp.com",
  databaseURL: "https://betzone-3cef5-default-rtdb.firebaseio.com",
  projectId: "betzone-3cef5",
  storageBucket: "betzone-3cef5.firebasestorage.app",
  messagingSenderId: "85187926442",
  appId: "1:85187926442:web:a97264079cf358709173d3",
  measurementId: "G-4J0GHCJ9M5"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
const db = firebase.firestore();

// Google Auth Provider
const googleProvider = new firebase.auth.GoogleAuthProvider();

// Demo mode (Firebase ছাড়া টেস্ট করার জন্য)
const DEMO_MODE = false; // Firebase config দিলে false করুন
