
/*!
 * Devloop Analytics SDK
 * Version: 1.0.0
 */

(function () {
  "use strict";

  if (window.DevloopAnalytics) return;

  const script = document.currentScript;

  if (!script) {
    console.error("Devloop Analytics: Script element not found.");
    return;
  }

  const SITE_KEY = script.getAttribute("data-site-key");

  if (!SITE_KEY) {
    console.error("Devloop Analytics: Missing data-site-key.");
    return;
  }

  const COLLECTOR =
    "https://eivszgwwcxkucjkiuztw.supabase.co/functions/v1/analytics-collect";

  const STORAGE_VISITOR = "devloop_visitor_id";
  const STORAGE_SESSION = "devloop_session_id";

  function createId() {
    if (window.crypto && crypto.randomUUID) {
      return crypto.randomUUID();
    }

    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(
      /[xy]/g,
      function (char) {
        const random = Math.random() * 16 | 0;

        return (
          char === "x" ? random : (random & 3 | 8)
        ).toString(16);
      }
    );
  }

  function getStoredId(storage, key) {
    try {
      let value = storage.getItem(key);

      if (!value) {
        value = createId();
        storage.setItem(key, value);
      }

      return value;
    } catch (error) {
      return createId();
    }
  }

  const visitorId = getStoredId(
    window.localStorage,
    STORAGE_VISITOR
  );

  const sessionId = getStoredId(
    window.sessionStorage,
    STORAGE_SESSION
  );

  function detectBrowser() {
    const ua = navigator.userAgent;

    if (/Edg\//i.test(ua)) return "Edge";
    if (/OPR\//i.test(ua)) return "Opera";
    if (/Firefox\//i.test(ua)) return "Firefox";
    if (/Chrome\//i.test(ua) && !/Edg\//i.test(ua)) {
      return "Chrome";
    }
    if (/Safari\//i.test(ua) && !/Chrome\//i.test(ua)) {
      return "Safari";
    }

    return "Other";
  }

  function detectOS() {
    const ua = navigator.userAgent;

    if (/Windows/i.test(ua)) return "Windows";
    if (/Android/i.test(ua)) return "Android";
    if (/iPhone|iPad|iPod/i.test(ua)) return "iOS";
    if (/Mac OS/i.test(ua)) return "macOS";
    if (/Linux/i.test(ua)) return "Linux";

    return "Other";
  }

  function detectDevice() {
    const ua = navigator.userAgent;

    if (/iPad|Tablet/i.test(ua)) return "Tablet";

    if (
      /Android|iPhone|iPod|Mobile/i.test(ua)
    ) {
      return "Mobile";
    }

    return "Desktop";
  }

  function sendEvent(eventType) {
    const payload = {
      site_key: SITE_KEY,
      event_type: eventType,

      visitor_id: visitorId,
      session_id: sessionId,

      page_url: window.location.href,
      page_title: document.title,

      referrer: document.referrer || null,

      browser: detectBrowser(),
      operating_system: detectOS(),
      device_type: detectDevice(),

      sdk_version: "1.0.0"
    };

    fetch(COLLECTOR, {
      method: "POST",

      headers: {
        "Content-Type": "text/plain;charset=UTF-8"
      },

      body: JSON.stringify(payload),

      keepalive: true
    }).catch(function () {
      // Tracking failures must not affect the customer's website.
    });
  }

  window.DevloopAnalytics = {
    trackPageview: function () {
      sendEvent("pageview");
    },

    getVersion: function () {
      return "1.0.0";
    }
  };

  // Automatically record the initial pageview.
  sendEvent("pageview");

})();
