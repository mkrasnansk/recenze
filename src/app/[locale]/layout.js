import { I18nProviderClient } from "@/locales/client";
import { ThemeProvider } from "next-themes";
import { TopBar } from "../components/layout/TopBar";

export default function MainLayout({ params: { locale }, children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <I18nProviderClient locale={locale}>
        <TopBar />
        <div className=" h-full w-full flex  bg-zinc-100  justify-center">
          {children}
        </div>
      </I18nProviderClient>
    </ThemeProvider>
  );
}
