"use client";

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
