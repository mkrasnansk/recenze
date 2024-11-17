"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { ButtonIcon } from "./ButtonIcon";
import { ArrowUpTrayIcon, PlusCircleIcon, TrashIcon } from "@heroicons/react/24/outline";
import { TextTruncate } from "./TextTruncate";
import { cn, getBase64String } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { PaperAirplaneIcon, PhotoIcon, PlusIcon } from "@heroicons/react/24/outline";

export const PhotoListUploadImages = ({ base64, set }) => {
	const t = useI18n();
	const fileRef = useRef(null);
	const [stateBase64, setStateBase64] = useState("");
	const [image, setImage] = useState(null);
	const [imageProps, setImageProps] = useState(null);
	const [unloadImage, setUnloadImage] = useState(false);
	const [imageBase, setImageBase] = useState(base64);
	const [imageList, setImageList] = useState([]);

	const handleAddFromFile = async (e) => {
		setUnloadImage(false);
		setImageProps(e.target.files[0]);
		setImageList([...imageList, URL.createObjectURL(e.target.files[0])]);
		setImage(URL.createObjectURL(e.target.files[0]));
		const base = await getBase64String(e.target.files[0]);
		setStateBase64(base);
	};

	const handleClearImage = async (e, item) => {
		const newList = imageList.filter((e) => e !== item);
		console.log(newList);
		setImage(null);
		setImageProps(null);
		fileRef.current.value = null;
		setStateBase64("");
		setImageBase(null);
		setUnloadImage(true);
		!!set && set(null);
		setImageList(newList);
	};

	useEffect(() => {
		setImageBase(base64);
	}, [base64]);

	const loadList = useCallback(() => {
		return (
			<div>
				{imageList.map((item, index) => (
					<div key={item} className="relative">
						<div className={cn("  h-[80px] w-[80px] rounded-full overflow-hidden shadow-lg", "-mb-10")}>
							<img alt="imageIdi" src={item} className="object-cover min-w-full min-h-full" />
							<div
								className="absolute bg-amber-200 shadow-md rounded-full  transform -translate-x-1/2 -translate-y-1/2 top-1/3 left-1/2 hover:text-amber-800  cursor-pointer p-2 "
								onClick={(e) => handleClearImage(e, item)}
							>
								<TrashIcon className="size-4 " />
							</div>
						</div>
					</div>
				))}
			</div>
		);
	}, [imageList]);

	return (
		<div className="flex flex-col items-center">
			<div className="h-full ">
				<input
					type="file"
					ref={fileRef}
					onChange={handleAddFromFile}
					name="image"
					id="image"
					className="hidden"
					accept="image/*"
				/>
				<input type="hidden" value={stateBase64} name="base64" />
				<input type="hidden" value={unloadImage ? "unload" : ""} name="unloadImage" />
				{imageList.length ? (
					<>{loadList()}</>
				) : (
					<div className={cn("relative  h-[80px] w-[80px] rounded-full overflow-hidden shadow-lg", "-mb-10")}>
						<div
							className="absolute  transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 p-2 "
							// className="text-center py-10"
						>
							<PhotoIcon className="size-6 text-neutral-400" />
						</div>
					</div>
				)}
			</div>
			{imageList.length < 6 && (
				// <div className="relative bg-neutral-50 px-1 mt-12">
				// 	<PhotoIcon className="size-14 text-neutral-400  " />
				// 	<PlusCircleIcon className="absolute size-8 text-amber-700  transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" />
				// </div>
				<ButtonIcon
					type="button"
					icon="ArrowUpTrayIcon"
					className="rounded-md border bg-gray-50 px-1 py-1.5 text-xs mt-12 text-amber-950 shadow-sm hover:bg-amber-50"
					press={() => fileRef.current.click()}
				>
					<div className="text-nowrap">{t("create.addPhotos")}</div>
				</ButtonIcon>
			)}
		</div>
	);
};
