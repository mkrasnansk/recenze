"use client";

import { Adding } from "./create/Adding";
import { LastAdded } from "./LastAdded";

export default function HomeContainer() {
  return (
    <div className="w-full flex flex-col  items-center ">
      <div className="w-full px-2 lg:w-1/2 ">
        <Adding />
      </div>
      <LastAdded />
    </div>
  );
}
