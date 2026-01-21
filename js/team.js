document.addEventListener("DOMContentLoaded", () => {
  const teamSection = document.getElementById("our-team");
  if (!teamSection) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          teamSection.classList.add("in-view");
          teamSection.classList.remove("out-of-view");
        } else {
          teamSection.classList.remove("in-view");
          teamSection.classList.add("out-of-view");
        }
      });
    },
    {
      threshold: 0.2, // 20% of section visible
    }
  );

  observer.observe(teamSection);
});
