/* home.js - skill buttons and Hobbies/Highlights tabs (home.html only). */
var skills = {
  java: { title: "Java", level: 70, text: "Object-oriented programming: classes, objects and inheritance." },
  html: { title: "HTML", level: 85, text: "Semantic page structure, forms, tables and accessible markup." },
  css: { title: "CSS", level: 75, text: "Flexbox, grid, responsive layouts and transitions." },
  javascript: { title: "JavaScript", level: 65, text: "DOM manipulation and event listeners: clicks, input, submit and filters." },
  networking: { title: "Computer Networking", level: 70, text: "IP addressing, subnetting and LAN basics." }
};
document.addEventListener("DOMContentLoaded", function () {
  var buttons = document.querySelectorAll(".skill-btn"), detail = document.getElementById("skill-detail");
  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {            // CLICK: show a skill
      buttons.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      var s = skills[btn.dataset.skill];
      detail.innerHTML = "<h3>" + s.title + "</h3><p>" + s.text + '</p><div class="progress"><div></div></div><small>Comfort level: ' + s.level + "%</small>";
      var bar = detail.querySelector(".progress > div");
      setTimeout(function () { bar.style.width = s.level + "%"; }, 30);
    });
  });
  buttons[0].click();

  var tabs = document.querySelectorAll(".tab"), panels = document.querySelectorAll(".tab-panel");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {            // CLICK: switch tab
      tabs.forEach(function (t) { t.classList.remove("active"); });
      panels.forEach(function (p) { p.classList.remove("show"); });
      tab.classList.add("active");
      document.getElementById(tab.dataset.target).classList.add("show");
    });
  });
});
