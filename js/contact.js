/* contact.js - form validation (blur, input, submit) and the Copy email button (click). */
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("contact-form"), status = document.getElementById("form-status");
  var count = document.getElementById("char-count"), MAX = 500;
  var nameI = document.getElementById("name"), emailI = document.getElementById("email"), msgI = document.getElementById("message");
  var fields = [
    { el: nameI, check: function () { return nameI.value.trim().length < 2 ? "Please enter your name (at least 2 characters)." : ""; } },
    { el: emailI, check: function () { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailI.value.trim()) ? "" : "Please enter a valid email address."; } },
    { el: msgI, check: function () {
        if (msgI.value.trim().length < 10) return "Your message should be at least 10 characters.";
        return msgI.value.length > MAX ? "Message is too long (max " + MAX + ")." : ""; } }
  ];
  function show(f) {
    var e = f.check();
    document.getElementById(f.el.id + "-error").textContent = e;
    f.el.classList.toggle("invalid", e !== "");
    f.el.classList.toggle("valid", e === "");
    return e === "";
  }
  fields.forEach(function (f) {
    f.el.addEventListener("blur", function () { show(f); });
    f.el.addEventListener("input", function () { if (f.el.classList.contains("invalid")) show(f); });
  });
  msgI.addEventListener("input", function () { count.textContent = msgI.value.length + " / " + MAX; });
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var ok = fields.map(show).every(Boolean);
    status.className = "form-status";
    if (!ok) { status.textContent = "Please fix the highlighted fields and try again."; status.classList.add("error"); return; }
    status.textContent = "Thanks, " + nameI.value.trim() + "! Your message was validated successfully.";
    status.classList.add("success");
    form.reset();
    fields.forEach(function (f) { f.el.classList.remove("valid"); });
    count.textContent = "0 / " + MAX;
  });
  document.getElementById("copy-email").addEventListener("click", function () {
    var btn = this, text = document.getElementById("email-text").textContent;
    if (navigator.clipboard) navigator.clipboard.writeText(text);
    btn.textContent = "Copied!";
    setTimeout(function () { btn.textContent = "Copy"; }, 1500);
  });
});
