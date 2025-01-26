"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { SunIcon, MoonIcon } from "@heroicons/react/24/solid";
import { Switch } from "@headlessui/react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { SparklesIcon } from "@heroicons/react/24/outline";
const ThemeToggler = () => {
	const t = useI18n();
	const { setTheme, resolvedTheme } = useTheme();
	const [mounted, setMounted] = useState(resolvedTheme === "light" ? true : false);

	const handleToggleTheme = () => {
		setMounted(!mounted);
		setTheme(mounted ? "dark" : "light");
	};
	return (
		<label className="group flex p-3 leading-6 items-center md:justify-between hover:bg-surfaces-brand-subdued cursor-pointer w-4/5 rounded-xl">
			<SparklesIcon className="size-5 text-icons-on-brand-subdued-dim me-3" />
			<div className="w-full flex items-center justify-between">
				<span className="text-sm text-texts-on-brand-subdued-dim">
					{mounted ? t("topbar.lightTheme") : t("topbar.darkTheme")}
				</span>
				<Switch
					checked={mounted}
					onChange={handleToggleTheme}
					className={cn(
						"bg-surfaces-brand-subdued relative inline-flex h-6 w-11 flex-shrink-0 rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none"
					)}
				>
					<span
						className={cn(
							mounted ? "translate-x-5" : "translate-x-0 ",
							"pointer-events-none relative inline-block  h-5 w-5 transform rounded-full bg-backgrounds-primary shadow ring-0 transition duration-200 ease-in-out"
						)}
					>
						<span
							className={cn(
								mounted ? "opacity-0 duration-100 ease-out" : " opacity-100 duration-200 ease-in h-6 w-6",
								"absolute inset-0 flex h-full  w-full items-center justify-center transition-opacity"
							)}
						>
							<span>
								<MoonIcon className="size-3 cursor-pointer text-surfaces-brand-base " />
							</span>
						</span>
						<span
							className={cn(
								mounted ? "opacity-100 duration-200 ease-in" : "opacity-0 duration-100 ease-out",
								"absolute inset-0 flex h-full w-full items-center justify-center transition-opacity"
							)}
							aria-hidden="true"
						>
							<SunIcon className="size-3 cursor-pointer text-surfaces-brand-base" />
						</span>
					</span>
				</Switch>
			</div>
		</label>
	);
};

export default ThemeToggler;
