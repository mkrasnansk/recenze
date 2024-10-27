"use client";
import React from "react";
import { useI18n } from "@/locales/client";
import { SiteTitle } from "../SiteTitle";
import { SiteSubTitle } from "../SiteSubTitle";

export const TitlePage = () => {
  const t = useI18n();
  return (
    <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6  text-center  lg:px-0">
      <div className="hidden lg:block lg:mt-10">
        <SiteTitle />
      </div>
      <div className="my-5">
        <SiteSubTitle />
      </div>
    </div>
  );
};
