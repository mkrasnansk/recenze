"use client";
import React from "react";
import { currencies } from "./assets/currencies";
import { navigation } from "./assets/navigation";
import {
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";
import {
  Bars3Icon,
  MagnifyingGlassIcon,
  QuestionMarkCircleIcon,
  ShoppingBagIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import ThemeToggler from "../buttons/ThemeToggler";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/locales/client";
import Image from "next/image";
import logo from "/assets/logo.svg";
import DropdownMenu from "../DropdownMenu";

export const StandardMenu = ({ open, setOpen }) => {
  const t = useI18n();
  const path = usePathname();

  return (
    <header className="relative">
      <nav aria-label="Top">
        {/* Secondary navigation */}
        <div className="bg-zinc-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="border-b border-gray-200">
              <div className="flex h-28 items-center justify-between">
                {/* Logo (lg+) */}

                <div className="hidden lg:flex lg:flex-1 lg:items-center ms-2">
                  <a href="#">
                    <span className="sr-only">Your Company</span>
                    <Image src={logo} alt="logo" width={80} height={80} />
                  </a>
                </div>

                {/* Mobile menu and search (lg-) */}
                <div className="flex flex-1 items-center lg:hidden">
                  <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className="-ml-2 rounded-md bg-white p-2 text-gray-400"
                  >
                    <span className="sr-only">Open menu</span>
                    <Bars3Icon aria-hidden="true" className="h-6 w-6" />
                  </button>

                  {/* Search */}
                  {path !== "/search" ? (
                    <Link
                      href="/search"
                      className="ml-2 p-2 text-gray-400 hover:text-gray-500"
                    >
                      <span className="sr-only">Search</span>
                      <MagnifyingGlassIcon
                        aria-hidden="true"
                        className="h-6 w-6"
                      />
                    </Link>
                  ) : (
                    <Link
                      href="/"
                      className="ml-2 p-2 text-gray-400 hover:text-gray-500"
                    >
                      <span className="sr-only">{t("create.add")}</span>
                      <MagnifyingGlassIcon
                        aria-hidden="true"
                        className="h-6 w-6"
                      />
                    </Link>
                  )}
                </div>

                {/* Logo (lg-) */}
                <a href="#" className="lg:hidden">
                  <span className="sr-only">Your Company</span>
                  <img
                    alt=""
                    src="https://tailwindui.com/plus/img/logos/mark.svg?color=indigo&shade=600"
                    className="h-8 w-auto"
                  />
                </a>

                <div className="flex flex-1 items-center justify-end">
                  {path !== "/search" ? (
                    <Link
                      href="/search"
                      className="hidden text-sm font-medium text-gray-700 hover:text-gray-800 lg:block"
                    >
                      {t("home.search")}
                    </Link>
                  ) : (
                    <Link
                      href="/"
                      className="hidden text-sm font-medium text-gray-700 hover:text-gray-800 lg:block"
                    >
                      {t("create.add")}
                    </Link>
                  )}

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

                    {/* Cart */}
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
