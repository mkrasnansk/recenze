"use client";
import React from "react";
import { useI18n } from "@/locales/client";
import { SiteTitle } from "../SiteTitle";
import { SiteSubTitle } from "../SiteSubTitle";

export const TitlePage = () => {
  const t = useI18n();
  return (
    <div className="  flex flex-row gap-2 w-11/12 lg:w-2/3  mt-10 mb-4  mx-auto    ">
      <div className=" w-1/2 hidden lg:flex rounded bg-neutral-600 items-center justify-center">
        <SiteTitle />
      </div>
      <div className="w-full lg:w-1/2 bg-chateau-green-500  p-5 rounded">
        <SiteSubTitle />
      </div>
    </div>
  );
};
