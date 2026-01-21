document.addEventListener("DOMContentLoaded", () => {
  const eventsSection = document.querySelector(".events-section");

  /* ===== SCROLL: add in-view class to trigger drop + bounce ===== */
  if (eventsSection) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            eventsSection.classList.add("in-view");
            observer.unobserve(eventsSection);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(eventsSection);
  }

  /* ===== COUNTDOWN TIMER FOR UPCOMING EVENT ===== */
  const upcomingCard = document.querySelector(".event-upcoming");
  if (upcomingCard) {
    const targetDateStr = upcomingCard.getAttribute("data-event-date");
    const targetDate = new Date(targetDateStr);

    const numbers = {
      days: upcomingCard.querySelector('.cd-number[data-unit="days"]'),
      hours: upcomingCard.querySelector('.cd-number[data-unit="hours"]'),
      minutes: upcomingCard.querySelector('.cd-number[data-unit="minutes"]'),
      seconds: upcomingCard.querySelector('.cd-number[data-unit="seconds"]'),
    };

    function updateCountdown() {
      const now = new Date();
      let diff = targetDate - now;

      if (diff <= 0) {
        // Event started / passed
        Object.values(numbers).forEach((el) => (el.textContent = "00"));
        return;
      }

      const seconds = Math.floor(diff / 1000) % 60;
      const minutes = Math.floor(diff / (1000 * 60)) % 60;
      const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));

      numbers.days.textContent = String(days).padStart(2, "0");
      numbers.hours.textContent = String(hours).padStart(2, "0");
      numbers.minutes.textContent = String(minutes).padStart(2, "0");
      numbers.seconds.textContent = String(seconds).padStart(2, "0");
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }
});
