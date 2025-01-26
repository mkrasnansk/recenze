import { CheckIcon, XMarkIcon } from "@heroicons/react/24/outline";
import React from "react";

export const DividerChecker = ({ title }) => {
  return (
    <div className="flex flex-col justify-center items-center gap-1">
      <div className="flex flex-row items-center gap-1">
        <div className=" border border-secondary-200  p-0.5"></div>
        <div className=" border border-secondary-200  ">
          <CheckIcon className="size-3 text-secondary-200" />
        </div>
        <div className=" border border-secondary-300 rounded p-1">
          <XMarkIcon className="size-4 text-secondary-300" />
        </div>
        <div className=" border border-secondary-300 rounded p-1">
          <CheckIcon className="size-5 text-secondary-400" />
        </div>
        <div className=" border border-secondary-300 rounded p-3"></div>
        <div className=" border border-secondary-200  ">
          <XMarkIcon className="size-3 text-secondary-200" />
        </div>
        <div className=" border border-secondary-200  p-0.5"></div>
      </div>
      <div className="text-center text-secondary-300 ">{title}</div>
    </div>
  );
};
