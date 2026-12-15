/* main.js - shared by all pages. Each feature waits for an EVENT (click, scroll). */
document.addEventListener("DOMContentLoaded", function () {
  // Highlight the current page in the menu
  var page = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(function (a) {
    if (a.getAttribute("href") === page) a.classList.add("active");
  });

  // CLICK: open/close the mobile menu
  var toggle = document.querySelector(".nav-toggle"), menu = document.querySelector(".nav-links");
  toggle.addEventListener("click", function () {
    toggle.setAttribute("aria-expanded", menu.classList.toggle("open"));
  });

  // CLICK: light/dark theme, remembered with localStorage
  var themeBtn = document.getElementById("theme-toggle"), root = document.documentElement;
  function icon() { themeBtn.innerHTML = root.getAttribute("data-theme") === "dark" ? "&#9728;" : "&#9790;"; }
  themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    icon();
  });
  icon();

  // SCROLL: show the back-to-top button after scrolling down; CLICK: go back up
  var top = document.getElementById("back-to-top");
  window.addEventListener("scroll", function () { top.hidden = window.scrollY < 300; });
  top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  // Footer year
  document.getElementById("year").textContent = new Date().getFullYear();
});
