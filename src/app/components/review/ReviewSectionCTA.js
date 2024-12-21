import { Button } from "@headlessui/react";
import { ArrowLongRightIcon } from "@heroicons/react/24/outline";
import { signIn, useSession } from "next-auth/react";

export const ReviewSectionCTA = () => {
	const { data: session, status } = useSession();

	const handleLogIn = () => signIn();

	if (!!session) {
		return;
	}

	return (
		<div>
			<p className="max-w-sm text-sm/6 text-gray-600">Ak chces pridat produkt musis sa k nam pridat.</p>
			<div className="mt-2">
				<Button
					onClick={handleLogIn}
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
