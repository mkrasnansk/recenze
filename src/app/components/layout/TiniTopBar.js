"use client";
import { useI18n } from "@/locales/client";
import { usePathname } from "next/navigation";
import { Container } from "./Container";
import { Navbar } from "./Navbar";

export const TiniTopBar = ({ ofBanner = false, customBanner, offSettings = false }) => {
	const t = useI18n();
	const pathname = usePathname();
	return (
		<div>
			<Container className="relative mx-3">
				<Navbar
					offSettings={offSettings}
					banner={!!customBanner ? customBanner : !ofBanner && t(`bread.${pathname}`)}
				/>
			</Container>
		</div>
	);
};
