"use client";
import { useI18n } from "@/locales/client";
import { usePathname } from "next/navigation";
import { Container } from "./Container";
import { Navbar } from "./Navbar";
import { useEffect, useState } from "react";

export const TiniTopBar = ({ ofBanner = false, customBanner, offSettings = false }) => {
	const t = useI18n();
	const pathname = usePathname();
	const [setslicePath, setSetslicePath] = useState(null);

	useEffect(() => {
		setSetslicePath(null);
		const trimPath = pathname.split("/");
		if (trimPath.length > 3) {
			trimPath.shift();
			setSetslicePath(`/${trimPath[0]}/${trimPath[1]}/${trimPath[2]}`);
		}
	}, [pathname]);

	return (
		<div>
			<Container className="relative mx-3">
				<Navbar
					offSettings={offSettings}
					banner={
						!!customBanner
							? customBanner
							: !ofBanner
								? !!setslicePath
									? t(`bread.${setslicePath}`)
									: t(`bread.${pathname}`)
								: ""
					}
				/>
			</Container>
		</div>
	);
};
