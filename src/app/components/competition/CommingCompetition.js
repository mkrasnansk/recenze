"use client";
import { useI18n } from "@/locales/client";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { BookmarkIcon } from "@heroicons/react/20/solid";
import { ArrowTrendingUpIcon, PencilIcon, PhotoIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";

export const CommingCompetition = () => {
	const t = useI18n();
	const router = useRouter();
	const dispatch = useDispatch();

	const handlePreRegistration = () => {
		dispatch(toggleVisibleEventSpiner(true));
		router.push("/competition/preregistration");
	};

	return (
		<div className="relative ">
			<div className="absolute w-full flex justify-end mt-6  z-30">
				<div>
					<span className="isolate inline-flex rounded-md shadow-sm">
						<button
							type="button"
							className="relative inline-flex items-center gap-x-1.5 rounded-l-md bg-white px-3 py-2  font-normal text-primary-900 ring-1 ring-inset ring-secondary-300 hover:bg-secondary-50 focus:z-10"
							onClick={() => handlePreRegistration()}
						>
							<BookmarkIcon aria-hidden="true" className="-ml-0.5 size-5 text-brand-400" />
							{t("competitionComming.preregistrationButton")}
						</button>
						<button
							type="button"
							onClick={() => handlePreRegistration()}
							className="relative -ml-px inline-flex items-center rounded-r-md bg-white px-3 py-2 text-sm font-semibold text-brand-400 ring-1 ring-inset ring-secondary-300 hover:bg-secondary-50 focus:z-10"
						>
							0.1k
						</button>
					</span>
				</div>
			</div>

			<div className=" flex flex-col lg:flex-row gap-10">
				<div className=" hidden lg:block mt-20 ">
					<img
						alt="Ukážka pripravovaných súťaží"
						src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&crop=focalpoint&fp-x=.4&w=2560&h=3413&&q=60"
						className=" rounded-2xl insets-y-0 bg-secondary-50 object-cover filter grayscale"
					/>
				</div>
				<div className="p-4 mt-20 lg:mt-24 ">
					<p className="text-base/7 font-semibold text-primary-600">{t("competitionComming.title")}</p>
					<h1 className="mt-2 text-pretty text-4xl font-semibold tracking-tight text-secondary-900 sm:text-5xl">
						{t("competitionComming.greeting")}
					</h1>
					<p className="mt-6 text-xl/8 text-secondary-700 text-pretty text-wrap">{t("competitionComming.intro")}</p>
					<div className="mt-10 max-w-xl text-base/7 text-secondary-700 lg:max-w-none">
						<h2 className="mt-16 text-2xl font-bold tracking-tight text-secondary-900">
							{t("competitionComming.expectationsTitle")}
						</h2>

						<ul role="list" className="mt-8 space-y-8 text-secondary-600">
							<li className="flex gap-3">
								<PencilIcon aria-hidden="true" className="mt-1 size-5 flex-none text-brand-600" />
								<span>
									<strong className="font-semibold text-brand-900">
										{t("competitionComming.expectations.0.title")}
									</strong>{" "}
									{t("competitionComming.expectations.0.description")}
								</span>
							</li>
							<li className="flex  gap-3">
								<ArrowTrendingUpIcon aria-hidden="true" className="mt-1 size-5 flex-none text-brand-600" />
								<span>
									<strong className="font-semibold text-brand-900">
										{t("competitionComming.expectations.1.title")}
									</strong>{" "}
									{t("competitionComming.expectations.1.description")}
								</span>
							</li>
							<li className="flex  gap-3">
								<PhotoIcon aria-hidden="true" className="mt-1 size-5 flex-none text-brand-600" />
								<span>
									<strong className="font-semibold text-brand-900">
										{t("competitionComming.expectations.2.title")}
									</strong>{" "}
									{t("competitionComming.expectations.2.description")}
								</span>
							</li>
						</ul>
						<p className="mt-8">{t("competitionComming.closing")}</p>
					</div>
				</div>
			</div>
		</div>
	);
};
