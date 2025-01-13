"use client";

import { Gradient } from "@/app/components/Gradient";
import { BackButton } from "@/app/components/layout/BackButton";
import { PlusGrid, PlusGridItem, PlusGridRow } from "@/app/components/layout/PlusGrid";
import { SelectDropDownLocalization } from "@/app/components/SelectDropDownLocalization";
import { ThreeSquares } from "@/app/components/ThreeSquares";
import { useI18n } from "@/locales/client";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import Link from "next/link";
import { useDispatch } from "react-redux";

const Layout = ({ children }) => {
	const t = useI18n();
	const dispatch = useDispatch();

	return (
		<div className="text-gray-950 antialiased">
			<div className="relative h-[200px] ">
				<Gradient className="absolute inset-0 lg:inset-2 bottom-0 rounded-b-3xl lg:rounded-3xl ring-1 ring-inset ring-black/5 h-[200px]" />
				<div className="absolute z-20 right-8 top-4">
					<BackButton />
				</div>

				<PlusGrid className="pt-12 sm:pt-16">
					<PlusGridRow className="relative flex z-20">
						<div className="relative flex flex-row w-full px-4 justify-between inset-0 gap-6">
							<PlusGridItem className="py-3">
								<Link
									href="/"
									onClick={() => {
										dispatch(toggleVisibleEventSpiner(true));
									}}
								>
									<div className="w-16 h-10">
										<ThreeSquares vertical left size={"xs"} className="border-amber-800 text-amber-900 " />
									</div>
								</Link>
							</PlusGridItem>
							<div className="relative z-10 flex items-center justify-center h-full">
								<h1 className="text-3xl font-semibold text-white">{t("rules.title")}</h1>
							</div>
							<PlusGridItem className="py-3 w-[200px]">
								<div className="absolute top-4 inset-0 z-20">
									<div className="flex  justify-center">
										<SelectDropDownLocalization />
									</div>
								</div>
							</PlusGridItem>
						</div>
					</PlusGridRow>
				</PlusGrid>
			</div>
			<div className="p-4">{children}</div>
		</div>
	);
};
export default Layout;
