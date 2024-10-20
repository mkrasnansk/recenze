"use client";
import React from "react";
import { Adding } from "./create/Adding";
import { useI18n } from "@/locales/client";

export const TitlePage = () => {
  const t = useI18n();
  return (
    <div className="relative mx-auto flex max-w-3xl flex-col items-center px-6 py-32 text-center sm:py-64 lg:px-0">
      <h1 className="text-4xl font-bold tracking-tight text-zinc-600 lg:text-6xl">
        {t("home.topTitle")}
        <span className="text-sm font-normal text-zinc-400">cz / sk</span>
      </h1>
      <p className="mt-4 text-xl  text-zinc-400">{t("home.topSubTitle")}</p>
      <Adding />
    </div>
  );
};
