(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector("#site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var form = document.querySelector("[data-quote-form]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var lines = [
        "Name: " + (d.get("name") || ""),
        "Phone: " + (d.get("phone") || ""),
        "Email: " + (d.get("email") || ""),
        "Job: " + (d.get("job") || ""),
        "",
        d.get("message") || ""
      ];
      var sub = encodeURIComponent("Quote request — Hugh Harrison Concrete Contracting");
      var body = encodeURIComponent(lines.join("\n"));
      window.location.href = "mailto:hughharrison65@gmail.com?subject=" + sub + "&body=" + body;
    });
  }
})();
