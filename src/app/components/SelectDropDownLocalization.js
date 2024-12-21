"use client";

import { useState } from "react";
import { Label, Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import { ChevronUpDownIcon } from "@heroicons/react/16/solid";
import { CheckIcon } from "@heroicons/react/20/solid";
import { FlagIcon } from "react-flag-kit";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useChangeLocale, useCurrentLocale, useI18n } from "@/locales/client";

const localizations = [
	{ id: 1, name: "Slovak", code: "sk" },
	{ id: 2, name: "Czech", code: "cz" },
	{ id: 3, name: "USA", code: "us" },
];

export const SelectDropDownLocalization = () => {
	const changeLocale = useChangeLocale();
	const locale = useCurrentLocale();
	const t = useI18n();
	const [selected, setSelected] = useState(localizations.find((e) => e.code === locale));

	console.log(locale);

	return (
		<Listbox value={selected} onChange={setSelected}>
			<div className="relative ">
				<ListboxButton className="grid w-full cursor-default grid-cols-1 rounded-md bg-transparent py-1.5 pl-3 pr-2 text-left text-gray-900   sm:text-sm/6">
					<span className="col-start-1 row-start-1 flex items-center gap-3 pr-6">
						<FlagIcon code={selected.code.toUpperCase()} size={20} />
						<span className="block truncate">{t(`${selected.code}`)}</span>
					</span>
					<ChevronDownIcon
						aria-hidden="true"
						className="col-start-1 row-start-1 size-5 self-center justify-self-end text-gray-500 sm:size-4"
					/>
				</ListboxButton>

				<ListboxOptions
					transition
					className="absolute z-10 mt-1 max-h-60 w-[140px]  overflow-auto rounded-md bg-white/20 py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none data-[closed]:data-[leave]:opacity-0 data-[leave]:transition data-[leave]:duration-100 data-[leave]:ease-in sm:text-sm"
				>
					{localizations.map((loc) => (
						<ListboxOption
							key={loc.id}
							value={loc}
							className="group relative cursor-default select-none py-2 pl-3 pr-9 text-gray-900 data-[focus]:bg-amber-600/40 data-[focus]:text-white data-[focus]:outline-none"
							onClick={() => changeLocale(loc.code)}
						>
							<div className="flex items-center text-green-600 group-[&:not([data-selected])]:text-gray-900">
								<FlagIcon code={loc.code.toUpperCase()} size={16} />
								<span className="ml-3 block truncate font-normal group-data-[selected]:font-semibold">
									{t(`${loc.code}`)}
									<span className="sr-only"> is {"offline"}</span>
								</span>
							</div>
						</ListboxOption>
					))}
				</ListboxOptions>
			</div>
		</Listbox>
	);
};
