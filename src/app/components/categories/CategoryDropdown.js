import { getCategories } from "@/actions/db/getCategories";
import {
  handleSetActiveCategory,
  handleSetCategories,
} from "@/store/features/category/categorySlice";
import {
  Button,
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/24/outline";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export const CategoryDropdown = () => {
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.category.categories);
  const selected = useSelector((state) => state.category.active);
  console.log(selected);

  useEffect(() => {
    getCategories().then((res) => {
      dispatch(handleSetCategories(res));
    });
  }, []);

  return (
    <Menu>
      <MenuButton className=" flex items-center justify-between gap-2 font-medium text-amber-100 w-36">
        {categories.find(({ id }) => id === selected)?.title ||
          "All categories"}
        <ChevronUpDownIcon className="size-5 text-amber-100" />
      </MenuButton>
      <MenuItems
        anchor="bottom start"
        className="min-w-36 rounded-lg bg-amber-50 text-amber-950  p-1 shadow-lg  [--anchor-gap:6px] [--anchor-offset:-4px] [--anchor-padding:10px]"
      >
        <MenuItem>
          <Button
            onClick={() => dispatch(handleSetActiveCategory(null))}
            type="button"
            data-selected={selected === undefined ? true : undefined}
            className="w-full group grid grid-cols-[16px,1fr] items-center gap-2 rounded-md px-2 py-1 data-[focus]:bg-amber-950/5"
          >
            <CheckIcon className="hidden size-4 group-data-[selected]:block" />
            <p className="col-start-2 text-sm/6">All categories</p>
          </Button>
        </MenuItem>
        {categories.map((category) => (
          <MenuItem key={category.id}>
            <Button
              onClick={() => dispatch(handleSetActiveCategory(category.id))}
              type="button"
              data-selected={category.id === selected ? true : undefined}
              className="w-full group grid grid-cols-[16px,1fr] items-center gap-2 rounded-md px-2 py-1 data-[focus]:bg-gray-950/5"
            >
              <CheckIcon className="hidden size-4 group-data-[selected]:block" />
              <p className="col-start-2 text-sm/6">{category.title}</p>
            </Button>
            {/* <Link
              href={`/blog?category=${category.slug}`}
              data-selected={category.slug === selected ? true : undefined}
              className="group grid grid-cols-[16px,1fr] items-center gap-2 rounded-md px-2 py-1 data-[focus]:bg-gray-950/5"
            >
           
            </Link> */}
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  );
};
