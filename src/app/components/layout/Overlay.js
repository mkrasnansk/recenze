"use client";
import { cn } from "@/lib/utils";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

export const Overlay = () => {
	const visible = useSelector((state) => state.overlay.visible);
	const cb = useSelector((state) => state.overlay.cb);

	return (
		<div
			className={cn("absolute bg-black/20 w-screen h-full inset-0", visible ? "" : "hidden")}
			onClick={() => cb()}
		></div>
	);
};

//TODO CALLBACK
