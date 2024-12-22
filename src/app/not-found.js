"use client";
import { useEffect } from "react";
import { SpinnerDefault } from "./components/SpinnerDefault";
import { useRouter } from "next/navigation";

export default function NotFound() {
	const router = useRouter();
	useEffect(() => {
		setTimeout(() => {
			console.log("redirect");

			router.replace("/");
		}, 3000);
	}, []);

	return (
		<div>
			<h1 className="text-center text-xl font-semibold text-amber-900 my-4">Page not found</h1>
			<p className="text-center text-neutral-500 my-4 animate-pulse ">Redirecting to home page...</p>
			<SpinnerDefault />
		</div>
	);
}
