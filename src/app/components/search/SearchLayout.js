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
    <div className="bg-zinc-300  relative ">
      <div className="absolute text-zinc-50 top-0 lg:top-1 left-2 uppercase text-xl ">
        {searchFieldText !== "" ? searchFieldText : "Vyhladavanie"}
      </div>
      <div className="absolute flex justify-center items-center  w-full">
        <div className="text-zinc-50 top-1 uppercase text-xl ">
          {!!activeCategory ? categoryFromId(activeCategory) : "-"}
        </div>
      </div>
      <div className=" flex flex-col  p-4">
        <div className="text-end">
          <button
            type="button"
            className=" p-2 text-zinc-500 hover:text-zinc-500 "
          >
            <Squares2X2Icon aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>
      <section className=" pt-2 ">
        <div className=" h-[350px] overflow-y-scroll">
          <div className="relative   mx-2 flex flex-wrap gap-2 justify-center">
            <AnimatePresence initial={false} mode={"sync"}>
              {searchFieldText !== "" && search ? (
                <div className="absolute">
                  <StaticSizeSpinner />
                </div>
              ) : !!searchDataReviews.length ? (
                searchDataReviews.map((item, index) => {
                  return <SearchItem key={index} post={item} index={index} />;
                })
              ) : (
                ""
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
