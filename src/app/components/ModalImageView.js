import { cn } from "@/lib/utils";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/solid";
import { useCallback, useState } from "react";
import { ImageWrapper } from "./ImageWrapper";
import { motion } from "framer-motion";

export const ModalImageView = ({ src, index, size = 300, allImages }) => {
	const [indexState, setIndexState] = useState(index);
	const [srcState, setSrcState] = useState(allImages[index]);
	const [clearImagesState, setClearImagesState] = useState(allImages.filter((e) => !!e));
	console.log(clearImagesState.length);
	const handleChangeSrc = (type) => {
		if (type === "plus") {
			if (indexState + 1 === clearImagesState.length) {
				setIndexState(0);
				setSrcState(clearImagesState[0]);
			} else {
				setIndexState(indexState + 1);
				setSrcState(clearImagesState[indexState + 1]);
			}
		} else {
			if (indexState - 1 < 0) {
				setIndexState(clearImagesState.length - 1);
				setSrcState(clearImagesState[clearImagesState.length - 1]);
			} else {
				setIndexState(indexState - 1);
				setSrcState(clearImagesState[indexState - 1]);
			}
		}
	};

	const imageView = useCallback(() => {
		const variants = {
			initial: { opacity: 0.1, scale: 0.95 },
			animate: { opacity: 1, scale: 1 },
			exit: { opacity: 0, scale: 0.95 },
		};

		return (
			<motion.div
				key={srcState}
				initial="initial"
				animate="animate"
				exit="exit"
				variants={variants}
				transition={{ duration: 1 }}
			>
				<ImageWrapper
					src={srcState}
					alt={"modalImage"}
					className={cn("rounded-md border border-secondary-300 w-full aspect-square max-h-[500px]")}
				/>
			</motion.div>
		);
		return (
			<ImageWrapper
				src={srcState}
				alt={"modalImage"}
				className={cn(" rounded-md  border border-secondary-300 w-full aspect-square  max-h-[500px]")}
			/>
		);
	}, [srcState]);

	return (
		<div className="-m-6">
			<div className="relative">
				{clearImagesState.length > 1 && (
					<div
						className="absolute top-2/4 left-0 z-10 p-4 cursor-pointer transform -translate-y-2/4"
						onClick={() => handleChangeSrc("minus", indexState)}
					>
						<ArrowLeftIcon className="size-8 shadow-lg shadow-black/50 bg-black/40  rounded-full p-1 text-white" />
					</div>
				)}
				{imageView()}
				{clearImagesState.length > 1 && (
					<div
						className="absolute top-2/4 right-0 z-10 p-4 cursor-pointer transform -translate-y-2/4"
						onClick={() => handleChangeSrc("plus", indexState)}
					>
						<ArrowRightIcon className="size-8 shadow-lg shadow-black/50 bg-black/40  rounded-full p-1 text-white" />
					</div>
				)}
			</div>
		</div>
	);
};
