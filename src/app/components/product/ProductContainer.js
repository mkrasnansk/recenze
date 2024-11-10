"use client";

import { PhotoIcon } from "@heroicons/react/24/outline";
import { ImageWrapper } from "../ImageWrapper";
import { categoryFromId } from "../assets/converting";

export const ProductContainer = ({ data }) => {
  console.log(data,'aaaa');

  return (
    <div className="  m-5">
      <div className="flex flex-row gap-4">
        <div className="w-[500px] h-[500px]">
          {!!data.imagesrc ? (
            <div className="relative  min-w-[140px] min-h-[140px] w-[140px] h-[140px] lg:shrink-0 border border-neutral-300 rounded overflow-hidden ">
              <div className=" border border-neutral-300">
                <ImageWrapper
                  src={data.imagesrc}
                  alt={data.subtitle}
                  h={0}
                  w={0}
                  className="absolute top-0 filter saturate-50  hover:saturate-0 transition delay-100 ease-out border border-neutral-300 "
                />
              </div>
            </div>
          ) : (
            <div className="w-[500px] h-[500px] bg-neutral-200 flex items-center justify-center ">
              <PhotoIcon className="size-14 text-neutral-300" />
            </div>
          )}
        </div>
        <div className=" flex flex-row w-full justify-end">
          <div className=" flex flex-col gap-4 w-3/4 ">
            <div className="text-4xl font-semibold text-neutral-500 text-end">
              {data.title}
            </div>
            <div className=" font-semibold text-neutral-500 text-end">
              {data.company}
            </div>
            <div className=" font-thin text-neutral-400 text-end">
              {categoryFromId(data.categoryId)}
            </div>
            <div className="text-lg font-thin text-neutral-400 ">
              {data.subtitle}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
