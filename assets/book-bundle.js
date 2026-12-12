(function () {
  "use strict";

  // Mobile navigation
  var navToggle = document.querySelector(".nav-toggle");
  var navMenu = document.querySelector(".nav");

  function closeNavigation() {
    if (!navToggle || !navMenu) return;
    navMenu.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation");
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    navMenu.addEventListener("click", function (event) {
      var target = event.target;
      while (target && target !== navMenu && target.tagName !== "A") {
        target = target.parentNode;
      }
      if (target && target.tagName === "A") closeNavigation();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNavigation();
    });
  }

  // Reader format switcher (mobile-friendly HTML reader / original A4 PDF)
  var readerFrame = document.getElementById("reader-frame");
  var tabButtons = document.querySelectorAll("[data-reader-src]");

  if (readerFrame && tabButtons.length) {
    function activateTab(btn) {
      tabButtons.forEach(function (button) {
        var selected = button === btn;
        button.classList.toggle("active", selected);
        button.setAttribute("aria-selected", String(selected));
        button.setAttribute("tabindex", selected ? "0" : "-1");
      });
      readerFrame.src = btn.getAttribute("data-reader-src");
      readerFrame.title = btn.getAttribute("data-reader-title") || "Book Reader";
    }

    tabButtons.forEach(function (btn, index) {
      btn.addEventListener("click", function () { activateTab(btn); });
      btn.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        var nextIndex = event.key === "ArrowRight"
          ? (index + 1) % tabButtons.length
          : (index - 1 + tabButtons.length) % tabButtons.length;
        activateTab(tabButtons[nextIndex]);
        tabButtons[nextIndex].focus();
      });
    });

    // Prefer the HTML reader on phones and tablets.
    if (window.innerWidth <= 860 && tabButtons[0]) activateTab(tabButtons[0]);
  }

  // Show the third, separate download only after cover.png has actually been added.
  var coverDownload = document.getElementById("cover-download");
  var coverUnavailable = document.getElementById("cover-unavailable");
  if (coverDownload && coverUnavailable) {
    var coverProbe = new Image();
    coverProbe.onload = function () {
      coverDownload.hidden = false;
      coverUnavailable.hidden = true;
    };
    coverProbe.onerror = function () {
      coverDownload.hidden = true;
      coverUnavailable.hidden = false;
    };
    coverProbe.src = "cover.png";
  }
})();
