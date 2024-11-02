"use client";
import { useI18n } from "@/locales/client";
import { Bars3Icon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import DropdownMenu from "../DropdownMenu";
import { ThreeSquares } from "../ThreeSquares";

export const StandardMenu = ({ open, setOpen }) => {
  const t = useI18n();
  const router = useRouter();

  return (
    <div className=" h-28   border-b border-gray-200 flex justify-center">
      <div className="flex flex-row max-w-7xl w-full  items-center justify-between  ">
        <div className=" lg:h-full">
          <button
            type="button"
            onClick={() => setOpen(true)}
            className=" ml-2 text-neutral-500 lg:hidden"
          >
            <Bars3Icon aria-hidden="true" className="h-6 w-6" />
          </button>
          <div
            className="hidden lg:flex  relative lg:h-full  items-center ms-2 hover:saturate-50 cursor-pointer "
            onClick={() => router.push("/")}
          >
            <div className="">
              <ThreeSquares
                vertical
                left
                className="border-neutral-400 text-chateau-green-500 "
              />
            </div>
            <div className=" ms-12 mb-5 font-bold tracking-tight text-chateau-green-500">
              {t("logo.recenze")}
              <span className="text-neutral-400">{t("logo.lomka")}</span>
              {t("logo.ie")}
            </div>
          </div>
        </div>

        <div>
          <div className="flex flex-row items-center gap-4">
            <div className=" p-2">
              <DropdownMenu className="h-6 w-6" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
