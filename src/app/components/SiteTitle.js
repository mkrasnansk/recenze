"use client";
import { useI18n } from "@/locales/client";
import React from "react";

export const SiteTitle = () => {
  const t = useI18n();
  return (
    <h1 className="text-xl sm:text-4xl font-bold tracking-tight text-chateau-green-500 lg:text-6xl  drop-shadow-[0_0.2px_0.2px_rgba(0,0,0,0.8)] lg:drop-shadow-none">
      {t("home.topTitle")}
      <span className="text-xs sm:text-sm font-normal text-neutral-400">
        cz / sk
      </span>
    </h1>
  );
};
