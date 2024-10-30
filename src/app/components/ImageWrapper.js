import Image from "next/image";
import React, { useState } from "react";
import { StaticSizeSpinner } from "./SpinnerDefault";
import placeholder from "/assets/image/image.png";
export const ImageWrapper = ({ src, alt, w = 150, h = 150 }) => {
  return (
    <>
      <Image
        src={!src ? placeholder : src}
        alt={alt}
        width={w}
        height={h}
        priorit={true}
        objectFit="cover"
        // quality={50}
        loading="lazy"
        style={{ height: `${h}px` }}
        className="absolute top-0  brightness-[0.5] contrast-[1] hover:brightness-[1] hover:saturate-0 transition delay-100 ease-out  "
      />
    </>
  );
};
