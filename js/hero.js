// Hero slider data
const slides = [
  {
    title: "Early Childhood Development",
    text:
      "We invest in the earliest years of life, ensuring children grow up in safe, " +
      "nurturing environments with rich play-based learning and responsive care.",
    image: "assets/img/img-1.jpg"
  },
  {
    title: "Inclusive Education",
    text:
      "Every child, regardless of ability, gender, language or background, deserves to " +
      "learn, participate and thrive in classrooms that welcome and support diversity.",
    image: "assets/img/img-6.jpeg"
  },
  {
    title: "Girls Education",
    text:
      "We champion girls’ rights to learn, lead and shape their futures, addressing the " +
      "barriers that keep them out of school and out of opportunities.",
    image: "assets/img/img-3.png"
  },
  {
    title: "Education Financing",
    text:
      "Children must be safe at home, in school and in their communities. " +
      "We work with partners to prevent violence, abuse and exploitation in all forms through resource mobilization.",
    image: "assets/img/img-5.jpg"
  },
  {
    title: "Quality Learning Environment",
    text:
      "Quality learning happens in spaces that are safe, inclusive, well-resourced and led " +
      "by trained, supported teachers with strong community engagement.",
    image: "assets/img/img-2.png"
  }
];

// DOM elements
const heroSlider = document.getElementById("heroSlider");
const heroHeading = document.getElementById("heroHeading");
const heroParagraph = document.getElementById("heroParagraph");
const prevBtn = document.getElementById("prevSlide");
const nextBtn = document.getElementById("nextSlide");
const progressContainer = document.getElementById("heroProgress");
const progressSegments = progressContainer.querySelectorAll(".progress-segment");

let currentSlide = 0;
let autoSlideTimer = null;
const AUTO_SLIDE_INTERVAL = 8000; // 8 seconds

function renderSlide(index) {
  const slide = slides[index];

  // Update background image
  heroSlider.style.backgroundImage = `url('${slide.image}')`;

  // Update text
  heroHeading.textContent = slide.title;
  heroParagraph.textContent = slide.text;

  // Update progress bar active state
  progressSegments.forEach((seg, i) => {
    seg.classList.toggle("active", i === index);
  });

  currentSlide = index;
}

/* Navigation functions */
function showNextSlide() {
  const nextIndex = (currentSlide + 1) % slides.length;
  renderSlide(nextIndex);
  resetAutoSlide();
}

function showPrevSlide() {
  const prevIndex = (currentSlide - 1 + slides.length) % slides.length;
  renderSlide(prevIndex);
  resetAutoSlide();
}

/* Auto slide */
function startAutoSlide() {
  stopAutoSlide();
  autoSlideTimer = setInterval(showNextSlide, AUTO_SLIDE_INTERVAL);
}

function stopAutoSlide() {
  if (autoSlideTimer) {
    clearInterval(autoSlideTimer);
    autoSlideTimer = null;
  }
}

function resetAutoSlide() {
  startAutoSlide();
}

/* Event listeners */
if (nextBtn) {
  nextBtn.addEventListener("click", showNextSlide);
}
if (prevBtn) {
  prevBtn.addEventListener("click", showPrevSlide);
}

// Clicking progress segments to jump to slide
progressSegments.forEach((seg) => {
  seg.addEventListener("click", () => {
    const index = parseInt(seg.dataset.slide, 10);
    renderSlide(index);
    resetAutoSlide();
  });
});

/* Initialize */
document.addEventListener("DOMContentLoaded", () => {
  // Fallback if images not set yet: you can keep or remove
  renderSlide(0);
  startAutoSlide();
});
