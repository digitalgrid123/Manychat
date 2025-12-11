import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BORDER_RADIUS_STEPS = [
  { radius: 0, scale: 0.9992 },
  { radius: 2.5, scale: 0.9925 },
  { radius: 5, scale: 0.9858 },
  { radius: 7.5, scale: 0.9791 },
  { radius: 10, scale: 0.9724 },
  { radius: 12.5, scale: 0.9657 },
  { radius: 15, scale: 0.959 },
  { radius: 17.5, scale: 0.9523 },
  { radius: 20, scale: 0.9456 },
  { radius: 22.5, scale: 0.9389 },
  { radius: 25, scale: 0.9322 },
  { radius: 27.5, scale: 0.9255 },
  { radius: 30, scale: 0.9188 },
  { radius: 32.5, scale: 0.9121 },
  { radius: 35, scale: 0.9054 },
  { radius: 37.5, scale: 0.8987 },
  { radius: 40, scale: 0.892 },
];

export const createHeroAnimation = (refs) => {
  const {
    badgesSection,
    imageContainer,
    automaticallySection,
    chatBubbles1,
    chatBubbles1Images,
  } = refs;

  if (!badgesSection || !imageContainer) return null;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: badgesSection,
      start: "top center",
      end: "bottom center",
      scrub: 1,
      markers: false,
    },
  });

  // Hide BadgesSection
  tl.to(
    badgesSection,
    {
      opacity: 0,
      pointerEvents: "none",
      duration: 1,
    },
    0
  );

  // Animate image container with rounded corners and scale
  BORDER_RADIUS_STEPS.forEach((step, index) => {
    tl.to(
      imageContainer,
      {
        clipPath: `inset(0px round ${step.radius}px)`,
        scale: step.scale,
      },
      index * 0.15,
      0
    );
  });

  // Animate automatically section
  if (automaticallySection) {
    tl.to(
      automaticallySection,
      {
        opacity: 1,
        y: 0,
        pointerEvents: "auto",
        duration: 1.5,
        ease: "power2.out",
      },
      1.25
    );
  }

  // Animate chat bubbles container
  if (chatBubbles1) {
    tl.to(
      chatBubbles1,
      {
        opacity: 1,
        duration: 0.8,
      },
      1.25
    );

    // Stagger chat bubble images
    chatBubbles1Images.forEach((img, index) => {
      if (img) {
        tl.to(
          img,
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power2.out",
          },
          1.25 + index * 0.25
        );
      }
    });
  }

  return tl;
};

export const cleanupAnimations = () => {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
};
