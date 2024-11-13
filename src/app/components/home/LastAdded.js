"use client";
import { getLastFourReviews, getRecenze } from "@/actions/db/getRecenze";
import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { LastAddedItem } from "./LastAddedItem";

export const LastAdded = () => {
  const category = useSelector((state) => state.category.active);
  const [lastReviews, setLastReviews] = useState([]);

  const calllistCards = useCallback(() => {
    return lastReviews.map((post, idx) => (
      <LastAddedItem
        post={post}
        index={idx}
        key={idx}
        alowedDivider={
          !!lastReviews.length ? idx !== lastReviews.length - 1 : false
        }
      />
    ));
  }, [category, lastReviews]);

  useEffect(() => {
    getLastFourReviews(category)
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
    <div className=" relative overflow-hidden ">
      <div className="  flex flex-col rounded  ">
        <div className="flex flex-wrap w-full  gap-2  xxl:gap-5 px-5 justify-center">
          <AnimatePresence initial={false} mode={"sync"}>
            {calllistCards()}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
