"use client";
import { getRecenze } from "@/actions/db/getRecenze";
import { useI18n } from "@/locales/client";
import {
  handleAddRecenze,
  handleSetSearchField,
} from "@/store/features/recenze/recenzeSlice";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { useDispatch } from "react-redux";

export const Search = () => {
  const t = useI18n();
  const dispatch = useDispatch();

  const [field, setField] = useState("");
  const handleClick = () => {
    getRecenze()
      .then((res) => {
        console.log(res);
        dispatch(handleAddRecenze(res));
      })
      .catch((e) => {
        console.log(e, "errrrrrr");
      });
  };

  const handleChangeSearch = (e) => {
    setField(e.target.value);
    dispatch(handleSetSearchField(e.target.value));
  };

  return (
    <div className="my-8 ">
      <div className="mt-2 flex rounded-xl shadow shadow-zinc-300 ">
        <div className="relative flex flex-grow items-stretch focus-within:z-10 ">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <MagnifyingGlassIcon
              aria-hidden="true"
              className="h-5 w-5 text-zinc-700"
            />
          </div>
          <input
            id="searchBar"
            name="searchBar"
            value={field}
            onChange={handleChangeSearch}
            type="text"
            placeholder={t("home.searchPlaceholder")}
            className="block w-full rounded-none  rounded-l-xl  py-5 pl-10 text-zinc-700 placeholder:text-zinc-400   sm:leading-6 focus-visible:outline-none  focus-visible:ring-0"
          />
        </div>
        <button
          type="button"
          className="relative -ml-px inline-flex items-center gap-x-1.5 rounded-r-xl px-3 py-2 font-semibold  text-zinc-900 0 hover:bg-zinc-50"
          onClick={handleClick}
        >
          {t("home.search")}
        </button>
      </div>
    </div>
  );
};
