(function () {
  "use strict";

  const THEME_STORAGE_KEY = "resumeSiteTheme";
  const BIODATA_STORAGE_KEY = "yashasBiodataV2";

  /**
   * Apply light or dark theme to the document root and update toggle button UI.
   */
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_STORAGE_KEY, theme);

    const icon = document.querySelector("#themeToggle .theme-icon");
    const label = document.querySelector("#themeToggle .theme-label");
    if (icon && label) {
      if (theme === "dark") {
        icon.innerHTML = "&#9728;";
        label.textContent = "Light";
      } else {
        icon.innerHTML = "&#9790;";
        label.textContent = "Dark";
      }
    }
  }

  // Initialize theme immediately to minimize flash
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || "light";
  applyTheme(savedTheme);

  // Set current year and today's date in footer / bio-data
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const bioDateEl = document.getElementById("bioDate");
  if (bioDateEl) {
    bioDateEl.textContent = new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
  }

  if (typeof window.jQuery === "undefined") {
    return;
  }

  const $ = window.jQuery;

  $(function () {
    // 1. Theme toggle via jQuery
    $("#themeToggle").on("click", function () {
      const current = $("html").attr("data-theme") === "dark" ? "dark" : "light";
      applyTheme(current === "dark" ? "light" : "dark");
    });

    // 2. Responsive mobile navigation menu
    $("#navToggle").on("click", function () {
      const $nav = $("#siteNav");
      const isExpanded = $(this).attr("aria-expanded") === "true";
      $(this).attr("aria-expanded", String(!isExpanded));
      $nav.slideToggle(180, function () {
        if ($(window).width() > 680) {
          $nav.css("display", "");
        }
      });
      $nav.toggleClass("open");
    });

    // 3. Back-to-top button visibility and smooth scroll
    $(window).on("scroll", function () {
      if ($(this).scrollTop() > 260) {
        $("#backToTop").fadeIn(180);
      } else {
        $("#backToTop").fadeOut(180);
      }
    });

    $("#backToTop").on("click", function () {
      $("html, body").animate({ scrollTop: 0 }, 350);
    });

    // 4. Resume Page: Animate skill bars, filter projects, toggle highlights, print
    if ($(".skill-fill").length) {
      $(".skill-fill").each(function () {
        const level = $(this).data("level");
        $(this).css("width", level + "%");
      });
    }

    $(".filter-btn").on("click", function () {
      const filter = $(this).data("filter");
      $(".filter-btn").removeClass("active");
      $(this).addClass("active");

      $("#projectsList .project-card").each(function () {
        const categories = String($(this).data("category") || "").split(" ");
        if (filter === "all" || categories.includes(filter)) {
          $(this).fadeIn(200);
        } else {
          $(this).fadeOut(150);
        }
      });
    });

    $(".detail-toggle").on("click", function () {
      const $btn = $(this);
      const $extra = $btn.siblings(".project-extra");
      const expanded = $btn.attr("aria-expanded") === "true";

      $extra.slideToggle(200);
      $btn.attr("aria-expanded", String(!expanded));
      $btn.text(expanded ? "View Highlights" : "Hide Highlights");
    });

    $("#printResumeBtn, #printBioBtn").on("click", function () {
      window.print();
    });

    // 5. Bio-data Page: Inline customization persisted to localStorage
    if ($(".bio-editable").length) {
      const defaultBioData = {};
      $(".bio-editable").each(function () {
        const key = $(this).data("key");
        defaultBioData[key] = $(this).text().trim();
      });

      const savedBioRaw = localStorage.getItem(BIODATA_STORAGE_KEY);
      if (savedBioRaw) {
        try {
          const savedBio = JSON.parse(savedBioRaw);
          $(".bio-editable").each(function () {
            const key = $(this).data("key");
            if (savedBio[key]) {
              $(this).text(savedBio[key]);
            }
          });
          $("#resetBioBtn").prop("hidden", false);
        } catch (_err) {
          localStorage.removeItem(BIODATA_STORAGE_KEY);
        }
      }

      let isEditingBio = false;
      $("#toggleEditBioBtn").on("click", function () {
        isEditingBio = !isEditingBio;
        $(".bio-editable")
          .attr("contenteditable", String(isEditingBio))
          .toggleClass("is-editing", isEditingBio);

        $("#bioEditBanner").prop("hidden", !isEditingBio);
        $(this).text(isEditingBio ? "Done Editing" : "Customize Fields");

        if (!isEditingBio) {
          const updated = {};
          $(".bio-editable").each(function () {
            updated[$(this).data("key")] = $(this).text().trim();
          });
          localStorage.setItem(BIODATA_STORAGE_KEY, JSON.stringify(updated));
          $("#resetBioBtn").prop("hidden", false);
        }
      });

      $(".bio-editable").on("input", function () {
        const updated = {};
        $(".bio-editable").each(function () {
          updated[$(this).data("key")] = $(this).text().trim();
        });
        localStorage.setItem(BIODATA_STORAGE_KEY, JSON.stringify(updated));
        $("#resetBioBtn").prop("hidden", false);
      });

      $("#resetBioBtn").on("click", function () {
        localStorage.removeItem(BIODATA_STORAGE_KEY);
        $(".bio-editable").each(function () {
          const key = $(this).data("key");
          $(this).text(defaultBioData[key]);
        });
        $(this).prop("hidden", true);
      });
    }

    // 6. Contact Page: Character counter, jQuery validation, and FAQ accordion
    $("#senderMessage").on("input", function () {
      const length = $(this).val().length;
      $("#charCounter").text(length + " / 400");
    });

    $("#contactForm").on("submit", function (event) {
      event.preventDefault();

      const name = $.trim($("#senderName").val());
      const email = $.trim($("#senderEmail").val());
      const message = $.trim($("#senderMessage").val());
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      let isValid = true;
      $(".error-msg").text("");

      if (name.length < 2) {
        $("#nameError").text("Please enter your full name (at least 2 characters).");
        isValid = false;
      }

      if (!emailPattern.test(email)) {
        $("#emailError").text("Please enter a valid email address.");
        isValid = false;
      }

      if (message.length < 10) {
        $("#messageError").text("Please enter a message of at least 10 characters.");
        isValid = false;
      }

      if (isValid) {
        $("#confirmName").text(name);
        $("#formSuccess").prop("hidden", false).hide().fadeIn(220);
        this.reset();
        $("#charCounter").text("0 / 400");
      }
    });

    $(".accordion-trigger").on("click", function () {
      const $trigger = $(this);
      const $panel = $trigger.next(".accordion-panel");
      const isExpanded = $trigger.attr("aria-expanded") === "true";

      $(".accordion-trigger").attr("aria-expanded", "false").find(".acc-icon").text("+");
      $(".accordion-panel").slideUp(180);

      if (!isExpanded) {
        $trigger.attr("aria-expanded", "true").find(".acc-icon").html("&minus;");
        $panel.slideDown(200);
      }
    });
  });
})();
