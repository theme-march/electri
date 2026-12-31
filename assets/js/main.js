/*
|--------------------------------------------------------------------------
| Template Name: Electri
| Author: Thememarch
| Version: 1.0.0
|--------------------------------------------------------------------------
|--------------------------------------------------------------------------
| TABLE OF CONTENTS:
|--------------------------------------------------------------------------
| 0. Initialization
| 1. Nav Sidebar & Active Navigation State
| 2. Sticky Header
| 3. Modal Video
| 4. Video & Animation Visibility
| 5. Nav Rolling Text Hover Effect
| 6. Header Search Modal
| 7. Service Home Interactive Grid & Progress Bar
| 8. Pricing Home Billing Toggle
| 9. Home FAQ Accordion
| 10. Testimonial Home Slider
| 11. Commercial Service Nav
| 12. Commercial Project Tabs
| 13. Commercial FAQ Accordion
| 14. Topbar Language Dropdown
| 15. Solar Service Tabs
| 16. Solar Testimonial Slider
| 17. Solar Pricing Tabs
| 18. Service Details FAQ
| 19. FAQ Page Accordion
| 20. Blog Standard Slider
| 21. Choose Us Emergency Tabs
| 22. Scroll Up
|--------------------------------------------------------------------------
*/
(function ($) {
  "use strict";

  /*--------------------------------------------------------------
  0. Initialization
  --------------------------------------------------------------*/
  var $window = $(window);
  var $document = $(document);
  var $body = $("body");
  var reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  function trapDialogTab($container, e) {
    if (e.key !== "Tab" || !$container.length) return;
    var $focusable = $container
      .find(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
      )
      .filter(":visible");

    if (!$focusable.length) {
      e.preventDefault();
      return;
    }

    var $first = $focusable.first();
    var $last = $focusable.last();
    var hasInnerFocus = $container.find(":focus").length > 0;

    if (e.shiftKey) {
      if ($first.is(":focus") || !hasInnerFocus) {
        e.preventDefault();
        $last.trigger("focus");
      }
    } else if ($last.is(":focus") || !hasInnerFocus) {
      e.preventDefault();
      $first.trigger("focus");
    }
  }

  function initScripts() {
    chooseUsEmergencyTabs();
    serviceSolarTabs();
    serviceDetailsFaq();
    faqPageAccordion();
    blogStandardSlider();
    testimonialSolarSlider();
    pricingSolarTabs();
    topbarLanguageDropdown();
    navSidebar();
    headerSearchModal();
    serviceHomeSlider();
    serviceCommercialNav();
    projectCommercialTabs();
    faqCommercialAccordion();
    initActiveNav();
    stickyHeader();
    modalVideo();
    initVideoVisibility();
    navRollingText();
    pricingHomeToggle();
    faqHomeAccordion();
    testimonialHomeSlider();
    scrollUp();
  }

  if (document.readyState === "loading") {
    $document.on("DOMContentLoaded", initScripts);
  } else {
    initScripts();
  }

  /*--------------------------------------------------------------
  1. Nav Sidebar & Active Navigation State
  --------------------------------------------------------------*/
  function navSidebar() {
    var $sidebar = $("#navSidebar");
    if (!$sidebar.length) return;

    var toggleSelector =
      ".tm-munu_toggle, #constructionNavToggle, .header-construction__toggle";
    var lastTrigger = null;

    $(toggleSelector).attr("aria-expanded", "false");
    $sidebar.find(".nav-sidebar__arrow").attr("aria-expanded", "false");
    $sidebar.attr({
      role: "dialog",
      "aria-modal": "true",
      "aria-hidden": "true",
    });

    function closeSidebar() {
      if (!$sidebar.hasClass("nav-sidebar--open")) return;
      $sidebar.removeClass("nav-sidebar--open").attr("aria-hidden", "true");
      $body.removeClass("nav-sidebar-open");
      $(toggleSelector).attr("aria-expanded", "false");
      if (lastTrigger) {
        $(lastTrigger).trigger("focus");
        lastTrigger = null;
      }
    }

    $document.on("click", toggleSelector, function (e) {
      e.stopPropagation();
      lastTrigger = this;
      $sidebar.addClass("nav-sidebar--open").attr("aria-hidden", "false");
      $body.addClass("nav-sidebar-open");
      $(this).attr("aria-expanded", "true");
      $("#navSidebarClose").trigger("focus");
    });

    $document.on(
      "click",
      "#navSidebarClose, .nav-sidebar__overlay",
      function () {
        closeSidebar();
      },
    );

    $document.on("keydown.navSidebar", function (e) {
      if (!$sidebar.hasClass("nav-sidebar--open")) return;
      if (e.key === "Escape") {
        closeSidebar();
      } else if (e.key === "Tab") {
        trapDialogTab($sidebar.find(".nav-sidebar__panel"), e);
      }
    });

    $sidebar.find(".nav-sidebar__item--has-children").each(function () {
      var $item = $(this);
      var $sub = $item.find("> .nav-sidebar__sub");
      $sub.css("display", "none");
    });

    $document.on("click", ".nav-sidebar__arrow", function () {
      var $arrow = $(this);
      var $item = $arrow.closest(".nav-sidebar__item--has-children");
      var willExpand = !$item.hasClass("nav-sidebar__item--expanded");
      var $otherItems = $sidebar
        .find(".nav-sidebar__item--has-children")
        .not($item);

      $otherItems.removeClass("nav-sidebar__item--expanded");
      $otherItems.find(".nav-sidebar__arrow").attr("aria-expanded", "false");
      $otherItems.each(function () {
        $(this).find("> .nav-sidebar__sub").stop(true, true).slideUp(200);
      });

      $item.toggleClass("nav-sidebar__item--expanded", willExpand);
      $arrow.attr("aria-expanded", willExpand ? "true" : "false");
      if (willExpand) {
        $item.find("> .nav-sidebar__sub").stop(true, true).slideDown(220);
      } else {
        $item.find("> .nav-sidebar__sub").stop(true, true).slideUp(220);
      }
    });
  }

  function initActiveNav() {
    var $navs = $(".tm-nav_list, .nav-sidebar__list");
    if (!$navs.length) return;

    var current = window.location.pathname.split("/").pop() || "index.html";

    $navs.find("a").each(function () {
      var $link = $(this);
      var href = ($link.attr("href") || "").split(/[?#]/)[0].split("/").pop();
      if (href && href === current) {
        $link.attr("aria-current", "page").closest("li").addClass("active");
      }
    });

    $("#navSidebar .nav-sidebar__item--has-children").each(function () {
      var $item = $(this);
      var $sub = $item.find("> .nav-sidebar__sub");
      if ($item.find(".active").length) {
        $item.addClass("nav-sidebar__item--expanded");
        $item
          .find("> .nav-sidebar__item-row > .nav-sidebar__arrow")
          .attr("aria-expanded", "true");
        $sub.css("display", "block");
      }
    });

    $document.on("click", ".tm-nav_list a, .nav-sidebar__list a", function () {
      $navs.find("li").removeClass("active");
      $navs.find("a").removeAttr("aria-current");
      $(this).attr("aria-current", "page").closest("li").addClass("active");
    });
  }

  /*--------------------------------------------------------------
  2. Sticky Header
  --------------------------------------------------------------*/
  function stickyHeader() {
    var $header = $(".tm-sticky_header, .header-construction").first();
    if (!$header.length) return;

    var isConstruction = $header.hasClass("header-construction");
    var $topbar = isConstruction ? $("#constructionTopbar") : $();
    var headerHeight = $header.outerHeight() + 30;
    var lastScrollTop = 0;
    var isSticky = false;
    var isShown = false;
    var stickyTicking = false;

    $window.on("resize.stickyHeader", function () {
      headerHeight = $header.outerHeight() + 30;
    });

    function handleSticky(windowTop) {
      var nextSticky = windowTop >= headerHeight;

      if (nextSticky !== isSticky) {
        isSticky = nextSticky;
        $header.toggleClass("tm-gescout_sticky", isSticky);
        if (!isSticky) {
          isShown = false;
          $header.removeClass("tm-gescout_show");
        }
        if (isConstruction) {
          $header
            .toggleClass("scrolled", isSticky)
            .toggleClass("header-construction--below-topbar", !isSticky);
          if ($topbar.length) {
            $topbar.toggleClass("topbar-hidden", isSticky);
          }
        }
      }

      if (isSticky) {
        var nextShown = windowTop < lastScrollTop;
        if (nextShown !== isShown) {
          isShown = nextShown;
          $header.toggleClass("tm-gescout_show", isShown);
        }
      }

      lastScrollTop = windowTop;
    }

    handleSticky($window.scrollTop());

    $window.on("scroll.stickyHeader", function () {
      if (stickyTicking) return;
      stickyTicking = true;
      requestAnimationFrame(function () {
        handleSticky($window.scrollTop());
        stickyTicking = false;
      });
    });
  }

  /*--------------------------------------------------------------
  3. Modal Video
  --------------------------------------------------------------*/
  function modalVideo() {
    var $popup = $(".ak-video-popup");
    if (!$popup.length) return;

    var $iframe = $popup.find(".ak-video-popup-container iframe");
    var $closeBtn = $popup.find(".ak-video-popup-close");
    var lastTrigger = null;

    if (!$popup.attr("role")) {
      $popup.attr({ role: "dialog", "aria-modal": "true" });
    }

    function getEmbedUrl(url) {
      var yt = url.match(
        /(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/,
      );
      if (yt && yt[1]) {
        return "https://www.youtube.com/embed/" + yt[1] + "?autoplay=1";
      }
      var vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
      return vm && vm[1]
        ? "https://player.vimeo.com/video/" + vm[1] + "?autoplay=1"
        : "";
    }

    function closeModal() {
      if (!$popup.hasClass("active")) return;
      $popup.removeClass("active").attr("aria-hidden", "true");
      $iframe.attr("src", "about:blank");
      if (lastTrigger) {
        $(lastTrigger).trigger("focus");
        lastTrigger = null;
      }
    }

    $document.on("click", ".ak-video-open", function (e) {
      e.preventDefault();
      var url = $(this).attr("href") || $(this).data("video");
      var embedUrl = url && url !== "#" ? getEmbedUrl(url) : "";
      if (!embedUrl) return;
      lastTrigger = this;
      $iframe.attr("src", embedUrl);
      $popup.addClass("active").attr("aria-hidden", "false");
      $closeBtn.trigger("focus");
    });

    $document.on(
      "click keydown",
      ".ak-video-popup-close, .ak-video-popup-layer",
      function (e) {
        if (e.type === "keydown" && e.key !== "Enter" && e.key !== " ") return;
        e.preventDefault();
        closeModal();
      },
    );

    $document.on("keydown.modalVideo", function (e) {
      if (!$popup.hasClass("active")) return;
      if (e.key === "Escape") {
        closeModal();
      } else if (e.key === "Tab") {
        trapDialogTab($popup, e);
      }
    });
  }

  /*--------------------------------------------------------------
  4. Video & Animation Visibility
  --------------------------------------------------------------*/
  function initVideoVisibility() {
    var $videos = $("video[autoplay]");
    var $spinners = $(
      ".choose-us-construction__circle-svg, .begin-a-brief__marquee-track, .play-story-btn__ripple, .play-video-btn__ripple",
    );
    if (
      (!$videos.length && !$spinners.length) ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    if ($videos.length) {
      var videoObserver = new IntersectionObserver(
        function (entries) {
          $.each(entries, function (_, entry) {
            var video = entry.target;
            if (entry.isIntersecting) {
              if (video.paused) {
                var playPromise = video.play();
                if (playPromise && typeof playPromise.catch === "function") {
                  playPromise.catch(function () {});
                }
              }
            } else if (!video.paused) {
              video.pause();
            }
          });
        },
        { threshold: 0.05 },
      );

      $videos.each(function () {
        videoObserver.observe(this);
      });
    }

    if ($spinners.length) {
      var spinnerObserver = new IntersectionObserver(
        function (entries) {
          $.each(entries, function (_, entry) {
            $(entry.target).css(
              "animation-play-state",
              entry.isIntersecting ? "running" : "paused",
            );
          });
        },
        { threshold: 0.01 },
      );

      $spinners.each(function () {
        spinnerObserver.observe(this);
      });
    }
  }

  /*--------------------------------------------------------------
  5. Nav Rolling Text Hover Effect
  --------------------------------------------------------------*/
  function createRollTextNode(text) {
    var $wrapper = $('<span class="roll-text"></span>').attr(
      "aria-hidden",
      "true",
    );
    $.each(text.split(""), function (i, ch) {
      var $charWrap = $("<span></span>").css("--char-i", i);
      if (ch === " ") {
        $charWrap.addClass("roll-char roll-char--space").html("&nbsp;");
      } else {
        $charWrap
          .addClass("roll-char" + (ch === "+" ? " roll-char--plus" : ""))
          .append(
            $('<span class="char-top"></span>').text(ch),
            $('<span class="char-bottom"></span>').text(ch),
          );
      }
      $wrapper.append($charWrap);
    });
    return $wrapper;
  }

  function navRollingText() {
    var selector = [
      ".tm-nav_list li > a",
      ".footer-dark__list a",
      ".footer-architecture__list a",
      ".footer-construction__list a",
    ].join(", ");

    $(selector).each(function () {
      var $link = $(this);
      if ($link.find(".roll-text").length) return;

      var $labelSpan = $link.find("span:not(.footer-dark__link-icon)").first();
      if ($labelSpan.length) {
        var spanText = $.trim($labelSpan.text());
        if (!spanText) return;
        if (!$link.attr("aria-label")) {
          $link.attr("aria-label", spanText);
        }
        $labelSpan.empty().append(createRollTextNode(spanText));
        return;
      }

      var $textNodes = $link.contents().filter(function () {
        return this.nodeType === 3 && $.trim(this.nodeValue).length > 0;
      });
      if (!$textNodes.length) return;

      var nodeText = $.trim($textNodes.first()[0].nodeValue);
      if (!$link.attr("aria-label")) {
        $link.attr("aria-label", nodeText);
      }
      $textNodes.first().replaceWith(createRollTextNode(nodeText));
    });
  }

  /*--------------------------------------------------------------
  6. Header Search Modal
  --------------------------------------------------------------*/
  function headerSearchModal() {
    var $modal = $("#headerSearchModal");
    if (!$modal.length) return;

    var $trigger = $(".header-search-btn");
    var $input = $modal.find(".header-search-modal__input");
    var lastTrigger = null;

    function closeSearchModal() {
      if (!$modal.hasClass("header-search-modal--open")) return;
      $modal
        .removeClass("header-search-modal--open")
        .attr("aria-hidden", "true");
      $trigger.attr("aria-expanded", "false");
      if (lastTrigger) {
        $(lastTrigger).trigger("focus");
        lastTrigger = null;
      }
    }

    $document.on("click", ".header-search-btn", function (e) {
      e.preventDefault();
      lastTrigger = this;
      $modal
        .addClass("header-search-modal--open")
        .attr("aria-hidden", "false");
      $(this).attr("aria-expanded", "true");
      $input.trigger("focus");
    });

    $document.on(
      "click",
      "#headerSearchClose, .header-search-modal__overlay",
      function () {
        closeSearchModal();
      },
    );

    $document.on("keydown.headerSearchModal", function (e) {
      if (!$modal.hasClass("header-search-modal--open")) return;
      if (e.key === "Escape") {
        closeSearchModal();
      } else if (e.key === "Tab") {
        trapDialogTab($modal.find(".header-search-modal__dialog"), e);
      }
    });
  }

  /*--------------------------------------------------------------
  7. Service Home Interactive Grid & Progress Bar
  --------------------------------------------------------------*/
  function serviceHomeSlider() {
    var $section = $(".service-home");
    if (!$section.length || $section.hasClass("service-home--page")) return;

    var $grid = $section.find(".service-home__grid");
    var $cards = $section.find(".service-home__card");
    var $progress = $section.find(".service-home__progress");
    var $bar = $section.find(".service-home__progress-bar");
    var total = $cards.length;
    if (!total || !$grid.length || !$progress.length || !$bar.length) return;

    var gridEl = $grid[0];
    var maxTravel = 62.4;
    var autoDelay = 3500;
    var slideDuration = 500;
    var autoTimer = null;
    var scrollPending = false;
    var isHovered = false;
    var isFocused = false;
    var isGridDragging = false;
    var hasGridDragged = false;
    var startX = 0;
    var startScrollLeft = 0;
    var isBarDragging = false;
    var barDidDrag = false;
    var barStartX = 0;

    function getMaxScroll() {
      return Math.max(0, gridEl.scrollWidth - gridEl.clientWidth);
    }

    function getCardStep() {
      if ($cards.length > 1) {
        var step = $cards[1].offsetLeft - $cards[0].offsetLeft;
        if (step > 0) return step;
      }
      return $cards.eq(0).outerWidth() || gridEl.clientWidth;
    }

    function syncProgress() {
      var maxScroll = getMaxScroll();
      var ratio =
        maxScroll > 2
          ? Math.max(0, Math.min(1, gridEl.scrollLeft / maxScroll))
          : 0;
      var index = Math.round(ratio * (total - 1));
      $progress.attr("aria-valuenow", index + 1);
      $bar.css("left", (ratio * maxTravel).toFixed(2) + "%");
    }

    function animateScrollTo(target, duration) {
      var maxScroll = getMaxScroll();
      var clamped = Math.max(0, Math.min(maxScroll, Math.round(target)));
      $grid.stop(true);
      if (reduceMotion === true || duration === 0) {
        gridEl.scrollLeft = clamped;
        syncProgress();
        return;
      }
      $grid.animate({ scrollLeft: clamped }, duration, "swing", syncProgress);
    }

    function seekByClientX(clientX, animate) {
      var rect = $progress[0].getBoundingClientRect();
      if (!rect.width) return;
      var ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      var target = ratio * getMaxScroll();
      if (animate === true) {
        animateScrollTo(target, 350);
      } else {
        $grid.stop(true);
        gridEl.scrollLeft = Math.round(target);
        syncProgress();
      }
    }

    function stopAutoSlide() {
      if (autoTimer !== null) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function startAutoSlide() {
      stopAutoSlide();
      if (
        reduceMotion === true ||
        isHovered === true ||
        isFocused === true ||
        isGridDragging === true ||
        isBarDragging === true ||
        document.hidden === true
      ) {
        return;
      }
      if (getMaxScroll() <= 2) return;
      autoTimer = setInterval(function () {
        var maxScroll = getMaxScroll();
        if (maxScroll <= 2) return;
        if (gridEl.scrollLeft >= maxScroll - 4) {
          animateScrollTo(0, slideDuration);
        } else {
          animateScrollTo(gridEl.scrollLeft + getCardStep(), slideDuration);
        }
      }, autoDelay);
    }

    $document.on(
      "mouseenter",
      ".service-home__grid, .service-home__progress",
      function () {
        isHovered = true;
        stopAutoSlide();
      },
    );

    $document.on(
      "mouseleave",
      ".service-home__grid, .service-home__progress",
      function () {
        isHovered = false;
        startAutoSlide();
      },
    );

    $document.on("focusin", ".service-home", function () {
      isFocused = true;
      stopAutoSlide();
    });

    $document.on("focusout", ".service-home", function () {
      var sectionEl = $section[0];
      setTimeout(function () {
        if (!sectionEl.contains(document.activeElement)) {
          isFocused = false;
          startAutoSlide();
        }
      }, 0);
    });

    $document.on("mousedown", ".service-home__grid", function (e) {
      if (e.which !== 1) return;
      $grid.stop(true);
      isGridDragging = true;
      hasGridDragged = false;
      startX = e.clientX;
      startScrollLeft = gridEl.scrollLeft;
      $grid.addClass("is-dragging");
      stopAutoSlide();
    });

    $document.on("mousemove.serviceHome", function (e) {
      if (isGridDragging === true) {
        var delta = e.clientX - startX;
        if (Math.abs(delta) > 5) {
          hasGridDragged = true;
        }
        gridEl.scrollLeft = startScrollLeft - delta;
        syncProgress();
      } else if (isBarDragging === true) {
        if (Math.abs(e.clientX - barStartX) > 3) {
          barDidDrag = true;
        }
        if (barDidDrag === true) {
          seekByClientX(e.clientX, false);
        }
      }
    });

    $document.on("mouseup.serviceHome", function (e) {
      if (isGridDragging === true) {
        isGridDragging = false;
        $grid.removeClass("is-dragging");
        startAutoSlide();
      }
      if (isBarDragging === true) {
        var shouldAnimateClick = barDidDrag === false;
        isBarDragging = false;
        barDidDrag = false;
        $progress.removeClass("is-dragging");
        if (shouldAnimateClick === true) {
          seekByClientX(e.clientX, true);
        }
        startAutoSlide();
      }
    });

    $document.on("click", ".service-home__grid a", function (e) {
      if (hasGridDragged === true) {
        e.preventDefault();
        hasGridDragged = false;
      }
    });

    $document.on("dragstart", ".service-home__grid", function (e) {
      e.preventDefault();
    });

    $document.on("mousedown", ".service-home__progress", function (e) {
      if (e.which !== 1) return;
      e.preventDefault();
      isBarDragging = true;
      barDidDrag = false;
      barStartX = e.clientX;
      $progress.addClass("is-dragging");
      stopAutoSlide();
    });

    $document.on("touchstart", ".service-home__progress", function (e) {
      var touches = e.originalEvent.touches;
      if (!touches || !touches.length) return;
      isBarDragging = true;
      $progress.addClass("is-dragging");
      stopAutoSlide();
      seekByClientX(touches[0].clientX, false);
    });

    $document.on("touchmove", ".service-home__progress", function (e) {
      if (isBarDragging !== true) return;
      var touches = e.originalEvent.touches;
      if (!touches || !touches.length) return;
      e.preventDefault();
      seekByClientX(touches[0].clientX, false);
    });

    $document.on("touchend touchcancel", ".service-home__progress", function () {
      if (isBarDragging !== true) return;
      isBarDragging = false;
      $progress.removeClass("is-dragging");
      startAutoSlide();
    });

    $document.on("keydown", ".service-home__progress", function (e) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        animateScrollTo(gridEl.scrollLeft + getCardStep(), 350);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        animateScrollTo(gridEl.scrollLeft - getCardStep(), 350);
      } else if (e.key === "Home") {
        e.preventDefault();
        animateScrollTo(0, 350);
      } else if (e.key === "End") {
        e.preventDefault();
        animateScrollTo(getMaxScroll(), 350);
      }
    });

    $grid.on("scroll", function () {
      if (scrollPending === true) return;
      scrollPending = true;
      requestAnimationFrame(function () {
        syncProgress();
        scrollPending = false;
      });
    });

    $window.on("resize.serviceHome", function () {
      syncProgress();
      startAutoSlide();
    });

    $document.on("visibilitychange.serviceHome", function () {
      if (document.hidden === true) {
        stopAutoSlide();
      } else {
        startAutoSlide();
      }
    });

    syncProgress();
    startAutoSlide();
  }

  /*--------------------------------------------------------------
  8. Pricing Home Billing Toggle
  --------------------------------------------------------------*/
  function pricingHomeToggle() {
    var $section = $(".pricing-home");
    if (!$section.length) return;

    $document.on("click", ".pricing-home__toggle-btn", function () {
      var $btn = $(this);
      var billing = $btn.data("billing");
      if (billing !== "monthly" && billing !== "yearly") return;

      $section
        .find(".pricing-home__toggle-btn")
        .removeClass("is-active")
        .attr("aria-pressed", "false");
      $btn.addClass("is-active").attr("aria-pressed", "true");

      $section
        .find(".pricing-home__price-amount, .pricing-home__price-period")
        .each(function () {
          var $el = $(this);
          var nextVal = $el.data(billing);
          if (typeof nextVal === "string") {
            $el.text(nextVal);
          }
        });
    });
  }

  /*--------------------------------------------------------------
  9. Home FAQ Accordion
  --------------------------------------------------------------*/
  function faqHomeAccordion() {
    var $faqSection = $(".faq-home");
    if ($faqSection.length === 0) {
      return;
    }

    $document.on("click", ".faq-home__tab", function () {
      var $tab = $(this);
      var targetId = $tab.attr("aria-controls");
      var $section = $tab.closest(".faq-home");
      var $tabs = $section.find(".faq-home__tab");
      var $panels = $section.find(".faq-home__panel");
      var $targetPanel = $section.find("#" + targetId);

      $tabs.removeClass("is-active").attr("aria-selected", "false");
      $tab.addClass("is-active").attr("aria-selected", "true");

      $panels.removeClass("is-active").attr("hidden", true);
      $targetPanel.addClass("is-active").removeAttr("hidden");
    });

    $document.on("keydown", ".faq-home__tab", function (e) {
      var $tabs = $(this).closest(".faq-home__menu").find(".faq-home__tab");
      var index = $tabs.index(this);
      var nextIndex = index;

      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        nextIndex = (index + 1) % $tabs.length;
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        nextIndex = (index - 1 + $tabs.length) % $tabs.length;
      } else {
        return;
      }

      $tabs.eq(nextIndex).trigger("focus").trigger("click");
    });

    $document.on("click", ".faq-home__trigger", function () {
      var $trigger = $(this);
      var $item = $trigger.closest(".faq-home__item");
      var $panel = $item.closest(".faq-home__panel");
      var $answer = $item.find(".faq-home__answer-wrap");
      var isOpen = $item.hasClass("is-open");

      $panel.find(".faq-home__item").not($item).each(function () {
        var $other = $(this);
        $other.removeClass("is-open");
        $other.find(".faq-home__trigger").attr("aria-expanded", "false");
        $other
          .find(".faq-home__answer-wrap")
          .removeClass("is-open")
          .stop(true, true)
          .slideUp(240, function () {
            $(this).attr("hidden", true);
          });
      });

      if (isOpen === true) {
        $item.removeClass("is-open");
        $trigger.attr("aria-expanded", "false");
        $answer
          .removeClass("is-open")
          .stop(true, true)
          .slideUp(240, function () {
            $(this).attr("hidden", true);
          });
      } else {
        $item.addClass("is-open");
        $trigger.attr("aria-expanded", "true");
        $answer
          .removeAttr("hidden")
          .addClass("is-open")
          .stop(true, true)
          .hide()
          .slideDown(240);
      }
    });
  }

  /*--------------------------------------------------------------
  10. Testimonial Home Slider
  --------------------------------------------------------------*/
  function testimonialHomeSlider() {
    var $section = $(".testimonial-home");
    if ($section.length === 0) {
      return;
    }

    function showSlide($container, nextIndex) {
      var $slides = $container.find(".testimonial-home__slide");
      var total = $slides.length;
      if (total === 0) {
        return;
      }

      var targetIndex = ((nextIndex % total) + total) % total;
      $slides.each(function (idx) {
        var $slide = $(this);
        var isTarget = idx === targetIndex;
        $slide
          .toggleClass("is-active", isTarget)
          .attr("aria-hidden", isTarget ? "false" : "true");
        if (isTarget) {
          $slide.removeAttr("hidden");
        } else {
          $slide.attr("hidden", true);
        }
      });
    }

    $document.on("click", ".testimonial-home__nav", function () {
      var $btn = $(this);
      var $container = $btn.closest(".testimonial-home");
      var $slides = $container.find(".testimonial-home__slide");
      var currentIndex = $slides.index($slides.filter(".is-active"));
      var step = $btn.hasClass("testimonial-home__nav--next") ? 1 : -1;

      showSlide($container, currentIndex + step);
    });
  }

  /*--------------------------------------------------------------
  11. Commercial Service Nav
  --------------------------------------------------------------*/
  function serviceCommercialNav() {
    var $section = $(".service-commercial");
    if ($section.length === 0) {
      return;
    }

    var $links = $section.find(".service-commercial__nav-link");
    var $cards = $section.find(".service-commercial__card");

    function setActiveLink(targetId) {
      $links.each(function () {
        var $link = $(this);
        var isMatch = $link.attr("href") === "#" + targetId;
        $link.toggleClass("is-active", isMatch);
        if (isMatch === true) {
          $link.attr("aria-current", "true");
        } else {
          $link.removeAttr("aria-current");
        }
      });
    }

    $document.on("click", ".service-commercial__nav-link", function (e) {
      var $link = $(this);
      var href = $link.attr("href");
      if (!href || href.charAt(0) !== "#") {
        return;
      }

      var $target = $(href);
      if ($target.length === 0) {
        return;
      }

      e.preventDefault();
      setActiveLink(href.slice(1));
      $("html, body").stop(true).animate(
        {
          scrollTop: $target.offset().top - 110,
        },
        450,
      );
    });

    if (typeof IntersectionObserver !== "undefined" && $cards.length > 0) {
      var observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting === true) {
              var id = $(entry.target).attr("id");
              if (id) {
                setActiveLink(id);
              }
            }
          });
        },
        {
          rootMargin: "-25% 0px -55% 0px",
          threshold: 0,
        },
      );

      $cards.each(function () {
        observer.observe(this);
      });
    }
  }

  /*--------------------------------------------------------------
  12. Commercial Project Tabs
  --------------------------------------------------------------*/
  function projectCommercialTabs() {
    var $section = $(".project-commercial");
    if ($section.length === 0) {
      return;
    }

    function activateTab($container, $tab) {
      var targetId = $tab.attr("aria-controls");
      var $tabs = $container.find(".project-commercial__tab");
      var $panels = $container.find(".project-commercial__panel");

      $tabs
        .removeClass("is-active")
        .attr("aria-selected", "false")
        .attr("tabindex", "-1");
      $tab
        .addClass("is-active")
        .attr("aria-selected", "true")
        .attr("tabindex", "0");

      $panels.removeClass("is-active").attr("hidden", true);
      if (targetId) {
        $container
          .find("#" + targetId)
          .addClass("is-active")
          .removeAttr("hidden");
      }
    }

    $document.on("click", ".project-commercial__tab", function () {
      var $tab = $(this);
      var $container = $tab.closest(".project-commercial");
      activateTab($container, $tab);
    });

    $document.on("keydown", ".project-commercial__tab", function (e) {
      var key = e.key;
      if (
        key !== "ArrowRight" &&
        key !== "ArrowLeft" &&
        key !== "Home" &&
        key !== "End"
      ) {
        return;
      }

      var $tab = $(this);
      var $container = $tab.closest(".project-commercial");
      var $tabs = $container.find(".project-commercial__tab");
      var total = $tabs.length;
      if (total === 0) {
        return;
      }

      var currentIndex = $tabs.index($tab);
      var nextIndex = currentIndex;

      if (key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % total;
      } else if (key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + total) % total;
      } else if (key === "Home") {
        nextIndex = 0;
      } else if (key === "End") {
        nextIndex = total - 1;
      }

      e.preventDefault();
      var $nextTab = $tabs.eq(nextIndex);
      activateTab($container, $nextTab);
      $nextTab.trigger("focus");
    });
  }

  /*--------------------------------------------------------------
  13. Commercial FAQ Accordion
  --------------------------------------------------------------*/
  function faqCommercialAccordion() {
    var $section = $(".faq-commercial");
    if ($section.length === 0) {
      return;
    }

    $document.on("click", ".faq-commercial__trigger", function () {
      var $trigger = $(this);
      var $item = $trigger.closest(".faq-commercial__item");
      var $list = $item.closest(".faq-commercial__list");
      var $panel = $item.find(".faq-commercial__panel");
      var isOpen = $item.hasClass("is-open");

      $list.find(".faq-commercial__item").not($item).each(function () {
        var $other = $(this);
        $other.removeClass("is-open");
        $other.find(".faq-commercial__trigger").attr("aria-expanded", "false");
        $other
          .find(".faq-commercial__panel")
          .stop(true, true)
          .slideUp(240, function () {
            $(this).attr("hidden", true);
          });
      });

      if (isOpen === true) {
        $item.removeClass("is-open");
        $trigger.attr("aria-expanded", "false");
        $panel.stop(true, true).slideUp(240, function () {
          $(this).attr("hidden", true);
        });
      } else {
        $item.addClass("is-open");
        $trigger.attr("aria-expanded", "true");
        $panel.removeAttr("hidden").stop(true, true).hide().slideDown(240);
      }
    });
  }

  /*--------------------------------------------------------------
  14. Topbar Language Dropdown
  --------------------------------------------------------------*/
  function topbarLanguageDropdown() {
    var $lang = $(".site-topbar__lang");
    if ($lang.length === 0) {
      return;
    }

    function closeAll() {
      $lang.removeClass("site-topbar__lang--open");
      $lang.find(".site-topbar__lang-btn").attr("aria-expanded", "false");
    }

    $document.on("click", ".site-topbar__lang-btn", function (e) {
      e.stopPropagation();
      var $btn = $(this);
      var $wrapper = $btn.closest(".site-topbar__lang");
      var willOpen = !$wrapper.hasClass("site-topbar__lang--open");

      closeAll();

      if (willOpen === true) {
        $wrapper.addClass("site-topbar__lang--open");
        $btn.attr("aria-expanded", "true");
      }
    });

    $document.on("click", ".site-topbar__lang-option", function () {
      var $option = $(this);
      var $wrapper = $option.closest(".site-topbar__lang");
      var selectedText = $.trim($option.text());

      $wrapper.find(".site-topbar__lang-label").text(selectedText);
      $wrapper
        .find(".site-topbar__lang-option")
        .removeClass("is-active")
        .attr("aria-selected", "false");
      $option.addClass("is-active").attr("aria-selected", "true");
      $wrapper.removeClass("site-topbar__lang--open");
      $wrapper
        .find(".site-topbar__lang-btn")
        .attr("aria-expanded", "false")
        .trigger("focus");
    });

    $document.on("click.topbarLang", function (e) {
      if ($(e.target).closest(".site-topbar__lang").length === 0) {
        closeAll();
      }
    });

    $document.on("keydown.topbarLang", function (e) {
      if (e.key === "Escape") {
        closeAll();
      }
    });
  }

  /*--------------------------------------------------------------
  15. Solar Service Tabs
  --------------------------------------------------------------*/
  function serviceSolarTabs() {
    var $section = $(".service-solar");
    if ($section.length === 0) {
      return;
    }

    function activateTab($container, $tab) {
      var targetId = $tab.attr("aria-controls");
      if (!targetId) {
        return;
      }

      $container
        .find(".service-solar__tab")
        .removeClass("is-active")
        .attr({ "aria-selected": "false", tabindex: "-1" });
      $tab
        .addClass("is-active")
        .attr({ "aria-selected": "true", tabindex: "0" });

      $container
        .find(".service-solar__panel")
        .removeClass("is-active")
        .attr("hidden", true);
      $container
        .find("#" + targetId)
        .addClass("is-active")
        .removeAttr("hidden");
    }

    $document.on("click", ".service-solar__tab", function () {
      var $tab = $(this);
      var $container = $tab.closest(".service-solar");
      activateTab($container, $tab);
    });

    $document.on("keydown", ".service-solar__tab", function (e) {
      var key = e.key;
      if (
        key !== "ArrowRight" &&
        key !== "ArrowLeft" &&
        key !== "Home" &&
        key !== "End"
      ) {
        return;
      }

      var $tab = $(this);
      var $container = $tab.closest(".service-solar");
      var $tabs = $container.find(".service-solar__tab");
      var total = $tabs.length;
      if (total === 0) {
        return;
      }

      var currentIndex = $tabs.index($tab);
      var nextIndex = currentIndex;

      if (key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % total;
      } else if (key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + total) % total;
      } else if (key === "Home") {
        nextIndex = 0;
      } else if (key === "End") {
        nextIndex = total - 1;
      }

      e.preventDefault();
      var $nextTab = $tabs.eq(nextIndex);
      activateTab($container, $nextTab);
      $nextTab.trigger("focus");
    });
  }

  /*--------------------------------------------------------------
  16. Solar Testimonial Slider
  --------------------------------------------------------------*/
  function testimonialSolarSlider() {
    var $section = $(".testimonial-solar");
    if ($section.length === 0) {
      return;
    }

    function activateSlide($container, slideIndex) {
      var $dots = $container.find(".testimonial-solar__dot");
      var $slides = $container.find(".testimonial-solar__slide");
      var $authors = $container.find(".testimonial-solar__author");

      $dots.removeClass("is-active").attr("aria-pressed", "false");
      $dots
        .filter('[data-slide="' + slideIndex + '"]')
        .addClass("is-active")
        .attr("aria-pressed", "true");

      $slides.removeClass("is-active").attr("hidden", true);
      $slides
        .filter('[data-slide="' + slideIndex + '"]')
        .addClass("is-active")
        .removeAttr("hidden");

      $authors.removeClass("is-active").attr("hidden", true);
      $authors
        .filter('[data-slide="' + slideIndex + '"]')
        .addClass("is-active")
        .removeAttr("hidden");
    }

    $document.on("click", ".testimonial-solar__dot", function () {
      var $dot = $(this);
      var slideIndex = $dot.attr("data-slide");
      var $container = $dot.closest(".testimonial-solar");
      activateSlide($container, slideIndex);
    });

    $document.on("keydown", ".testimonial-solar__dot", function (e) {
      var key = e.key;
      if (
        key !== "ArrowRight" &&
        key !== "ArrowLeft" &&
        key !== "Home" &&
        key !== "End"
      ) {
        return;
      }

      var $dot = $(this);
      var $container = $dot.closest(".testimonial-solar");
      var $dots = $container.find(".testimonial-solar__dot");
      var total = $dots.length;
      if (total === 0) {
        return;
      }

      var currentIndex = $dots.index($dot);
      var nextIndex = currentIndex;

      if (key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % total;
      } else if (key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + total) % total;
      } else if (key === "Home") {
        nextIndex = 0;
      } else if (key === "End") {
        nextIndex = total - 1;
      }

      e.preventDefault();
      var $nextDot = $dots.eq(nextIndex);
      activateSlide($container, $nextDot.attr("data-slide"));
      $nextDot.trigger("focus");
    });
  }

  /*--------------------------------------------------------------
  17. Solar Pricing Tabs
  --------------------------------------------------------------*/
  function pricingSolarTabs() {
    var $section = $(".pricing-solar");
    if ($section.length === 0) {
      return;
    }

    function activateTab($container, $tab) {
      var targetId = $tab.attr("aria-controls");
      if (!targetId) {
        return;
      }

      $container
        .find(".pricing-solar__tab")
        .removeClass("is-active")
        .attr({ "aria-selected": "false", tabindex: "-1" });
      $tab
        .addClass("is-active")
        .attr({ "aria-selected": "true", tabindex: "0" });

      $container
        .find(".pricing-solar__panel")
        .removeClass("is-active")
        .attr("hidden", true);
      $container
        .find("#" + targetId)
        .addClass("is-active")
        .removeAttr("hidden");
    }

    $document.on("click", ".pricing-solar__tab", function () {
      var $tab = $(this);
      var $container = $tab.closest(".pricing-solar");
      activateTab($container, $tab);
    });

    $document.on("keydown", ".pricing-solar__tab", function (e) {
      var key = e.key;
      if (
        key !== "ArrowUp" &&
        key !== "ArrowDown" &&
        key !== "ArrowRight" &&
        key !== "ArrowLeft" &&
        key !== "Home" &&
        key !== "End"
      ) {
        return;
      }

      var $tab = $(this);
      var $container = $tab.closest(".pricing-solar");
      var $tabs = $container.find(".pricing-solar__tab");
      var total = $tabs.length;
      if (total === 0) {
        return;
      }

      var currentIndex = $tabs.index($tab);
      var nextIndex = currentIndex;

      if (key === "ArrowDown" || key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % total;
      } else if (key === "ArrowUp" || key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + total) % total;
      } else if (key === "Home") {
        nextIndex = 0;
      } else if (key === "End") {
        nextIndex = total - 1;
      }

      e.preventDefault();
      var $nextTab = $tabs.eq(nextIndex);
      activateTab($container, $nextTab);
      $nextTab.trigger("focus");
    });
  }

  /*--------------------------------------------------------------
  18. Service Details FAQ
  --------------------------------------------------------------*/
  function serviceDetailsFaq() {
    var $section = $(".service-details");
    if ($section.length === 0) {
      return;
    }

    $document.on("click", ".service-details__faq-trigger", function () {
      var $trigger = $(this);
      var $item = $trigger.closest(".service-details__faq-item");
      var $accordion = $item.closest(".service-details__faq");
      var targetId = $trigger.attr("aria-controls");
      var isOpen = $trigger.attr("aria-expanded") === "true";

      $accordion.find(".service-details__faq-item").removeClass("is-active");
      $accordion
        .find(".service-details__faq-trigger")
        .attr("aria-expanded", "false");
      $accordion.find(".service-details__faq-panel").attr("hidden", true);

      if (!isOpen) {
        $item.addClass("is-active");
        $trigger.attr("aria-expanded", "true");
        if (targetId) {
          $accordion.find("#" + targetId).removeAttr("hidden");
        }
      }
    });
  }

  /*--------------------------------------------------------------
  19. FAQ Page Accordion
  --------------------------------------------------------------*/
  function faqPageAccordion() {
    var $section = $(".faq-page");
    if ($section.length === 0) {
      return;
    }

    $document.on("click", ".faq-page__trigger", function () {
      var $trigger = $(this);
      var $item = $trigger.closest(".faq-page__item");
      var $col = $item.closest(".faq-page__col");
      var targetId = $trigger.attr("aria-controls");
      var isOpen = $trigger.attr("aria-expanded") === "true";

      $col.find(".faq-page__item").removeClass("is-active");
      $col.find(".faq-page__trigger").attr("aria-expanded", "false");
      $col.find(".faq-page__panel").attr("hidden", true);

      if (!isOpen) {
        $item.addClass("is-active");
        $trigger.attr("aria-expanded", "true");
        if (targetId) {
          $col.find("#" + targetId).removeAttr("hidden");
        }
      }
    });
  }

  /*--------------------------------------------------------------
  20. Blog Standard Slider
  --------------------------------------------------------------*/
  function blogStandardSlider() {
    var $sliders = $(".blog-standard__thumb--slider");
    if ($sliders.length === 0) {
      return;
    }

    $document.on("click", ".blog-standard__slider-btn", function () {
      var $btn = $(this);
      var $media = $btn.closest(".blog-standard__media");
      var $slides = $media.find(".blog-standard__slide");
      var total = $slides.length;
      if (total < 2) {
        return;
      }

      var currentIndex = $slides.index($slides.filter(".is-active"));
      if (currentIndex === -1) {
        currentIndex = 0;
      }

      var direction = $btn.hasClass("blog-standard__slider-btn--prev") ? -1 : 1;
      var nextIndex = (currentIndex + direction + total) % total;

      $slides.removeClass("is-active").attr("aria-hidden", "true");
      $slides.eq(nextIndex).addClass("is-active").attr("aria-hidden", "false");
    });
  }

  /*--------------------------------------------------------------
  21. Choose Us Emergency Tabs
  --------------------------------------------------------------*/
  function chooseUsEmergencyTabs() {
    var $section = $(".choose-us-emergency");
    if ($section.length === 0) {
      return;
    }

    function activateStep($container, $step) {
      var stepId = $step.attr("data-step");
      if (!stepId) {
        return;
      }

      $container
        .find(".choose-us-emergency__step")
        .removeClass("choose-us-emergency__step--active")
        .attr({ "aria-selected": "false", tabindex: "-1" });
      $step
        .addClass("choose-us-emergency__step--active")
        .attr({ "aria-selected": "true", tabindex: "0" });

      $container
        .find(".choose-us-emergency__intro-panel")
        .removeClass("choose-us-emergency__intro-panel--active")
        .attr("hidden", true);
      $container
        .find('.choose-us-emergency__intro-panel[data-step="' + stepId + '"]')
        .addClass("choose-us-emergency__intro-panel--active")
        .removeAttr("hidden");

      $container
        .find(".choose-us-emergency__person")
        .removeClass("choose-us-emergency__person--active")
        .attr("aria-hidden", "true");
      $container
        .find('.choose-us-emergency__person[data-step="' + stepId + '"]')
        .addClass("choose-us-emergency__person--active")
        .attr("aria-hidden", "false");
    }

    $document.on("click", ".choose-us-emergency__step", function () {
      var $step = $(this);
      var $container = $step.closest(".choose-us-emergency");
      activateStep($container, $step);
    });

    $document.on("keydown", ".choose-us-emergency__step", function (e) {
      var key = e.key;
      if (
        key !== "ArrowUp" &&
        key !== "ArrowDown" &&
        key !== "ArrowRight" &&
        key !== "ArrowLeft" &&
        key !== "Home" &&
        key !== "End" &&
        key !== "Enter" &&
        key !== " "
      ) {
        return;
      }

      var $step = $(this);
      var $container = $step.closest(".choose-us-emergency");

      if (key === "Enter" || key === " ") {
        e.preventDefault();
        activateStep($container, $step);
        return;
      }

      var $steps = $container.find(".choose-us-emergency__step");
      var total = $steps.length;
      if (total === 0) {
        return;
      }

      var currentIndex = $steps.index($step);
      var nextIndex = currentIndex;

      if (key === "ArrowDown" || key === "ArrowRight") {
        nextIndex = (currentIndex + 1) % total;
      } else if (key === "ArrowUp" || key === "ArrowLeft") {
        nextIndex = (currentIndex - 1 + total) % total;
      } else if (key === "Home") {
        nextIndex = 0;
      } else if (key === "End") {
        nextIndex = total - 1;
      }

      e.preventDefault();
      var $nextStep = $steps.eq(nextIndex);
      activateStep($container, $nextStep);
      $nextStep.trigger("focus");
    });
  }

  /*--------------------------------------------------------------
  22. Scroll Up
  --------------------------------------------------------------*/
  function scrollUp() {
    var $scrollUp = $(".ak-scrollup");
    if (!$scrollUp.length) return;

    var scrollPending = false;
    var isShown = false;

    function updateScrollUp() {
      var scrollTop = $window.scrollTop();
      var maxScroll = Math.max(0, $document.height() - $window.height());
      var progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;
      $scrollUp.css("--scroll-progress", progress.toFixed(4));
      var shouldShow = scrollTop >= 300;
      if (shouldShow !== isShown) {
        isShown = shouldShow;
        $scrollUp.toggleClass("ak-scrollup-show", shouldShow);
      }
    }

    $window.on("scroll.scrollUp resize.scrollUp", function () {
      if (scrollPending === true) return;
      scrollPending = true;
      requestAnimationFrame(function () {
        updateScrollUp();
        scrollPending = false;
      });
    });

    $document.on("click", ".ak-scrollup", function (e) {
      e.preventDefault();
      $("html, body")
        .stop(true)
        .animate({ scrollTop: 0 }, reduceMotion === true ? 0 : 600);
    });

    updateScrollUp();
  }
})(jQuery);
