(function () {
  // prevent double-loading
  if (window.ChatCraftLoaded) return;
  window.ChatCraftLoaded = true;

  // --- BASIC SETTINGS ---
  var ORIGIN = "https://app--chat-craft-d9ff3ce8.base44.app";
  var CHAT_URL = ORIGIN + "/Dashboard"; // You can change to "/chatbot" later for clean chat view

  // create container
  var container = document.createElement("div");
  container.id = "chatcraft-widget";
  container.style.position = "fixed";
  container.style.bottom = "20px";
  container.style.right = "20px";
  container.style.zIndex = "2147483647";
  container.style.fontFamily = "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial";

  // iframe (hidden by default)
  var iframe = document.createElement("iframe");
  iframe.src = CHAT_URL;
  iframe.title = "ChatCraft Chatbot";
  iframe.style.display = "none";
  iframe.style.border = "none";
  iframe.style.width = "360px";
  iframe.style.height = "560px";
  iframe.style.boxShadow = "0 12px 30px rgba(0,0,0,.25)";
  iframe.style.borderRadius = "16px";
  iframe.setAttribute("aria-hidden", "true");

  // mobile sizing
  function isMobile() {
    var w = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
    return w < 480;
  }
  if (isMobile()) {
    iframe.style.width = "90vw";
    iframe.style.height = "70vh";
    container.style.right = "10px";
    container.style.bottom = "10px";
  }

  // toggle button
  var btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "chatcraft-iframe");
  btn.style.width = "56px";
  btn.style.height = "56px";
  btn.style.borderRadius = "50%";
  btn.style.border = "none";
  btn.style.cursor = "pointer";
  btn.style.boxShadow = "0 8px 20px rgba(0,0,0,.2)";
  btn.style.background = "black";
  btn.style.color = "white";
  btn.style.fontSize = "22px";
  btn.style.lineHeight = "56px";
  btn.style.textAlign = "center";
  btn.style.marginTop = "12px";
  btn.title = "Chat with us";
  btn.innerHTML = "💬";

  // toggle logic
  btn.addEventListener("click", function () {
    var open = iframe.style.display !== "none";
    if (open) {
      iframe.style.display = "none";
      iframe.setAttribute("aria-hidden", "true");
      btn.setAttribute("aria-expanded", "false");
    } else {
      iframe.style.display = "block";
      iframe.setAttribute("aria-hidden", "false");
      btn.setAttribute("aria-expanded", "true");
    }
  });

  // mount
  container.appendChild(iframe);
  container.appendChild(btn);
  document.addEventListener("DOMContentLoaded", function () {
    document.body.appendChild(container);
  });
})();
