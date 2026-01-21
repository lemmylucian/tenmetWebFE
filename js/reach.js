document.addEventListener("DOMContentLoaded", () => {
  const reachSection = document.querySelector(".reach-section");
  const counters = document.querySelectorAll(".reach-number");
  let hasAnimated = false;

  function animateCounter(counter) {
    const target = parseInt(counter.getAttribute("data-target"), 10);
    const duration = 1200;
    const start = performance.now();

    function update(time) {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = Math.floor(target * eased).toLocaleString();
      if (progress < 1) requestAnimationFrame(update);
    }

    requestAnimationFrame(update);
  }

  function startCounters() {
    if (hasAnimated) return;
    hasAnimated = true;
    counters.forEach(c => animateCounter(c));
  }

  const observer = new IntersectionObserver(
    entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        reachSection.classList.add("in-view");
        startCounters();
        observer.unobserve(reachSection);
      }
    }),
    { threshold: 0.3 }
  );

  observer.observe(reachSection);
});
