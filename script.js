const { gsap, ScrollTrigger } = window;

if (gsap) {
  if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  const motion = gsap.matchMedia();
  let servicesRevealed = false;

  motion.add({
    fullMotion: "(prefers-reduced-motion: no-preference)",
    compact: "(max-width: 44.99rem)",
  }, ({ conditions }) => {
    const { fullMotion, compact } = conditions;
    if (!fullMotion) return;

    const hero = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: () => gsap.set(".hero-curtain", { clearProps: "visibility,clipPath,transform" }),
    });
    const curtain = ".hero-curtain";

    hero.set(curtain, { visibility: "visible" }, 0)
      .from(".hero-photo img", {
        scale: compact ? 1.035 : 1.085,
        duration: compact ? 0.88 : 1.64,
        clearProps: "transform",
      }, 0);

    if (compact) {
      hero.to(curtain, { scaleX: 0, duration: 0.76, ease: "power2.inOut" }, 0.03);
    } else {
      hero.fromTo(curtain, {
        clipPath: "polygon(-12% 0, 100% 0, 100% 100%, 0% 100%)",
      }, {
        clipPath: "polygon(100% 0, 100% 0, 100% 100%, 112% 100%)",
        duration: 1.56,
        ease: "power2.inOut",
      }, 0.08);
    }

    hero.from(".hero-line > *", {
      yPercent: compact ? 55 : 85,
      opacity: 0,
      duration: compact ? 0.49 : 0.73,
      stagger: compact ? 0.09 : 0.16,
      clearProps: "transform,opacity",
    }, compact ? 0.13 : 0.28)
      .from(".hero-stamp", {
        x: compact ? -7 : -20,
        rotation: compact ? -10 : -24,
        scale: compact ? 0.95 : 0.88,
        duration: compact ? 0.47 : 0.76,
        clearProps: "transform",
      }, compact ? 0.46 : 1.02);

    if (!ScrollTrigger || servicesRevealed) return;

    const services = gsap.timeline({
      defaults: { ease: "power2.out" },
      onStart: () => { servicesRevealed = true; },
      scrollTrigger: {
        trigger: "#services .eyebrow",
        start: "top 88%",
        once: true,
      },
    });

    services.from("#services .eyebrow > span", {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 0.32,
      clearProps: "transform,transformOrigin",
    }).fromTo("#services-title", {
      clipPath: "inset(-0.12em 100% -0.16em 0)",
    }, {
      clipPath: "inset(-0.12em 0% -0.16em 0)",
      duration: compact ? 0.44 : 0.57,
      clearProps: "clipPath",
    }, 0.12).from("#services .section-intro > p, #services .cards", {
      y: compact ? 6 : 12,
      opacity: 0.55,
      duration: 0.48,
      clearProps: "transform,opacity",
    }, 0.4);
  });
}
