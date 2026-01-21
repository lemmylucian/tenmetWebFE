document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".members-section");
  const track = document.querySelector(".members-track");
  const prevBtn = document.querySelector(".members-control-prev");
  const nextBtn = document.querySelector(".members-control-next");

  if (!section || !track) return;

  // 👇 40 logos: update these paths to your real files
  const logoBasePath = "./members/"; // e.g. /images/members/
  const logos = [
    "logo1.jpg",
    "logo2.jpg",
    "logo3.jpg",
    "logo4.png",
    "logo5.png",
    "logo6.png",
    "logo7.png",
    "logo8.png",
    "logo9.png",
    "logo10.jpg",
    "logo11.jpg",
    "logo12.png",
    "logo13.jpg",
    "logo14.png",
    "logo15.png",
    "logo16.png",
    "logo17.png",
    "logo18.jpg",
    "logo19.png",
    "logo20.jpg",
    "logo21.jpg",
    "logo22.png",
    "logo23.png",
    "logo24.jpg",
    "logo25.jpg",
    "logo26.png",
    "logo27.jpg",
    "logo28.png",
    "logo29.jpg",
    "logo30.png",
    "logo31.jpg",
    "logo32.jpg",
    "logo33.png",
    "logo34.png",
    "logo35.png",
    "logo36.jpg",
    "logo37.png",
    "logo38.png",
    "logo39.jpg",
    "logo40.png"
  ];

  const logosPerSlide = 10;

  // --- Build slides dynamically (4 slides × 10 logos) ---
  for (let i = 0; i < logos.length; i += logosPerSlide) {
    const slide = document.createElement("div");
    slide.className = "member-slide";

    const slice = logos.slice(i, i + logosPerSlide);
    slice.forEach((fileName, index) => {
      const logoWrapper = document.createElement("div");
logoWrapper.className = "member-logo";

const img = document.createElement("img");
img.src = logoBasePath + fileName;
img.alt = `Member ${i + index + 1}`;

logoWrapper.appendChild(img);
slide.appendChild(logoWrapper);

    });

    track.appendChild(slide);
  }

  // After building slides
  const slides = Array.from(document.querySelectorAll(".member-slide"));
  if (slides.length === 0) return;

  let currentIndex = 0;
  const totalSlides = slides.length;
  let autoPlayTimer;

  function updateSlider(index) {
    const safeIndex = (index + totalSlides) % totalSlides;
    currentIndex = safeIndex;
    const offset = -safeIndex * 100;
    track.style.transform = `translateX(${offset}%)`;
  }

  function nextSlide() {
    updateSlider(currentIndex + 1);
  }

  function prevSlide() {
    updateSlider(currentIndex - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    autoPlayTimer = setInterval(nextSlide, 4500);
  }

  function stopAutoplay() {
    if (autoPlayTimer) clearInterval(autoPlayTimer);
  }

  // Controls
  nextBtn?.addEventListener("click", () => {
    nextSlide();
    startAutoplay();
  });

  prevBtn?.addEventListener("click", () => {
    prevSlide();
    startAutoplay();
  });

  // Pause on hover
  section.addEventListener("mouseenter", stopAutoplay);
  section.addEventListener("mouseleave", startAutoplay);

  // Intersection Observer for slide+fade-in animation
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          section.classList.add("in-view");
          startAutoplay();
          observer.unobserve(section);
        }
      });
    },
    { threshold: 0.3 }
  );

  observer.observe(section);
});
