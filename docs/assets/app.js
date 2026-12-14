(function () {
  "use strict";

  var prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function moveIndicator(container, activeEl, indicatorEl, animate) {
    if (!container || !activeEl || !indicatorEl) return;
    if (animate) {
      container.classList.add("is-sliding");
      window.clearTimeout(container._slideTimer);
      container._slideTimer = window.setTimeout(function () {
        container.classList.remove("is-sliding");
      }, 240);
    }
    indicatorEl.style.width = activeEl.offsetWidth + "px";
    indicatorEl.style.transform = "translateX(" + activeEl.offsetLeft + "px)";
  }

  // --- Mobile navigation drawer ---
  var mobileNavBtn = document.getElementById("mobile-nav-btn");
  var mobileDrawer = document.getElementById("mobile-drawer");
  if (mobileNavBtn && mobileDrawer) {
    mobileNavBtn.addEventListener("click", function () {
      var expanded = mobileNavBtn.getAttribute("aria-expanded") === "true";
      mobileNavBtn.setAttribute("aria-expanded", expanded ? "false" : "true");
      mobileDrawer.classList.toggle("is-open", !expanded);
    });
    mobileDrawer.querySelectorAll("a").forEach(function (lnk) {
      lnk.addEventListener("click", function () {
        mobileNavBtn.setAttribute("aria-expanded", "false");
        mobileDrawer.classList.remove("is-open");
      });
    });
  }

  // --- Screen inspector state & switching ---
  var tabButtons = Array.prototype.slice.call(document.querySelectorAll(".screen-tab"));
  var tabIndicator = document.querySelector(".tab-indicator");
  var screenTabsWrap = document.querySelector(".screen-tabs");
  var stageImgs = Array.prototype.slice.call(
    document.querySelectorAll("#walkthrough-screen img")
  );
  var captionTitle = document.getElementById("wt-title");
  var captionDesc = document.getElementById("wt-desc");
  var captionCounter = document.getElementById("wt-counter");
  var prevBtn = document.getElementById("wt-prev");
  var nextBtn = document.getElementById("wt-next");
  var currentScreenIdx = 4;

  function setScreen(index, scrollTabIntoView, animate) {
    if (!tabButtons.length) return;
    var bounded = (index + tabButtons.length) % tabButtons.length;
    currentScreenIdx = bounded;
    tabButtons.forEach(function (btn, i) {
      var selected = i === bounded;
      btn.setAttribute("aria-selected", selected ? "true" : "false");
      if (selected) {
        moveIndicator(screenTabsWrap, btn, tabIndicator, Boolean(animate));
        if (scrollTabIntoView && typeof btn.scrollIntoView === "function") {
          btn.scrollIntoView({ behavior: "auto", block: "nearest", inline: "center" });
        }
        if (captionTitle) captionTitle.textContent = btn.getAttribute("data-title") || "";
        if (captionDesc) captionDesc.textContent = btn.getAttribute("data-desc") || "";
        if (captionCounter) {
          captionCounter.textContent = "0" + (bounded + 1) + " / 0" + tabButtons.length;
        }
      }
    });
    stageImgs.forEach(function (img, i) {
      img.classList.toggle("is-active", i === bounded);
    });
  }

  tabButtons.forEach(function (btn, idx) {
    btn.addEventListener("click", function () {
      setScreen(idx, false, true);
    });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        var next = (idx + 1) % tabButtons.length;
        setScreen(next, true, true);
        tabButtons[next].focus();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        var prev = (idx - 1 + tabButtons.length) % tabButtons.length;
        setScreen(prev, true, true);
        tabButtons[prev].focus();
      }
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      setScreen(currentScreenIdx - 1, false, true);
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      setScreen(currentScreenIdx + 1, false, true);
    });
  }

  // --- Live Accent Color Switcher ---
  var swatchButtons = Array.prototype.slice.call(document.querySelectorAll(".swatch-btn"));
  var themeReadout = document.getElementById("theme-active-name");
  var haloThemeName = document.getElementById("halo-theme-name");
  var rootStyle = document.documentElement.style;

  swatchButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var hex = btn.getAttribute("data-hex") || "#26EC46";
      var glow = btn.getAttribute("data-glow") || "rgba(38, 236, 70, 0.22)";
      var soft = btn.getAttribute("data-soft") || "rgba(38, 236, 70, 0.12)";
      var line = btn.getAttribute("data-line") || "rgba(38, 236, 70, 0.45)";
      var label = btn.getAttribute("data-label") || "Neon Green";

      rootStyle.setProperty("--accent", hex);
      rootStyle.setProperty("--accent-glow", glow);
      rootStyle.setProperty("--accent-soft", soft);
      rootStyle.setProperty("--accent-line", line);

      swatchButtons.forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      var formatted = label + " (" + hex.toUpperCase() + ")";
      if (themeReadout) themeReadout.textContent = formatted;
      if (haloThemeName) haloThemeName.textContent = formatted;
    });
  });

  // --- Searchable Systems Filter & Compact Expand Toggle ---
  var filterWrap = document.querySelector(".filter-pills");
  var filterIndicator = document.querySelector(".filter-indicator");
  var filterButtons = Array.prototype.slice.call(document.querySelectorAll(".filter-btn"));
  var searchInput = document.getElementById("systems-search");
  var clearSearchBtn = document.getElementById("search-clear-btn");
  var systemRows = Array.prototype.slice.call(document.querySelectorAll("#systems-tbody tr"));
  var visibleCountEl = document.getElementById("systems-visible-count");
  var emptyStateEl = document.getElementById("systems-empty");
  var resetBtn = document.getElementById("systems-reset");
  var expandWrap = document.getElementById("systems-expand-wrap");
  var expandBtn = document.getElementById("systems-expand-btn");
  var activeCategory = "all";
  var isExpandedAll = false;
  var DEFAULT_LIMIT = 10;

  function applySystemFilter() {
    if (!systemRows.length) return;
    var q = (searchInput ? searchInput.value : "").trim().toLowerCase();
    var useCompactCap = activeCategory === "all" && !q && !isExpandedAll;
    var matchedCount = 0;
    var shownCount = 0;

    if (clearSearchBtn) {
      clearSearchBtn.hidden = q.length === 0;
    }

    systemRows.forEach(function (row) {
      var cat = row.getAttribute("data-cat") || "";
      var haystack = (row.getAttribute("data-search") || row.textContent || "").toLowerCase();
      var matchesCat = activeCategory === "all" || cat === activeCategory;
      var matchesQuery = !q || haystack.indexOf(q) !== -1;
      var matches = matchesCat && matchesQuery;
      if (matches) matchedCount += 1;
      var show = matches && (!useCompactCap || matchedCount <= DEFAULT_LIMIT);
      row.hidden = !show;
      if (show) shownCount += 1;
    });

    if (visibleCountEl) {
      visibleCountEl.textContent = shownCount + " / " + systemRows.length;
    }
    if (emptyStateEl) {
      emptyStateEl.hidden = shownCount > 0;
    }
    if (expandWrap && expandBtn) {
      var canToggle = activeCategory === "all" && !q && matchedCount > DEFAULT_LIMIT;
      expandWrap.hidden = !canToggle;
      if (canToggle) {
        expandBtn.textContent = isExpandedAll
          ? expandBtn.getAttribute("data-collapse-label")
          : expandBtn.getAttribute("data-expand-label");
      }
    }
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeCategory = btn.getAttribute("data-filter") || "all";
      filterButtons.forEach(function (b) {
        var pressed = b === btn;
        b.setAttribute("aria-pressed", pressed ? "true" : "false");
        if (pressed) moveIndicator(filterWrap, b, filterIndicator, true);
      });
      applySystemFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", applySystemFilter);
  }

  if (clearSearchBtn && searchInput) {
    clearSearchBtn.addEventListener("click", function () {
      searchInput.value = "";
      applySystemFilter();
      searchInput.focus();
    });
  }

  if (expandBtn) {
    expandBtn.addEventListener("click", function () {
      isExpandedAll = !isExpandedAll;
      applySystemFilter();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      activeCategory = "all";
      isExpandedAll = false;
      if (searchInput) searchInput.value = "";
      var firstBtn = filterButtons[0];
      filterButtons.forEach(function (b) {
        var pressed = b === firstBtn;
        b.setAttribute("aria-pressed", pressed ? "true" : "false");
        if (pressed) moveIndicator(filterWrap, b, filterIndicator, true);
      });
      applySystemFilter();
      if (searchInput) searchInput.focus();
    });
  }

  function syncIndicators() {
    var activeTab = document.querySelector('.screen-tab[aria-selected="true"]');
    if (activeTab) moveIndicator(screenTabsWrap, activeTab, tabIndicator, false);
    var activeFilter = document.querySelector('.filter-btn[aria-pressed="true"]');
    if (activeFilter) moveIndicator(filterWrap, activeFilter, filterIndicator, false);
  }

  setScreen(4, false, false);
  applySystemFilter();
  window.addEventListener("resize", syncIndicators);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncIndicators);
  } else {
    window.addEventListener("load", syncIndicators);
  }

  // --- GSAP ScrollTrigger + Lenis narrative ---
  function initMotion() {
    if (prefersReducedMotion || typeof window.gsap === "undefined") return;
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    var lenis = null;
    if (typeof window.Lenis !== "undefined" && window.innerWidth >= 900) {
      lenis = new window.Lenis({ duration: 0.95, smoothWheel: true });
      if (ScrollTrigger) {
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add(function (time) {
          lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
      }

      document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener("click", function (e) {
          var id = anchor.getAttribute("href");
          if (!id || id.length < 2) return;
          var target = document.querySelector(id);
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: -64 });
          }
        });
      });
    }

    var heroBezel = document.getElementById("hero-bezel");
    if (heroBezel) {
      gsap.fromTo(
        heroBezel,
        { scale: 0.985, y: 10 },
        { scale: 1, y: 0, duration: 0.4, ease: "power3.out", clearProps: "transform" }
      );
    }

    if (!ScrollTrigger) return;

    var mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", function () {
      if (heroBezel) {
        gsap.to(heroBezel, {
          scale: 1.025,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "bottom top",
            scrub: 0.35
          }
        });
      }

      var wtScreen = document.getElementById("walkthrough-screen");
      if (wtScreen) {
        var userLockedTab = false;
        tabButtons.forEach(function (btn) {
          btn.addEventListener("click", function () {
            userLockedTab = true;
          });
        });
        if (prevBtn) prevBtn.addEventListener("click", function () { userLockedTab = true; });
        if (nextBtn) nextBtn.addEventListener("click", function () { userLockedTab = true; });

        gsap.fromTo(
          wtScreen.parentElement,
          { scale: 0.96 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: "#interface",
              start: "top 82%",
              end: "bottom 20%",
              scrub: 0.35,
              onUpdate: function (self) {
                if (userLockedTab || self.progress <= 0.02) return;
                var idx = 4;
                if (self.progress >= 0.72) idx = 3;
                else if (self.progress >= 0.48) idx = 2;
                else if (self.progress >= 0.24) idx = 1;
                if (idx !== currentScreenIdx) {
                  setScreen(idx, false, true);
                }
              }
            }
          }
        );
      }

      gsap.from(".setup-step", {
        x: -14,
        stagger: 0.06,
        duration: 0.36,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".setup-steps",
          start: "top 86%",
          once: true
        }
      });
    });
  }

  initMotion();
})();
