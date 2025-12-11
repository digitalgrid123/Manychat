import { RevealElement } from "@/hooks/useScrollReveal";
import Image from "next/image";
import ComparisonCard from "./components/ComparisonCard";
import { useTranslations } from "next-intl";

export default function InstagramWorkTimeSection() {
  const t = useTranslations("instagramWorkTime");

  const beforeItems = [
    t("before.items.0"),
    t("before.items.1"),
    t("before.items.2"),
    t("before.items.3"),
  ];

  const afterItems = [
    t("after.items.0"),
    t("after.items.1"),
    t("after.items.2"),
    t("after.items.3"),
  ];

  const blackCheckboxIcon = "/assets/icons/box-v2.svg";
  const whiteCheckboxIcon = "/assets/icons/box-white-v2.svg";

  return (
    <>
      <div className="py-16 sm:py-20 md:py-24 lg:py-32 bg-white flex items-center justify-center px-4 sm:px-6">
        <div className="max-w-4xl w-full text-center">
          <RevealElement delay={0} duration={0.8}>
            <div className="flex justify-center mb-3 sm:mb-4 md:mb-6">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20">
                <Image
                  src="/assets/images/instagram-with-without-icon.svg"
                  alt="Instagram growth icon"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </RevealElement>

          <RevealElement delay={150} duration={0.8}>
            <h1 className="font-black text-black mb-3 sm:mb-4 md:mb-5 leading-tight font-gravity mc-text-h1 text-3xl sm:text-4xl md:text-5xl lg:text-6xl px-4">
              {t("heading")}
            </h1>
          </RevealElement>

          <RevealElement delay={300} duration={0.8}>
            <p className="text-base sm:text-lg md:text-xl text-black max-w-2xl mx-auto leading-relaxed font-rooftop font-medium mc-text-p px-4">
              {t("description")}
            </p>
          </RevealElement>
        </div>
      </div>
      <div className="w-full max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-2 gap-6">
          <ComparisonCard
            label={t("before.label")}
            title={t("before.title")}
            items={beforeItems}
            bgColor="bg-mint-soft"
            labelColor="text-black"
            textColor="text-black"
            checkboxIconSrc={blackCheckboxIcon}
            buttonBg="bg-black"
            buttonText="text-white"
            buttonHover="hover:bg-gray-800"
            borderColor="#0000001F"
          />
          <ComparisonCard
            label={t("after.label")}
            title={t("after.title")}
            items={afterItems}
            bgColor="bg-teal-800"
            labelColor="text-white"
            textColor="text-white"
            checkboxIconSrc={whiteCheckboxIcon}
            buttonBg="bg-white"
            buttonHover="hover:bg-gray-100"
            borderColor="#ffffff1F"
            buttonText="text-black"
          />
        </div>
      </div>
    </>
  );
}
