"use client";

import { useSelector } from "react-redux";
import { CategoriesContainer } from "../categories/CategoriesContainer";
import SearchLayout from "../search/SearchLayout";
import { SearchAddField } from "./create/SearchAddField";
import { LastAdded } from "./LastAdded";
import { TitlePage } from "./TitlePage";
import { CheckIcon } from "@radix-ui/react-icons";
import { DividerChecker } from "../DividerChecker";
import { useI18n } from "@/locales/client";

export default function HomeContainer() {
  const t = useI18n();
  return (
    <div className=" flex flex-col gap-4 items-center ">
      <div>
        <TitlePage />
      </div>
      <DividerChecker title={t("create.addPlaceholder")} />
      <div className=" w-full lg:w-2/3 px-4">
        <SearchAddField />
      </div>
      <div className=" w-full lg:w-2/3 px-4 ">
        <SearchLayout />
      </div>
      <DividerChecker title={t("categories.title")} />
      <div className="">
        <CategoriesContainer />
      </div>
      <DividerChecker title={t("last.title")} />
      <div className="  lg:min-h-[325px] w-full">
        <LastAdded />
      </div>
    </div>
  );
}
