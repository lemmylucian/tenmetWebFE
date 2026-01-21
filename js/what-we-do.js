  document.addEventListener("DOMContentLoaded", function () {
    const rows = document.querySelectorAll(".tenmet-theme-row");
    if (!rows.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("tenmet-theme-in-view");
          } else {
            entry.target.classList.remove("tenmet-theme-in-view");
          }
        });
      },
      {
        threshold: 0.2
      }
    );

    rows.forEach((row) => observer.observe(row));
  });

