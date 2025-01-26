"use client";

import { cn } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { templates } from "@/templates";
import { Listbox, ListboxButton, ListboxOption, ListboxOptions } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

export const SelectTemplates = ({ setTemplate }) => {
	const t = useI18n();
	const [selected, setSelected] = useState(null);

	const handleChangeTemplate = (e) => {
		setTemplate(e);
	};

	return (
		<Listbox value={selected} onChange={setSelected}>
			<div className="relative ">
				<ListboxButton className="border mb-2 cursor-pointer grid w-full  grid-cols-1 rounded-md bg-primary-100 py-1.5 pl-3 pr-2 text-left text-secondary-950   sm:text-sm/6">
					<span className="col-start-1 row-start-1 flex items-center gap-3 pr-6">
						<div className="group-data-[selected]:font-semibold text-secondary-950">
							{!!selected?.name ? t(`admin.templates.${selected.name}`) : t(`admin.templates.choiceTemplate`)}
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
						"w-[var(--button-width)] rounded-xl border border-white/5 bg-primary-700 p-1 [--anchor-gap:var(--spacing-1)] focus:outline-none",
						"transition duration-100 ease-in data-[leave]:data-[closed]:opacity-0",
						"mt-2"
					)}
				>
					{templates.map((loc, index) => (
						<ListboxOption
							key={index}
							value={loc}
							className=" group relative rounded-lg cursor-default select-none py-2 pl-3 pr-9 text-secondary-100 data-[focus]:bg-primary-600/40 data-[focus]:text-white data-[focus]:outline-none"
							onClick={() => handleChangeTemplate(loc)}
						>
							<div className="flex items-center text-green-300 text-xs group-[&:not([data-selected])]:text-secondary-100">
								<div className="group-data-[selected]:font-semibold text-secondary-100">
									{t(`admin.templates.${loc.name}`)}
								</div>
							</div>
						</ListboxOption>
					))}
				</ListboxOptions>
			</div>
		</Listbox>
	);
};
