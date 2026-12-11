$(document).ready(function() {
  // Navbar burger toggle (unused until a navbar is added)
  $(".navbar-burger").click(function() {
    $(".navbar-burger").toggleClass("is-active");
    $(".navbar-menu").toggleClass("is-active");
  });

  // Attach Bulma carousels/sliders if any are added later
  if (window.bulmaCarousel) {
    bulmaCarousel.attach('.carousel', {
      slidesToScroll: 1, slidesToShow: 3, loop: true, infinite: true, autoplay: false
    });
  }
  if (window.bulmaSlider) { bulmaSlider.attach(); }
});
