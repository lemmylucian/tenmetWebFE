// Subtle Tanzania flag "flying" effect for the CTA bar
document.addEventListener("DOMContentLoaded", () => {
  const ctaBar = document.querySelector(".member-cta-bar");
  if (!ctaBar) return;

  let offset = 0;
  const speed = 0.03; // adjust for slower/faster wind

  function animateFlag() {
    offset += speed;
    // create looping waving offset
    const x = Math.sin(offset) * 20; // range ~ -20 to 20
    ctaBar.style.setProperty("--flag-offset-x", `${x}px`);
    requestAnimationFrame(animateFlag);
  }

  animateFlag();
});
