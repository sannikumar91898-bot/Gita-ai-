// public/firebase-messaging-sw.js
// Web push (Phase 2) — FCM ka background service worker.
// ⚠️ SANNI ko apna Firebase WEB config yahan bharna hai (public keys hain,
// secret nahi — website ke source me dikhna safe hai). Firebase console →
// Project Settings → Your apps → Web app → firebaseConfig copy karein.
// VAPID key alag se Vercel env NEXT_PUBLIC_FIREBASE_VAPID_KEY me jaati hai.
importScripts("https://www.gstatic.com/firebasejs/10.11.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.11.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "PASTE_NEXT_PUBLIC_FIREBASE_API_KEY",
  authDomain: "PASTE_NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
  projectId: "PASTE_NEXT_PUBLIC_FIREBASE_PROJECT_ID",
  storageBucket: "PASTE_NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
  messagingSenderId: "PASTE_NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
  appId: "PASTE_NEXT_PUBLIC_FIREBASE_APP_ID",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = payload.notification?.title || "GitaTalk";
  const options = {
    body: payload.notification?.body || "",
    icon: "/icon-192.png",
    badge: "/icon-192.png",
    data: { url: payload.data?.url || "/daily" },
  };
  self.registration.showNotification(title, options);
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = event.notification.data?.url || "/daily";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ("focus" in client) return client.focus();
      }
      return self.clients.openWindow(url);
    })
  );
});
