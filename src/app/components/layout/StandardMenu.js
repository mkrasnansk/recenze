"use client";
import { useI18n } from "@/locales/client";
import { Bars3Icon, QuestionMarkCircleIcon } from "@heroicons/react/24/outline";
import { usePathname } from "next/navigation";
import DropdownMenu from "../DropdownMenu";
import { ThreeSquares } from "../ThreeSquares";

export const StandardMenu = ({ open, setOpen }) => {
  const t = useI18n();
  const path = usePathname();

  return (
    <header className="relative">
      <nav aria-label="Top">
        <div className="bg-neutral-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="border-b border-gray-200">
              <div className="flex h-28 items-center justify-between">
                <div className="flex flex-1 items-center lg:hidden">
                  <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className="-ml-2 rounded-md p-2 text-neutral-500"
                  >
                    <span className="sr-only">Open menu</span>
                    <Bars3Icon aria-hidden="true" className="h-6 w-6" />
                  </button>
                </div>
                <div className="flex  items-center ms-2  ">
                  <ThreeSquares
                    vertical
                    left
                    className="border-neutral-400 text-chateau-green-500 "
                  />
                  <div className=" ms-12 mb-5 font-bold tracking-tight text-chateau-green-500">
                    {t("logo.recenze")}
                    <span className="text-neutral-400">{t("logo.lomka")}</span>
                    {t("logo.ie")}
                  </div>
                </div>

                <div className="flex flex-1 items-center justify-end">
                  <div className="flex items-center lg:ml-8">
                    {/* Help */}
                    <a
                      href="#"
                      className="p-2 text-gray-400 hover:text-gray-500 lg:hidden"
                    >
                      <span className="sr-only">{t("topbar.help")}</span>
                      <QuestionMarkCircleIcon
                        aria-hidden="true"
                        className="h-6 w-6"
                      />
                    </a>
                    <a
                      href="#"
                      className="hidden text-sm font-medium text-gray-700 hover:text-gray-800 lg:block"
                    >
                      {t("topbar.help")}
                    </a>

                    <div className="ml-4 flow-root lg:ml-8">
                      <div className="group -m-2 flex items-center p-2">
                        <DropdownMenu />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};
