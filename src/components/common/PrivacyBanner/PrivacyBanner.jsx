import Image from "next/image";
import Button from "../Button/Button";
import { useTranslations } from "next-intl";

export const PrivacyBanner = ({ isVisible, onClose }) => {
  const t = useTranslations("privacyBanner");

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 bg-mint-soft text-gray-800 px-8 py-6 z-50 rounded-lg w-[95%]">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
        <div className="flex-1">
          <div className="flex items-center gap-2 justify-between mb-2">
            <h3 className="font-bold text-sm uppercase tracking-wide font-helvetica">
              {t("title")}
            </h3>
            <Image
              src={"/assets/images/language.svg"}
              alt="language selector"
              width={28}
              height={28}
            />
          </div>
          <p className="text-sm leading-relaxed font-helvetica uppercase mb-6">
            {t("description")}
          </p>
          <div className="flex items-center w-full">
            <div className="flex gap-4">
              <a
                href="#"
                className="text-sm font-normal uppercase tracking-wide hover:underline font-helvetica whitespace-nowrap"
              >
                {t("links.privacyPolicy")}
              </a>
              <a
                href="#"
                className="text-sm font-normal uppercase tracking-wide hover:underline font-helvetica whitespace-nowrap"
              >
                {t("links.moreInformation")}
              </a>
            </div>
            <div className="w-[100px]" />
            <Button
              variant="dark"
              width="flex-1"
              customClasses="min-w-[120px] py-1.5!"
              onClick={onClose}
            >
              {t("buttons.ok")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
