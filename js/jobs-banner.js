document.addEventListener("DOMContentLoaded", () => {
  const jobsHero = document.getElementById("jobsHero");
  if (!jobsHero) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          jobsHero.classList.add("in-view");
          // Once animated in, no need to observe again:
          observer.unobserve(jobsHero);
        }
      });
    },
    { threshold: 0.2 }
  );

  observer.observe(jobsHero);
});
