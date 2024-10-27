"use client";

import SearchLayout from "../search/SearchLayout";
import { LastAdded } from "./LastAdded";
import { TitlePage } from "./TitlePage";

export default function HomeContainer() {
  return (
    <div className=" flex flex-col gap-2 items-center ">
      <div>
        <TitlePage />
      </div>
      <div className="w-11/12 mx-2 lg:w-2/3">
        <SearchLayout />
      </div>
      <div>
        <LastAdded />
      </div>
    </div>
  );
}
