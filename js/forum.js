document.addEventListener("DOMContentLoaded", () => {
  const forumSection = document.getElementById("tenmet-forum");
  if (!forumSection) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          forumSection.classList.add("in-view");
          forumSection.classList.remove("out-of-view");
        } else {
          forumSection.classList.remove("in-view");
          forumSection.classList.add("out-of-view");
        }
      });
    },
    {
      threshold: 0.2, // 20% of section visible triggers animation
    }
  );

  observer.observe(forumSection);
});
