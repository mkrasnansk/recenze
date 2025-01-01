import { updateProductRating } from "@/actions/db/update/productRating";
import { toggleRating } from "@/store/features/rating/ratingSlice";
import { HeartIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Subheading } from "../Text";
import { cn } from "@/lib/utils";

export const HeartIconToRating = ({ data }) => {
	const productsRating = useSelector((state) => state.rating.products);
	const [favorites, setFavorites] = useState(productsRating.includes(data.id));
	const dispatch = useDispatch();

	console.log(data.rating);

	const handleSetFavorite = () => {
		dispatch(toggleRating({ id: data.id, favorite: !favorites }));
		updateProductRating({ id: data.id, increase: !favorites });
	};

	return (
		<div className="flex flex-row items-center gap-1">
			<HeartIcon
				onClick={handleSetFavorite}
				className={cn(
					"size-5 text-amber-700 cursor-pointer hover:scale-105 ",
					productsRating.includes(data.id) ? "fill-amber-600" : ""
				)}
			/>
			{!!data?.rating && <Subheading className="text-amber-700"> {data.rating}</Subheading>}
		</div>
	);
};
