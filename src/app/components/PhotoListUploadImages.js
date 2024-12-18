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
	return (
		<div className="w-full text-white z-50">
			<div className="flex justify-between gap-4 text-amber-900 text-xs pt-4">
				<div>
					{showCompresion && (
						<div className="flex gap-1">
							<span>Skuste znizit kvalitu obrazku alebo nahrajte iny obrazok </span>
							<ExclamationTriangleIcon className="size-4" />
						</div>
					)}
				</div>
				<div className="text-end">Kvalita obrazku</div>
			</div>
			<div className="relative flex flex-col space-y-2 p-2 w-full  ">
				<input
					type="range"
					className=" appearance-none bg-transparent [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-amber-100 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-[12px] [&::-webkit-slider-thumb]:w-[12px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-amber-900 [&::-webkit-slider-thumb]:animate-ping"
					min="40"
					max="100"
					step="1"
					value={compresion}
					onChange={(e) => setCompresion(e.target.value)}
				/>
				<div className="absolute transform text-xs -translate-x-1/2 ani    -translate-y-2/3 top-[15px] left-1/2 text-amber-950 text-center">
					{compresion}
				</div>
				<ul className="flex justify-between w-full text-amber-900 px-4 text-xxs">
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
				"relative mt-2 flex justify-center rounded-lg border border-dashed border-amber-700 overflow-hidden  h-[80px] w-[80px] md:h-[120px] md:w-[120px]",
				// "relative cursor-pointer h-[80px] w-[80px] md:h-[120px] md:w-[120px] rounded overflow-hidden shadow-lg shadow-amber-700/10",
				"hover:border-gray-900/35"
			)}
		>
			<div
				className="absolute  transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 p-2 flex flex-col items-center"
				// className="text-center py-10"
			>
				<div className="flex flex-col justify-center items-center text-nowrap">
					<ArrowUpTrayIcon className="size-5 text-amber-700/30" />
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
	const [imageSize, setImageSize] = useState(null);

	const handleAddFromFile = async (e) => {
		setUnloadImage(false);
		const fileType = e.target.files[0].type;

		let _size = e.target.files[0].size;
		const fSExt = new Array("Bytes", "KB", "MB", "GB");
		let i = 0;
		while (_size > 900) {
			_size /= 1024;
			i++;
		}
		var exactSize = Math.round(_size * 100) / 100 + " " + fSExt[i];
		var exactSizeBase = (Math.round(_size * 100) / 100) * 1.4 + " " + fSExt[i];
		console.log("FILE SIZE = ", exactSize);
		console.log("FILE SIZE BASE = ", exactSizeBase);

		setImageSize(exactSize);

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
				console.log(uri);
				const isGreater = isBase64GreaterThan64KB(uri);
				console.log(compresion - 1, isGreater, "isGreater");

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
								"relative mt-2 flex justify-center rounded-lg border  border-amber-300 overflow-hidden  h-[80px] w-[80px] md:h-[120px] md:w-[120px]"
							)}
						>
							<img alt="imageIdi" src={item.src} className="object-cover min-w-full min-h-full" />
							<div
								className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 md:top-1/2 left-1/2 bg-amber-200 shadow-md rounded-full   hover:text-amber-800  cursor-pointer  p-1.5 md:p-2 "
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
