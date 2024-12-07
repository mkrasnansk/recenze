"use client";
import { Hero } from "@/app/components/home/Hero";
import { Footer } from "@/app/components/layout/Footer";
import { SearchingSection } from "@/app/components/review/SearchingSection";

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
