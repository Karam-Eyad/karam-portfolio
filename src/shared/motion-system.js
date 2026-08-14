import { animate, inView, scroll, stagger } from "motion";

const premiumEase = [0.22, 1, 0.36, 1];
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function showImmediately() {
  document.body.classList.add("is-reduced-motion");
  document.querySelectorAll("svg").forEach((svg) => svg.pauseAnimations?.());
  document.querySelectorAll("[data-reveal], [data-intro], [data-hf-step], .hf-path, [data-cta-step], [data-cta-word]").forEach((element) => {
    element.style.opacity = "1";
    element.style.transform = "none";
    if (element instanceof SVGElement) element.style.strokeDashoffset = "0";
  });
}

function animateIntro() {
  const introItems = document.querySelectorAll("[data-intro]");
  const portrait = document.querySelector(".founder-portrait-column");

  animate(introItems, { opacity: [0, 1], y: [14, 0] }, {
    duration: 0.68,
    delay: stagger(0.075),
    ease: premiumEase
  });

  if (portrait) {
    animate(portrait, { opacity: [0, 1], x: [16, 0] }, {
      duration: 0.78,
      delay: 0.2,
      ease: premiumEase
    });
  }
}

function animateSections() {
  document.querySelectorAll("[data-motion-section]").forEach((section) => {
    inView(section, () => {
      const revealItems = section.querySelectorAll(":scope > [data-reveal], :scope > div > [data-reveal], :scope [data-stagger-item]");
      if (revealItems.length) {
        animate(revealItems, { opacity: [0, 1], y: [16, 0] }, {
          duration: 0.62,
          delay: stagger(0.065),
          ease: premiumEase
        });
      }
    }, { amount: 0.12, margin: "0px 0px -8% 0px" });
  });
}

function animateHyperframes() {
  document.querySelectorAll("[data-hyperframe]").forEach((frame) => {
    const paths = frame.querySelectorAll(".hf-path");
    const animatedSvgs = frame.querySelectorAll("svg");
    animatedSvgs.forEach((svg) => svg.pauseAnimations?.());
    paths.forEach((path) => {
      const length = path.getTotalLength();
      path.dataset.pathLength = String(length);
      path.style.strokeDasharray = String(length);
      path.style.setProperty("--path-offset", `${length}px`);
      path.style.strokeDashoffset = "var(--path-offset)";
    });

    inView(frame, () => {
      frame.classList.add("is-active");
      animatedSvgs.forEach((svg) => svg.unpauseAnimations?.());
      animate(frame, { opacity: [0.72, 1] }, { duration: 0.36, ease: premiumEase });
      paths.forEach((path) => animate(path, { "--path-offset": [`${path.dataset.pathLength}px`, "0px"] }, {
        duration: 0.92,
        delay: 0.12,
        ease: premiumEase
      }));
      animate(frame.querySelectorAll("[data-hf-step]"), { opacity: [0, 1], y: [12, 0], scale: [0.97, 1] }, {
        duration: 0.58,
        delay: stagger(0.075, { startDelay: 0.16 }),
        ease: premiumEase
      });

      return () => {
        frame.classList.remove("is-active");
        animatedSvgs.forEach((svg) => svg.pauseAnimations?.());
      };
    }, { amount: 0.28 });
  });
}

function animateCta() {
  const cta = document.querySelector("[data-kinetic-cta]");
  if (!cta) return;

  const path = cta.querySelector(".cta-system-path");
  const ctaSvg = cta.querySelector("svg");
  ctaSvg?.pauseAnimations?.();
  if (path) {
    const length = path.getTotalLength();
    path.dataset.pathLength = String(length);
    path.style.strokeDasharray = String(length);
    path.style.setProperty("--path-offset", `${length}px`);
    path.style.strokeDashoffset = "var(--path-offset)";
  }

  inView(cta, () => {
    cta.classList.add("is-active");
    ctaSvg?.unpauseAnimations?.();
    animate(cta.querySelector(".contact-card__field"), { opacity: [0, 1], y: [16, 0] }, { duration: 0.72, ease: premiumEase });
    if (path) animate(path, { "--path-offset": [`${path.dataset.pathLength}px`, "0px"] }, { duration: 0.92, delay: 0.12, ease: premiumEase });
    animate(cta.querySelectorAll("[data-cta-step]"), { opacity: [0, 1], y: [12, 0], scale: [0.96, 1] }, {
      duration: 0.56,
      delay: stagger(0.09, { startDelay: 0.22 }),
      ease: premiumEase
    });
    animate(cta.querySelectorAll("[data-cta-word]"), { opacity: [0, 1], y: [13, 0] }, {
      duration: 0.58,
      delay: stagger(0.075, { startDelay: 0.48 }),
      ease: premiumEase
    });
    animate(cta.querySelectorAll("[data-cta-copy]"), { opacity: [0, 1], y: [10, 0] }, {
      duration: 0.58,
      delay: stagger(0.08, { startDelay: 0.72 }),
      ease: premiumEase
    });

    return () => {
      cta.classList.remove("is-active");
      ctaSvg?.pauseAnimations?.();
    };
  }, { amount: 0.22 });
}

function addScrollMotion() {
  const progress = document.querySelector(".page-progress__bar");
  if (progress) {
    progress.style.transformOrigin = "0 50%";
    scroll(animate(progress, { scaleX: [0, 1] }, { ease: "linear" }));
  }

  const portraitGrid = document.querySelector(".portrait-grid");
  const portraitStage = document.querySelector(".portrait-stage");
  if (portraitGrid && portraitStage) {
    scroll(animate(portraitGrid, { y: [-4, 4] }, { ease: "linear" }), {
      target: portraitStage,
      offset: ["start end", "end start"]
    });
  }

  const ctaLayers = document.querySelector(".contact-card__layers");
  const cta = document.querySelector("[data-kinetic-cta]");
  if (ctaLayers && cta) {
    scroll(animate(ctaLayers, { y: [-5, 5] }, { ease: "linear" }), {
      target: cta,
      offset: ["start end", "end start"]
    });
  }
}

export function initMotionSystem() {
  if (window.matchMedia(reducedMotionQuery).matches) {
    showImmediately();
    return;
  }

  document.body.classList.add("motion-ready");
  animateIntro();
  animateSections();
  animateHyperframes();
  animateCta();
  addScrollMotion();
}
