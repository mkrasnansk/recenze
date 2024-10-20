import React from "react";
import { Search } from "./Searching/Search";
import { ResultFindItems } from "./Searching/ResultFindItems";

export const SearchContainer = () => {
  return (
    <div className="w-full flex flex-col  items-center ">
      <div className="w-full px-2 lg:w-1/2 ">
        <Search />
      </div>
      <ResultFindItems />
    </div>
  );
};
