const track = document.querySelector(".feature-track");
const texts = document.querySelectorAll(".feature-text");

if (track && texts.length) {
  const update = () => {
    const total = track.offsetHeight - window.innerHeight;
    const scrolled = -track.getBoundingClientRect().top;
    const progress = Math.min(Math.max(scrolled / total, 0), 1);
    // progress 0 → 1 across the pinned track
    // reveal text i once progress passes i / texts.length
    texts.forEach((el, i) => {
      const threshold = (i + 1) / (texts.length + 1); // 25%, 50%, 75%
      el.classList.toggle("is-visible", progress >= threshold);
    });
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  update();
}
