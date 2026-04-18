importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.7.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBKrW1R_tCnZOVhPiJXRT0IdfVk7cpLmiY",
  authDomain: "tawq-notification-test.firebaseapp.com",
  projectId: "tawq-notification-test",
  storageBucket: "tawq-notification-test.firebasestorage.app",
  messagingSenderId: "564094802484",
  appId: "1:564094802484:web:8f688d1b90db90bd848861",
});

const messaging = firebase.messaging();