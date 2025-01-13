"use client";
import { Not404Found } from "@/app/components/Not404Found";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function NotFound() {
	const router = useRouter();
	useEffect(() => {
		setTimeout(() => {
			router.replace("/");
		}, 3000);
	}, []);

	return <Not404Found />;
}
