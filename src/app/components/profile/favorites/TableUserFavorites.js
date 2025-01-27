"use client";
import { useI18n } from "@/locales/client";
import { CheckIcon, EyeIcon, EyeSlashIcon, XMarkIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";
import { ButtonIcon } from "../../ButtonIcon";
import { useRouter } from "next/navigation";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { useDispatch } from "react-redux";

export const TableUserFavorites = ({ data }) => {
	const t = useI18n();
	const router = useRouter();
	const dispatch = useDispatch();

	const handleOpenEditModal = (dataRow) => {
		editModal(dataRow);
	};

	const handleOpenDetail = (id) => {
		dispatch(toggleVisibleEventSpiner(true));
		router.push(`/product/${id}`);
	};

	return (
		<div className="px-4 sm:px-6 lg:px-8">
			<div className="mt-8 flow-root">
				<div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
					<div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
						<div className="overflow-hidden shadow ring-1 ring-black/5 sm:rounded-lg">
							<table className="min-w-full divide-y divide-secondary-300">
								<thead className="bg-secondary-200">
									<tr>
										<th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-secondary-900 sm:pl-6">
											{t("create.productTitle")}
										</th>
										<th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-secondary-900">
											{t("created")}
										</th>

										<th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
											<span className="sr-only"></span>
										</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-secondary-200 bg-secondary-100">
									{!!data.length ? (
										data.map((item) => (
											<tr key={item.productId} className="max-h-[100px] ">
												<td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-secondary-900 sm:pl-6">
													{item.title}
												</td>
												<td className="whitespace-nowrap px-3 py-4 text-sm text-secondary-500">
													{dayjs(item.created_at).format("DD. MM. YYYY HH:mm:ss")}
												</td>

												<td className=" text-sm font-medium ">
													<div className="flex justify-end items-end gap-3 me-3">
														<ButtonIcon
															press={() => handleOpenDetail(item.productId)}
															icon="EyeIcon"
															iconType="solid"
															className="text-teal-400 hover:text-teal-600"
														/>
													</div>
												</td>
											</tr>
										))
									) : (
										<tr>
											<td colSpan="3" className="text-center text-lg text-secondary-500 py-4">
												{t("404.noFavorites")}
											</td>
										</tr>
									)}
								</tbody>
							</table>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
