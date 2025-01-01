import React from "react";
import { ImageWrapper } from "./ImageWrapper";
import { cn } from "@/lib/utils";

export const ModalImageView = ({ src, size = 300 }) => {
	return (
		<div className="-m-6">
			<ImageWrapper
				src={src}
				alt={"modalImage"}
				className={cn(" rounded-md  border border-neutral-300 w-full aspect-square  max-h-[500px]")}
			/>
		</div>
	);
};
