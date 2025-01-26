"use client";
import { cn } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { ArrowUpTrayIcon, ExclamationTriangleIcon, PhotoIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useCallback, useRef, useState } from "react";
import { ButtonIcon } from "./ButtonIcon";
import { isBase64GreaterThan64KB } from "@/lib/base64";
import Resizer from "react-image-file-resizer";
import { WarnToBigImage } from "./CoverPhoroUploadImage";

const CompresionRange = ({ showCompresion, compresion, setCompresion }) => {
	const t = useI18n();
	return (
		<div className="max-w-[400px] text-white z-30">
			<div className="flex justify-between items-end gap-4 text-primary-900 text-xs pt-4">
				<div>
					{showCompresion && (
						<div className="flex gap-1">
							<span className="text-nowrap">{t("create.warnTryChangeQuality")}</span>
						</div>
					)}
				</div>
				<div className=" text-wrap max-w-[50px] text-center">{t("create.imageQuality")}</div>
			</div>
			<div className="relative flex flex-col space-y-2 p-2 w-full  ">
				<input
					type="range"
					className=" appearance-none bg-transparent [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-primary-100 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-[12px] [&::-webkit-slider-thumb]:w-[12px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary-900 [&::-webkit-slider-thumb]:animate-ping"
					min="40"
					max="100"
					step="1"
					value={compresion}
					onChange={(e) => setCompresion(e.target.value)}
				/>
				<div className="absolute transform text-xs -translate-x-1/2 ani    -translate-y-2/3 top-[15px] left-1/2 text-primary-950 text-center">
					{compresion}
				</div>
				<ul className="flex justify-between w-full text-primary-900 px-4 text-xxs">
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
	);
};

const UploadImageSceletBtn = ({ cb, showCompresion }) => {
	return (
		<div
			onClick={() => cb()}
			className={cn(
				"relative mt-2 flex justify-center rounded-lg border border-dashed border-primary-700 overflow-hidden  h-[80px] w-[80px] md:h-[120px] md:w-[120px]",
				// "relative cursor-pointer h-[80px] w-[80px] md:h-[120px] md:w-[120px] rounded overflow-hidden shadow-lg shadow-primary-700/10",
				"hover:border-secondary-900/35"
			)}
		>
			<div
				className="absolute  transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 p-2 flex flex-col items-center"
				// className="text-center py-10"
			>
				<div className="flex flex-col justify-center items-center text-nowrap">
					<ArrowUpTrayIcon className="size-5 text-primary-700/30" />
					{showCompresion && <WarnToBigImage size="sm" />}
				</div>
			</div>
		</div>
	);
};

export const PhotoListUploadImages = ({ set, compresion, setCompresion }) => {
	const t = useI18n();
	const fileRef = useRef(null);
	const [unloadImage, setUnloadImage] = useState(false);
	const [imageList, setImageList] = useState([]);
	const [showCompresion, setShowCompresion] = useState(false);

	const handleAddFromFile = async (e) => {
		setUnloadImage(false);
		const fileType = e.target.files[0].type;

		let type = e.target.files[0].type;
		type = type.split("/");

		Resizer.imageFileResizer(
			e.target.files[0],
			350,
			420,
			type[1].toUpperCase(),
			compresion - 1,
			0,
			(uri) => {
				const isGreater = isBase64GreaterThan64KB(uri);
				setShowCompresion(isGreater);

				if (isGreater) {
					handleClearImage();
				} else {
					setImageList([...imageList, { src: URL.createObjectURL(e.target.files[0]), base: uri, fileType }]);
				}
			},
			"base64"
		);
	};

	const handleClearImage = async (item) => {
		const newList = imageList.filter((e) => e !== item);
		fileRef.current.value = null;
		setUnloadImage(true);
		!!set && set(null);
		setImageList(newList);
	};

	const loadList = useCallback(() => {
		return (
			<div className="flex flex-wrap  gap-2">
				{imageList.map((item, index) => (
					<div key={item + index} className="relative">
						<input type="hidden" value={item.base} name={`base64${index}`} />
						<input type="hidden" value={item.fileType} name={`imageType${index}`} />
						<div
							className={cn(
								"relative mt-2 flex justify-center rounded-lg border  border-primary-300 overflow-hidden  h-[80px] w-[80px] md:h-[120px] md:w-[120px]"
							)}
						>
							<img alt="imageIdi" src={item.src} className="object-cover min-w-full min-h-full" />
							<div
								className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 md:top-1/2 left-1/2 bg-primary-200 shadow-md rounded-full   hover:text-primary-800  cursor-pointer  p-1.5 md:p-2 "
								onClick={(e) => handleClearImage(item)}
							>
								<TrashIcon className="size-3 md:size-4 " />
							</div>
						</div>
					</div>
				))}
				{imageList.length < 6 && (
					<UploadImageSceletBtn cb={() => fileRef.current.click()} showCompresion={showCompresion} />
				)}
			</div>
		);
	}, [imageList]);

	return (
		<div className="flex flex-col h-full ">
			<div className="h-full max-w-[500px] ">
				<input
					type="file"
					ref={fileRef}
					onChange={handleAddFromFile}
					name="image"
					id="image"
					className="hidden"
					accept="image/*"
				/>
				<input type="hidden" value={unloadImage ? "unload" : ""} name="unloadImage" />
				{!!imageList.length && <>{loadList()}</>}
				{!imageList.length && (
					<UploadImageSceletBtn cb={() => fileRef.current.click()} showCompresion={showCompresion} />
				)}
			</div>
			<CompresionRange showCompresion={showCompresion} compresion={compresion} setCompresion={setCompresion} />
		</div>
	);
};
