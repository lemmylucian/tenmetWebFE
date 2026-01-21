// latest-news.js
document.addEventListener("DOMContentLoaded", () => {
  const newsSection = document.querySelector(".news-section");
  if (!newsSection) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          newsSection.classList.add("in-view");
          observer.unobserve(newsSection);
        }
      });
    },
    { threshold: 0.3 }
  );

  observer.observe(newsSection);
});
