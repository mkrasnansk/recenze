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
    <div className="my-8 w-full">
      <div
        className={cn(
          "mt-2 flex rounded border border-neutral-200 ",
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
              "block w-full rounded-none  rounded-l-xl  py-5 pl-5 text-neutral-700 placeholder:text-neutral-400   sm:leading-6 focus-visible:outline-none  focus-visible:ring-0"
            )}
          />
        </div>
        <button
          disabled={warnfield}
          type="button"
          className={cn(
            "relative -ml-px inline-flex items-center gap-x-1.5 rounded-r px-3 py-2 font-semibold bg-neutral-200  text-neutral-900 0 hover:bg-neutral-100 disabled:cursor-not-allowed"
          )}
          onClick={handleClick}
        >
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
  );
};
