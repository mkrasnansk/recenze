"use client";
import { useI18n } from "@/locales/client";
import {
  handleOpenModal,
  handleTemplateModal,
} from "@/store/features/modal/modalSlice";
import {
  ExclamationTriangleIcon,
  MagnifyingGlassIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import React, { useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ModalAdding } from "./ModalAdding";
import { handleSetAddingField } from "@/store/features/createRecenze/createRecenzeSlice";
import { cn } from "@/lib/utils";
import { searchReviews } from "@/actions/db/getRecenze";
import { StaticSizeSpinner } from "../../SpinnerDefault";
import { AnimatePresence } from "framer-motion";
import { LastAddedItem } from "../LastAddedItem";

export const SearchAddField = () => {
  const t = useI18n();
  const dispatch = useDispatch();
  const [field, setField] = useState("");
  const [searching, setSearching] = useState(false);
  const [warnfield, setWarnfield] = useState(false);
  const [searchDataReviews, setSearchDataReviews] = useState([]);
  const createSearchField = useSelector(
    (state) => state.createRecenze.addingField
  );

  const handleClick = () => {
    if (field === "") {
      setWarnfield(true);
      return;
    }
    setWarnfield(false);
    dispatch(
      handleTemplateModal(() => (
        <div className=" w-[500px] ">
          <ModalAdding />
        </div>
      ))
    );
    dispatch(handleOpenModal(true));
  };

  const loadingReviews = (text) => {
    searchReviews(text).then((res) => {
      console.log(res, "loading res");
      setSearchDataReviews(res);
      setSearching(false);
    });
  };

  const handleChangeAdding = (e) => {
    setWarnfield(e.target.value !== "" ? false : true);
    setField(e.target.value);
    dispatch(handleSetAddingField(e.target.value));
    if (e.target.value === "") {
      return;
    } else {
      setSearching(true);
      setTimeout(() => {
        loadingReviews(e.target.value);
        clearTimeout(this);
      }, 1000);
      return;
    }
  };

  return (
    <div className="my-8 w-full">
      <div
        className={cn(
          "mt-2 flex rounded-xl shadow shadow-zinc-300 ",
          warnfield ? "border border-red-300" : ""
        )}
      >
        <div className="relative flex flex-grow items-stretch focus-within:z-10 ">
          <input
            id="AddBar"
            name="AddBar"
            value={field}
            onChange={handleChangeAdding}
            type="text"
            autoComplete="off"
            placeholder={t("create.addPlaceholder")}
            className={cn(
              "block w-full rounded-none  rounded-l-xl  py-5 pl-5 text-zinc-700 placeholder:text-zinc-400   sm:leading-6 focus-visible:outline-none  focus-visible:ring-0"
            )}
          />
        </div>
        <button
          disabled={warnfield}
          type="button"
          className={cn(
            "relative -ml-px inline-flex items-center gap-x-1.5 rounded-r-xl px-3 py-2 font-semibold  text-zinc-900 0 hover:bg-zinc-50 disabled:cursor-not-allowed"
          )}
          onClick={handleClick}
        >
          {warnfield ? (
            <ExclamationTriangleIcon className="size-7  mx-5 text-red-300" />
          ) : (
            <PlusIcon
              aria-hidden="true"
              className="size-7  mx-5 text-zinc-700"
            />
          )}
        </button>
      </div>
      <div className="relative w-full my-5 flex justify-center gap-2">
        <AnimatePresence initial={false} mode={"sync"}>
          {createSearchField !== "" && searching ? (
            <div className="absolute">
              <StaticSizeSpinner />
            </div>
          ) : !!searchDataReviews.length ? (
            searchDataReviews.map((item, index) => {
              return <LastAddedItem key={index} post={item} index={index} />;
            })
          ) : (
            ""
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
