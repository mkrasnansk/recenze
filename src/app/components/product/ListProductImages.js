"use client";
import React from "react";
import { ImageWrapper } from "../ImageWrapper";
import { useDispatch } from "react-redux";
import { handleOpenModal, handleTemplateModal } from "@/store/features/modal/modalSlice";
import { ModalImageView } from "../ModalImageView";

export const ListProductImages = ({ images }) => {
	const dispatch = useDispatch();
	const handleOpenImageModal = (src) => {
		if (!src) {
			return;
		}
		dispatch(
			handleTemplateModal(() => (
				<div className=" w-[500px]">
					<ModalImageView src={src} />
				</div>
			))
		);
		dispatch(handleOpenModal(true));
	};

	return (
		<div className="flex flex-row gap-2 ">
			<div className=" grid grid-cols-1 rounded-4xl ring-1 ring-neutral-300/20 max-lg:mx-auto max-lg:w-full max-lg:max-w-md">
				<div className="grid grid-cols-1 rounded-4xl p-1 bg-white/10 shadow-md shadow-neutral-300/20">
					<div className=" cursor-pointer" onClick={() => {}}>
						<ImageWrapper
							src={""}
							alt={`aaa`}
							h={100}
							w={100}
							className=" rounded-md  border border-neutral-300/20 shadow  min-w-[100px]"
						/>
					</div>
				</div>
			</div>
			{images.map((img, index) => {
				if (!img) {
					return;
				}
				return (
					<div
						key={index}
						className=" grid grid-cols-1 rounded-4xl ring-1 ring-neutral-300/20 max-lg:mx-auto max-lg:w-full max-lg:max-w-md"
					>
						<div className="grid grid-cols-1 rounded-4xl p-1 bg-white/10 shadow-md shadow-neutral-300/20">
							<div className=" cursor-pointer" onClick={() => handleOpenImageModal(img)}>
								<ImageWrapper
									src={img}
									alt={`image${index}`}
									h={100}
									w={100}
									className=" rounded-md  filter saturate-50  hover:saturate-100 hover:shadow-xl hover:scale-105 transition delay-100 ease-out border border-neutral-300/20 shadow  min-w-[100px]"
								/>
							</div>
						</div>
					</div>
				);
			})}
			<div className=" grid grid-cols-1 rounded-4xl ring-1 ring-neutral-300/20 max-lg:mx-auto max-lg:w-full max-lg:max-w-md">
				<div className="grid grid-cols-1 rounded-4xl p-1 bg-white/10 shadow-md shadow-neutral-300/20">
					<div className=" cursor-pointer" onClick={() => {}}>
						<ImageWrapper
							src={""}
							alt={`bbb`}
							h={100}
							w={100}
							className=" rounded-md  border border-neutral-300/20 shadow  min-w-[100px]"
						/>
					</div>
				</div>
			</div>
		</div>
	);
};
