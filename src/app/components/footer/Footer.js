"use client";
import { useI18n } from "@/locales/client";
import { handleOpenModal, handleTemplateModal } from "@/store/features/modal/modalSlice";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { Button } from "@headlessui/react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { Fragment } from "react";
import { useDispatch } from "react-redux";
import { Gradient } from "../Gradient";
import { NotificationSoon } from "../NotificationSoon";
import { Subheading } from "../Text";
import { ThreeSquares } from "../ThreeSquares";
import { Container } from "../layout/Container";
import { PlusGrid, PlusGridItem, PlusGridRow } from "../layout/PlusGrid";
import { HelpCenterModal } from "./modals/HelpCenterModal";
import { NewsletterRegisteredModal } from "./modals/NewsletterRegisteredModal";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";

function CallToAction() {
	const t = useI18n();
	const dispatch = useDispatch();

	const handleNotification = () => {
		dispatch(handleTemplateNotification(() => <NotificationSoon />));
		dispatch(handleOpenNotification(true));
	};
	const handleModalRegisteredNewsletter = () => {
		dispatch(
			handleTemplateModal(() => (
				<div className="w-full md:w-[888px] p-4">
					<NewsletterRegisteredModal />
				</div>
			))
		);
		dispatch(handleOpenModal(true));
	};

	return (
		<div className="relative pb-16 pt-20 text-center sm:py-24">
			<hgroup>
				<Subheading>{t("footer.cta.titleHeading")}</Subheading>
				<div className="mt-6 text-3xl font-medium tracking-tight text-primary-950 sm:text-5xl">
					{t("footer.cta.title")}
				</div>
			</hgroup>
			<p className="mx-auto mt-6 max-w-xs text-sm/6 text-primary-800">{t("footer.cta.subtitle")}</p>
			<div className="mt-6">
				<Button
					onClick={handleModalRegisteredNewsletter}
					className="flex-none rounded-md bg-brand-500 px-3.5 py-2.5 text-sm font-semibold text-primary-100 shadow-sm hover:text-primary-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
				>
					{t("footer.cta.button")}
				</Button>
			</div>
		</div>
	);
}

function SitemapHeading({ children }) {
	return <h3 className="text-sm/3 font-medium text-primary-950/50">{children}</h3>;
}

function SitemapLinks({ children }) {
	return <ul className="mt-3 text-sm/6">{children}</ul>;
}

function SitemapLink(props) {
	const dispatch = useDispatch();
	return (
		<li>
			<Link
				onClick={() => {
					dispatch(toggleVisibleEventSpiner(true));
				}}
				{...props}
				className="font-medium text-primary-950 data-[hover]:text-primary-950/75"
			/>
		</li>
	);
}

function Sitemap() {
	const t = useI18n();
	const dispatch = useDispatch();
	const { data: session, status } = useSession();

	const handleHelpModal = () => {
		dispatch(
			handleTemplateModal(() => (
				<div className="md:w-[666px]">
					<HelpCenterModal />
				</div>
			))
		);
		dispatch(handleOpenModal(true));
	};

	return (
		<div className="flex  w-full justify-end gap-10 p-2">
			<div>
				<SitemapHeading>{t("footer.support")}</SitemapHeading>
				<SitemapLinks>
					<Button
						onClick={handleHelpModal}
						className="font-medium text-primary-950 data-[hover]:text-primary-950/90"
						type="button"
					>
						{t("footer.helpCenter")}
					</Button>
					{session?.user?.email === "miso.krasnansky@gmail.com" && (
						<SitemapLink href="/admin">{t("admin.helpAdmin")}</SitemapLink>
					)}
				</SitemapLinks>
			</div>
			<div>
				<SitemapHeading>{t("footer.rules")}</SitemapHeading>
				<SitemapLinks>
					<SitemapLink href="/terms">{t("footer.terms")}</SitemapLink>
					<SitemapLink href="/policy">{t("footer.policy")}</SitemapLink>
				</SitemapLinks>
			</div>
		</div>
	);
}

