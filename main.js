/**
 * Perfect Campaign - Slide Deck Presentation Engine
 * Handles slide transitions, navigation buttons, keyboard events, and progress bar
 */

document.addEventListener('DOMContentLoaded', () => {
  const slides = document.querySelectorAll('.slide-section');
  const totalSlides = slides.length;
  let currentSlideIndex = 0;

  const currentNumEl = document.querySelector('.current-num');
  const totalNumEl = document.querySelector('.total-num');
  const progressBar = document.querySelector('.deck-progress-bar');
  const dotsContainer = document.querySelectorAll('.slide-dot-indicators');

  if (totalNumEl) {
    totalNumEl.textContent = String(totalSlides).padStart(2, '0');
  }

  // Create indicator dots for each slide bottom bar
  dotsContainer.forEach(container => {
    container.innerHTML = '';
    for (let i = 0; i < totalSlides; i++) {
      const dot = document.createElement('button');
      dot.className = `dot-btn ${i === 0 ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      container.appendChild(dot);
    }
  });

  function updateSlideState() {
    slides.forEach((slide, idx) => {
      if (idx === currentSlideIndex) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });

    // Update Counter
    if (currentNumEl) {
      currentNumEl.textContent = String(currentSlideIndex + 1).padStart(2, '0');
    }

    // Update Progress Bar
    if (progressBar) {
      const progressPercent = ((currentSlideIndex + 1) / totalSlides) * 100;
      progressBar.style.width = `${progressPercent}%`;
    }

    // Update Dots
    document.querySelectorAll('.slide-dot-indicators').forEach(container => {
      const dots = container.querySelectorAll('.dot-btn');
      dots.forEach((dot, idx) => {
        if (idx === currentSlideIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    });

    // Scroll smoothly to top of viewport if needed
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goToSlide(index) {
    if (index >= 0 && index < totalSlides) {
      currentSlideIndex = index;
      updateSlideState();
    }
  }

  function nextSlide() {
    if (currentSlideIndex < totalSlides - 1) {
      currentSlideIndex++;
      updateSlideState();
    } else {
      // Loop back to start or go to Channelplay contact
      window.location.href = "https://www.channelplay.in/contact-us";
    }
  }

  function prevSlide() {
    if (currentSlideIndex > 0) {
      currentSlideIndex--;
      updateSlideState();
    }
  }

  // Hook up Next and Prev buttons in all slides
  document.querySelectorAll('.btn-nav-next').forEach(btn => {
    btn.addEventListener('click', nextSlide);
  });

  document.querySelectorAll('.btn-nav-prev').forEach(btn => {
    btn.addEventListener('click', prevSlide);
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        nextSlide();
      }
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      if (e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        prevSlide();
      }
    }
  });

  // Initialize
  updateSlideState();
});
