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

  return (
    <div className="  flex flex-col   mt-10 pb-4  bg-zinc-50  rounded  ">
      <div className=" ">
        <h3 className="text-4xl my-5 font-bold text-zinc-600  text-center ">
          {t("home.lastAddTitle")}
        </h3>
      </div>
      <div className="flex flex-row w-full  gap-5 px-5 justify-center">
        <AnimatePresence initial={false} mode={"sync"}>
          {calllistCards()}
        </AnimatePresence>
      </div>
    </div>
  );
};