function SocialIconX(props) {
	return (
		<svg viewBox="0 0 16 16" fill="currentColor" {...props}>
			<path d="M12.6 0h2.454l-5.36 6.778L16 16h-4.937l-3.867-5.594L2.771 16H.316l5.733-7.25L0 0h5.063l3.495 5.114L12.6 0zm-.86 14.376h1.36L4.323 1.539H2.865l8.875 12.837z" />
		</svg>
	);
}

function SocialIconFacebook(props) {
	return (
		<svg viewBox="0 0 16 16" fill="currentColor" {...props}>
			<path
				fillRule="evenodd"
				clipRule="evenodd"
				d="M16 8.05C16 3.603 12.418 0 8 0S0 3.604 0 8.05c0 4.016 2.926 7.346 6.75 7.95v-5.624H4.718V8.05H6.75V6.276c0-2.017 1.194-3.131 3.022-3.131.875 0 1.79.157 1.79.157v1.98h-1.008c-.994 0-1.304.62-1.304 1.257v1.51h2.219l-.355 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.95z"
			/>
		</svg>
	);
}

function SocialIconLinkedIn(props) {
	return (
		<svg viewBox="0 0 16 16" fill="currentColor" {...props}>
			<path d="M14.82 0H1.18A1.169 1.169 0 000 1.154v13.694A1.168 1.168 0 001.18 16h13.64A1.17 1.17 0 0016 14.845V1.15A1.171 1.171 0 0014.82 0zM4.744 13.64H2.369V5.996h2.375v7.644zm-1.18-8.684a1.377 1.377 0 11.52-.106 1.377 1.377 0 01-.527.103l.007.003zm10.075 8.683h-2.375V9.921c0-.885-.015-2.025-1.234-2.025-1.218 0-1.425.966-1.425 1.968v3.775H6.233V5.997H8.51v1.05h.032c.317-.601 1.09-1.235 2.246-1.235 2.405-.005 2.851 1.578 2.851 3.63v4.197z" />
		</svg>
	);
}

function SocialLinks() {
	return (
		<Fragment>
			<Link
				href="https://facebook.com"
				target="_blank"
				aria-label="Visit us on Facebook"
				className="text-primary-800 data-[hover]:text-primary-800/75"
			>
				<SocialIconFacebook className="size-4" />
			</Link>
			<Link
				href="https://x.com"
				target="_blank"
				aria-label="Visit us on X"
				className="text-primary-800 data-[hover]:text-primary-800/75"
			>
				<SocialIconX className="size-4" />
			</Link>
			<Link
				href="https://linkedin.com"
				target="_blank"
				aria-label="Visit us on LinkedIn"
				className="text-primary-800 data-[hover]:text-primary-800/75"
			>
				<SocialIconLinkedIn className="size-4" />
			</Link>
		</Fragment>
	);
}

function Copyright() {
	return <div className="text-sm/6 text-primary-800 uppercase">&copy; {new Date().getFullYear()} recenze</div>;
}

export function Footer() {
	const dispatch = useDispatch();
	return (
		<footer>
			<Gradient className="relative">
				<div className="absolute inset-2 rounded-4xl bg-primary-100/80" />
				<Container>
					<CallToAction />
					<PlusGrid className="pb-16">
						<PlusGridRow>
							<div className="flex flex-row">
								<div className="col-span-2 flex">
									<PlusGridItem className="py-3">
										<Link
											href="/"
											onClick={() => {
												dispatch(toggleVisibleEventSpiner(true));
											}}
										>
											{/* <Logo className="h-9" /> */}
											<div className="w-16 h-10">
												<ThreeSquares vertical left size={"xs"} className="border-primary-800 text-primary-900 " />
											</div>
										</Link>
									</PlusGridItem>
								</div>
								<Sitemap />
							</div>
						</PlusGridRow>
						<PlusGridRow className="flex justify-between">
							<div>
								<PlusGridItem className="py-3">
									<Copyright />
								</PlusGridItem>
							</div>
							<div className="flex">
								<PlusGridItem className="flex items-center gap-8 py-3">{/* <SocialLinks /> */}</PlusGridItem>
							</div>
						</PlusGridRow>
					</PlusGrid>
				</Container>
			</Gradient>
		</footer>
	);
}
