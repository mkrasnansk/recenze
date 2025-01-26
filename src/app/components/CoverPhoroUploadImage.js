"use client";
import React, { useEffect, useRef, useState } from "react";
import { ButtonIcon } from "./ButtonIcon";
import { ArrowUpTrayIcon, ExclamationTriangleIcon, TrashIcon } from "@heroicons/react/24/outline";
import { TextTruncate } from "./TextTruncate";
import { cn, getBase64String } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { PaperAirplaneIcon, PhotoIcon } from "@heroicons/react/24/outline";
import Resizer from "react-image-file-resizer";
import { isBase64GreaterThan64KB } from "@/lib/base64";

export const WarnToBigImage = ({ size = "md" }) => {
	const t = useI18n();
	return (
		<div
			className={cn(
				"text-xs/5  text-primary-600 flex flex-col justify-center items-center mt-6 mx-2 p-2 rounded bg-primary-100",
				size === "lg" ? "text-base/5 p-3 mx-3 mt-8" : "",
				size === "sm" ? "text-xxs/3 p-1 mx-1 mt-2 " : ""
			)}
		>
			<div>
				<ExclamationTriangleIcon
					className={cn(" text-primary-600 size-7 ", size === "lg" ? "size-10 text-xs/3" : "", size === "sm" ? "size-5 " : "")}
				/>
			</div>
			<div className="text-primary-600 max-w-[60px] text-wrap text-center ">{t("create.toBig")}</div>
		</div>
	);
};

export const CoverPhoroUploadImage = ({ base64, set, compresion, setCompresion }) => {
	const t = useI18n();
	const fileRef = useRef(null);
	const [stateBase64, setStateBase64] = useState("");
	const [image, setImage] = useState(null);
	const [imageProps, setImageProps] = useState(null);
	const [unloadImage, setUnloadImage] = useState(false);
	const [imageBase, setImageBase] = useState(base64);
	const [showCompresion, setShowCompresion] = useState(false);

	const handleAddFromFile = async (e) => {
		setShowCompresion(false);
		setUnloadImage(false);
		setImageProps(e.target.files[0]);
		setImage(URL.createObjectURL(e.target.files[0]));

		let type = e.target.files[0].type;
		type = type.split("/");

		Resizer.imageFileResizer(
			e.target.files[0],
			400, // max šírka
			500, // max výška
			type[1].toUpperCase(), // formát
			compresion - 1, // kvalita (0-100)
			0, // otočenie (0 je bez zmeny)
			(uri) => {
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
					"relative mt-2 flex justify-center rounded-lg border border-dashed border-primary-700 overflow-hidden  max-h-[300px] max-w-[250px] h-[300px] w-[250px]",
					!!image || !!imageBase ? "" : "hover:border-secondary-900/35 cursor-pointer"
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
								<div className="absolute p-2 rounded-full bg-secondary-50 opacity-80 transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 ">
									<TrashIcon
										className="size-5 cursor-pointer text-icons-basic-intense z-40 "
										onClick={handleClearImage}
									/>
								</div>
							)}
						</div>
						{imageProps?.name && (
							<div
								className="absolute p-2 cursor-pointer bg-primary-200 hover:text-primary-700 rounded-full  opacity-80 transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 "
								onClick={handleClearImage}
							>
								<div className="  flex flex-col  gap-2 items-center justify-center  h-[40px] w-[40px] ">
									<div>
										<TrashIcon className="size-6  text-primary-700" />
									</div>
								</div>
							</div>
						)}
					</>
				) : (
					<div className="text-center flex flex-col  justify-center items-center py-10">
						<ArrowUpTrayIcon className="size-5 text-primary-700/30" />
						{showCompresion && <WarnToBigImage />}
					</div>
				)}
			</div>
		</div>
	);
};
