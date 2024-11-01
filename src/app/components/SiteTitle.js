"use client";
import { useI18n } from "@/locales/client";
import React from "react";
import { ThreeSquares } from "./ThreeSquares";

export const SiteTitle = () => {
  const t = useI18n();
  return (
    <div className=" text-xl h-full w-full flex justify-center items-center sm:text-4xl font-bold tracking-tight text-chateau-green-500 lg:text-6xl  drop-shadow-[0_0.2px_0.2px_rgba(0,0,0,0.8)] lg:drop-shadow-none">
      <div>
        {t("logo.recenze")}
        <span className="text-neutral-400">{t("logo.lomka")}</span>
        {t("logo.ie")}
      </div>
      <span className="text-xs mt-8 sm:text-sm font-normal text-neutral-400">
        cz / sk
      </span>
      <ThreeSquares horizontal left size="xl" className="border-neutral-400" />
    </div>
  );
};
