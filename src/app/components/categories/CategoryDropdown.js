import { getCategories } from "@/actions/db/getCategories";
import { handleSetActiveCategory, handleSetCategories } from "@/store/features/category/categorySlice";
import { Button, Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { CheckIcon, ChevronUpDownIcon } from "@heroicons/react/24/outline";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GradientBackground, GradientBackgroundCategory } from "../Gradient";
import { useI18n } from "@/locales/client";
import { PlusGrid, PlusGridItem, PlusGridRow } from "../layout/PlusGrid";

export const CategoryDropdown = () => {
	const t = useI18n();
	const dispatch = useDispatch();
	const categories = useSelector((state) => state.category.categories);
	const selected = useSelector((state) => state.category.active);

	useEffect(() => {
		getCategories().then((res) => {
			dispatch(handleSetCategories(res));
		});
	}, []);

	return (
		<Menu as="div" className="flex relative">
			<PlusGrid className=" ">
				<PlusGridRow border="border-none " insets="inset-auto">
					<PlusGridItem className="">
						<MenuButton className="text-nowrap  flex items-center justify-between text-lg p-2 rounded-md gap-2 hover:bg-primary-200/5 font-semibold text-primary-950 uppercase ">
							{categories.find(({ id }) => id === selected)?.title
								? t(`categories.list.${categories.find(({ id }) => id === selected)?.title}`)
								: t("categories.list.all")}
							<ChevronUpDownIcon className="size-5 md:size-6 md:text-primary-950 " />
						</MenuButton>
					</PlusGridItem>
				</PlusGridRow>
			</PlusGrid>
			<MenuItems
				anchor="bottom start"
				className="w-[200px] rounded-lg bg-secondary-50 text-primary-950  p-1 shadow-lg  [--anchor-gap:6px] [--anchor-offset:-4px] [--anchor-padding:10px]"
			>
				<MenuItem>
					<Button
						onClick={() => dispatch(handleSetActiveCategory(null))}
						type="button"
						data-selected={selected === undefined ? true : undefined}
						className="w-full relative group items-center gap-2 rounded-md  data-[focus]:bg-secondary-950/5 "
					>
						<div className="group-data-[selected]:bg-primary-300/15 w-full px-2 py-1">
							<CheckIcon className="absolute hidden size-4 group-data-[selected]:block" />
							<p className="col-start-2 text-sm/6 text-nowrap">{t("categories.list.all")}</p>
						</div>
					</Button>
				</MenuItem>
				{categories.map((category) => (
					<MenuItem key={category.id}>
						<Button
							onClick={() => dispatch(handleSetActiveCategory(category.id))}
							type="button"
							data-selected={category.id === selected ? true : undefined}
							className="w-full relative group items-center gap-2 rounded-md  data-[focus]:bg-secondary-950/5 "
						>
							<div className="group-data-[selected]:bg-primary-300/15 w-full px-2 py-1">
								<CheckIcon className="absolute top-1/4 hidden size-4 group-data-[selected]:block" />
								<p className="col-start-2 text-sm/6">{t(`categories.list.${category.title}`)}</p>
							</div>
						</Button>
					</MenuItem>
				))}
			</MenuItems>
		</Menu>
	);
};
