
  document.addEventListener("DOMContentLoaded", function () {
    const tabButtons = document.querySelectorAll(".tenmet-vmg-tab");
    const panels = document.querySelectorAll(".tenmet-vmg-panel");

    if (!tabButtons.length || !panels.length) return;

    tabButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-target");
        if (!targetId) return;

        // Remove active states from all tabs
        tabButtons.forEach((b) => {
          b.classList.remove("is-active");
          b.setAttribute("aria-selected", "false");
        });

        // Add active to clicked tab
        btn.classList.add("is-active");
        btn.setAttribute("aria-selected", "true");

        // Swap panels
        panels.forEach((panel) => {
          if (panel.id === targetId) {
            panel.classList.add("is-active");
          } else {
            panel.classList.remove("is-active");
          }
        });
      });
    });
  });

