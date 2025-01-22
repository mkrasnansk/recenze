"use client";

import { cn } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import { UserIcon } from "@heroicons/react/24/outline";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PlusGridItem } from "./layout/PlusGrid";
import { useDispatch } from "react-redux";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";

const localizations = [
	{ id: 1, code: "myReviews", href: "/profile/reviews" },
	{ id: 2, code: "ownFavorites", href: "/profile/favorites" },
	{ id: 4, code: "ownProfile", href: "/profile/edit" },
	{ id: 3, code: "logOut", href: null },
];

export const SelectDropDownSettings = () => {
	const t = useI18n();
	const [selected, setSelected] = useState(null);
	const router = useRouter();
	const dispatch = useDispatch();

	const handleLogOut = () => {
		dispatch(toggleVisibleEventSpiner(true));
		router.replace("/");
		signOut();
	};

	const handleChange = (href) => {
		if (!href) {
			handleLogOut();
		}

		dispatch(toggleVisibleEventSpiner(true));
		router.push(`${href}`);
	};
	return (
		<Listbox value={selected} onChange={setSelected}>
			<PlusGridItem key={"settings"} className=" flex py-3">
				<div className="relative ">
					<ListboxButton className="cursor-pointer grid w-full  grid-cols-1 rounded-md bg-transparent py-1.5 pl-3 pr-2 text-left text-gray-900   sm:text-sm/6">
						<span className="col-start-1 row-start-1 flex items-center gap-3 pr-6">
							<UserIcon className="h-5 w-5 text-green-700" />
						</span>
					</ListboxButton>

					<ListboxOptions
						anchor="bottom end"
						transition
						className={cn(
							"w-[var(--button-width)] rounded-xl border border-white/5 bg-amber-900/80 p-1 [--anchor-gap:var(--spacing-1)] focus:outline-none",
							"transition duration-100 ease-in data-[leave]:data-[closed]:opacity-0",
							"w-[200px] mt-2 z-40"
						)}
					>
						{localizations.map((loc) => (
							<ListboxOption
								key={loc.code}
								value={loc}
								className=" group relative rounded-lg cursor-default select-none py-2 pl-3 pr-9 text-neutral-100 data-[focus]:bg-amber-600/40 data-[focus]:text-white data-[focus]:outline-none"
								onClick={() => handleChange(loc.href)}
							>
								<div className="flex items-center text-neutral-100 text-xs ">
									<div className="ml-3   font-normal ">{t(`${loc.code}`)}</div>
								</div>
							</ListboxOption>
						))}
					</ListboxOptions>
				</div>
			</PlusGridItem>
		</Listbox>
	);
};
