"use client";

import { cn } from "@/lib/utils";
import { Listbox, ListboxButton, ListboxOptions } from "@headlessui/react";
import { Bars2Icon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { RoutesList } from "./RouteList";

const routes = [
	{ id: 0, code: "mainPage", href: "/" },
	{ id: 1, code: "myReviews", href: "/profile/reviews" },
	{ id: 2, code: "ownFavorites", href: "/profile/favorites" },
	{ id: 4, code: "ownProfile", href: "/profile/edit" },
	{ id: 3, code: "logOut", href: "out" },
];
const routesPublic = [
	{ id: 0, code: "mainPage", href: "/" },
	{ id: 5, code: "registration", href: "in" },
	{ id: 3, code: "login.button", href: "in" },
];

export const SelectDropDownSettingsMobile = ({ authenticated }) => {
	const [selected, setSelected] = useState(null);

	return (
		<Listbox value={selected} onChange={setSelected}>
			<div className="relative ">
				<ListboxButton className="cursor-pointer grid w-full  grid-cols-1 rounded-md  py-1.5 pl-3 pr-2 text-left text-secondary-900  ">
				{/* <Bars2Icon className="size-7 text-secondary-100" /> */}
				<Bars2Icon className={cn("h-5 w-5 ", authenticated ? "text-brand-500" : "text-red-700")} />
				</ListboxButton>

				<ListboxOptions
					anchor="bottom end"
					transition
					className={cn(
						"w-[var(--button-width)] rounded border border-white/5 bg-primary-900 p-1 [--anchor-gap:var(--spacing-1)] focus:outline-none",
						"transition duration-100 ease-in data-[leave]:data-[closed]:opacity-0",
						"w-[200px] mt-2 z-40"
					)}
				>
					<RoutesList routesList={authenticated ? routes : routesPublic} />
				</ListboxOptions>
			</div>
		</Listbox>
	);
};
