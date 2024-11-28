import React from "react";
import { NotificationSoon } from "../NotificationSoon";
import { ArrowLongRightIcon } from "@heroicons/react/24/outline";
import { useDispatch } from "react-redux";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { Button } from "@headlessui/react";

export const ReviewSectionCTA = () => {
	const dispatch = useDispatch();

	const handleSoonNotification = () => {
		dispatch(handleTemplateNotification(() => <NotificationSoon />));
		dispatch(handleOpenNotification(true));
	};

	return (
		<div>
			<p className="max-w-sm text-sm/6 text-gray-600">Ak chces pridat produkt musis sa k nam pridat.</p>
			<div className="mt-2">
				<Button
					onClick={handleSoonNotification}
					O
					type="button"
					className="inline-flex items-center gap-2 text-sm/6 font-medium text-pink-600"
				>
					Join us
					<ArrowLongRightIcon className="size-5" />
				</Button>
				{/* <Link
          href="#"
          className="inline-flex items-center gap-2 text-sm/6 font-medium text-pink-600"
        >
          Join us
          <ArrowLongRightIcon className="size-5" />
        </Link> */}
			</div>
		</div>
	);
};
