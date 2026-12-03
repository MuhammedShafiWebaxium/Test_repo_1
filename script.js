const heroPhoto = document.querySelector(".hero-photo");
const heroStamp = document.querySelector(".hero-stamp");

if (window.gsap && heroPhoto && heroStamp) {
  const motion = window.gsap.matchMedia();

  motion.add("(prefers-reduced-motion: no-preference)", () => {
    window.gsap.timeline({ defaults: { ease: "power3.out" } })
      .from(heroPhoto, { scale: 0.97, y: 14, duration: 0.75 })
      .from(heroStamp, { scale: 0.76, rotation: -28, duration: 0.55 }, "-=0.48");
  });
}
