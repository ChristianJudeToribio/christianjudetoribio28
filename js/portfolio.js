/* portfolio.js - category filter (click), live search (input), card highlight (click). */
document.addEventListener("DOMContentLoaded", function () {
  var cards = document.querySelectorAll(".project"), buttons = document.querySelectorAll(".filter-btn");
  var search = document.getElementById("search"), count = document.getElementById("result-count"), none = document.getElementById("no-results");
  var category = "all";
  function apply() {
    var q = search.value.trim().toLowerCase(), shown = 0;
    cards.forEach(function (c) {
      var ok = (category === "all" || c.dataset.category === category) && c.textContent.toLowerCase().indexOf(q) !== -1;
      c.classList.toggle("hidden", !ok);
      if (ok) shown++;
    });
    count.textContent = "Showing " + shown + " of " + cards.length + " projects";
    none.hidden = shown !== 0;
  }
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      buttons.forEach(function (x) { x.classList.remove("active"); });
      b.classList.add("active");
      category = b.dataset.filter;
      apply();
    });
  });
  search.addEventListener("input", apply);
  cards.forEach(function (c) {
    c.addEventListener("click", function (e) { if (!e.target.closest("a")) c.classList.toggle("highlight"); });
  });
  apply();
});
