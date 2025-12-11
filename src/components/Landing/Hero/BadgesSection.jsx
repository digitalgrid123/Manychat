import Image from "next/image";

export const BadgesSection = () => {
  return (
    <div className="absolute  bottom-0 right-0 flex items-center gap-6">
      <Image
        src="/assets/images/hero-logo-white_meta.svg"
        alt="Meta Logo"
        width={130}
        height={28}
        className="h-2.4rem sm:h-[2.8rem] huge:h-3.2rem "
      />
      <Image
        src="/assets/images/hero-logo-white_g2v2.svg"
        alt="G2 Logo"
        width={130}
        height={28}
        className="h-2.4rem sm:h-[2.8rem] huge:h-3.2rem "
      />
    </div>
  );
};
