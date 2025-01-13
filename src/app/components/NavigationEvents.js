"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Loading from "../[locale]/loading";

export function NavigationEvents() {
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		setLoading(true);
		const url = `${pathname}?${searchParams}`;
		console.log(url);
		setTimeout(() => {
			setLoading(false);
		}, 1000);
		// You can now use the current URL
		// ...
	}, [pathname, searchParams]);

	return loading && <Loading />;
}
