(function () {
  var btn = document.getElementById("mobile-menu-btn");
  var menu = document.getElementById("mobile-menu");
  if (btn && menu) {
    btn.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      btn.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("menu-open", open);
      var icon = document.getElementById("mobile-menu-icon");
      if (icon) icon.textContent = open ? "\u2715" : "\u2630";
    });
  }

  var svcBtn = document.getElementById("mobile-services-btn");
  var svcList = document.getElementById("mobile-services-list");
  var svcArrow = document.getElementById("mobile-services-arrow");
  if (svcBtn && svcList) {
    svcBtn.addEventListener("click", function () {
      var hidden = svcList.classList.toggle("hidden");
      svcBtn.setAttribute("aria-expanded", hidden ? "false" : "true");
      if (svcArrow) svcArrow.textContent = hidden ? "expand_more" : "expand_less";
    });
  }

  var wrap = document.querySelector(".nav-dd-wrap");
  if (wrap) {
    var trigger = wrap.querySelector("[data-dd-trigger]");
    if (trigger) {
      trigger.addEventListener("click", function (e) {
        if (window.matchMedia("(hover: none)").matches) {
          e.preventDefault();
          wrap.classList.toggle("open");
          trigger.setAttribute("aria-expanded", wrap.classList.contains("open") ? "true" : "false");
        }
      });
    }
    document.addEventListener("click", function (e) {
      if (!wrap.contains(e.target)) {
        wrap.classList.remove("open");
        if (trigger) trigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  var form = document.getElementById("quote-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var box = document.getElementById("form-success");
      form.classList.add("hidden");
      if (box) box.classList.remove("hidden");
    });
  }
})();
