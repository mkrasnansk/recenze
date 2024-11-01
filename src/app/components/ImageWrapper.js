import Image from "next/image";
import placeholder from "/assets/image/image.png";
import { cn } from "@/lib/utils";
export const ImageWrapper = ({ src, alt, w = 150, h = 150, classname }) => {
  return (
    <>
      <Image
        src={!src ? placeholder : src}
        alt={!alt ? placeholder : alt}
        width={w}
        height={h}
        // layout="responsive"
        // sizes="(max-width: 768px) 100vw,
        //       (max-width: 1200px) 50vw,
        //       33vw"
        // quality={50}
        // loading="lazy"
        // style={{ width: `${w}px`, height: `${h}px` }}
        // style={{objectFit: 'cover'}}
        className={cn(
          "absolute top-0  brightness-[0.5] contrast-[1] hover:brightness-[1]  transition delay-100 ease-out aspect-square",
          classname
        )}
      />
    </>
  );
};
