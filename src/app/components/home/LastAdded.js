"use client";
import { useI18n } from "@/locales/client";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LastAddedItem } from "./LastAddedItem";
import { AnimatePresence, motion } from "framer-motion";
import { getRecenze } from "@/actions/db/getRecenze";
import { handleAddRecenze } from "@/store/features/recenze/recenzeSlice";

export const LastAdded = () => {
  const t = useI18n();
  const dispatch = useDispatch();
  const recenze = useSelector((state) => state.recenze);
  const category = useSelector((state) => state.category.active);
  const [empty, setEmpty] = useState(true);

  const calllistCards = useCallback(() => {
    if (!!category) {
      const arr = recenze.list.filter((item) => item.idCategory === category);

      return arr.map((post, idx) => (
        <LastAddedItem post={post} index={idx} key={idx} />
      ));
    } else {
      return recenze.list.map((post, idx) => (
        <LastAddedItem post={post} index={idx} key={idx} />
      ));
    }
  }, [category, recenze]);

  useEffect(() => {
    getRecenze()
      .then((res) => {
        console.log(res);
        dispatch(handleAddRecenze(res));
      })
      .catch((e) => {
        console.log(e, "errrrrrr");
      });
  }, []);

  if (!recenze.list.length) {
    return;
  }

  return (
    <div className="bg-zinc-200 xl:h-[300px] relative overflow-hidden py-8">
      <div className="absolute text-zinc-400 uppercase top-0 lg:top-auto lg:bottom-1 left-2 text-xl ">
        {t("home.lastAddTitle")}
      </div>
      <div className="  flex flex-col rounded  ">
        <div className="flex flex-wrap w-full  gap-5 px-5 justify-center">
          <AnimatePresence initial={false} mode={"sync"}>
            {calllistCards()}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
