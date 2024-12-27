"use client";
import { useI18n } from "@/locales/client";
import { Container } from "../layout/Container";
import { Navbar } from "../layout/Navbar";

export const AdminTopBar = () => {
	const t = useI18n();
	return (
		<div>
			<Container className="relative mx-3">
				<Navbar banner={t("admin.title")} />
			</Container>
		</div>
	);
};
