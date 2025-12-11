import Button from "@/components/common/Button/Button";
import { BadgesSection } from "./BadgesSection";
import { AutomaticallySection } from "./AutomaticallySection";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { cleanupAnimations, createHeroAnimation } from "@/utils/animation";

export const HeroSection = () => {
  const t = useTranslations("heroSection");

  const badgesSectionRef = useRef(null);
  const imageContainerRef = useRef(null);
  const automaticallySectionRef = useRef(null);
  const chatBubbles1Ref = useRef(null);
  const chatBubbles1ImgsRef = useRef([]);

  useEffect(() => {
    const tl = createHeroAnimation({
      badgesSection: badgesSectionRef.current,
      imageContainer: imageContainerRef.current,
      automaticallySection: automaticallySectionRef.current,
      chatBubbles1: chatBubbles1Ref.current,
      chatBubbles1Images: chatBubbles1ImgsRef.current,
    });

    return () => {
      if (tl) tl.kill();
      cleanupAnimations();
    };
  }, []);

  const automaticallyItems = [
    {
      label: t("automatically.replyToDMs"),
      opacity: "opacity-60",
      hoverOpacity: "group-hover/item:opacity-80",
    },
    {
      label: t("automatically.getNewFollowers"),
      opacity: "opacity-100",
      hoverOpacity: "",
    },
    {
      label: t("automatically.replyToComments"),
      opacity: "opacity-60",
      hoverOpacity: "group-hover/item:opacity-80",
    },
    {
      label: t("automatically.sendLinks"),
      opacity: "opacity-60",
      hoverOpacity: "group-hover/item:opacity-80",
    },
  ];

  const chatBubbles = [
    {
      src: "/assets/images/ig-use-case-01_bubble-01v2.png",
      alt: t("chatBubbles.alt1"),
    },
    {
      src: "/assets/images/ig-use-case-01_bubble-02v2.png",
      alt: t("chatBubbles.alt2"),
    },
    {
      src: "/assets/images/ig-use-case-01_bubble-03v2.png",
      alt: t("chatBubbles.alt3"),
    },
  ];

  return (
    <main className="relative bg-amethyst bg-grid-pattern bg-grid-pattern-white bg-fixed">
      <div className="pt-24 sm:pt-28 md:pt-32 px-4 sm:px-6 max-w-[95%] mx-auto relative z-10 mb-6 sm:mb-8">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-black leading-[0.82] tracking-tight font-gravity mb-4 sm:mb-5">
          {t("heading.line1")}
          <br />
          {t("heading.line2")}
        </h1>
        <p className="text-base sm:text-lg md:text-xl mb-8 sm:mb-10 md:mb-12 leading-relaxed max-w-xs sm:max-w-sm md:max-w-md font-rooftop text-white">
          {t("description")}
        </p>
        <Button variant="primary" textColor="text-black">
          {t("buttons.getStarted")}
        </Button>
        <div ref={badgesSectionRef}>
          <BadgesSection />
        </div>
      </div>

      <div
        ref={imageContainerRef}
        className="relative w-full h-[500px] sm:h-[600px] md:h-[700px] lg:h-[800px]"
        style={{ transformOrigin: "center center" }}
      >
        <Image
          src="/assets/images/instagram-hero-bg-v2.avif"
          alt="landing-background"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />

        <AutomaticallySection
          ref={automaticallySectionRef}
          items={automaticallyItems}
        />

        <div
          ref={chatBubbles1Ref}
          className="opacity-0 absolute 
            left-4 bottom-8 w-[280px]
            sm:left-auto sm:right-6 sm:bottom-12 sm:w-[320px]
            md:right-12 md:bottom-24 md:w-[360px]
            lg:right-16 lg:bottom-32 lg:w-[400px]
            xl:right-20 xl:bottom-40 xl:w-[400px]
            z-20"
        >
          <div className="relative flex w-full transform-gpu flex-col gap-2 sm:gap-3">
            {chatBubbles.map((bubble, idx) => (
              <Image
                key={idx}
                ref={(el) => {
                  if (el) chatBubbles1ImgsRef.current[idx] = el;
                }}
                src={bubble.src}
                alt={bubble.alt}
                width={400}
                height={400}
                className="transform-gpu opacity-0 w-full h-auto"
                style={{ transform: "translateY(20px)" }}
              />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};
