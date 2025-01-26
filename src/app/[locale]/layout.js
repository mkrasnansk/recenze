"use client";
import { ModalWraper } from "../components/layout/Modal";
import { Overlay } from "../components/layout/Overlay";
import { I18nProviderClient } from "@/locales/client";
import { Moucha } from "../components/Moucha";

export default function MainLayout({ session, params: { locale }, children }) {
	return (
		<I18nProviderClient locale={locale}>
			<ModalWraper>
				<div className=" relative text-secondary-700 antialiased min-h-screen">
					{/* <Moucha /> */}
					{children}
				</div>
			</ModalWraper>
			<Overlay />
		</I18nProviderClient>
	);
}
