"use client";

import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  Menu,
  MenuItem,
  MenuItems,
} from "@headlessui/react";
import { FunnelIcon, Squares2X2Icon } from "@heroicons/react/20/solid";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useSelector } from "react-redux";
import { SearchAddField } from "../home/create/SearchAddField";
import { StaticSizeSpinner } from "../SpinnerDefault";
import { SearchItem } from "./SearchItem";
import { categoryFromId } from "../assets/converting";

const sortOptions = [
  { name: "Most Popular", href: "#", current: true },
  { name: "Best Rating", href: "#", current: false },
  { name: "Newest", href: "#", current: false },
  { name: "Price: Low to High", href: "#", current: false },
  { name: "Price: High to Low", href: "#", current: false },
];
const subCategories = [{ name: "Kategoria" }];

export default function SearchLayout() {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [searching, setSearching] = useState(false);

  const search = useSelector((state) => state.createRecenze.searching);
  const searchDataReviews = useSelector(
    (state) => state.createRecenze.searchDataReviews
  );
  const activeCategory = useSelector((state) => state.category.active);
  const searchFieldText = useSelector(
    (state) => state.createRecenze.addingField
  );

  return (
    <div className="bg-zinc-50">
      <div>
        {/* Mobile filter dialog */}
        <Dialog
          open={mobileFiltersOpen}
          onClose={setMobileFiltersOpen}
          className="relative z-40 lg:hidden"
        >
          <DialogBackdrop
            transition
            className="fixed inset-0 bg-black bg-opacity-25 transition-opacity duration-300 ease-linear data-[closed]:opacity-0"
          />

          <div className="fixed inset-0 z-40 flex">
            <DialogPanel
              transition
              className="relative ml-auto flex h-full w-full max-w-xs transform flex-col overflow-y-auto bg-white py-4 pb-12 shadow-xl transition duration-300 ease-in-out data-[closed]:translate-x-full"
            >
              <div className="flex items-center justify-between px-4">
                <h2 className="text-lg font-medium text-zinc-500">Filters</h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="-mr-2 flex h-10 w-10 items-center justify-center rounded-md bg-white p-2 text-zinc-500"
                >
                  <span className="sr-only">Close menu</span>
                  <XMarkIcon aria-hidden="true" className="h-6 w-6" />
                </button>
              </div>

              {/* Filters */}
              <form className="mt-4 border-t border-gray-200">
                <h3 className="sr-only">Categories</h3>
                <ul role="list" className="px-2 py-3 font-medium text-zinc-500">
                  {subCategories.map((category) => (
                    <li key={category.name}>
                      <div className="block px-2 py-3">{category.name}</div>
                      <div className="block px-2 py-3">
                        {!!activeCategory ? activeCategory : "-"}
                      </div>
                    </li>
                  ))}
                </ul>
              </form>
            </DialogPanel>
          </div>
        </Dialog>

        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 ">
          <div className="">
            <SearchAddField />
          </div>
          <div className="flex items-baseline justify-between border-b border-gray-200 pb-6 ">
            <h1 className="text-4xl font-bold tracking-tight text-zinc-500">
              {searchFieldText !== "" ? searchFieldText : "Vyhladavanie"}
            </h1>

            <div className="flex items-center">
              <Menu as="div" className="relative inline-block text-left">
                {/* <div>
                  <MenuButton className="group inline-flex justify-center text-sm font-medium text-zinc-500 hover:text-zinc-500">
                    Sort
                    <ChevronDownIcon
                      aria-hidden="true"
                      className="-mr-1 ml-1 h-5 w-5 flex-shrink-0 text-zinc-500 group-hover:text-zinc-500"
                    />
                  </MenuButton>
                </div> */}

                <MenuItems
                  transition
                  className="absolute right-0 z-10 mt-2 w-40 origin-top-right rounded-md bg-white shadow-2xl ring-1 ring-black ring-opacity-5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
                >
                  <div className="py-1">
                    {sortOptions.map((option) => (
                      <MenuItem key={option.name}>
                        <a
                          href={option.href}
                          className={cn(
                            option.current
                              ? "font-medium text-zinc-500"
                              : "text-zinc-500",
                            "block px-4 py-2 text-sm data-[focus]:bg-gray-100"
                          )}
                        >
                          {option.name}
                        </a>
                      </MenuItem>
                    ))}
                  </div>
                </MenuItems>
              </Menu>

              <button
                type="button"
                className="-m-2 ml-5 p-2 text-zinc-500 hover:text-zinc-500 sm:ml-7"
              >
                <span className="sr-only">View grid</span>
                <Squares2X2Icon aria-hidden="true" className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="-m-2 ml-4 p-2 text-zinc-500 hover:text-zinc-500 sm:ml-6 lg:hidden"
              >
                <span className="sr-only">Filters</span>
                <FunnelIcon aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>
          </div>

          <section aria-labelledby="products-heading" className=" pt-6">
            <h2 id="products-heading" className="sr-only">
              Products
            </h2>

            <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
              {/* Filters */}
              <form className="hidden lg:block">
                <h3 className="sr-only">Categories</h3>
                <ul
                  role="list"
                  className="space-y-4 border-b border-gray-200 pb-6 text-sm font-medium text-zinc-500"
                >
                  {subCategories.map((category) => (
                    <li
                      key={category.name}
                      className="flex justify-between px-1"
                    >
                      <div className="">{category.name}</div>
                      <div className="">
                        {!!activeCategory
                          ? categoryFromId(activeCategory)
                          : "-"}
                      </div>
                    </li>
                  ))}
                </ul>
              </form>

              {/* Product grid */}
              <div className="lg:col-span-3 h-[400px] overflow-y-scroll">
                <div className="relative  my-5 mx-2 flex flex-col justify-center items-center gap-2 ">
                  <AnimatePresence initial={false} mode={"sync"}>
                    {searchFieldText !== "" && search ? (
                      <div className="absolute">
                        <StaticSizeSpinner />
                      </div>
                    ) : !!searchDataReviews.length ? (
                      searchDataReviews.map((item, index) => {
                        return (
                          <SearchItem key={index} post={item} index={index} />
                        );
                      })
                    ) : (
                      ""
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
