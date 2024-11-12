import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";
import placeholder from "/assets/image/image.png";
export const ImageWrapper = ({ src, alt, w = 150, h = 150, classname }) => {
  const [srcState, setSrcState] = useState(!src ? placeholder : src);

  return (
    <>
      <Image
        src={!srcState ? placeholder : srcState}
        alt={!alt ? placeholder : alt}
        width={w}
        height={h}
        onError={() => setSrcState(placeholder)}
        className={cn(
          "brightness-[0.5] contrast-[1] hover:brightness-[1]  transition delay-100 ease-out aspect-square",
          classname
        )}
      />
    </>
  );
};
