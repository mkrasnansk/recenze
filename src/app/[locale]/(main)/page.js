"use client";
import { getLastCoverImages } from "@/actions/db/getImages";
import { getLastFourReviews, searchReviews } from "@/actions/db/getRecenze";
import { CategoryDropdown } from "@/app/components/categories/CategoryDropdown";
import { Gradient, GradientBackground } from "@/app/components/Gradient";
import { ModalAdding } from "@/app/components/home/create/ModalAdding";
import { Container } from "@/app/components/layout/Container";
import { Footer } from "@/app/components/layout/Footer";
import { Navbar } from "@/app/components/layout/Navbar";
import { SearchingSection } from "@/app/components/review/SearchingSection";
import { useI18n } from "@/locales/client";
import { handleSetDataReviews } from "@/store/features/createRecenze/createRecenzeSlice";
import { handleOpenModal, handleTemplateModal } from "@/store/features/modal/modalSlice";
import {
	handleChangeSearchingValue,
	handleSetIsSearching,
	handleSetSearchSectionTitles,
} from "@/store/features/searching/searchingSlice";
import { Button } from "@headlessui/react";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

function Hero() {
	const t = useI18n();
	const dispatch = useDispatch();
	const searchingValue = useSelector((state) => state.searching.searchingValue);
	const category = useSelector((state) => state.category.active);

	const handleSearch = (e) => {
		dispatch(handleChangeSearchingValue(e.target.value));
		dispatch(handleSetIsSearching(true));
	};

	const getProducts = () => {
		searchReviews(searchingValue, category).then((res) => {
			dispatch(handleSetDataReviews(res));
		});
	};

	useEffect(() => {
		if (searchingValue === "") {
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
		dispatch(
			handleTemplateModal(() => (
				<div className="w-full md:w-[888px] p-4">
					<ModalAdding />
				</div>
			))
		);
		dispatch(handleOpenModal(true));
	};

	return (
		<div className="relative">
			<Gradient className="absolute inset-0 md:inset-2 bottom-0 rounded-b-3xl md:rounded-3xl ring-1 ring-inset ring-black/5" />
			<Container className="relative mx-3">
				<Navbar
					banner={
						<Link
							href="/blog/radiant-raises-100m-series-a-from-tailwind-ventures"
							className="flex items-center gap-1 rounded-full bg-fuchsia-950/35 px-3 py-0.5 text-sm/6 font-medium text-white data-[hover]:bg-fuchsia-950/30"
						>
							Sutaze o vylet zrebuje sa zo 100 najviac aktivnych recenzentov.
							<ChevronRightIcon className="size-4" />
						</Link>
					}
				/>
				<div className="pb-4 pt-6 sm:pb-8 sm:pt-10 md:pb-20 md:pt-24">
					<h1 className="font-display text-balance text-4xl/[0.9] font-medium tracking-tight text-gray-950 sm:text-7xl/[0.8] lg:text-9xl/[0.8]">
						{t("home.displaytitle")}
					</h1>
					<p className="mt-8 max-w-lg text-lg/7 font-medium text-gray-950/75  sm:text-xl/8 lg:text-2xl/8">
						{t("home.topSubTitle")}
					</p>
					<div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
						<div className=" flex flex-col gap-4">
							<div className=" mt-12 flex flex-col gap-x-6 gap-y-4 sm:flex-row">
								<form
									onSubmit={handleSubmit}
									className="w-full md:w-fit flex flex-col gap-1 md:flex-row md:max-w-md gap-x-4"
								>
									<input
										id="search"
										name="search"
										type="text"
										value={searchingValue}
										onChange={(e) => handleSearch(e)}
										required
										placeholder="what are you looking for?"
										className="placeholder:text-white min-w-0 flex-auto rounded-md border-0 bg-amber-950/25 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-white sm:text-sm/6"
									/>
									<Button
										type="submit"
										className="flex-none rounded-md bg-amber-950 px-3.5 py-2.5 text-sm font-semibold text-amber-100 shadow-sm hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white min-w-[105px]"
									>
										Search
									</Button>
								</form>
							</div>
							<Button
								type="button"
								className=" md:max-w-xs flex-none rounded-md bg-amber-950 px-3.5 py-2.5 text-sm font-semibold text-amber-100 shadow-sm hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
								onClick={handleOpenAddingModal}
							>
								{t("create.add")}
							</Button>
						</div>
						<div className="">
							<CategoryDropdown />
						</div>
					</div>
				</div>
			</Container>
		</div>
	);
}

const page = () => {
	return (
		<div className="overflow-hidden">
			<Hero />
			<SearchingSection />
			<Footer />
		</div>
	);
};
export default page;
