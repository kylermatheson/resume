document.getElementById('year').textContent = new Date().getFullYear();

const carousel = document.querySelector('.toolkit-carousel');
const track = carousel?.querySelector('.toolkit-track');
const slides = carousel ? [...carousel.querySelectorAll('.toolkit-slide')] : [];
const progress = carousel ? [...carousel.querySelectorAll('.toolkit-progress span')] : [];
let activeSlide = 0;
let carouselTimer;

function showSlide(index) {
  activeSlide = (index + slides.length) % slides.length;
  track.style.transform = `translateX(-${activeSlide * 100}%)`;
  progress.forEach((indicator, i) => indicator.classList.toggle('is-active', i === activeSlide));
}

function startCarousel() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || slides.length < 2) return;
  clearInterval(carouselTimer);
  carouselTimer = setInterval(() => showSlide(activeSlide + 1), 3200);
}

if (carousel) {
  showSlide(0);
  carousel.addEventListener('mouseenter', () => clearInterval(carouselTimer));
  carousel.addEventListener('mouseleave', startCarousel);
  carousel.addEventListener('focusin', () => clearInterval(carouselTimer));
  carousel.addEventListener('focusout', startCarousel);
  startCarousel();
}
