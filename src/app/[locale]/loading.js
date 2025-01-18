"use client";
import { useEffect } from "react";
import { SpinnerDefault } from "../components/SpinnerDefault";
import { useDispatch } from "react-redux";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";

const Loading = () => {
	const dispatch = useDispatch();
	useEffect(() => {
		setTimeout(() => {
			dispatch(toggleVisibleEventSpiner(false));
		}, 3000);
	}, []);

	return <SpinnerDefault />;
};

export default Loading;
