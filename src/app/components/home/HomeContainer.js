"use client";

import { CategoriesContainer } from "../categories/CategoriesContainer";
import SearchLayout from "../search/SearchLayout";
import { SearchAddField } from "./create/SearchAddField";
import { LastAdded } from "./LastAdded";
import { TitlePage } from "./TitlePage";

export default function HomeContainer() {
  return (
    <div className=" flex flex-col gap-2 items-center ">
      <div>
        <TitlePage />
      </div>
      <div className="">
        <SearchAddField />
      </div>
      <div className="mb-2 xl:mb-0 lg:min-h-[460px] w-full">
        <SearchLayout />
      </div>
      <div className="min-h-[523px] xxs:min-h-[425px] xs:min-h-[323px] md:min-h-[228px] lg:min-h-[461px] xl:min-h-[320px]">
        <CategoriesContainer />
      </div>
      <div className=" mb-2 xl:mb-0 lg:min-h-[325px] w-full">
        <LastAdded />
      </div>
    </div>
  );
}
