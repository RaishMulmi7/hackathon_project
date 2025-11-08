if (window.gsap) {
  gsap.registerPlugin(ScrollTrigger);

  // ====== HERO ENTRANCE ======
  const heroTl = gsap.timeline({
    defaults: { ease: "power3.out", duration: 0.8 }
  });

  heroTl
    .from(".logo", { y: -20, opacity: 0 })
    .from(
      ".nav-link",
      { y: -16, opacity: 0, stagger: 0.08 },
      "-=0.45"
    )
    .from(
      ".nav-cta",
      { y: -16, opacity: 0 },
      "-=0.4"
    )
    .from(".hero-video", { scale: 1.06, opacity: 0 }, "-=0.25")
    .from(".hero-tag", { y: 20, opacity: 0 }, "-=0.2")
    .from(".hero-title", { y: 26, opacity: 0 }, "-=0.15")
    .from(".hero-subtitle", { y: 18, opacity: 0 }, "-=0.35")
    .from(".hero-buttons .btn", {
      y: 16,
      opacity: 0,
      stagger: 0.12
    }, "-=0.35")
    .from(".hero-trust .hero-rating", {
      y: 16,
      opacity: 0,
      stagger: 0.12
    }, "-=0.4");

  // Subtle video zoom effect
  gsap.to(".hero-video", {
    scale: 1.08,
    duration: 30,
    ease: "none",
    repeat: -1,
    yoyo: true
  });

  // ====== SCROLL REVEALS ======
  gsap.from(".features-grid .feature-card", {
    scrollTrigger: {
      trigger: ".section-features",
      start: "top 75%",
      toggleActions: "play none none reverse"
    },
    y: 24,
    opacity: 0,
    stagger: 0.12,
    duration: 0.7,
    ease: "power2.out"
  });

  gsap.from(".flow-grid .flow-stage", {
    scrollTrigger: {
      trigger: ".section-flow",
      start: "top 75%",
      toggleActions: "play none none reverse"
    },
    y: 24,
    opacity: 0,
    stagger: 0.15,
    duration: 0.7,
    ease: "power2.out"
  });

  gsap.from(".section-compare .compare-card", {
    scrollTrigger: {
      trigger: ".section-compare",
      start: "top 80%",
      toggleActions: "play none none reverse"
    },
    y: 26,
    opacity: 0,
    stagger: 0.15,
    duration: 0.7,
    ease: "power2.out"
  });

  // ====== SIMPLE SMOOTH SCROLL FOR NAV LINKS (native) ======
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (!href || !href.startsWith("#")) return;

      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;

      window.scrollTo({
        top: target.offsetTop - 20,
        behavior: "smooth"
      });
    });
  });

  // ====== CTA HOVER MICRO-ANIMATIONS ======
  const hoverButtons = [
    document.getElementById("btn-dog"),
    document.getElementById("btn-cat"),
    document.getElementById("nav-cta")
  ];

  hoverButtons.forEach((btn) => {
    if (!btn) return;
    btn.addEventListener("mouseenter", () => {
      gsap.to(btn, { scale: 1.04, duration: 0.18, ease: "power2.out" });
    });
    btn.addEventListener("mouseleave", () => {
      gsap.to(btn, { scale: 1, duration: 0.18, ease: "power2.out" });
    });
  });

  // ====== Fake "mode" toggles for fun ======
  const dogBtn = document.getElementById("btn-dog");
  const catBtn = document.getElementById("btn-cat");

  if (dogBtn) {
    dogBtn.addEventListener("click", () => {
      gsap.to(".hero-title span", {
        text: "for adventurous dogs.",
        duration: 0.8,
        ease: "power2.out"
      });
    });
  }

  if (catBtn) {
    catBtn.addEventListener("click", () => {
      gsap.to(".hero-title span", {
        text: "for curious cats.",
        duration: 0.8,
        ease: "power2.out"
      });
    });
  }

  // ====== Promo bar close ======
  const promoClose = document.querySelector(".promo-close");
  if (promoClose) {
    promoClose.addEventListener("click", () => {
      gsap.to(".promo-bar", {
        y: -40,
        opacity: 0,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          document.querySelector(".promo-bar").style.display = "none";
        }
      });
    });
  }
}