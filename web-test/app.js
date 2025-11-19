// Check if browser supports required APIs
if (!('serviceWorker' in navigator) || !('Notification' in window) || !('PushManager' in window)) {
    document.getElementById('browserSupportMessage').style.display = 'block';
    // Disable buttons
    document.getElementById('requestPermission').disabled = true;
    document.getElementById('getToken').disabled = true;
}

// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getMessaging, getToken, onMessage } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging.js";

// Config - fetched from admin app
let firebaseConfig;
let vapidKey;
async function loadConfig() {
  try {
    const response = await fetch('http://localhost:5174/config');
    const config = await response.json();
    firebaseConfig = config.firebaseConfig;
    vapidKey = config.vapidKey;
    console.log('Config loaded');
  } catch (error) {
    console.error('Failed to load config:', error);
  }
}

// Load config before initializing Firebase
loadConfig().then(() => {
  // Now initialize Firebase after config is loaded
  initializeFirebase();
});

function initializeFirebase() {
  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

  // Initialize Firebase Cloud Messaging and get a reference to the service
  const messaging = getMessaging(app);

  // Register service worker
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.getRegistrations().then(registrations => {
      const existing = registrations.find(reg => reg.scope.includes('/firebase-messaging-sw.js'));
      if (!existing) {
        navigator.serviceWorker.register('/firebase-messaging-sw.js')
          .then((registration) => {
            console.log('Service Worker registered with scope:', registration.scope);
          })
          .catch((error) => {
            console.log('Service Worker registration failed:', error);
          });
      } else {
        console.log('Service Worker already registered');
      }
    });
  }

  document.getElementById('requestPermission').addEventListener('click', async () => {
    try {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        console.log('Notification permission granted.');
      } else {
        console.log('Notification permission denied.');
      }
    } catch (error) {
      console.error('Error requesting permission:', error);
    }
  });

  document.getElementById('getToken').addEventListener('click', async () => {
    try {
      const currentToken = await getToken(messaging, { vapidKey: vapidKey });
      if (currentToken) {
        console.log('Registration token available:', currentToken);
        document.getElementById('tokenDisplay').textContent = `FCM Token: ${currentToken}`;
        document.getElementById('copyToken').style.display = 'inline';
      } else {
        console.log('No registration token available. Request permission to generate one.');
      }
    } catch (error) {
      console.error('An error occurred while retrieving token:', error);
    }
  });

  document.getElementById('copyToken').addEventListener('click', () => {
    const tokenText = document.getElementById('tokenDisplay').textContent.replace('FCM Token: ', '');
    navigator.clipboard.writeText(tokenText).then(() => {
      alert('Token copied to clipboard!');
    }).catch(err => {
      console.error('Failed to copy: ', err);
    });
  });

  // Handle incoming messages when the app is in the foreground
  onMessage(messaging, (payload) => {
    console.log('Message received. ', payload);
    const messagesDiv = document.getElementById('messages');
    const messageElement = document.createElement('div');
    messageElement.innerHTML = `<h3>${payload.notification.title}</h3><p>${payload.notification.body}</p>`;
    messagesDiv.appendChild(messageElement);
    // Add alert for notification
    alert(`New message: ${payload.notification.title} - ${payload.notification.body}`);
  });
}