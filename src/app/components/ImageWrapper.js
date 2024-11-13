import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";
export const ImageWrapper = ({ src, alt, w = 150, h = 150, classname }) => {
  const [srcState, setSrcState] = useState(!src ? "/image/image.png" : src);

  return (
    <>
      <Image
        src={!srcState ? "/image/image.png" : srcState}
        alt={!alt ? "/image/image.png" : alt}
        width={w}
        height={h}
        onError={() => setSrcState("/image/image.png")}
        className={cn(
          "brightness-[0.5] contrast-[1] hover:brightness-[1]  transition delay-100 ease-out aspect-square",
          classname
        )}
      />
    </>
  );
};
