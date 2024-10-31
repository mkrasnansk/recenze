"use client";

import { CategoriesContainer } from "../categories/CategoriesContainer";
import SearchLayout from "../search/SearchLayout";
import { SearchAddField } from "./create/SearchAddField";
import { LastAdded } from "./LastAdded";
import { TitlePage } from "./TitlePage";

export default function HomeContainer() {
  return (
    <div className=" flex flex-col gap-4 items-center ">
      <div>
        <TitlePage />
      </div>
      <div className="">
        <SearchAddField />
      </div>
      <div className="mb-2 xl:mb-0  w-full">
        <SearchLayout />
      </div>
      <div className="">
        <CategoriesContainer />
      </div>
      <div className=" mb-2 xl:mb-0 lg:min-h-[325px] w-full">
        <LastAdded />
      </div>
    </div>
  );
}
