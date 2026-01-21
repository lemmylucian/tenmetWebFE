document.addEventListener("DOMContentLoaded", () => {
  const heroes = document.querySelectorAll(".page-hero");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          // optional: stop observing after first reveal
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  heroes.forEach((hero) => observer.observe(hero));
});
