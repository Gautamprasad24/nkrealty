gsap.from(".hero-text", {
  opacity: 0,
  y: 50,
  duration: 1,
  ease: "power3.out"
});

gsap.utils.toArray(".fade-up").forEach((el) => {
  gsap.from(el, {
    scrollTrigger: el,
    opacity: 0,
    y: 40,
    duration: 0.8
  });
});