"use client";
import { useI18n } from "@/locales/client";
import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { LastAddedItem } from "./LastAddedItem";
import { AnimatePresence } from "framer-motion";
import { getRecenze } from "@/actions/db/getRecenze";
import { handleAddRecenze } from "@/store/features/recenze/recenzeSlice";

export const LastAdded = () => {
  const t = useI18n();
  const dispatch = useDispatch();
  const recenze = useSelector((state) => state.recenze);
  const category = useSelector((state) => state.category.active);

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

  console.log(recenze);
  console.log(category);

  return (
    <div className="w-full px-10">
      <div className="mt-16 space-y-20 lg:mt-20 lg:space-y-20 w-full flex justify-center ">
        <div className="flex flex-col lg:flex-row lg:flex-wrap gap-3 w-full lg:w-3/4 justify-center">
          <div className=" w-full">
            <h3 className="text-xl font-bold text-zinc-600  text-center bg">
              {t("home.lastAddTitle")}
            </h3>
          </div>
          <AnimatePresence initial={false} mode={"sync"}>
            {calllistCards()}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
