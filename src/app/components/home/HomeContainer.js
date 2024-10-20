"use client";

import { Adding } from "./create/Adding";
import { LastAdded } from "./LastAdded";
import { TitlePage } from "./TitlePage";

export default function HomeContainer() {
  return (
    <div className="w-full flex flex-col  items-center ">
      <TitlePage />
      <LastAdded />
    </div>
  );
}
