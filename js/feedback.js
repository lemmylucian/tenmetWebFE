document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("feedbackForm");
  if (!form) return;

  const statusEl = document.getElementById("feedbackStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;
    statusEl.textContent = "";

    // Clear previous errors
    form.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
    form.querySelectorAll("input, select, textarea").forEach((el) => {
      el.classList.remove("has-error");
    });

    // Required fields
    const requiredFields = [
      { id: "fbName", label: "Your name" },
      { id: "fbPhone", label: "Phone number" },
      { id: "fbEmail", label: "Email address" },
      { id: "fbArea", label: "Interested area" },
      { id: "fbMessage", label: "Message" }
    ];

    requiredFields.forEach(({ id, label }) => {
      const field = document.getElementById(id);
      if (!field) return;

      if (!field.value.trim()) {
        isValid = false;
        const errorSpan = field.parentElement.querySelector(".field-error");
        if (errorSpan) errorSpan.textContent = `${label} is required.`;
        field.classList.add("has-error");
      }
    });

    // Simple email format check
    const emailField = document.getElementById("fbEmail");
    if (emailField && emailField.value.trim()) {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailField.value.trim())) {
        isValid = false;
        const errorSpan = emailField.parentElement.querySelector(".field-error");
        if (errorSpan) errorSpan.textContent = "Please enter a valid email address.";
        emailField.classList.add("has-error");
      }
    }

    if (!isValid) {
      statusEl.style.color = "#c0392b";
      statusEl.textContent = "Please correct the highlighted fields.";
      return;
    }

    // Simulate successful submit
    statusEl.style.color = "#155b3c";
    statusEl.textContent = "Thank you for your feedback. We will respond as soon as possible.";

    form.reset();
  });
});
