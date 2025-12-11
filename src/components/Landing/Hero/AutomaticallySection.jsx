import Image from "next/image";
import { forwardRef, useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import gsap from "gsap";

export const AutomaticallySection = forwardRef(({ items = [] }, ref) => {
  const t = useTranslations("heroSection.automatically");
  const itemRefs = useRef([]);
  const imageRefs = useRef([]);

  const defaultItems = [
    {
      label: t("replyToDMs"),
      opacity: "opacity-60",
      hoverOpacity: "group-hover/item:opacity-80",
    },
    {
      label: t("getNewFollowers"),
      opacity: "opacity-100",
      hoverOpacity: "",
    },
    {
      label: t("replyToComments"),
      opacity: "opacity-60",
      hoverOpacity: "group-hover/item:opacity-80",
    },
    {
      label: t("sendLinks"),
      opacity: "opacity-60",
      hoverOpacity: "group-hover/item:opacity-80",
    },
  ];

  const itemsToDisplay = items.length > 0 ? items : defaultItems;

  useEffect(() => {
    // Create timeline for sequential animations
    const tl = gsap.timeline({
      repeat: -1, // Loop infinitely
      repeatDelay: 2, // Wait 2 seconds before restarting
    });

    itemsToDisplay.forEach((_, index) => {
      // Animate each item to full opacity
      tl.to(
        [itemRefs.current[index], imageRefs.current[index]],
        {
          opacity: 1,
          duration: 1.2,
          ease: "power1.inOut",
        },
        index * 2.5 // Stagger by 2.5 seconds
      )
        // Then fade back to 60%
        .to(
          [itemRefs.current[index], imageRefs.current[index]],
          {
            opacity: 0.6,
            duration: 1.2,
            ease: "power1.inOut",
          },
          index * 2.5 + 1.5 // Fade down after 1.5 seconds
        );
    });

    return () => {
      tl.kill();
    };
  }, [itemsToDisplay]);

  return (
    <div ref={ref} className="absolute inset-0 t z-30" style={{ opacity: 0 }}>
      <div className="relative pt-2.4rem sm:pl-3.2rem sm:pt-4rem md:pl-0 md:pt-0 pointer-events-auto">
        <div className="p-14 relative flex flex-col md:w-full md:max-w-mc huge:mx-auto">
          <div className="relative flex flex-col pl-4rem before:absolute before:bottom-[-4.8rem] before:left-[-3.6rem] before:right-[-3.6rem] before:top-[-4.8rem] before:-z-10 before:bg-black before:opacity-20 before:blur-[60px] before:content-[''] md:w-max huge:before:bottom-[-5.6rem] huge:before:left-[-4rem] huge:before:right-[-4rem] huge:before:top-[-5.6rem]">
            <span className="font-rooftop ml-1.6rem font-bold text-dynamic-base text-2xl text-white sm:ml-0">
              {t("sectionTitle")}
            </span>
            <div className="mt-2rem flex gap-1.6rem overflow-x-auto overflow-y-hidden pb-1.2rem sm:flex-col sm:gap-0 sm:pb-0 md:cursor-pointer">
              {itemsToDisplay.map((item, index) => (
                <div
                  key={index}
                  className="group/item flex items-center first:ml-1.6rem last:mr-1.6rem first:sm:ml-0 last:sm:mr-0"
                >
                  <div className="mr-1.2rem hidden sm:visible sm:block">
                    <div
                      ref={(el) => (imageRefs.current[index] = el)}
                      className="relative w-[4.8rem] h-[4.8rem] opacity-60"
                    >
                      <Image
                        src="/assets/icons/check-icon.svg"
                        alt="Check Icon"
                        fill
                        className="absolute left-0 top-0 w-[4.8rem] h-[4.8rem]"
                      />
                    </div>
                  </div>
                  <h3
                    ref={(el) => (itemRefs.current[index] = el)}
                    className="mc-text-h3 text-4xl! mt-0 whitespace-nowrap font-bold text-dynamic-base opacity-60"
                  >
                    {item.label}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

AutomaticallySection.displayName = "AutomaticallySection";
