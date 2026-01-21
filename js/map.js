document.addEventListener("DOMContentLoaded", () => {
  const mapSection = document.getElementById("map-area");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          mapSection.classList.add("in-view");
        } else {
          mapSection.classList.remove("in-view");
        }
      });
    },
    { threshold: 0.2 }
  );

  observer.observe(mapSection);
});
