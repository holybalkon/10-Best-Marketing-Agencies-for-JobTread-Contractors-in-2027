document.documentElement.classList.remove("no-js");

(function () {
  var triggers = document.querySelectorAll(".faq-trigger");
  triggers.forEach(function (btn) {
    btn.setAttribute("aria-expanded", "false");
    btn.addEventListener("click", function () {
      var panel = document.getElementById(btn.getAttribute("aria-controls"));
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      if (panel) { panel.classList.toggle("open", !open); }
    });
  });
})();
