"use client";
import { searchReviews } from "@/actions/db/getRecenze";
import { cn } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import {
  handleSetAddingField,
  handleSetDataReviews,
  handleSetSearching,
} from "@/store/features/createRecenze/createRecenzeSlice";
import {
  handleOpenModal,
  handleTemplateModal,
} from "@/store/features/modal/modalSlice";
import { ExclamationTriangleIcon, PlusIcon } from "@heroicons/react/24/outline";
import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ModalAdding } from "./ModalAdding";

export const SearchAddField = () => {
  const t = useI18n();
  const dispatch = useDispatch();
  const [field, setField] = useState("");
  const [warnfield, setWarnfield] = useState(false);
  const category = useSelector((state) => state.category.active);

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
    searchReviews(text, category).then((res) => {
      dispatch(handleSetDataReviews(res));
    });
  };

  const handleChangeAdding = (e) => {
    setWarnfield(e.target.value !== "" ? false : true);
    setField(e.target.value);
    dispatch(handleSetAddingField(e.target.value));
    if (e.target.value === "") {
      dispatch(handleSetDataReviews([]));
      return;
    } else {
      dispatch(handleSetSearching(true));
      setTimeout(() => {
        loadingReviews(e.target.value);
        clearTimeout(this);
      }, 1000);
      return;
    }
  };

  useEffect(() => {
    if (field === "") {
      return;
    } else {
      searchReviews(field, category).then((res) => {
        dispatch(handleSetDataReviews(res));
      });
    }
    console.log("category callback");
  }, [category]);

  return (
    <div>
      <div className=" w-full shadow rounded-lg">
        <div className={cn("relative  flex rounded-lg  ", warnfield ? "" : "")}>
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
                "block w-full rounded-none  rounded-l-lg  py-5 pl-5 text-neutral-700 placeholder:text-neutral-400   sm:leading-6 focus-visible:outline-none  focus-visible:ring-0"
              )}
            />
          </div>
          <button
            disabled={warnfield}
            type="button"
            className={cn(
              "relative z-50 border-neutral-50  inline-flex items-center gap-x-1.5 rounded-r-lg  font-semibold bg-neutral-100  text-neutral-900  hover:bg-neutral-200 disabled:cursor-not-allowed"
            )}
            onClick={handleClick}
          >
            <div className="absolute bottom-4 h-6 w-6 -left-4 bg-inherit"></div>
            <div className="absolute bottom-4 h-6 w-6 border border-neutral-50 z-50 -left-4 bg-inherit"></div>
            <div className="absolute bottom-0 h-6 w-10 -left-8 bg-inherit"></div>
            <div className="absolute bottom-0 h-6 w-6 border border-neutral-50 z-50 -left-8 bg-inherit"></div>
            <div className="absolute bottom-0 h-2 w-12 -left-12 bg-inherit"></div>
            {warnfield ? (
              <ExclamationTriangleIcon className="size-7  mx-5 text-red-300" />
            ) : (
              <PlusIcon
                aria-hidden="true"
                className="size-7  mx-5 text-neutral-700"
              />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
