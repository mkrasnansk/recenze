"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";
import { Switch } from "@headlessui/react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/locales/client";
const ThemeToggler = () => {
  const t = useI18n();
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(
    resolvedTheme === "light" ? true : false
  );

  const handleToggleTheme = () => {
    setMounted(!mounted);
    setTheme(mounted ? "dark" : "light");
  };
  return (
    <label className="flex flex-row items-center gap-1 cursor-pointer ">
      <Switch
        checked={mounted}
        onChange={handleToggleTheme}
        className={cn(
          "bg-neutral-800",
          "relative inline-flex h-6 w-11 flex-shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none "
        )}
      >
        <span
          className={cn(
            mounted ? "translate-x-5" : "translate-x-0 ",
            "pointer-events-none relative inline-block  h-5 w-5 transform rounded-full bg-neutral-500 shadow ring-0 transition duration-200 ease-in-out"
          )}
        >
          <span
            className={cn(
              mounted
                ? "opacity-0 duration-100 ease-out"
                : " opacity-100 duration-200 ease-in h-6 w-6",
              "absolute inset-0 flex h-full  w-full items-center justify-center transition-opacity"
            )}
          >
            <span>
              <MoonIcon className="size-3 cursor-pointer text-neutral-50 " />
            </span>
          </span>
          <span
            className={cn(
              mounted
                ? "opacity-100 duration-200 ease-in"
                : "opacity-0 duration-100 ease-out",
              "absolute inset-0 flex h-full w-full items-center justify-center transition-opacity"
            )}
            aria-hidden="true"
          >
            <SunIcon className="size-3 cursor-pointer text-neutral-50" />
          </span>
        </span>
      </Switch>
      <div>{mounted ? t("topbar.lightTheme") : t("topbar.darkTheme")}</div>
    </label>
  );
};

export default ThemeToggler;
