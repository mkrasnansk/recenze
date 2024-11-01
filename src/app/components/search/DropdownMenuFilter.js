"use client";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { FunnelIcon } from "@heroicons/react/24/solid";
import { categoryFromId } from "../assets/converting";
import { useDispatch, useSelector } from "react-redux";
import { useI18n } from "@/locales/client";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { handleSetActiveCategory } from "@/store/features/category/categorySlice";

export default function DropdownMenuFilter() {
  const t = useI18n();
  const activeCategory = useSelector((state) => state.category.active);
  const dispatch = useDispatch();

  return (
    <Menu as="div" className="relative inline-block text-left">
      <div>
        <MenuButton className="flex items-center rounded-full  text-neutral-500  ">
          <FunnelIcon aria-hidden="true" className="h-5 w-5" />
        </MenuButton>
      </div>

      <MenuItems
        transition
        className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 transition focus:outline-none data-[closed]:scale-95 data-[closed]:transform data-[closed]:opacity-0 data-[enter]:duration-100 data-[leave]:duration-75 data-[enter]:ease-out data-[leave]:ease-in"
      >
        <div className="rounded overflow-hidden">
          <MenuItem onClick={() => dispatch(handleSetActiveCategory(null))}>
            <div className="data-[focus]:bg-neutral-700 p-1 text-xs text-neutral-400 flex flex-row items-center justify-between">
              <div>
                {t("categories.actualCategory")}{" "}
                <span className="font-semibold text-chateau-green-400">
                  {" "}
                  {!!activeCategory ? categoryFromId(activeCategory) : "-"}
                </span>
              </div>
              {!!activeCategory && <XMarkIcon className="size-4" />}
            </div>
          </MenuItem>
        </div>
      </MenuItems>
    </Menu>
  );
}
