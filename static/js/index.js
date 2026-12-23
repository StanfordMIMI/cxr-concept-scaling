document.addEventListener('DOMContentLoaded', function() {
  const figure = document.querySelector('.study-design-figure');
  if (!figure) return;

  const image = figure.querySelector('img');
  if (!image) return;

  function fitStudyDesignFigure() {
    figure.style.removeProperty('max-width');
    const viewportHeight = window.innerHeight;

    while (true) {
      const { width, height } = figure.getBoundingClientRect();
      const imageHeight = image.getBoundingClientRect().height;
      if (height <= viewportHeight || !imageHeight) return;

      // Reserve the caption's current height, then recheck in case it wraps.
      const captionHeight = height - imageHeight;
      const imageSpace = viewportHeight - captionHeight;
      const fittedWidth = Math.floor(width * imageSpace / imageHeight);
      if (fittedWidth < 1 || fittedWidth >= width) {
        // The caption needs more room than this viewport can provide.
        figure.style.removeProperty('max-width');
        return;
      }

      figure.style.maxWidth = `${fittedWidth}px`;
    }
  }

  fitStudyDesignFigure();
  window.addEventListener('resize', fitStudyDesignFigure);
  if (document.fonts) document.fonts.ready.then(fitStudyDesignFigure);
});

document.addEventListener('DOMContentLoaded', function() {
  const preview = document.querySelector('img[data-full-src]');
  if (!preview) return;

  async function loadFullFigure() {
    // Give the preview a head start before requesting the larger SVG.
    await preview.decode().catch(() => {});

    const fullFigure = preview.cloneNode(false);
    fullFigure.removeAttribute('data-full-src');
    fullFigure.fetchPriority = 'low';
    fullFigure.src = preview.dataset.fullSrc;

    try {
      await fullFigure.decode();
    } catch {
      return; // Keep the PNG if the SVG cannot be displayed.
    }
    preview.replaceWith(fullFigure);
  }

  if (!('IntersectionObserver' in window)) {
    loadFullFigure();
    return;
  }

  const observer = new IntersectionObserver(function([entry]) {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    loadFullFigure();
  }, { rootMargin: '200px 0px' });
  observer.observe(preview);
});

document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.sigmoid-gallery').forEach(function(gallery) {
    const galleryImage = gallery.querySelector('.sigmoid-gallery-main-image');
    const thumbnails = gallery.querySelectorAll('.sigmoid-gallery-thumbnail');

    thumbnails.forEach(function(thumbnail) {
      thumbnail.addEventListener('click', function() {
        galleryImage.src = thumbnail.querySelector('img').src;
        galleryImage.alt = thumbnail.dataset.alt;

        thumbnails.forEach(function(item) {
          const isSelected = item === thumbnail;
          item.classList.toggle('is-active', isSelected);
          item.setAttribute('aria-pressed', String(isSelected));
        });
      });
    });
  });
});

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
