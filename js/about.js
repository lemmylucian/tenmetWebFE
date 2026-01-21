// ABOUT TENMET – scroll-triggered animation
document.addEventListener("DOMContentLoaded", () => {
  const aboutSection = document.querySelector(".about-tenmet");
  if (!aboutSection) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          aboutSection.classList.add("in-view");
          // Once animated, you can unobserve to avoid repeated triggers
          observer.unobserve(aboutSection);
        }
      });
    },
    {
      threshold: 0.35
    }
  );

  observer.observe(aboutSection);
});
