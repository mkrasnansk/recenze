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
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { ModalAdding } from "./ModalAdding";
import { handleSetAddingField } from "@/store/features/createRecenze/createRecenzeSlice";
import { cn } from "@/lib/utils";

export const Adding = () => {
  const t = useI18n();
  const dispatch = useDispatch();
  const [field, setField] = useState("");
  const [warnfield, setWarnfield] = useState(false);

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

  const handleChangeAdding = (e) => {
    setWarnfield(e.target.value !== "" ? false : true);
    setField(e.target.value);
    dispatch(handleSetAddingField(e.target.value));
  };

  return (
    <div className="my-8 ">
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
    </div>
  );
};
