"use client";

import { Button, Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { Bars2Icon } from "@heroicons/react/24/solid";
import { motion } from "framer-motion";
import { PlusGrid, PlusGridItem, PlusGridRow } from "./PlusGrid";
import Link from "next/link";
import { Logo } from "../assets/Logo";
import { ThreeSquares } from "../ThreeSquares";
import { NotificationSoon } from "../NotificationSoon";
import { useDispatch } from "react-redux";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { toggleVisible } from "@/store/features/overlay/overlaySlice";

const links = [
	// { href: "/pricing", label: "Pricing" },
	// { href: "/company", label: "Company" },
	// { href: "/blog", label: "Blog" },
	{ href: "/login", label: "Login" },
	{ href: "/profile", label: "Profile" },
];

const DesktopNav = () => {
	const dispatch = useDispatch();

	const handleSoonNotification = () => {
		dispatch(handleTemplateNotification(() => <NotificationSoon />));
		dispatch(handleOpenNotification(true));
	};

	return (
		<nav className="relative hidden lg:flex">
			{links.map(({ href, label }) => (
				<PlusGridItem key={href} className="relative flex">
					<Button
						type="button"
						className="flex items-center px-4 py-3 text-base font-medium text-amber-950  "
						onClick={handleSoonNotification}
					>
						{label}
					</Button>
					{/* <Link
            href={href}
            className="flex items-center px-4 py-3 text-base font-medium text-gray-950 bg-blend-multiply hover:bg-black/5"
          >
            {label}
          </Link> */}
				</PlusGridItem>
			))}
		</nav>
	);
};

function MobileNavButton() {
	return (
		<DisclosureButton
			className="flex size-12 items-center justify-center self-center rounded-lg data-[hover]:bg-amber-200/20 lg:hidden"
			aria-label="Open main menu"
		>
			<Bars2Icon className="size-6" />
		</DisclosureButton>
	);
}

function MobileNav() {
	return (
		<DisclosurePanel visible={"hide"} className="lg:hidden relative">
			<div className="absolute w-full flex flex-col gap-6 py-3 bg-amber-50/90 rounded-md items-center">
				{links.map(({ href, label }, linkIndex) => (
					<motion.div
						initial={{ opacity: 0, rotateX: -90 }}
						animate={{ opacity: 1, rotateX: 0 }}
						transition={{
							duration: 0.15,
							ease: "easeInOut",
							rotateX: { duration: 0.3, delay: linkIndex * 0.1 },
						}}
						key={href}
					>
						<Link href={href} className="text-base font-medium text-gray-950">
							{label}
						</Link>
					</motion.div>
				))}
			</div>
			<div className="absolute left-1/2 w-screen -translate-x-1/2">
				<div className="absolute inset-x-0 top-0 border-t border-black/5" />
				<div className="absolute inset-x-0 top-2 border-t border-black/5" />
			</div>
		</DisclosurePanel>
	);
}

export function Navbar({ banner }) {
	const dispatch = useDispatch();
	return (
		<Disclosure>
			{(panel) => {
				const { open, close } = panel;
				if (open) {
					console.log(open);
					dispatch(toggleVisible(open));
				}
				return (
					<>
						<PlusGrid className="pt-12 sm:pt-16">
							<PlusGridRow className="relative flex justify-between">
								<div className="relative flex gap-6">
									<PlusGridItem className="py-3">
										<Link href="/">
											{/* <Logo className="h-9" /> */}
											<div className="w-16 h-10">
												<ThreeSquares vertical left size={"xs"} className="border-amber-800 text-amber-900 " />
											</div>
										</Link>
									</PlusGridItem>
									{banner && <div className="relative hidden items-center py-3 lg:flex">{banner}</div>}
								</div>
								<DesktopNav />
								<MobileNavButton />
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
	);
}
