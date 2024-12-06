"use client";
import { I18nProviderClient } from "@/locales/client";
import { ThemeProvider } from "next-themes";
import { ModalWraper } from "../components/layout/Modal";
import { Overlay } from "../components/layout/Overlay";
import { ReduxProvider } from "../components/providers/reduxProvider";

export default function MainLayout({ params: { locale }, children }) {
	return (
		<ThemeProvider attribute="class" defaultTheme="light" enableSystem>
			<I18nProviderClient locale={locale}>
				<ReduxProvider>
					<ModalWraper>
						<div className="  text-neutral-700 antialiased">{children}</div>
					</ModalWraper>
					<Overlay />
					</ReduxProvider>
			</I18nProviderClient>
		</ThemeProvider>
	);
}
