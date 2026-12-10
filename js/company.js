// section reveal
$(function () {
  var $sections = $("main > section");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!$sections.length || reduced) {
    return;
  }

  $sections.each(function () {
    var $section = $(this);

    $section.addClass("is-animate");
    $section.find(".cont_inner").children().not(".clients_box").add($section.find(".clients_item")).each(function (index) {
      this.style.transitionDelay = Math.min(index * 80, 1100) + "ms";
    });
  });

  $sections[0].offsetHeight;

  var check = function () {
    var line = window.innerHeight * (2 / 3);
    var remaining = Math.max(0, document.documentElement.scrollHeight - window.innerHeight - window.scrollY);
    var pending = false;

    $sections.each(function () {
      var $section = $(this);

      if ($section.hasClass("is-in")) {
        return;
      }

      pending = true;

      var title = this.querySelector(".sub_title") || this;
      var top = title.getBoundingClientRect().top;

      if (top <= line || top - line > remaining) {
        $section.addClass("is-in");
      }
    });

    if (!pending) {
      $(window).off("scroll.reveal resize.reveal");
    }
  };

  $(window).on("scroll.reveal resize.reveal", check);
  requestAnimationFrame(function () {
    requestAnimationFrame(check);
  });
});
