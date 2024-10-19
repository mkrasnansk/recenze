import { createI18nServer } from "next-international/server";

export const { getI18n, getScopedI18n, getStaticParams, getCurrentLocale } =
  createI18nServer({
    en: () => import("@/locales/en"),
    sk: () => import("@/locales/sk"),
    cz: () => import("@/locales/cz"),
  });
