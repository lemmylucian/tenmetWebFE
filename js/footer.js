document.addEventListener("DOMContentLoaded", () => {
  // Dynamic year
  const yearSpan = document.getElementById("footerYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const footer = document.getElementById("site-footer");
  const backToTopBtn = document.getElementById("backToTop");

  if (!footer || !backToTopBtn) return;

  // Show footer animation + back-to-top when footer enters viewport
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          footer.classList.add("in-view");
          backToTopBtn.classList.add("visible");
        } else {
          backToTopBtn.classList.remove("visible");
        }
      });
    },
    { threshold: 0.2 }
  );

  observer.observe(footer);

  // Smooth scroll to top
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});
