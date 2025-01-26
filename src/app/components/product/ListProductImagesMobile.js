"use client";
import React from "react";
import { ImageWrapper } from "../ImageWrapper";
import { useDispatch } from "react-redux";
import { handleOpenModal, handleTemplateModal } from "@/store/features/modal/modalSlice";
import { ModalImageView } from "../ModalImageView";

export const ListProductImagesMobile = ({ images, size = 100 }) => {
	const dispatch = useDispatch();
	const handleOpenImageModal = (src, index) => {
		if (!src) {
			return;
		}
		dispatch(
			handleTemplateModal(() => (
				<div className=" lg:w-[500px]">
					<ModalImageView src={src} index={index} allImages={images} />
				</div>
			))
		);
		dispatch(handleOpenModal(true));
	};

	return (
		<div className="flex flex-row justify-center gap-2 ">
			{images.map((img, index) => {
				if (!img) {
					return;
				}
				return (
					<div
						key={index}
						className=" grid grid-cols-1 rounded-4xl ring-1 ring-secondary-300/20 max-lg:mx-auto max-lg:w-full max-lg:max-w-md"
					>
						<div className="grid grid-cols-1 rounded-4xl p-1 bg-white/10 shadow-md shadow-secondary-300/20">
							<div className=" cursor-pointer" onClick={() => handleOpenImageModal(img, index)}>
								<ImageWrapper
									src={img}
									alt={`image${index}`}
									h={size}
									w={size}
									className=" rounded-md  filter saturate-50  hover:saturate-100 hover:shadow-xl hover:scale-105 transition delay-100 ease-out border border-secondary-300/20 shadow  md:min-w-[100px]"
								/>
							</div>
						</div>
					</div>
				);
			})}
		</div>
	);
};
