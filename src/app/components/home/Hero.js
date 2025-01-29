"use client";
import { getLastCoverImages } from "@/actions/db/getImages";
import { getLastFourReviews, searchReviews } from "@/actions/db/getRecenze";
import { CategoryDropdown } from "@/app/components/categories/CategoryDropdown";
import { Gradient } from "@/app/components/Gradient";
import { ModalAdding } from "@/app/components/home/create/ModalAdding";
import { Container } from "@/app/components/layout/Container";
import { Navbar } from "@/app/components/layout/Navbar";
import { useI18n } from "@/locales/client";
import { handleSetDataReviews } from "@/store/features/createRecenze/createRecenzeSlice";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { handleOpenModal, handleTemplateModal } from "@/store/features/modal/modalSlice";
import {
	handleChangeSearchingValue,
	handleSetIsSearching,
	handleSetMemoSearchingValue,
	handleSetSearchSectionTitles,
} from "@/store/features/searching/searchingSlice";
import { Button, Input } from "@headlessui/react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export const Hero = () => {
	const { data: session, status } = useSession();
	const router = useRouter();
	const t = useI18n();
	const dispatch = useDispatch();
	const searchingValue = useSelector((state) => state.searching.searchingValue);
	const category = useSelector((state) => state.category.active);
	const [searchInputState, setSearchInputState] = useState("");

	const handleSearch = (e) => {
		setSearchInputState(e.target.value);
		dispatch(handleChangeSearchingValue(e.target.value));
		dispatch(handleSetIsSearching(true));
	};

	const getProducts = () => {
		searchReviews(searchingValue, category)
			.then((res) => {
				getLastCoverImages(res.map((e) => e.productId)).then((resImages) => {
					const arrData = res.map((e) => {
						const cover = resImages.find((i) => i.idProduct === e.productId);
						return { ...e, cover: cover?.cover };
					});

					dispatch(handleSetDataReviews(arrData));
					setSearchInputState("");
					dispatch(handleSetMemoSearchingValue(searchingValue));
				});
			})
			.catch((e) => {
				dispatch(handleSetDataReviews([]));
			});
	};

	useEffect(() => {
		if (searchingValue === "") {
			dispatch(handleSetMemoSearchingValue(""));
			dispatch(handleSetSearchSectionTitles("last"));

			getLastFourReviews(category)
				.then((res) => {
					const prodictIds = res.map((e) => e.productId);
					getLastCoverImages(prodictIds).then((resImages) => {
						const arrData = res.map((e) => {
							const cover = resImages.find((i) => i.idProduct === e.productId);
							return { ...e, cover: cover?.cover };
						});

						dispatch(handleSetDataReviews(arrData));
					});
				})
				.catch((e) => {
					dispatch(handleSetDataReviews([]));
				});
		}
	}, [searchingValue, category]);

	const handleSubmit = (e) => {
		e.preventDefault();
		dispatch(handleSetSearchSectionTitles("search"));
		getProducts();
	};

	const handleOpenAddingModal = () => {
		router.push("/product/create");
		// dispatch(
		// 	handleTemplateModal(() => (
		// 		<div className="w-full md:w-[888px] p-4">
		// 			<ModalAdding />
		// 		</div>
		// 	))
		// );
		// dispatch(handleOpenModal(true));
	};

	return (
		<div className="relative">
			<Gradient className="absolute inset-0 lg:inset-2 bottom-0 rounded-b-3xl lg:rounded-3xl ring-1 ring-inset ring-black/5" />
			<Container className="relative mx-3">
				<Navbar
					banner={
						<Link
							onClick={() => {
								dispatch(toggleVisibleEventSpiner(true));
							}}
							href="/competition"
							className="group -my-2   items-center gap-2 rounded-full bg-brand-400/50 px-3 py-2 text-xs  ring-1 ring-black/[0.08] ring-inset hover:bg-brand-400/45 hover:ring-black/[0.13] flex md:ml-8 "
						>
							<svg className="size-4 fill-brand-500" viewBox="0 0 24 24">
								<path
									fillRule="evenodd"
									d="M9 4.5a.75.75 0 01.721.544l.813 2.846a3.75 3.75 0 002.576 2.576l2.846.813a.75.75 0 010 1.442l-2.846.813a3.75 3.75 0 00-2.576 2.576l-.813 2.846a.75.75 0 01-1.442 0l-.813-2.846a3.75 3.75 0 00-2.576-2.576l-2.846-.813a.75.75 0 010-1.442l2.846-.813A3.75 3.75 0 007.466 7.89l.813-2.846A.75.75 0 019 4.5zM18 1.5a.75.75 0 01.728.568l.258 1.036c.236.94.97 1.674 1.91 1.91l1.036.258a.75.75 0 010 1.456l-1.036.258c-.94.236-1.674.97-1.91 1.91l-.258 1.036a.75.75 0 01-1.456 0l-.258-1.036a2.625 2.625 0 00-1.91-1.91l-1.036-.258a.75.75 0 010-1.456l1.036-.258a2.625 2.625 0 001.91-1.91l.258-1.036A.75.75 0 0118 1.5zM16.5 15a.75.75 0 01.712.513l.394 1.183c.15.447.5.799.948.948l1.183.395a.75.75 0 010 1.422l-1.183.395c-.447.15-.799.5-.948.948l-.395 1.183a.75.75 0 01-1.422 0l-.395-1.183a1.5 1.5 0 00-.948-.948l-1.183-.395a.75.75 0 010-1.422l1.183-.395c.447-.15.799-.5.948-.948l.395-1.183A.75.75 0 0116.5 15z"
									clipRule="evenodd"
								></path>
							</svg>
							<span className="font-semibold sm:hidden">{t("home.smallText")}</span>
							<span className="font-semibold hidden sm:block">{t("home.bannerText")}</span>
							<svg width="2" height="2" aria-hidden="true" className="fill-brand-900">
								<circle cx="1" cy="1" r="1"></circle>
							</svg>
							<span className=" hidden lg:block font-medium">
								<span>{t("home.bannerSideText")}</span>
							</span>
							<svg
								viewBox="0 0 5 8"
								className="h-2 w-[5px] fill-brand-500/30 group-hover:fill-brand-500/60"
								fillRule="evenodd"
								clipRule="evenodd"
								aria-hidden="true"
							>
								<path d="M.2.24A.75.75 0 0 1 1.26.2l3.5 3.25a.75.75 0 0 1 0 1.1L1.26 7.8A.75.75 0 0 1 .24 6.7L3.148 4 .24 1.3A.75.75 0 0 1 .2.24Z"></path>
							</svg>
						</Link>
					}
				/>
				<div className="pb-4 pt-6 sm:pb-8 sm:pt-10 md:pb-20 md:pt-24">
					<h1 className="font-display text-balance text-4xl/[0.9] font-medium tracking-tight text-secondary-950 sm:text-7xl/[0.8] lg:text-9xl/[0.8]">
						{t("home.displaytitle")}
					</h1>
					<p className="mt-8 max-w-lg text-lg/7 font-medium text-secondary-950/75  sm:text-xl/8 lg:text-2xl/8">
						{t("home.topSubTitle")}
					</p>
					<div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
						<div className=" flex flex-col gap-4">
							<div className=" mt-12 flex flex-col gap-x-6 gap-y-4 sm:flex-row">
								<form
									onSubmit={handleSubmit}
									className="w-full md:w-fit flex flex-col md:items-center gap-1 md:flex-row md:max-w-md gap-x-4"
								>
									<div className="relative">
										<Input
											type="text"
											// className="caret-primary-600 placeholder:text-secondary-400 border border-primary-950 rounded-md"
											className="text-sm md:text-2xl caret-black  border border-brand-950 w-full bg-transparent  text-slate-700   rounded-md pr-3 pl-12 py-2 transition duration-300 ease focus:outline-none focus:border-primary-800 hover:border-primary-900 shadow-sm focus:shadow"
											id="search"
											name="search"
											value={searchInputState}
											onChange={(e) => handleSearch(e)}
											required
											autoFocus
											caretshape="block"
											style={{ caretShape: "block" }}
											placeholder={t("create.searchPlaceholder")}
										/>
										<Button
											type="submit"
											className="absolute left-1 top-1 rounded bg-brand-600 p-1.5 border border-transparent text-center text-brand-100 transition-all shadow-sm hover:shadow focus:bg-slate-700 focus:shadow-none active:bg-slate-700 hover:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
										>
											<svg
												xmlns="http://www.w3.org/2000/svg"
												viewBox="0 0 16 16"
												fill="currentColor"
												className=" size-4 md:size-7"
											>
												<path
													fillRule="evenodd"
													d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
													clipRule="evenodd"
												/>
											</svg>
										</Button>
									</div>

									<Button
										type="submit"
										className="flex-none rounded-md bg-brand-600 px-3.5 py-2.5 text-sm md:text-xl font-medium uppercase text-brand-100 shadow-sm hover:text-primary-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-w-[105px]"
									>
										{t("create.searchBtn")}
									</Button>
								</form>
							</div>

							{status === "authenticated" && (
								<Button
									type="button"
									className=" md:w-full  rounded-md bg-brand-600 px-3.5 py-2.5  text-sm  md:text-xl font-medium uppercase text-brand-100 shadow-sm hover:text-primary-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
									onClick={handleOpenAddingModal}
								>
									{t("create.add")}
								</Button>
							)}
						</div>
						<div className="">{/* <CategoryDropdown /> */}</div>
					</div>
				</div>
			</Container>
		</div>
	);
};
