const filters = document.querySelectorAll(".filter");
const properties = document.querySelectorAll(".property");

filters.forEach(filter => {
  filter.addEventListener("change", () => {

    let active = Array.from(filters)
      .filter(f => f.checked)
      .map(f => f.value);

    properties.forEach(card => {
      let type = card.dataset.type;
      let purpose = card.dataset.for;

      if (
        active.length === 0 ||
        active.includes(type) ||
        active.includes(purpose)
      ) {
        gsap.to(card, { opacity: 1, scale: 1 });
      } else {
        gsap.to(card, { opacity: 0, scale: 0.8 });
      }
    });

  });
});