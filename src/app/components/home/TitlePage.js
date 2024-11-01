"use client";
import React from "react";
import { useI18n } from "@/locales/client";
import { SiteTitle } from "../SiteTitle";
import { SiteSubTitle } from "../SiteSubTitle";

export const TitlePage = () => {
  const t = useI18n();
  return (
    <div className="flex flex-row justify-center gap-2 mt-10 mx-auto ">
      <div className="relative  w-[400px] h-[400px] hidden lg:block rounded bg-neutral-600 items-center justify-center">
        <SiteTitle />
      </div>
      <div className="flex w-full h-auto xl:w-[400px] xl:h-[400px] bg-chateau-green-500   rounded">
        <SiteSubTitle />
      </div>
    </div>
  );
};
