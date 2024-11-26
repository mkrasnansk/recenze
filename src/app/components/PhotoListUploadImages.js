"use client";
import { cn } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { PhotoIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useCallback, useRef, useState } from "react";
import { ButtonIcon } from "./ButtonIcon";
import { isBase64GreaterThan64KB } from "@/lib/base64";
import Resizer from "react-image-file-resizer";

export const PhotoListUploadImages = ({ set }) => {
	const t = useI18n();
	const fileRef = useRef(null);
	const [unloadImage, setUnloadImage] = useState(false);
	const [imageList, setImageList] = useState([]);
	const [showCompresion, setShowCompresion] = useState(false);
	const [compresion, setCompresion] = useState(100);

	const handleAddFromFile = async (e) => {
		setUnloadImage(false);
		const fileType = e.target.files[0].type;
		console.log(fileType);

		let type = e.target.files[0].type;
		type = type.split("/");
		console.log(type[1].toUpperCase(), "BASEEEEEEEEEEEEEEEEEEEE");

		Resizer.imageFileResizer(
			e.target.files[0],
			500,
			600,
			type[1].toUpperCase(),
			compresion,
			0,
			(uri) => {
				console.log(uri);
				const isGreater = isBase64GreaterThan64KB(uri);
				console.log(isGreater);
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
		console.log(item, "---------------------");

		const newList = imageList.filter((e) => e !== item);
		console.log(newList);
		fileRef.current.value = null;
		setUnloadImage(true);
		!!set && set(null);
		setImageList(newList);
	};

	const loadList = useCallback(() => {
		return (
			<div className="flex flex-row md:flex-col">
				{imageList.map((item, index) => (
					<div key={item + index} className="relative">
						<input type="hidden" value={item.base} name={`base64${index}`} />
						<input type="hidden" value={item.fileType} name={`imageType${index}`} />
						<div
							className={cn(
								"h-[60px] w-[60px]  md:h-[80px] md:w-[80px] rounded-full overflow-hidden shadow-lg",
								"-ml-7 md:ml-0 md:-mb-10"
							)}
						>
							<img alt="imageIdi" src={item.src} className="object-cover min-w-full min-h-full" />
							<div
								className="absolute bg-amber-200 shadow-md rounded-full  transform -translate-x-1/2 -translate-y-1/2 top-1/2 md:top-1/3 -left-1/3 md:left-1/2 hover:text-amber-800  cursor-pointer  p-1.5 md:p-2 "
								onClick={(e) => handleClearImage(item)}
							>
								<TrashIcon className="size-3 md:size-4 " />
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
				<ButtonIcon
					type="button"
					icon="ArrowUpTrayIcon"
					className="rounded-md border bg-gray-50 px-1 py-1.5 text-xs mt-12 text-amber-950 shadow-sm hover:bg-amber-50"
					press={() => fileRef.current.click()}
				>
					<div className="text-nowrap">{t("create.addPhotos")}</div>
				</ButtonIcon>
			)}
			{showCompresion && (
				<div className=" text-white z-50">
					<div className="relative flex flex-col space-y-2 p-2 w-fit">
						<input
							type="range"
							className=" appearance-none bg-transparent [&::-webkit-slider-runnable-track]:rounded-full [&::-webkit-slider-runnable-track]:bg-amber-500/25 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-[20px] [&::-webkit-slider-thumb]:w-[20px] [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-amber-900 "
							min="40"
							max="100"
							step="1"
							value={compresion}
							onChange={(e) => setCompresion(e.target.value)}
						/>
						<div className="absolute transform -translate-x-1/2 -translate-y-1/2 top-[15px] left-1/2 text-amber-950 text-center">
							{compresion}
						</div>
						<ul className="flex justify-between w-full text-black px-4">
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
