"use client";

import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Loading from "../[locale]/loading";

export function NavigationEvents() {
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const visible = useSelector((state) => state.spiner.visible);

	const dispatch = useDispatch();
	useEffect(() => {
		setTimeout(() => {
			dispatch(toggleVisibleEventSpiner(false));
		}, 1000);
	}, [pathname, searchParams]);

	return visible && <Loading />;
}
