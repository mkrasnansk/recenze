"use client";

import { useState } from "react";
import { Label, Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import { ChevronUpDownIcon } from "@heroicons/react/16/solid";
import { CheckIcon } from "@heroicons/react/20/solid";
import { FlagIcon } from "react-flag-kit";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useChangeLocale, useCurrentLocale, useI18n } from "@/locales/client";
import { cn } from "@/lib/utils";

const localizations = [
	{ id: 1, name: "Slovak", code: "sk" },
	{ id: 2, name: "Czech", code: "cz" },
	{ id: 3, name: "USA", code: "us" },
];

export const SelectDropDownLocalization = ({ mobile }) => {
	const changeLocale = useChangeLocale();
	const locale = useCurrentLocale();
	const t = useI18n();
	const [selected, setSelected] = useState(localizations.find((e) => e.code === locale));

	return (
		<Listbox value={selected} onChange={setSelected}>
			<div className={cn("relative ", !!mobile ? " py-2" : "")}>
				<ListboxButton
					className={cn(
						"cursor-pointer grid w-full  grid-cols-1 rounded bg-transparent py-1.5 pl-3 pr-2 text-left text-secondary-900   sm:text-sm/6",
						!!mobile ? "px-6 text-secondary-200" : ""
					)}
				>
					<span className="col-start-1 row-start-1 flex items-center gap-3 pr-6">
						{!mobile && <FlagIcon code={selected.code === "us" ? "GB" : selected.code.toUpperCase()} size={20} />}
						<span className={cn("block truncate ", !!mobile ? "hidden" : "")}>{t(`${selected.code}`)}</span>
						{!!mobile && <FlagIcon code={selected.code === "us" ? "GB" : selected.code.toUpperCase()} size={15} />}
					</span>
					{
						<ChevronDownIcon
							aria-hidden="true"
							className={cn(
								"col-start-1 row-start-1 size-5 self-center justify-self-end  sm:size-4",
								!!mobile ? "hidden" : ""
							)}
						/>
					}
				</ListboxButton>

				<ListboxOptions
					anchor="bottom"
					transition
					className={cn(
						"w-[var(--button-width)] rounded border border-white/5 bg-primary-900/80 p-1 [--anchor-gap:var(--spacing-1)] focus:outline-none",
						"transition duration-100 ease-in data-[leave]:data-[closed]:opacity-0 z-40",
						!!mobile ? "bg-primary-900/80 text-secondary-100" : ""
					)}
				>
					{localizations.map((loc) => (
						<ListboxOption
							key={loc.code}
							value={loc}
							className={cn(
								" group relative rounded cursor-default select-none py-2 pl-3 pr-9 text-secondary-100 data-[focus]:bg-primary-600/40 data-[focus]:text-white data-[focus]:outline-none",
								!!mobile ? "text-secondary-100" : ""
							)}
							onClick={() => changeLocale(loc.code)}
						>
							<div className="flex items-center text-green-300 text-xs group-[&:not([data-selected])]:text-secondary-100">
								<FlagIcon code={loc.code === "us" ? "GB" : loc.code.toUpperCase()} size={16} />
								<div className="ml-3   font-normal group-data-[selected]:font-semibold">{t(`${loc.code}`)}</div>
							</div>
						</ListboxOption>
					))}
				</ListboxOptions>
			</div>
		</Listbox>
	);
};
