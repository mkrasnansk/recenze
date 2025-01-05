import { cn } from "@/lib/utils";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { HeartIcon } from "@heroicons/react/24/outline";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";

import { getFavoritesCountByProductId } from "@/actions/db/favorites/getFavoritesCountByProductId";
import { updateProductFavorites } from "@/actions/db/favorites/updateProductFavorites";
import {
	AddFavoriteAutorized,
	AddFavoriteUnautorized,
	RemoveFavoriteAutorized,
} from "../notifications/AddFavoriteUnautorized";
import { Subheading } from "../Text";

const fetchFavoritesCount = async (id) => {
	try {
		const res = await getFavoritesCountByProductId(id);
		return res;
	} catch (error) {
		return false;
	}
};

export const HeartIconToRating = ({ data }) => {
	const [favorites, setFavorites] = useState(false);
	const [dataFavorites, setDataFavorites] = useState(null);
	const dispatch = useDispatch();

	useEffect(() => {
		console.log(data,'+----------------');

		fetchFavoritesCount(data.id)
			.then((e) => {
				if (e.status === 200) {
					setDataFavorites(e);
					setFavorites(e.isFavorite);
				}
			})
			.catch((e) => {
				setDataFavorites(null);
			});
	}, []);

	const handleSetFavorite = () => {
		updateProductFavorites({ id: data.id, increase: !favorites }).then((e) => {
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
				className={cn("size-5 text-amber-700 cursor-pointer hover:scale-105 ", favorites ? "fill-amber-600" : "")}
			/>
			{!!dataFavorites?.total && <Subheading className="text-amber-700"> {dataFavorites.total}</Subheading>}
		</div>
	);
};
