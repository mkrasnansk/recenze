"use client";
import { useSelector } from "react-redux";
import { LastAddedItem } from "../../home/LastAddedItem";
import { useCallback } from "react";
import { AnimatePresence } from "framer-motion";

export const ResultFindItems = () => {
  const recenze = useSelector((state) => state.recenze);
  const category = useSelector((state) => state.category.active);

  const calllistCards = useCallback(() => {
    if (!!category) {
      const arr = recenze.list.filter((item) => item.idCategory === category);
      console.log(arr);

      return arr.map((post, idx) => (
        <LastAddedItem post={post} index={idx} key={idx} />
      ));
    } else {
      return recenze.list.map((post, idx) => (
        <LastAddedItem post={post} index={idx} key={idx} />
      ));
    }
  }, [category, recenze]);

  if (!recenze.list.length) {
    return;
  }

  return (
    <div className="flex flex-col gap-3  px-10">
      <div className="flex flex-col items-center ">
        <div className="bg-zinc-50 px-6 py-14 rounded-xl w-full lg:w-1/2">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {recenze.searchField}
          </h2>
          <p className="mt-2 text-lg leading-8 text-gray-600">
            Learn how to grow your business with our expert advice.
          </p>
        </div>
      </div>
      <div className="flex lg:flex-wrap gap-3 justify-center">
        <AnimatePresence initial={false} mode={"sync"}>
          {calllistCards()}
        </AnimatePresence>
      </div>
    </div>
  );
};
