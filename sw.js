/**
 * ============================================================================
 * Service Worker — بوابة مدرسة الساحل للتعليم الخاص (AL SAHA SCHOOL PORTAL)
 * ============================================================================
 * - يفعّل ميزة التثبيت كتطبيق (PWA) على الهواتف والحواسيب عبر GitHub Pages.
 * - يحفظ ملفات غلاف البوابة الثابتة فقط (Network-First مع بديل محلي).
 * - لا يعترض ولا يخزّن طلبات منظومات Google Apps Script نهائياً للحفاظ
 *   على الجلسات وبيانات المنظومات الأصلية دون أي تأثير.
 * ============================================================================
 */

const CACHE_NAME = 'alsaha-portal-shell-v5';
const SHELL_ASSETS = [
  './',
  './index.html',
  './style.css',
  './apps-config.js',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(SHELL_ASSETS))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // عدم اعتراض أي طلبات خارجية (مثل Google Apps Script أو Google Accounts أو الشعارات)
  if (url.origin !== self.location.origin) {
    return;
  }

  // استراتيجية Network-First لملفات غلاف البوابة لضمان وصول التحديثات فوراً
  event.respondWith(
    fetch(req)
      .then((networkRes) => {
        if (networkRes && networkRes.status === 200 && networkRes.type === 'basic') {
          const copy = networkRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy)).catch(() => {});
        }
        return networkRes;
      })
      .catch(() => caches.match(req).then((cached) => cached || caches.match('./index.html')))
  );
});
