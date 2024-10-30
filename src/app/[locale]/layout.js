"use client";
import { I18nProviderClient } from "@/locales/client";
import { ThemeProvider } from "next-themes";
import { ModalWraper } from "../components/layout/Modal";
import { TopBar } from "../components/layout/TopBar";
import { ReduxProvider } from "../components/providers/reduxProvider";

export default function MainLayout({ params: { locale }, children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <I18nProviderClient locale={locale}>
        <ReduxProvider>
          <ModalWraper>
            <TopBar />
            <div className="min-h-full h-fit    bg-neutral-100   text-neutral-700 pb-10">
              {children}
            </div>
          </ModalWraper>
        </ReduxProvider>
      </I18nProviderClient>
    </ThemeProvider>
  );
}
