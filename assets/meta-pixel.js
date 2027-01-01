(function () {
  "use strict";

  var PIXEL_ID = "1682353982731322";
  var CONSENT_KEY = "ansiedade_por_paz_cookie_consent";
  var CHECKOUT_SELECTOR = 'a[href*="pay.cakto.com.br/xixr3bu_1567024"]';
  var pixelLoaded = false;
  var banner = null;

  function getConsent() {
    try {
      return window.localStorage.getItem(CONSENT_KEY);
    } catch (error) {
      return null;
    }
  }

  function setConsent(value) {
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
    } catch (error) {}
  }

  function loadPixel() {
    if (pixelLoaded) {
      return;
    }
    pixelLoaded = true;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = true;
      n.version = "2.0";
      n.queue = [];
      t = b.createElement(e);
      t.async = true;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("consent", "grant");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
    window.fbq("track", "ViewContent", {
      content_name: "Ansiedade por Paz",
      content_type: "product",
      value: 27.00,
      currency: "BRL"
    });
  }

  function injectStyles() {
    if (document.getElementById("app-cookie-styles")) {
      return;
    }
    var style = document.createElement("style");
    style.id = "app-cookie-styles";
    style.textContent =
      ".app-cookie-banner{position:fixed;left:10px;right:10px;bottom:84px;z-index:1000;max-width:620px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:7px 10px;background:rgba(255,253,247,.97);color:#1b2e4a;border:1px solid #d9bd85;border-radius:10px;box-shadow:0 4px 16px rgba(10,18,32,.22);padding:8px 10px;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:12px;line-height:1.35;text-align:left}" +
      ".app-cookie-banner p{margin:0;flex:1 1 220px}" +
      ".app-cookie-actions{display:flex;gap:8px;flex:0 0 auto}" +
      ".app-cookie-actions button{appearance:none;border-radius:999px;padding:6px 14px;min-width:76px;text-align:center;font:inherit;font-weight:600;cursor:pointer}" +
      ".app-cookie-accept{background:#1b2e4a;color:#fff;border:1px solid #1b2e4a}" +
      ".app-cookie-reject{background:transparent;color:#1b2e4a;border:1px solid #1b2e4a}" +
      ".app-cookie-actions button:focus-visible{outline:3px solid #d9bd85;outline-offset:2px}" +
      "@media (max-width:640px){.app-cookie-banner{left:8px;right:8px;bottom:82px;padding:7px 8px;font-size:11.5px;gap:6px 8px}.app-cookie-banner p{flex-basis:170px}.app-cookie-actions button{padding:5px 10px;min-width:68px}}";
    document.head.appendChild(style);
  }

  function closeBanner() {
    if (banner && banner.parentNode) {
      banner.parentNode.removeChild(banner);
    }
    banner = null;
  }

  function showBanner() {
    injectStyles();
    closeBanner();
    banner = document.createElement("div");
    banner.className = "app-cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", "Cookies");
    banner.setAttribute("aria-live", "polite");
    banner.innerHTML =
      "<p>Cookies de medição (Pixel da Meta) para visitas e anúncios. Aceitar ou recusar?</p>" +
      '<div class="app-cookie-actions">' +
      '<button type="button" class="app-cookie-reject">Recusar</button>' +
      '<button type="button" class="app-cookie-accept">Aceitar</button>' +
      "</div>";
    banner.querySelector(".app-cookie-accept").addEventListener("click", function () {
      setConsent("accepted");
      closeBanner();
      loadPixel();
    });
    banner.querySelector(".app-cookie-reject").addEventListener("click", function () {
      setConsent("denied");
      closeBanner();
      if (pixelLoaded && typeof window.fbq === "function") {
        window.fbq("consent", "revoke");
      }
    });
    document.body.appendChild(banner);
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    var link = target && target.closest ? target.closest(CHECKOUT_SELECTOR) : null;
    if (!link || getConsent() !== "accepted") {
      return;
    }
    loadPixel();
    window.fbq("track", "InitiateCheckout", {
      content_name: "Ansiedade por Paz",
      content_type: "product",
      value: 27.00,
      currency: "BRL",
      num_items: 1
    });
  });

  var settingsButton = document.querySelector("[data-cookie-settings]");
  if (settingsButton) {
    settingsButton.addEventListener("click", showBanner);
  }

  if (getConsent() === "accepted") {
    loadPixel();
  } else if (getConsent() !== "denied") {
    showBanner();
  }
})();
