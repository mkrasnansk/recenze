"use client";
import { BookmarkIcon } from "@heroicons/react/20/solid";
import { ArrowTrendingUpIcon, PencilIcon, PhotoIcon } from "@heroicons/react/24/outline";
import { useRouter } from "next/navigation";

export const CommingCompetition = () => {
	const router = useRouter();

	const handlePreRegistration = () => {
		router.push("/competition/preregistration");
	};

	return (
		<div className="relative ">
			<div className="absolute w-full flex justify-end mt-6  z-50">
				<div>
					<span className="isolate inline-flex rounded-md shadow-sm">
						<button
							type="button"
							className="relative inline-flex items-center gap-x-1.5 rounded-l-md bg-white px-3 py-2  font-normal text-amber-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-10"
							onClick={() => handlePreRegistration()}
						>
							<BookmarkIcon aria-hidden="true" className="-ml-0.5 size-5 text-amber-400" />
							Predregistracia spustena
						</button>
						<button
							type="button"
							onClick={() => handlePreRegistration()}
							className="relative -ml-px inline-flex items-center rounded-r-md bg-white px-3 py-2 text-sm font-semibold text-amber-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-10"
						>
							0.1k
						</button>
					</span>
				</div>
			</div>

			<div className=" flex flex-col lg:flex-row gap-10">
				<div className="mt-20 ">
					<img
						alt="Ukážka pripravovaných súťaží"
						src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&crop=focalpoint&fp-x=.4&w=2560&h=3413&&q=60"
						className=" rounded-2xl insets-y-0 bg-gray-50 object-cover"
					/>
				</div>
				<div className=" mt-24 ">
					<p className="text-base/7 font-semibold text-amber-600">Pripravované Súťaže</p>
					<h1 className="mt-2 text-pretty text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl">
						Milí užívatelia,
					</h1>
					<p className="mt-6 text-xl/8 text-gray-700 text-pretty text-wrap">
						Máme pre vás skvelé správy! V blízkej budúcnosti plánujeme množstvo vzrušujúcich súťaží, v ktorých budete
						mať možnosť vyhrať úžasné ceny. Chceme vás motivovať k aktívnemu zapájaniu sa do našej komunity a odmeniť
						vás za vašu vernosť a príspevky.
					</p>
					<div className="mt-10 max-w-xl text-base/7 text-gray-700 lg:max-w-none">
						<h2 className="mt-16 text-2xl font-bold tracking-tight text-gray-900">Čo môžete očakávať:</h2>

						<ul role="list" className="mt-8 space-y-8 text-gray-600">
							<li className="flex gap-3">
								<PencilIcon aria-hidden="true" className="mt-1 size-5 flex-none text-amber-600" />
								<span>
									<strong className="font-semibold text-gray-900">Recenzné súťaže:</strong> Príležitosť zdieľať vaše
									názory a vyhrať atraktívne ceny.
								</span>
							</li>
							<li className="flex  gap-3">
								<ArrowTrendingUpIcon aria-hidden="true" className="mt-1 size-5 flex-none text-amber-600" />
								<span>
									<strong className="font-semibold text-gray-900">Hodnotiace súťaže:</strong> Vyjadrite svoj názor a
									zapojte sa do zaujímavých diskusií.
								</span>
							</li>
							<li className="flex  gap-3">
								<PhotoIcon aria-hidden="true" className="mt-1 size-5 flex-none text-amber-600" />
								<span>
									<strong className="font-semibold text-gray-900">Fotografické súťaže:</strong> Predveďte svoj talent a
									inšpirujte ostatných.
								</span>
							</li>
						</ul>
						<p className="mt-8">
							Sledujte našu stránku aby ste nezmeškali žiadnu z našich pripravovaných súťaží. Tešíme sa na vašu účasť a
							prajeme vám veľa šťastia!
						</p>
						<p className="mt-6">S pozdravom,</p>
						<p className="">Tím Recenze.sk</p>
					</div>
				</div>
			</div>
		</div>
	);
};
