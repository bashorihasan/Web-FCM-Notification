require('dotenv').config();

const express = require('express');
const admin = require('firebase-admin');
const path = require('path');

// Parse port from command line args or env
const portIndex = process.argv.indexOf('--port');
const port = portIndex !== -1 && process.argv[portIndex + 1] ? parseInt(process.argv[portIndex + 1]) : (process.env.PORT || 3000);

// Initialize Firebase Admin SDK
const serviceAccountPath = process.env.SERVICE_ACCOUNT_PATH || '../tatadesa-com-firebase-adminsdk-fbsvc-a5b1e3db1a.json';
const serviceAccount = require(serviceAccountPath);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Serve static files (for simplicity, inline HTML)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Endpoint to serve config for web-test
app.get('/config', (req, res) => {
  const firebaseConfig = process.env.FIREBASE_CONFIG
  res.json({
    vapidKey: process.env.VAPID_KEY,
    firebaseConfig: firebaseConfig
  });
});

// Handle send message
app.post('/send', async (req, res) => {
  const { token, title, body } = req.body;

  // Validate inputs
  if (!token || !token.trim()) {
    return res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>FCM Admin Panel</title>
      </head>
      <body>
          <h1>Send FCM Message</h1>
          <p style="color: red;">Error: FCM Token is required.</p>
          <a href="/">Try Again</a>
      </body>
      </html>
    `);
  }

  if (!title || !title.trim()) {
    return res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>FCM Admin Panel</title>
      </head>
      <body>
          <h1>Send FCM Message</h1>
          <p style="color: red;">Error: Title is required.</p>
          <a href="/">Try Again</a>
      </body>
      </html>
    `);
  }

  if (!body || !body.trim()) {
    return res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>FCM Admin Panel</title>
      </head>
      <body>
          <h1>Send FCM Message</h1>
          <p style="color: red;">Error: Body is required.</p>
          <a href="/">Try Again</a>
      </body>
      </html>
    `);
  }

  const message = {
    token: token.trim(),
    notification: {
      title: title.trim(),
      body: body.trim(),
    },
  };

  try {
    const response = await admin.messaging().send(message);
    res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>FCM Admin Panel</title>
      </head>
      <body>
          <h1>Send FCM Message</h1>
          <p style="color: green;">Message sent successfully! Response: ${response}</p>
          <a href="/">Send Another Message</a>
      </body>
      </html>
    `);
  } catch (error) {
    res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>FCM Admin Panel</title>
      </head>
      <body>
          <h1>Send FCM Message</h1>
          <p style="color: red;">Error sending message: ${error.message}</p>
          <a href="/">Try Again</a>
      </body>
      </html>
    `);
  }
});

app.listen(port, () => {
  console.log(`Admin app listening at http://localhost:${port}`);
});