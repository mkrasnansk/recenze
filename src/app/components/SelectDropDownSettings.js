"use client";

import { cn } from "@/lib/utils";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { Listbox, ListboxButton, ListboxOptions } from "@headlessui/react";
import { Bars2Icon, Bars3Icon, Bars4Icon, EllipsisVerticalIcon, UserIcon } from "@heroicons/react/24/outline";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { PlusGridItem } from "./layout/PlusGrid";
import { RoutesList } from "./RouteList";
import { AnimatePresence, motion } from "framer-motion";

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

export const SelectDropDownSettings = ({ authenticated }) => {
	const [selected, setSelected] = useState(null);
	const [hovered, setHovered] = useState(false);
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
					<ListboxButton
						className="cursor-pointer grid w-full grid-cols-1 rounded-md bg-transparent py-1.5 pl-3 pr-2 text-left text-secondary-900 sm:text-sm/6"
						onMouseEnter={() => setHovered(true)}
						onMouseLeave={() => setHovered(false)}
					>
						<span className="col-start-1 row-start-1 flex items-center pr-6 relative">
							<AnimatePresence>
								{hovered ? (
									<motion.div
										key="bars4"
										initial={{ opacity: 0, scale: 0.8 }}
										animate={{ opacity: 1, scale: 1 }}
										exit={{ opacity: 0, scale: 0.8 }}
										transition={{ duration: 0.3 }}
										className="absolute"
									>
										<Bars2Icon className="size-7 text-brand-700" />
									</motion.div>
								) : (
									<motion.div
										key="bars2"
										initial={{ opacity: 0, scale: 0.8 }}
										animate={{ opacity: 1, scale: 1 }}
										exit={{ opacity: 0, scale: 0.8 }}
										transition={{ duration: 0.3 }}
										className="absolute"
									>
										<Bars2Icon className="size-7 text-brand-600" />
									</motion.div>
								)}
							</AnimatePresence>
						</span>
					</ListboxButton>
					<ListboxOptions
						anchor="bottom end"
						transition
						className={cn(
							"w-[var(--button-width)] rounded-xl border border-white/5 bg-primary-900/80 p-1 [--anchor-gap:var(--spacing-1)] focus:outline-none",
							"transition duration-100 ease-in data-[leave]:data-[closed]:opacity-0",
							"w-[200px] mt-2 z-40"
						)}
					>
						<RoutesList routesList={authenticated ? routes : routesPublic} />
					</ListboxOptions>
				</div>
			</PlusGridItem>
		</Listbox>
	);
};
