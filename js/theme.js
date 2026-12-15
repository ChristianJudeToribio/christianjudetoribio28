/* theme.js - runs in <head> so the saved theme is applied before the page paints. */
(function () {
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  document.documentElement.setAttribute("data-theme", saved || "dark");
})();
