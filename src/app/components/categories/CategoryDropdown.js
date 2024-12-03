import { getCategories } from "@/actions/db/getCategories";
import { handleSetActiveCategory, handleSetCategories } from "@/store/features/category/categorySlice";
import { Button, Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/24/outline";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GradientBackground, GradientBackgroundCategory } from "../Gradient";

export const CategoryDropdown = () => {
	const dispatch = useDispatch();
	const categories = useSelector((state) => state.category.categories);
	const selected = useSelector((state) => state.category.active);

	useEffect(() => {
		getCategories().then((res) => {
			dispatch(handleSetCategories(res));
		});
	}, []);

	return (
		<Menu as="div" className="flex">
			<MenuButton className="text-nowrap flex items-center justify-between text-lg md:text-2xl p-2 rounded-md gap-2 hover:bg-amber-200/5 font-semibold text-amber-950 ">
				{categories.find(({ id }) => id === selected)?.title || "All categories"}
				<ChevronUpDownIcon className="size-5 md:size-6 md:text-amber-50 " />
			</MenuButton>
			<MenuItems
				anchor="bottom start"
				className="w-[200px] rounded-lg bg-neutral-50 text-amber-950  p-1 shadow-lg  [--anchor-gap:6px] [--anchor-offset:-4px] [--anchor-padding:10px]"
			>
				<MenuItem>
					<Button
						onClick={() => dispatch(handleSetActiveCategory(null))}
						type="button"
						data-selected={selected === undefined ? true : undefined}
						className="w-full relative group items-center gap-2 rounded-md  data-[focus]:bg-gray-950/5 "
					>
						<div className="group-data-[selected]:bg-amber-300/15 w-full px-2 py-1">
							<CheckIcon className="absolute hidden size-4 group-data-[selected]:block" />
							<p className="col-start-2 text-sm/6 text-nowrap">All categories</p>
						</div>
					</Button>
				</MenuItem>
				{categories.map((category) => (
					<MenuItem key={category.id}>
						<Button
							onClick={() => dispatch(handleSetActiveCategory(category.id))}
							type="button"
							data-selected={category.id === selected ? true : undefined}
							className="w-full relative group items-center gap-2 rounded-md  data-[focus]:bg-gray-950/5 "
						>
							<div className="group-data-[selected]:bg-amber-300/15 w-full px-2 py-1">
								<CheckIcon className="absolute top-1/4 hidden size-4 group-data-[selected]:block" />
								<p className="col-start-2 text-sm/6">{category.title}</p>
							</div>
						</Button>
					</MenuItem>
				))}
			</MenuItems>
		</Menu>
	);
};
