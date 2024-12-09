import { updateProductRating } from "@/actions/db/update/productRating";
import { toggleRating } from "@/store/features/rating/ratingSlice";
import { HeartIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Subheading } from "../Text";
import { cn } from "@/lib/utils";

export const HeartIconToRating = ({ data, id }) => {
	const productsRating = useSelector((state) => state.rating.products);
	const [favorites, setFavorites] = useState(productsRating.includes(id));
	const dispatch = useDispatch();

	const handleSetFavorite = () => {
		dispatch(toggleRating({ id: id, favorite: !favorites }));
		updateProductRating({ id: id, increase: !favorites });
	};

	console.log(productsRating);

	return (
		<div className="flex flex-row items-center gap-1">
			<HeartIcon
				onClick={handleSetFavorite}
				className={cn(
					"size-5 text-amber-700 cursor-pointer hover:scale-105 ",
					productsRating.includes(id) ? "fill-amber-600" : ""
				)}
			/>
			<Subheading className={cn(!!data?.rating ? "" : "text-neutral-300")}>
				{!!data?.rating ? data.rating : "first rate"}
			</Subheading>
		</div>
	);
};
