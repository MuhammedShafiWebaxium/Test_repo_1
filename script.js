const heroPhoto = document.querySelector(".hero-photo");
const heroStamp = document.querySelector(".hero-stamp");
const gsap = window.gsap;

if (gsap && heroPhoto && heroStamp) {
  const motion = gsap.matchMedia();

  motion.add(
    {
      fullMotion: "(prefers-reduced-motion: no-preference)",
      compact: "(max-width: 44.99rem)",
    },
    ({ conditions }) => {
      if (!conditions.fullMotion) return;

      const { compact } = conditions;

      gsap.timeline({ defaults: { ease: "power3.out", clearProps: "transform,opacity" } })
        .from(heroPhoto, {
          y: compact ? 8 : 20,
          scale: compact ? 0.99 : 0.975,
          opacity: 0.78,
          duration: 0.85,
        })
        .from(heroStamp, {
          y: compact ? 4 : 10,
          scale: compact ? 0.94 : 0.87,
          rotation: compact ? -9 : -22,
          opacity: 0.55,
          duration: 0.65,
        }, 0.19);
    }
  );
}
