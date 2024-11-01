import { cn } from "@/lib/utils";
import { CheckIcon, XCircleIcon, XMarkIcon } from "@heroicons/react/24/outline";
import React from "react";

export const ThreeSquares = ({
  horizontal,
  vertical,
  left,
  right,
  className,
  size,
}) => {
  return (
    <div className={cn("absolute bottom-0 w-full h-full overflow-hidden")}>
      <div
        className={cn(
          "absolute size-6 border  bg-inherit bottom-4 flex justify-center items-center",
          {
            "size-8": size === "xl",
            "size-4": size === "xs",
            "bottom-4": !!horizontal,
            "bottom-3": !!horizontal && size === "xs",
            "bottom-5": !!horizontal && size === "xl",
            "bottom-[55px] ": !!vertical,
            "bottom-[35px] ": !!vertical && size === "xs",
            "bottom-[75px] ": !!vertical && size === "xl",
            "right-[55px]": !!horizontal && !!right,
            "right-[35px]": !!horizontal && !!right && size === "xs",
            "right-[75px]": !!horizontal && !!right && size === "xl",
            "right-4": !!right && !!vertical,
            "left-[55px]": !!left && !!horizontal,
            "left-[35px]": !!left && !!horizontal && size === "xs",
            "left-[75px]": !!left && !!horizontal && size === "xl",
            "left-4": !!left && !!vertical,
          },
          className
        )}
      >
        <CheckIcon />
      </div>
      <div
        className={cn(
          "absolute size-6  border border-neutral-300 bg-inherit  bottom-4",
          {
            "size-8": size === "xl",
            "size-4": size === "xs",
            "bottom-4": !!horizontal,
            "bottom-3": !!horizontal && size === "xs",
            "bottom-5": !!horizontal && size === "xl",
            "bottom-[25px] ": !!vertical,
            "bottom-[15px] ": !!vertical && size === "xs",
            "bottom-[35px] ": !!vertical && size === "xl",
            "right-[25px]": !!horizontal && !!right,
            "right-[15px]": !!horizontal && !!right && size === "xs",
            "right-[35px]": !!horizontal && !!right && size === "xl",
            "right-4": !!right && !!vertical,
            "left-[25px]": !!left && !!horizontal,
            "left-[15px]": !!left && !!horizontal && size === "xs",
            "left-[35px]": !!left && !!horizontal && size === "xl",
            "left-4": !!left && !!vertical,
          },

          className
        )}
      ></div>
      <div
        className={cn(
          "absolute size-6 border border-neutral-300 z-50  bg-inherit bottom-4 flex justify-center items-center",
          {
            "size-8": size === "xl",
            "size-4": size === "xs",
            "bottom-4": !!horizontal,
            "-bottom-[5px] ": !!vertical,
            "bottom-3": !!horizontal && size === "xs",
            "bottom-5": !!horizontal && size === "xl",
            "-right-[5px]": !!horizontal && !!right,
            "right-4": !!right && !!vertical,
            "-left-[5px]": !!left && !!horizontal,
            "left-4": !!left && !!vertical,
          },
          className
        )}
      ></div>
    </div>
  );
};
