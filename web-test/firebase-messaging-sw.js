// Import the functions you need from the SDKs you need
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDchyMX8zFB-ZC080sLEU-7aOJWailMjLg",
  authDomain: "tatadesa-com.firebaseapp.com",
  projectId: "tatadesa-com",
  storageBucket: "tatadesa-com.firebasestorage.app",
  messagingSenderId: "227147553883",
  appId: "1:227147553883:web:98596e2313d75b39ab337e",
  measurementId: "G-9118M3J3MB"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Initialize Firebase Cloud Messaging and get a reference to the service
const messaging = firebase.messaging();

// Handle background messages
messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw.js] Received background message ', payload);
  // Customize notification here
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: '/firebase-logo.png' // Optional: add an icon
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});