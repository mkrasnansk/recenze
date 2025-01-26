"use client";

import { cn } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ButtonIcon } from "../ButtonIcon";
import { useDispatch } from "react-redux";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";

const localizations = [
	{ id: 1, name: "Users", href: "/admin/users" },
	{ id: 1, name: "Products", href: "/admin/products" },
	{ id: 2, name: "Help center", href: "/admin/help" },
	{ id: 3, name: "Pred registracia", href: "/admin/preregistration" },
	{ id: 4, name: "Newsletter", href: "/admin/newsletter" },
	{ id: 5, name: "Templates", href: "/admin/email" },
];
export const SelectAdminPages = () => {
	const t = useI18n();
	const [selected, setSelected] = useState(null);
	const router = useRouter();
	const dispatch = useDispatch();

	const handleChangePage = (href) => {
		dispatch(toggleVisibleEventSpiner(true));

		router.push(href);
	};
	return (
		<div>
			<Listbox value={selected} onChange={setSelected}>
				<div className="relative ">
					<ListboxButton className="border mb-2 cursor-pointer grid w-full  grid-cols-1 rounded-md bg-primary-100 py-1.5 pl-3 pr-2 text-left text-secondary-950   sm:text-sm/6">
						<span className="col-start-1 row-start-1 flex items-center gap-3 pr-6">
							<div className="group-data-[selected]:font-semibold text-secondary-950">
								{selected?.name ? selected?.name : "Vyber page"}
							</div>
						</span>
						<ChevronDownIcon
							aria-hidden="true"
							className="col-start-1 row-start-1 size-5 self-center justify-self-end text-secondary-500 sm:size-4"
						/>
					</ListboxButton>

					<ListboxOptions
						anchor="bottom"
						transition
						className={cn(
							"w-[var(--button-width)] rounded-xl border border-white/5 bg-primary-900 p-1 [--anchor-gap:var(--spacing-1)] focus:outline-none",
							"transition duration-100 ease-in data-[leave]:data-[closed]:opacity-0",
							"mt-2"
						)}
					>
						{localizations.map((loc) => (
							<ListboxOption
								key={loc.href}
								value={loc}
								className=" group relative rounded-lg cursor-default select-none py-2 pl-3 pr-9 text-secondary-100 data-[focus]:bg-primary-600/40 data-[focus]:text-white data-[focus]:outline-none"
								onClick={() => handleChangePage(loc.href)}
							>
								<div className="flex items-center text-green-300 text-xs group-[&:not([data-selected])]:text-secondary-100">
									<div className="group-data-[selected]:font-semibold text-secondary-100">{t(`${loc.name}`)}</div>
								</div>
							</ListboxOption>
						))}
					</ListboxOptions>
				</div>
			</Listbox>
		</div>
	);
};
