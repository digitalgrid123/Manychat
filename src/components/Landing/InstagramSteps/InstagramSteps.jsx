import Button from "@/components/common/Button/Button";
import { RevealElement } from "@/hooks/useScrollReveal";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

export default function InstagramSteps() {
  const t = useTranslations("instagramSteps");
  const [visibleCards, setVisibleCards] = useState([]);
  const cardRefs = useRef([]);

  const steps = [
    {
      video:
        "https://mccdn.me/martcdn/next-lp/contents/creators-b/steps_01.mp4",
      title: t("steps.0.title"),
      description: t("steps.0.description"),
      bgColor: "bg-yellow-400",
    },
    {
      video:
        "https://mccdn.me/martcdn/next-lp/contents/creators-b/steps_02.mp4",
      title: t("steps.1.title"),
      description: t("steps.1.description"),
      bgColor: "bg-white",
    },
    {
      video:
        "https://mccdn.me/martcdn/next-lp/contents/home-redesign/home-steps_02v2.mp4",
      title: t("steps.2.title"),
      description: t("steps.2.description"),
      bgColor: "bg-purple-200",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.index);
            setTimeout(() => {
              setVisibleCards((prev) => [...new Set([...prev, index])]);
            }, index * 150);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    cardRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="pt-32 bg-white flex items-center justify-center px-4">
        <div className="max-w-4xl w-full text-center">
          <RevealElement delay={0} duration={0.8}>
            <div className="flex justify-center mb-2">
              <div className="relative w-20 h-20">
                <Image
                  src="/assets/images/instagram-templates-icon.svg"
                  alt="Instagram growth icon"
                  layout="fill"
                  objectFit="contain"
                />
              </div>
            </div>
          </RevealElement>

          <RevealElement delay={150} duration={0.8}>
            <h1 className="font-black text-black mb-3 leading-tight font-gravity mc-text-h1">
              {t("heading")}
            </h1>
          </RevealElement>

          <RevealElement delay={300} duration={0.8}>
            <p className="text-xl text-black max-w-2xl mx-auto leading-relaxed font-rooftop font-medium mc-text-p">
              {t("description")}
            </p>
          </RevealElement>
        </div>
      </div>
      <div className=" py-16 px-4 sm:px-6 lg:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 mb-12">
            {steps.map((step, index) => (
              <div
                key={index}
                ref={(el) => (cardRefs.current[index] = el)}
                data-index={index}
                className={`transition-all duration-700 ${
                  visibleCards.includes(index)
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
              >
                <div
                  className={`relative w-full  overflow-hidden mb-6 ${step.bgColor} shadow-lg`}
                >
                  <div
                    className="relative w-full"
                    style={{ paddingBottom: "75%" }}
                  >
                    <video
                      className="absolute top-0 left-0 w-full h-full object-cover"
                      playsInline
                      loop
                      autoPlay
                      muted
                    >
                      <source src={step.video} type="video/mp4" />
                    </video>
                  </div>
                </div>

                <div>
                  <h3 className="text-2xl font-semibold text-gray-900 font-rooftop mb-2 mc-text-h6 ">
                    {step.title}
                  </h3>
                  <p className="text-xl text-black leading-relaxed mc-text-body">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="dark"
              bgColor="bg-black"
              textColor="text-white"
              padding="px-8 py-4"
              fontSize="text-base"
              tracking="tracking-wide"
              fontWeight="font-normal"
              onClick={() => console.log("Get Started clicked")}
            >
              {t("buttons.getStartedFree")}
            </Button>

            <Button
              variant="outlined"
              borderColor="border-black"
              textColor="text-black"
              padding="px-8 py-4"
              fontSize="text-base"
              tracking="tracking-wide"
              fontWeight="font-normal"
              customClasses="bg-white hover:bg-gray-50"
              onClick={() => console.log("See Plans clicked")}
            >
              {t("buttons.seePlans")}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}
