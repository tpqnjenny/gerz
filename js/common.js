$(function () {
  var $menuToggle = $(".menu-toggle");
  var $primaryNav = $("#primary-nav");
  var $siteHeader = $(".site-header");
  var isHome = $("body").hasClass("is-home");
  var lastScrollY = $(window).scrollTop();

  // footer year
  $("#current-year").text(new Date().getFullYear());

  // header menu
  $primaryNav.on("click", function (event) {
    var $submenuToggle = $(event.target).closest(".submenu-toggle");

    if ($submenuToggle.length) {
      var $navItem = $submenuToggle.closest(".nav-item");
      var isExpanded = $submenuToggle.attr("aria-expanded") === "true";

      $primaryNav.find(".submenu-toggle").attr("aria-expanded", "false");
      $primaryNav.find(".nav-item").removeClass("is-open");

      $submenuToggle.attr("aria-expanded", String(!isExpanded));
      $navItem.toggleClass("is-open", !isExpanded);
      return;
    }

    if ($(event.target).closest(".submenu a").length) {
      $primaryNav.find(".submenu-toggle").attr("aria-expanded", "false");
      $primaryNav.find(".nav-item").removeClass("is-open");
    }

    if ($(event.target).closest("a").length) {
      $menuToggle.attr("aria-expanded", "false");
      $menuToggle.find(".blind").text("메뉴 열기");
      $primaryNav.removeClass("is-open");
    }
  });

  // menu toggle
  $menuToggle.on("click", function () {
    var isExpanded = $menuToggle.attr("aria-expanded") === "true";

    $menuToggle.attr("aria-expanded", String(!isExpanded));
    $menuToggle.find(".blind").text(isExpanded ? "메뉴 열기" : "메뉴 닫기");
    $primaryNav.toggleClass("is-open", !isExpanded);
  });

  // header scroll
  $(window).on("scroll", function () {
    var currentScrollY = $(window).scrollTop();
    var menuOpen = $primaryNav.hasClass("is-open");

    if (menuOpen || currentScrollY <= 0) {
      $siteHeader.removeClass("is-hidden");
      $siteHeader.toggleClass("is-solid", !isHome || currentScrollY > 0);
      lastScrollY = currentScrollY;
      return;
    }

    if (Math.abs(currentScrollY - lastScrollY) < 6) {
      return;
    }

    if (currentScrollY > lastScrollY && currentScrollY > $siteHeader.outerHeight()) {
      $siteHeader.addClass("is-hidden");
    } else {
      $siteHeader.removeClass("is-hidden").addClass("is-solid");
    }

    lastScrollY = currentScrollY;
  });
});
