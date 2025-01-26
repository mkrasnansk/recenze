
export const EvaluationLoadingSceleton = () => {
	return (
		<div className="bg-secondary-200 p-4 rounded-md animate-pulse">
			<div className="flex flex-col xl:flex-row gap-4 py-4 px-2">
				<div className="xl:w-1/2  xl:mr-4 xl:pr-4">
					<div className="h-5  flex  gap-2 items-center mb-2">
						<div className="h-5 w-32 bg-secondary-600"></div>
						<div className="h-5 w-5 bg-secondary-600 rounded-full"></div>
					</div>
					<div className="flex flex-col gap-1 max-h-[200px] min-h-[100px]  overflow-y-auto">
						<div className=" flex justify-between items-center gap-1 pe-2 ">
							<div className="relative w-5/6 h-5 bg-secondary-300   rounded-2xl px-2 "></div>
							<div className="h-5 bg-secondary-400 w-5"></div>
						</div>
						<div className=" flex justify-between items-center gap-1 pe-2 ">
							<div className="relative w-5/6 h-5 bg-secondary-300   rounded-2xl px-2 "></div>
							<div className="h-5 bg-secondary-400 w-5"></div>
						</div>
						<div className=" flex justify-between items-center gap-1 pe-2 ">
							<div className="relative w-5/6 h-5 bg-secondary-300   rounded-2xl px-2 "></div>
							<div className="h-5 bg-secondary-400 w-5"></div>
						</div>
					</div>
					<div className="w-full flex flex-row mt-2 border rounded border-secondary-600">
						<div className="w-4/5 relative h-5 bg-secondary-300 ">
							<div className="absolute right-1 text-xxs"></div>
						</div>
						<div className="w-1/5 h-5 bg-secondary-600"></div>
					</div>
				</div>

				<div className="xl:w-1/2">
					<div className="h-5  flex  gap-2 items-center mb-2">
						<div className="h-5 w-32 bg-secondary-600"></div>
						<div className="h-5 w-5 bg-secondary-600 rounded-full"></div>
					</div>
					<div className="flex flex-col gap-1 max-h-[200px] min-h-[100px]  overflow-y-auto">
						<div className=" flex justify-between items-center gap-1 pe-2 ">
							<div className="relative w-5/6 h-5 bg-secondary-300   rounded-2xl px-2 "></div>
							<div className="h-5 bg-secondary-400 w-5"></div>
						</div>
						<div className=" flex justify-between items-center gap-1 pe-2 ">
							<div className="relative w-5/6 h-5 bg-secondary-300   rounded-2xl px-2 "></div>
							<div className="h-5 bg-secondary-400 w-5"></div>
						</div>
						<div className=" flex justify-between items-center gap-1 pe-2 ">
							<div className="relative w-5/6 h-5 bg-secondary-300   rounded-2xl px-2 "></div>
							<div className="h-5 bg-secondary-400 w-5"></div>
						</div>
					</div>

					<div className="w-full flex flex-row mt-2 border rounded border-secondary-600">
						<div className="w-4/5 relative h-5 bg-secondary-300 ">
							<div className="absolute right-1 text-xxs"></div>
						</div>
						<div className="w-1/5 h-5 bg-secondary-600"></div>
					</div>
				</div>
			</div>
		</div>
	);
};
