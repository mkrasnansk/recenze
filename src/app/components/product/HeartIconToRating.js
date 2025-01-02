import { updateProductRating } from "@/actions/db/update/productRating";
import { cn } from "@/lib/utils";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { toggleRating } from "@/store/features/rating/ratingSlice";
import { HeartIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
	AddFavoriteAutorized,
	AddFavoriteUnautorized,
	RemoveFavoriteAutorized,
} from "../notifications/AddFavoriteUnautorized";
import { Subheading } from "../Text";

export const HeartIconToRating = ({ data }) => {
	const productsRating = useSelector((state) => state.rating.products);
	const [favorites, setFavorites] = useState(productsRating.includes(data.id));
	const dispatch = useDispatch();

	const handleSetFavorite = () => {
		dispatch(toggleRating({ id: data.id, favorite: !favorites }));
		updateProductRating({ id: data.id, increase: !favorites }).then((e) => {
			console.log(e);
			if (e.message === "Unauthorized") {
				dispatch(handleTemplateNotification(() => <AddFavoriteUnautorized />));
				dispatch(handleOpenNotification(true));
			} else if (e.message === "error") {
			} else if (e.status === 200) {
				if (!favorites) {
					dispatch(handleTemplateNotification(() => <AddFavoriteAutorized />));
				} else {
					dispatch(handleTemplateNotification(() => <RemoveFavoriteAutorized />));
				}
				dispatch(handleOpenNotification(true));
				setFavorites(!favorites);
			}
		});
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
