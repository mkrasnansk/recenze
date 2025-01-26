import { PhotoIcon } from "@heroicons/react/24/outline";
import { ImageWrapper } from "../ImageWrapper";
import { BackButton } from "../layout/BackButton";
import { Subheading } from "../Text";
import { HeartIconToRating } from "./HeartIconToRating";


export const Cover = ({ cover, data, rating }) => {
	return (
		<div className="relative  bg-white  ring-1 ring-black/5">
			<div className="hidden md:block absolute top-6 left-6 z-40">
				<Subheading>cover image</Subheading>
			</div>
			{!!rating && (
				<div className="absolute bg-white/55 ps-10   p-8 rounded-ee-3xl md:hidden">
					<div className="absolute top-6 left-6 z-40 ">
						<HeartIconToRating data={data} />
					</div>
				</div>
			)}
			<div className="absolute bg-white/55 pe-9 right-0  p-8 rounded-es-3xl md:hidden">
				<div className="absolute top-6 right-6 z-40 md:hidden">
					<BackButton classIcon="text-black font-bold size-5 " className="bg-transparent p-0" />
				</div>
			</div>
			<div className="w-full  rounded-md">
				{!!cover ? (
					<div className=" ">
						<ImageWrapper src={cover} alt={"cover image"} h={500} w={500} className="rounded-md   max-h-[500px]" />
					</div>
				) : (
					<div className=" min-h-[200px]   md:w-[500px] md:h-[500px] rounded-md  bg-secondary-200  flex items-center justify-center ">
						<PhotoIcon className="size-14 text-secondary-300 " />
					</div>
				)}
			</div>
		</div>
	);
};
