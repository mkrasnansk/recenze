"use client";
import { getRecenze } from "@/actions/db/getRecenze";
import { useI18n } from "@/locales/client";
import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { LastAddedItem } from "./LastAddedItem";
import { BeforeLastAddedItem } from "./BeforeLastAddedItem";
import { AfterLastAddedItem } from "./AfterLastAddedItem";

export const LastAdded = () => {
  const t = useI18n();
  const category = useSelector((state) => state.category.active);
  const [lastReviews, setLastReviews] = useState([]);

  const calllistCards = useCallback(() => {
    return lastReviews.map((post, idx) => (
      <LastAddedItem post={post} index={idx} key={idx} />
    ));
  }, [category, lastReviews]);

  useEffect(() => {
    getRecenze(category)
      .then((res) => {
        setLastReviews(res);
      })
      .catch((e) => {
        setLastReviews([]);
        console.log(e, "errrrrrr");
      });
  }, [category]);

  if (!lastReviews.length) {
    return;
  }

  return (
    <div className=" relative overflow-hidden py-8">
      <div className="absolute text-neutral-400 uppercase top-0 lg:top-auto lg:bottom-1 left-2 text-xl ">
        {t("home.lastAddTitle")}
      </div>
      <div className="  flex flex-col rounded  ">
        <div className="flex flex-wrap w-full  gap-5 px-5 justify-center">
          <BeforeLastAddedItem />
          <AnimatePresence initial={false} mode={"sync"}>
            {calllistCards()}
          </AnimatePresence>
          <AfterLastAddedItem />
        </div>
      </div>
    </div>
  );
};
