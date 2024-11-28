import React from "react";
import { ImageWrapper } from "./ImageWrapper";

export const ModalImageView = ({ src }) => {
	return (
		<div>
			<ImageWrapper
				src={src}
				alt={"modalImage"}
				h={600}
				w={600}
				className=" rounded-md  border border-neutral-300  w-full"
			/>
		</div>
	);
};
