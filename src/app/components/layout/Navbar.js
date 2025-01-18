"use client";

import { useI18n } from "@/locales/client";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { Button, Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { ArrowLeftEndOnRectangleIcon, ArrowLeftIcon, ArrowLeftStartOnRectangleIcon } from "@heroicons/react/24/outline";
import { Bars2Icon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { NotificationSoon } from "../NotificationSoon";
import { SelectDropDownLocalization } from "../SelectDropDownLocalization";
import { SelectDropDownSettings } from "../SelectDropDownSettings";
import { ThreeSquares } from "../ThreeSquares";
import { PlusGrid, PlusGridItem, PlusGridRow } from "./PlusGrid";
import { SelectDropDownSettingsMobile } from "../SelectDropDownSettingsMobile";
import { BackButton } from "./BackButton";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";

const links = [
	// { href: "/pricing", label: "Pricing" },
	// { href: "/company", label: "Company" },
	// { href: "/blog", label: "Blog" },
	{ href: "/login", label: "Login" },
	{ href: "/profile", label: "Profile" },
];

export const DesktopNavLink = ({ href, label, cb = () => {} }) => {
	return (
		<PlusGridItem key={href} className="relative flex">
			<Button
				type="button"
				className="flex items-center px-4 py-3 text-base font-medium text-amber-950  "
				onClick={() => cb()}
			>
				{label}
			</Button>
		</PlusGridItem>
	);
};

{
	/* <button onClick={() => signOut()}>Sign out</button>
<button onClick={() => signIn()}>Sign in</button> */
}

const DesktopNav = () => {
	const dispatch = useDispatch();
	const t = useI18n();
	const { data: session, status } = useSession();

	const handleSoonNotification = () => {
		dispatch(handleTemplateNotification(() => <NotificationSoon />));
		dispatch(handleOpenNotification(true));
	};

	const handleLogIn = () => {
		dispatch(toggleVisibleEventSpiner(true));
		signIn();
	};
	const handleLogOut = () => {
		dispatch(toggleVisibleEventSpiner(true));
		signOut();
	};

	return (
		<nav className="relative hidden lg:flex items-center">
			<SelectDropDownLocalization />
			{status === "authenticated" && <SelectDropDownSettings />}
			{status === "unauthenticated" && <DesktopNavLink href="/login" label={t("login.button")} cb={handleLogIn} />}
		</nav>
	);
};

function MobileNavButton({ panel }) {
	const dispatch = useDispatch();
	// const { open, close } = panel;
	const t = useI18n();
	const { data: session, status } = useSession();
	const handleLogIn = () => {
		dispatch(toggleVisibleEventSpiner(true));
		signIn();
	};
	const handleLogOut = () => {
		dispatch(toggleVisibleEventSpiner(true));
		signOut();
	};
	const pathnname = usePathname();
	const router = useRouter();
	// useEffect(() => {
	// 	if (open) {
	// 		console.log(open);
	// 		dispatch(handleSetCallbackOverlay(() => close()));
	// 		dispatch(toggleVisible(open));
	// 	}
	// 	if (close) {
	// 		dispatch(toggleVisible(open));
	// 	}
	// }, [open]);

	return (
		<div className="relative flex  size-12 items-center justify-center self-center rounded-lg text-neutral-500 lg:hidden">
			{status === "authenticated" && <SelectDropDownSettingsMobile />}
			{/* {status === "authenticated" && <ArrowLeftStartOnRectangleIcon className="size-6" onClick={handleLogOut} />} */}
			{status === "unauthenticated" && <ArrowLeftEndOnRectangleIcon className="size-6" onClick={handleLogIn} />}
		</div>
	);

	return (
		<DisclosureButton
			className="flex  size-12 items-center justify-center self-center rounded-lg data-[hover]:bg-amber-200/20 lg:hidden"
			aria-label="Open main menu"
		>
			<Bars2Icon className="size-6" />
		</DisclosureButton>
	);
}

function MobileNav() {
	const dispatch = useDispatch();
	return (
		<DisclosurePanel visible={"hide"} className="transition ease-in-out  duration-300 lg:hidden relative z-20">
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{
					duration: 0.4,
					ease: "easeInOut",
				}}
				className="absolute    w-full flex flex-col  overflow-hidden bg-amber-50/90 rounded-md items-center"
			>
				{links.map(({ href, label }, linkIndex) => (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{
							duration: 0.4,
							ease: "easeInOut",
							delay: (linkIndex + 1) * 0.3,
						}}
						className="cursor-pointer text-gray-800  hover:bg-amber-200/50 transition ease-in-out  duration-700  text-center w-full py-1.5"
						key={href}
					>
						<Link
							onClick={() => {
								dispatch(toggleVisibleEventSpiner(true));
							}}
							href={href}
							className="text-base  font-semibold uppercase "
						>
							{label}
						</Link>
					</motion.div>
				))}
			</motion.div>
			<div className="absolute left-1/2 w-screen -translate-x-1/2">
				<div className="absolute inset-x-0 top-0 border-t border-black/5" />
				<div className="absolute inset-x-0 top-2 border-t border-black/5" />
			</div>
		</DisclosurePanel>
	);
}

export function Navbar({ banner, offSettings }) {
	const { data: session, status } = useSession();
	const dispatch = useDispatch();

	useCallback(() => {}, [status]);

	return (
		<div className="overflow-hidden">
			<Disclosure>
				{(panel) => {
					return (
						<>
							<PlusGrid className="pt-2 lg:pt-16">
								<PlusGridRow className="relative flex justify-between z-20">
									<div className="relative flex gap-6">
										<PlusGridItem className="py-3">
											<Link
												href="/"
												onClick={() => {
													dispatch(toggleVisibleEventSpiner(true));
												}}
											>
												{/* <Logo className="h-9" /> */}
												<div className="w-16 h-10">
													<ThreeSquares vertical left size={"xs"} className="border-amber-800 text-amber-900 " />
												</div>
											</Link>
										</PlusGridItem>
										{banner && <div className="relative  items-center py-3 flex">{banner}</div>}
									</div>
									<DesktopNav />

									{!!offSettings ? <BackButton href="/" /> : <MobileNavButton panel={panel} />}
								</PlusGridRow>
							</PlusGrid>

							<MobileNav />

							{/* <Disclosure.Button onClick={ () => {                        
							if (!open) {
							  // On the first click, the panel is opened but the "open" prop's value is still false. Therefore the falsey verification
							  // This will make so the panel close itself when we click it while open 
							  close(); 
							}
		
							// Now we call the function to close the other opened panels (if any)
							togglePanels({ ...panel, key: index });
						  }}>
						  </Disclosure.Button>
						  <Disclosure.Panel>
							{ item }
						  </Disclosure.Panel> */}
						</>
					);
				}}
			</Disclosure>
		</div>
	);
}
