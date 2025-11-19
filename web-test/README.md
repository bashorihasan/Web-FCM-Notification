# Firebase Cloud Messaging Web Test

Aplikasi web sederhana untuk menguji Firebase Cloud Messaging (FCM) di web.

## Setup

1. Install dependencies:
   ```
   pnpm install
   ```

2. Jalankan server:
   ```
   pnpm start
   ```

3. Jalankan juga admin app di port 5174 untuk load config.

4. Buka browser ke `http://localhost:5173`

## Penggunaan

1. Klik "Request Notification Permission" untuk mengizinkan notifikasi.
2. Klik "Get FCM Token" untuk mendapatkan token FCM.
3. Salin token tersebut dan gunakan di admin app untuk mengirim test message.
4. Pesan akan muncul di halaman jika aplikasi sedang aktif, atau sebagai notifikasi browser jika di background.

## Catatan

- Pastikan browser mendukung Service Worker dan Notifications.
- VAPID key di-load dari admin app via `/config` endpoint.
- Untuk production, gunakan HTTPS.