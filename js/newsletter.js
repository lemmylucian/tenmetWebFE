// newsletter.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("newsletterForm");
  if (!form) return;

  const nameInput = document.getElementById("nlName");
  const emailInput = document.getElementById("nlEmail");
  const messageEl = document.querySelector(".newsletter-message");

  function setError(input, message) {
    const errorSpan = document.querySelector(
      `.field-error[data-for="${input.id}"]`
    );
    if (errorSpan) errorSpan.textContent = message || "";
    input.classList.toggle("has-error", !!message);
  }

  function clearErrors() {
    document
      .querySelectorAll(".field-error")
      .forEach((el) => (el.textContent = ""));
    nameInput.classList.remove("has-error");
    emailInput.classList.remove("has-error");
  }

  function sanitizeBasic(value) {
    // Trim and strip angle brackets to reduce simple injection/XSS attempts
    return value.trim().replace(/[<>]/g, "");
  }

  function validateName(value) {
    if (!value) return "Please enter your full name.";
    if (value.length < 2) return "Name is too short.";
    if (value.length > 60) return "Name is too long.";
    // Only letters, spaces, apostrophes and hyphens
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/.test(value)) {
      return "Name can only contain letters and spaces.";
    }
    return "";
  }

  function validateEmail(value) {
    if (!value) return "Please enter your email address.";
    // Simple but solid email pattern
    const emailPattern =
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(value)) {
      return "Please enter a valid email address.";
    }
    return "";
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();
    messageEl.textContent = "";

    const rawName = nameInput.value;
    const rawEmail = emailInput.value;

    const name = sanitizeBasic(rawName);
    const email = sanitizeBasic(rawEmail);

    const nameError = validateName(name);
    const emailError = validateEmail(email);

    let hasError = false;

    if (nameError) {
      setError(nameInput, nameError);
      hasError = true;
    }
    if (emailError) {
      setError(emailInput, emailError);
      hasError = true;
    }

    if (hasError) {
      messageEl.textContent = "Please correct the highlighted fields.";
      messageEl.style.color = "#ffe5e5";
      return;
    }

    // At this point, inputs are validated + lightly sanitized.
    // Here you would send to your backend via fetch/AJAX.
    console.log("Newsletter payload (safe to send):", { name, email });

    messageEl.textContent = "Welcome to TENMET.";
    messageEl.style.color = "#ffffff";

    // Optionally clear form
    form.reset();
  });
});


document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("newsletterForm");
  const submitBtn = document.getElementById("newsletterSubmitBtn");
  const messageEl = document.querySelector(".newsletter-message");

  const nameInput = document.getElementById("nlName");
  const emailInput = document.getElementById("nlEmail");

  function setError(input, message) {
    const errorSpan = document.querySelector(`.field-error[data-for="${input.id}"]`);
    if (errorSpan) errorSpan.textContent = message || "";
    input.classList.toggle("has-error", !!message);
  }

  function clearErrors() {
    document.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
    nameInput.classList.remove("has-error");
    emailInput.classList.remove("has-error");
  }

  function sanitizeBasic(value) {
    return value.trim().replace(/[<>]/g, "");
  }

  function validateName(value) {
    if (!value) return "Please enter your full name.";
    if (value.length < 2) return "Name is too short.";
    if (value.length > 60) return "Name is too long.";
    if (!/^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/.test(value)) return "Invalid characters in name.";
    return "";
  }

  function validateEmail(value) {
    if (!value) return "Please enter your email.";
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(value)) return "Invalid email format.";
    return "";
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();
    messageEl.textContent = "";

    const name = sanitizeBasic(nameInput.value);
    const email = sanitizeBasic(emailInput.value);

    const nameErr = validateName(name);
    const emailErr = validateEmail(email);

    let hasError = false;

    if (nameErr) {
      setError(nameInput, nameErr);
      hasError = true;
    }
    if (emailErr) {
      setError(emailInput, emailErr);
      hasError = true;
    }

    if (hasError) {
      messageEl.textContent = "Please correct the highlighted fields.";
      messageEl.style.color = "#ffe5e5";
      return;
    }

    /* ---- START SPINNER ---- */
    submitBtn.classList.add("loading");
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<span class="spinner"></span>`; // Replace text with spinner

    /* Simulate API or server processing time */
    setTimeout(() => {
      submitBtn.classList.remove("loading");
      submitBtn.disabled = false;
      submitBtn.textContent = "Register"; // Restore button text

      messageEl.textContent = "Welcome to TENMET.";
      messageEl.style.color = "#ffffff";

      form.reset();
    }, 2200); // 2.2 seconds simulated delay
  });
});
