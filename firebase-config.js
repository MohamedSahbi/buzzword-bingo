// Firebase web app configuration for the buzzword-bingo-6eb48 project.
// This file is safe to serve to browsers. Access is protected by Authentication
// and Realtime Database rules—not by hiding this configuration.
export const firebaseConfig = {
  apiKey: "AIzaSyDr3494D1BC_uKEdMEKTB56jFvvZgjTgEE",
  authDomain: "buzzword-bingo-6eb48.firebaseapp.com",
  databaseURL: "https://buzzword-bingo-6eb48-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "buzzword-bingo-6eb48",
  storageBucket: "buzzword-bingo-6eb48.firebasestorage.app",
  messagingSenderId: "175931514661",
  appId: "1:175931514661:web:7dc5227767d187c08f04cc",
  // Optional: reCAPTCHA v3 site key for Firebase App Check (public by design). Leave empty to keep App Check off.
  appCheckSiteKey: ''
};

// Web Push certificate (public key) from Firebase console → Project settings → Cloud Messaging → Web configuration.
// Public by design; reminders stay hidden until it is set.
export const vapidKey = 'BPueS7_eTX9BeV3OE_pKO7SGvwpyWWdR3exsYNZHJ_D8BTq-KUlci3R2aNnSX5rJqkuKtPk2HyOVyunuTeuYT7c';
