/* خطة — data layer.
   Reads come from the shared Node API when it answers, and fall back to the
   bundled seed so the site is never empty. Writes go to the API; if it is
   unreachable the request is kept on the device and retried, and the visitor
   is told the truth instead of being shown a fake success. */
window.KHUTA_API = (function () {
  'use strict';

  const CFG = window.KHUTA_CONFIG || {};
  const BASE = String(CFG.API_BASE || '').replace(/\/+$/, '');
  const TIMEOUT = Number(CFG.TIMEOUT_MS || 7000);
  const QUEUE_KEY = 'khuta.queue.v1';

  function endpoint(path) { return BASE + path; }

  async function request(path, options, timeout) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), timeout || TIMEOUT);
    try {
      const res = await fetch(endpoint(path), Object.assign({
        headers: { 'Accept': 'application/json' },
        signal: ctrl.signal
      }, options || {}));
      const text = await res.text();
      let body = null;
      try { body = text ? JSON.parse(text) : null; } catch (e) { body = null; }
      if (!res.ok) {
        const err = new Error((body && (body.message || body.error)) || ('HTTP ' + res.status));
        err.status = res.status;
        err.body = body;
        throw err;
      }
      return body;
    } finally {
      clearTimeout(timer);
    }
  }

  function isOffline(err) {
    if (!err) return true;
    if (err.name === 'AbortError') return true;
    if (err instanceof TypeError) return true;
    return !err.status || err.status >= 500;
  }

  async function getServices() {
    if (!BASE) return null;
    try {
      const body = await request('/services', { method: 'GET' }, 4500);
      return body && Array.isArray(body.services) && body.services.length ? body.services : null;
    } catch (e) { return null; }
  }

  async function getWork() {
    if (!BASE) return null;
    try {
      const body = await request('/work', { method: 'GET' }, 4500);
      return body && Array.isArray(body.work) && body.work.length ? body.work : null;
    } catch (e) { return null; }
  }

  /* ---- local queue for contact requests ---- */
  function readQueue() {
    try { return JSON.parse(localStorage.getItem(QUEUE_KEY) || '[]'); } catch (e) { return []; }
  }
  function writeQueue(items) {
    try { localStorage.setItem(QUEUE_KEY, JSON.stringify(items.slice(-20))); } catch (e) {}
  }
  function pushQueue(payload) {
    const items = readQueue();
    items.push({ payload: payload, at: new Date().toISOString() });
    writeQueue(items);
  }

  async function sendContact(payload) {
    const body = await request('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    }, 9000);
    return body;
  }

  async function submitContact(payload) {
    if (!BASE) {
      pushQueue(payload);
      return { queued: true };
    }
    try {
      const body = await sendContact(payload);
      return { queued: false, data: body };
    } catch (err) {
      if (isOffline(err)) {
        pushQueue(payload);
        return { queued: true };
      }
      throw err;
    }
  }

  async function flushQueue() {
    if (!BASE) return 0;
    const items = readQueue();
    if (!items.length) return 0;
    const left = [];
    let sent = 0;
    for (const item of items) {
      try {
        await sendContact(item.payload);
        sent += 1;
      } catch (err) {
        if (isOffline(err)) { left.push(item); }
        /* a 4xx means the stored payload is invalid; drop it rather than retry forever */
      }
    }
    writeQueue(left);
    return sent;
  }

  return {
    configured: Boolean(BASE),
    base: BASE,
    getServices: getServices,
    getWork: getWork,
    submitContact: submitContact,
    flushQueue: flushQueue,
    queuedCount: function () { return readQueue().length; }
  };
})();
