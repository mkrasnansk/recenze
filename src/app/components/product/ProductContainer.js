"use client";

import { PhotoIcon } from "@heroicons/react/24/outline";
import { ImageWrapper } from "../ImageWrapper";

export const ProductContainer = ({ data }) => {
  console.log(data);

  return (
    <div className=" ">
      <div>{data.title}</div>
      <div className="w-[500px] h-[500px]">
        {!!data.imagesrc ? (
          <div className=" border border-neutral-300">
            <ImageWrapper
              src={data.imagesrc}
              alt={data.subtitle}
              h={0}
              w={0}
              className="absolute top-0 filter saturate-50  hover:saturate-0 transition delay-100 ease-out border border-neutral-300 "
            />
          </div>
        ) : (
          <div className="w-[500px] h-[500px] bg-neutral-200 flex items-center justify-center ">
            <PhotoIcon className="size-14 text-neutral-300" />
          </div>
        )}
      </div>
    </div>
  );
};
