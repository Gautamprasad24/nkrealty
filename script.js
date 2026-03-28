// SIMPLE SLIDER
let index = 0;
const slides = document.querySelectorAll(".slide");

setInterval(() => {
  slides.forEach((s) => (s.style.display = "none"));
  index = (index + 1) % slides.length;
  slides[index].style.display = "block";
}, 3000);

// COUNTER ANIMATION
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  const update = () => {
    const target = +counter.getAttribute("data-target");
    const count = +counter.innerText;

    const increment = target / 100;

    if (count < target) {
      counter.innerText = Math.ceil(count + increment);
      setTimeout(update, 30);
    } else {
      counter.innerText = target;
    }
  };

  update();
});