document.addEventListener("DOMContentLoaded", () => {
  const contactHero = document.getElementById("contactHero");
  if (!contactHero) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          contactHero.classList.add("in-view");
          observer.unobserve(contactHero);
        }
      });
    },
    { threshold: 0.2 }
  );

  observer.observe(contactHero);
});
