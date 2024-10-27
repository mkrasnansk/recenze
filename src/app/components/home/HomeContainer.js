"use client";

import { SearchAddField } from "./create/SearchAddField";
import { LastAdded } from "./LastAdded";
import { TitlePage } from "./TitlePage";

export default function HomeContainer() {
  return (
    <div className=" flex flex-col gap-2 items-center ">
      <div>
        <TitlePage />
      </div>
      <div>
        <SearchAddField />
      </div>
      <div>
        <LastAdded />
      </div>
    </div>
  );
}
