"use client";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { Button } from "@headlessui/react";
import { ArrowLongRightIcon } from "@heroicons/react/24/outline";
import { signIn, useSession } from "next-auth/react";
import { useDispatch } from "react-redux";

export const ReviewSectionCTA = () => {
	const { data: session, status } = useSession();
	const dispatch = useDispatch();

	const handleLogIn = () => {
		dispatch(toggleVisibleEventSpiner(true));
		signIn();
	};

	if (!!session) {
		return;
	}

	return (
		<div>
			<p className="max-w-sm text-sm/6 text-secondary-500">Ak chces pridat produkt musis sa k nam pridat.</p>
			<div className="mt-2">
				<Button
					onClick={handleLogIn}
					type="button"
					className="inline-flex items-center gap-2 text-sm/6 bg-primary-500 font-medium text-pink-600"
				>
					Join us
					<ArrowLongRightIcon className="size-5" />
				</Button>
			</div>
		</div>
	);
};
