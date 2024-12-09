"use client";
import React, { useEffect, useRef, useState } from "react";
import { ButtonIcon } from "./ButtonIcon";
import { ExclamationTriangleIcon, TrashIcon } from "@heroicons/react/24/outline";
import { TextTruncate } from "./TextTruncate";
import { cn, getBase64String } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { PaperAirplaneIcon, PhotoIcon } from "@heroicons/react/24/outline";
import Resizer from "react-image-file-resizer";
import { isBase64GreaterThan64KB } from "@/lib/base64";

export const CoverPhoroUploadImage = ({ base64, set }) => {
	const t = useI18n();
	const fileRef = useRef(null);
	const [stateBase64, setStateBase64] = useState("");
	const [image, setImage] = useState(null);
	const [imageProps, setImageProps] = useState(null);
	const [unloadImage, setUnloadImage] = useState(false);
	const [imageBase, setImageBase] = useState(base64);
	const [showCompresion, setShowCompresion] = useState(false);
	const [compresion, setCompresion] = useState(100);

	const handleAddFromFile = async (e) => {
		setShowCompresion(false);
		setUnloadImage(false);
		setImageProps(e.target.files[0]);
		setImage(URL.createObjectURL(e.target.files[0]));
		const base = await getBase64String(e.target.files[0]);
		// setStateBase64(base);

		let type = e.target.files[0].type;
		type = type.split("/");

		Resizer.imageFileResizer(
			e.target.files[0],
			500, // max šírka
			600, // max výška
			type[1].toUpperCase(), // formát
			compresion, // kvalita (0-100)
			0, // otočenie (0 je bez zmeny)
			(uri) => {
				// uri je výsledný base64 obrázok
				//   setImage(uri);
				const isGreater = isBase64GreaterThan64KB(uri);

				if (isGreater) {
					setShowCompresion(true);
					handleClearImage();
				} else {
					setStateBase64(uri);
					setCompresion(100);
				}
			},
			"base64" // výstupný formát
		);
	};

	const handleClearImage = async (e) => {
		setImage(null);
		setImageProps(null);
		fileRef.current.value = null;
		setStateBase64("");
		setImageBase(null);
		setUnloadImage(true);
		!!set && set(null);
	};

	useEffect(() => {
		setImageBase(base64);
	}, [base64]);

	return (
		<div className="flex flex-col">
			<div
				className={cn(
					"relative mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 overflow-hidden  max-h-[300px] max-w-[250px] h-[300px] w-[250px]",
					!!image || !!imageBase ? "" : "hover:border-gray-900/35 cursor-pointer"
				)}
				onClick={() => (!!image || !!imageBase ? {} : fileRef.current.click())}
			>
				<input
					type="file"
					ref={fileRef}
					onChange={handleAddFromFile}
					name="image"
					id="image"
					className="hidden"
					accept="image/*"
				/>
				<input type="hidden" value={stateBase64} name="base64cover" />
				<input type="hidden" value={unloadImage ? "unload" : ""} name="unloadImage" />
				{!!image || !!imageBase ? (
					<>
						<div className=" flex-1 bg-black ">
							{!image ? (
								<img alt="imageId" src={imageBase} className="object-cover h-full  min-w-full min-h-full " />
							) : (
								<img alt="imageIdi" src={image} className="object-cover min-w-full min-h-full" />
							)}
							{!imageProps?.name && (
								<div className="absolute p-2 rounded-full bg-neutral-50 opacity-80 transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 ">
									<TrashIcon
										className="size-5 cursor-pointer text-icons-basic-intense z-40 "
										onClick={handleClearImage}
									/>
								</div>
							)}
						</div>
						{imageProps?.name && (
							<div
								className="absolute p-2 cursor-pointer bg-amber-200 hover:text-amber-700 rounded-full  opacity-80 transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 "
								onClick={handleClearImage}
							>
								<div className="  flex flex-col  gap-2 items-center justify-center  h-[40px] w-[40px] ">
									<div>
										<TrashIcon className="size-6  text-icons-basic-intense" />
									</div>
								</div>
							</div>
						)}
					</>
				) : (
					<div className="text-center py-10">
						<PhotoIcon aria-hidden="true" className="mx-auto size-12 text-gray-300" />
						<div className="my-4 flex justify-center text-sm/6 text-gray-600">
							<label
								// htmlFor="file-upload"
								className="relative  border border-neutral-400 rounded-md py-2 px-2.5 text-xs text-neutral-600  "
							>
								<span>Upload a photo</span>
								<input id="file-upload" name="file-upload" type="file" className="sr-only" />
							</label>
						</div>
						<p className="text-xs/5 text-neutral-600">JPG, PNG, WEBP</p>
						{showCompresion && (
							<div className="text-xs/5 text-red-600 flex flex-col items-center mt-6 mx-2 p-2 rounded bg-red-100">
								<ExclamationTriangleIcon className="size-7 " />
								<div>Image to big</div>
							</div>
						)}
					</div>
				)}
			</div>

			{showCompresion && (
				<div className=" text-white z-50">
					<div className="relative flex flex-col space-y-2 p-2 w-full">
						<input
							type="range"
							className=" appearance-none bg-transparent [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-red-100 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-[20px] [&::-webkit-slider-thumb]:w-[20px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-red-600"
							min="40"
							max="100"
							step="1"
							value={compresion}
							onChange={(e) => setCompresion(e.target.value)}
						/>
						<div className="absolute transform -translate-x-1/2 -translate-y-1/2 top-[15px] left-1/2 text-red-600 text-center">
							{compresion}
						</div>
						<ul className="flex justify-between w-full text-neutral-400 px-4">
							<li className="flex justify-center relative">
								<span className="absolute">40</span>
							</li>
							<li className="flex justify-center relative">
								<span className="absolute">60</span>
							</li>
							<li className="flex justify-center relative">
								<span className="absolute">80</span>
							</li>
							<li className="flex justify-center relative">
								<span className="absolute">100</span>
							</li>
						</ul>
					</div>
				</div>
			)}
		</div>
	);
};
