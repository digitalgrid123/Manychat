import Image from "next/image";

export default function CheckboxItem({
  text,
  checkboxIconSrc,
  textColor,
  borderStyle,
  isLast,
}) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between gap-3 pb-2">
        <p
          className={`${textColor} text-sm font-cofo-sans-mono flex-1 mc-text-label`}
        >
          {text}
        </p>
        <div className="rounded shrink-0 w-6 h-6 flex items-center justify-center relative">
          <Image
            src={checkboxIconSrc}
            alt="checkbox"
            width={20}
            height={20}
            objectFit="contain"
          />
        </div>
      </div>
      {!isLast && <div className="h-px" style={borderStyle} />}
    </div>
  );
}
