// Adds subtle 3D tilt parallax on GitHub's native Popular/Pinned repo boxes on github.com/shiva4040
(() => {
  const applyTilt = () => {
    document.querySelectorAll('.pinned-item-list-item').forEach((card) => {
      if (card.dataset.plasmaBound) return;
      card.dataset.plasmaBound = '1';
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  };

  applyTilt();
  const obs = new MutationObserver(applyTilt);
  obs.observe(document.body, { childList: true, subtree: true });
})();
