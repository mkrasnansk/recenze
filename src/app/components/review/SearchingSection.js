"use client";

import { clsx } from "clsx";

import { useI18n } from "@/locales/client";
import { Button } from "@headlessui/react";
import { AnimatePresence, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
import { useSelector } from "react-redux";
import useMeasure from "react-use-measure";
import { EmptyReviewsList } from "../EmptyReviewsList";
import { Heading, Subheading } from "../Text";
import { Container } from "../layout/Container";
import { ReviewCard } from "./ReviewCard";

export const SearchingSection = () => {
	const t = useI18n();
	let scrollRef = useRef(null);
	let { scrollX } = useScroll({ container: scrollRef });
	let [setReferenceWindowRef, bounds] = useMeasure();
	let [activeIndex, setActiveIndex] = useState(0);

	const reviews = useSelector((state) => state.createRecenze.searchDataReviews);
	const titles = useSelector((state) => state.searching.searchingSectionTitles);
	const searchingMemoValue = useSelector((state) => state.searching.memoSearchingValue);

	useMotionValueEvent(scrollX, "change", (x) => {
		setActiveIndex(Math.floor(x / scrollRef.current.children[0].clientWidth));
	});

	function scrollTo(index) {
		let gap = 32;
		let width = scrollRef.current.children[0].offsetWidth;
		scrollRef.current.scrollTo({ left: (width + gap) * index });
	}

	if (!reviews.length) {
		return (
			<div className="overflow-hidden py-8 md:py-32 mx-3 ">
				<Container>
					<div ref={setReferenceWindowRef}>
						<Subheading>{t(titles.tag)}</Subheading>
						<Heading as="h3" className="mt-2">
							{t(titles.title)}
						</Heading>
					</div>
				</Container>

				{!reviews.length && <EmptyReviewsList />}
			</div>
		);
	}

	return (
		<div className="overflow-hidden py-8 md:py-32 mx-3 text-primary">
			<Container>
				<div ref={setReferenceWindowRef}>
					<Subheading>{t(titles.tag)}</Subheading>
					<div className="flex gap-4 items-center">
						<Heading as="h3" className="mt-2">
							{t(titles.title)}
						</Heading>
						{!!searchingMemoValue && (
							<div className="mt-2 text-2xl font-thin uppercase  px-3  text-brand-500 flex gap-2 items-center">
								<span class="relative flex size-3">
									<span class="absolute inline-flex h-full border border-brand-500 w-full transition   animate-[ping_1s_ease-in-out]   rounded-full bg-brand-400 opacity-75"></span>
									<span class="relative inline-flex size-3 rounded-full border border-brand-100 bg-brand-200"></span>
								</span>
								<div>{searchingMemoValue}</div>
							</div>
						)}
					</div>
				</div>
			</Container>

			<div
				ref={scrollRef}
				className={clsx([
					"mt-4 md:mt-16 flex gap-8 px-[var(--scroll-padding)]",
					"[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
					"snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth",
					"[--scroll-padding:max(theme(spacing.6),calc((100vw-theme(maxWidth.2xl))/2))] lg:[--scroll-padding:max(theme(spacing.8),calc((100vw-theme(maxWidth.7xl))/2))]",
				])}
			>
				<AnimatePresence initial={false} mode={"sync"}>
					{reviews.map(
						({ productId, title, firstname, lastname, subtitle, cover, alias, created_at }, testimonialIndex) => (
							<ReviewCard
								key={productId}
								name={!!alias ? alias : `${firstname} ${lastname.slice(0, 1)}.`}
								title={title}
								img={cover}
								bounds={bounds}
								scrollX={scrollX}
								date={created_at}
								id={productId}
								onClick={() => scrollTo(testimonialIndex)}
								desc={subtitle}
							/>
						)
					)}
				</AnimatePresence>
				<div className="w-[42rem] shrink-0 sm:w-[54rem]" />
			</div>
			<Container className="mt-8 md:mt-16">
				<div className="flex justify-between">
					<div className="hidden sm:flex sm:gap-2">
						{reviews.map(({ productId, title, created_at }, testimonialIndex) => (
							<Button
								type="button"
								key={productId}
								onClick={() => scrollTo(testimonialIndex)}
								data-active={activeIndex === testimonialIndex ? true : undefined}
								aria-label={`Scroll to testimonial from ${title}`}
								className={clsx(
									"size-2.5 rounded-full border border-transparent bg-secondary-300 transition",
									"data-[active]:bg-secondary-400 data-[hover]:bg-secondary-400",
									"forced-colors:data-[active]:bg-[Highlight] forced-colors:data-[focus]:outline-offset-4"
								)}
							/>
						))}
					</div>
				</div>
			</Container>
		</div>
	);
};
