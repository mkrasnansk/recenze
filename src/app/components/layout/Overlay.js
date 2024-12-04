"use client";
import { cn } from "@/lib/utils";
import { useSelector } from "react-redux";

export const Overlay = () => {
	const visible = useSelector((state) => state.overlay.visible);
	const cb = useSelector((state) => state.overlay.cb);

	return (
		<div
			className={cn("absolute bg-black/40 w-screen h-full inset-0 z-10", visible ? "" : "hidden")}
			onClick={() => cb()}
		></div>
	);
};

//TODO CALLBACK
