"use client";

import { Squares2X2Icon } from "@heroicons/react/20/solid";
import { AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import { categoryFromId } from "../assets/converting";
import { StaticSizeSpinner } from "../SpinnerDefault";
import { SearchItem } from "./SearchItem";

export default function SearchLayout() {
  const search = useSelector((state) => state.createRecenze.searching);
  const searchDataReviews = useSelector(
    (state) => state.createRecenze.searchDataReviews
  );
  const activeCategory = useSelector((state) => state.category.active);
  const searchFieldText = useSelector(
    (state) => state.createRecenze.addingField
  );

  return (
    <div className="bg-neutral-300  relative ">
      <div className="absolute text-neutral-50 top-0 lg:top-1 left-2 uppercase text-xl ">
        {searchFieldText !== "" ? searchFieldText : "Vyhladavanie"}
      </div>
      <div className="absolute flex justify-center items-center  w-full">
        <div className="text-neutral-50 top-1 uppercase text-xl ">
          {!!activeCategory ? categoryFromId(activeCategory) : "-"}
        </div>
      </div>
      <div className=" flex flex-col  p-4">
        <div className="text-end">
          <button
            type="button"
            className=" p-2 text-neutral-500 hover:text-neutral-500 "
          >
            <Squares2X2Icon aria-hidden="true" className="h-5 w-5" />
          </button>
        </div>
      </div>
      <section className=" pt-2 ">
        <div className=" h-[350px] overflow-y-scroll">
          <div className="relative   mx-2 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 xxl:grid-cols-4 gap-2 justify-center">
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
