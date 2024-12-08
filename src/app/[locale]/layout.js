"use client";
import { ModalWraper } from "../components/layout/Modal";
import { Overlay } from "../components/layout/Overlay";
import { I18nProviderClient } from "@/locales/client";

export default function MainLayout({ session, params: { locale }, children }) {
	return (
		<I18nProviderClient locale={locale}>
			<ModalWraper>
				<div className="  text-neutral-700 antialiased">{children}</div>
			</ModalWraper>
			<Overlay />
		</I18nProviderClient>
	);
}
