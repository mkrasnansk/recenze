"use client";

import { cn } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import { Cog6ToothIcon } from "@heroicons/react/24/outline";
import { signIn, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { SelectDropDownLocalization } from "./SelectDropDownLocalization";

const routes = [
	{ id: 0, code: "mainPage", href: "/" },
	{ id: 1, code: "myReviews", href: "/profile/reviews" },
	{ id: 2, code: "ownFavorites", href: "/profile/favorites" },
	{ id: 4, code: "ownProfile", href: "/profile/edit" },
	{ id: 3, code: "logOut", href: "out" },
];
const routesPublic = [
	{ id: 6, code: "localization", href: null },
	{ id: 0, code: "mainPage", href: "/" },
	{ id: 5, code: "registration", href: "in" },
	{ id: 3, code: "login.button", href: "in" },
];

const RoutesList = ({ routesList }) => {
	const t = useI18n();
	const router = useRouter();
	const dispatch = useDispatch();

	const handleLogOut = () => {
		dispatch(toggleVisibleEventSpiner(true));
		signOut();
	};
	const handleLogIn = () => {
		dispatch(toggleVisibleEventSpiner(true));
		signIn();
	};

	const handleChange = (href) => {
		dispatch(toggleVisibleEventSpiner(true));
		if (href === "out") {
			handleLogOut();
			return;
		}
		if (href === "in") {
			handleLogIn();
			return;
		}
		router.push(`${href}`);
	};

	return routesList.map((loc) => (
		<>
			{loc.code !== "localization" ? (
				<ListboxOption
					key={loc.code}
					value={loc}
					className=" group relative rounded cursor-default select-none py-2 pl-3 pr-9 text-neutral-100 data-[focus]:bg-amber-600/40 data-[focus]:text-white data-[focus]:outline-none"
					onClick={() => handleChange(loc.href)}
				>
					<div className={cn("flex items-center text-neutral-100 text-sm/4 ")}>
						<div className="ml-3 font-normal group-data-[selected]:font-semibold ">{t(loc.code)}</div>
					</div>
				</ListboxOption>
			) : (
				<SelectDropDownLocalization mobile />
			)}
		</>
	));
};

export const SelectDropDownSettingsMobile = ({ authenticated }) => {
	const [selected, setSelected] = useState(null);

	return (
		<Listbox value={selected} onChange={setSelected}>
			<div className="relative ">
				<ListboxButton className="cursor-pointer grid w-full  grid-cols-1 rounded-md  py-1.5 pl-3 pr-2 text-left text-gray-900  ">
					<Cog6ToothIcon className={cn("h-5 w-5 ", authenticated ? "text-green-700" : "text-red-700")} />
				</ListboxButton>

				<ListboxOptions
					anchor="bottom end"
					transition
					className={cn(
						"w-[var(--button-width)] rounded border border-white/5 bg-amber-900 p-1 [--anchor-gap:var(--spacing-1)] focus:outline-none",
						"transition duration-100 ease-in data-[leave]:data-[closed]:opacity-0",
						"w-[200px] mt-2"
					)}
				>
					<RoutesList routesList={authenticated ? routes : routesPublic} />
				</ListboxOptions>
			</div>
		</Listbox>
	);
};
