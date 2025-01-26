"use client";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { ListboxOption } from "@headlessui/react";
import { signIn, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import React from "react";
import { useDispatch } from "react-redux";
import { SelectDropDownLocalization } from "./SelectDropDownLocalization";
import { useI18n } from "@/locales/client";
import { cn } from "@/lib/utils";
import ThemeToggler from "./buttons/ThemeToggler";

export const RoutesList = ({ routesList }) => {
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

	return (
		<>
			<div className="flex justify-between lg:justify-end items-center border-b border-secondary-400 min-h-10 ">
				<div className="lg:hidden">
					<SelectDropDownLocalization mobile />
				</div>
				<div className="">
					<ThemeToggler />
				</div>
			</div>
			{routesList.map((loc) => (
				<ListboxOption
					key={loc.code}
					value={loc}
					className=" group relative rounded cursor-default select-none py-2 pl-3 pr-9 text-secondary-100 data-[focus]:bg-primary-600/40 data-[focus]:text-white data-[focus]:outline-none"
					onClick={() => handleChange(loc.href)}
				>
					<div className={cn("flex items-center text-secondary-100 text-sm/4 ")}>
						<div className="ml-3 font-normal group-data-[selected]:font-semibold ">{t(loc.code)}</div>
					</div>
				</ListboxOption>
			))}
		</>
	);
};
