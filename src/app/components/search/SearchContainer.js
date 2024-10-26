import React from "react";
import { Search } from "./Searching/Search";
import { ResultFindItems } from "./Searching/ResultFindItems";

export const SearchContainer = () => {
  return (
    <div className=" flex flex-col lg:w-2/3  items-center justify-center ">
      <div className=" flex justify-center items-center px-2 ">
        <Search />
      </div>
      <div>
        <ResultFindItems />
      </div>
    </div>
  );
};
