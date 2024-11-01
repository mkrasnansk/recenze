"use client";

import { Squares2X2Icon } from "@heroicons/react/20/solid";
import { TableCellsIcon } from "@heroicons/react/24/outline";
import { AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { categoryFromId } from "../assets/converting";
import { StaticSizeSpinner } from "../SpinnerDefault";
import { SearchItem } from "./SearchItem";
import { cn } from "@/lib/utils";
import { NotFoundSearch } from "./NotFoundSearch";
import { FunnelIcon } from "@heroicons/react/24/solid";
import DropdownMenuFilter from "./DropdownMenuFilter";

const dummyNF = [
  {
    firstname: "",
    lastname: "",
    id: 43422,
    imageurl: null,
    imagesrc: null,
    title: "Not Found",
    subtitle: "notFound",
    idCategory: 0,
    userrole: null,
    created: "",
  },
  {
    firstname: "",
    lastname: "",
    id: 434222,
    imageurl: null,
    imagesrc: null,
    title: "Not Found",
    subtitle: "notFoundother",
    idCategory: 0,
    userrole: null,
    created: "",
  },
];

export default function SearchLayout() {
  const search = useSelector((state) => state.createRecenze.searching);
  const searchDataReviews = useSelector(
    (state) => state.createRecenze.searchDataReviews
  );
  const searchFieldText = useSelector(
    (state) => state.createRecenze.addingField
  );

  const [sortedVariant, setSortedVariant] = useState("square");

  const handleChangeSortingVariant = () => {
    console.log(sortedVariant, "change");

    sortedVariant !== "square"
      ? setSortedVariant("square")
      : setSortedVariant("rectangle");
  };

  useEffect(() => {}, [searchDataReviews]);

  return (
    <div className="col-span-2 border-x-2 border-b-2 rounded-md">
      <div className="bg-neutral-200 flex flex-row justify-between items-center p-4">
        <div className="uppercase">Vyhladavanie</div>
        <div>
          <DropdownMenuFilter />

          <button
            type="button"
            onClick={handleChangeSortingVariant}
            className=" p-2 text-neutral-500 hover:text-neutral-500 "
          >
            {sortedVariant === "square" ? (
              <Squares2X2Icon aria-hidden="true" className="h-5 w-5" />
            ) : (
              <TableCellsIcon aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
      <section className=" ">
        <div className=" max-h-[350px] overflow-y-scroll ">
          <div
            className={cn(
              "relative   mx-2  gap-2  h-full",
              sortedVariant === "square"
                ? "flex flex-wrap justify-center lg:justify-start"
                : "grid grid-cols-1 lg:grid-cols-2 xxl:grid-cols-3 "
            )}
          >
            <AnimatePresence initial={false} mode={"sync"}>
              {searchFieldText !== "" && search ? (
                <div className="absolute  w-full h-full flex justify-center items-center">
                  <StaticSizeSpinner />
                </div>
              ) : !!searchDataReviews.length ? (
                searchDataReviews.map((item, index) => {
                  return (
                    <SearchItem
                      key={index}
                      post={item}
                      index={index}
                      variant={sortedVariant}
                    />
                  );
                })
              ) : (
                dummyNF.map((item, index) => {
                  return (
                    <SearchItem
                      key={index}
                      post={item}
                      index={index}
                      variant={sortedVariant}
                    />
                  );
                })
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
}
