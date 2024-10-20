"use client";
import { useI18n } from "@/locales/client";
import {
  handleOpenModal,
  handleTemplateModal,
} from "@/store/features/modal/modalSlice";
import { MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { ModalAdding } from "./ModalAdding";

export const Adding = () => {
  const t = useI18n();
  const dispatch = useDispatch();
  const [field, setField] = useState("");

  const handleClick = () => {
    console.log("add");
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
    setField(e.target.value);
  };

  return (
    <div className="my-8 ">
      <div className="mt-2 flex rounded-xl shadow shadow-zinc-300 ">
        <div className="relative flex flex-grow items-stretch focus-within:z-10 ">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <PlusIcon aria-hidden="true" className="size-5 text-zinc-700" />
          </div>
          <input
            id="AddBar"
            name="AddBar"
            value={field}
            onChange={handleChangeAdding}
            type="text"
            placeholder={t("create.addPlaceholder")}
            className="block w-full rounded-none  rounded-l-xl  py-5 pl-10 text-zinc-700 placeholder:text-zinc-400   sm:leading-6 focus-visible:outline-none  focus-visible:ring-0"
          />
        </div>
        <button
          type="button"
          className="relative -ml-px inline-flex items-center gap-x-1.5 rounded-r-xl px-3 py-2 font-semibold  text-zinc-900 0 hover:bg-zinc-50"
          onClick={handleClick}
        >
          {t("create.add")}
        </button>
      </div>
    </div>
  );
};
