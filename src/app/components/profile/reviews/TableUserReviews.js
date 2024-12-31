"use client";
import { useI18n } from "@/locales/client";
import dayjs from "dayjs";
import { ButtonIcon } from "../../ButtonIcon";
import { CheckIcon, EyeIcon, EyeSlashIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { useDispatch } from "react-redux";
import { handleOpenModal, handleTemplateModal } from "@/store/features/modal/modalSlice";
import { EditProductReview } from "./edit/EditProductReview";

export const TableUserReviews = ({ data }) => {
	const t = useI18n();
	const dispatch = useDispatch();

	const handleOpenEditModal = (dataRow) => {
		dispatch(
			handleTemplateModal(() => (
				<div className="w-full md:w-[888px] p-4">
					<EditProductReview data={dataRow} />
				</div>
			))
		);
		dispatch(handleOpenModal(true));
	};
	return (
		<div className="px-4 sm:px-6 lg:px-8">
			<div className="mt-8 flow-root">
				<div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
					<div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
						<div className="overflow-hidden shadow ring-1 ring-black/5 sm:rounded-lg">
							<table className="min-w-full divide-y divide-gray-300">
								<thead className="bg-gray-50">
									<tr>
										<th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
											{t("create.productTitle")}
										</th>
										<th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
											{t("created")}
										</th>
										<th
											scope="col"
											className="py-3.5 pl-4 pr-3 text-center text-sm font-semibold text-gray-900 sm:pl-6"
										>
											{t("rating")}
										</th>
										<th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
											<div className="flex justify-center">{t("visiblity")}</div>
										</th>
										<th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
											<div className="flex justify-center">{t("allowedcomments")}</div>
										</th>
										<th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
											<span className="sr-only"></span>
										</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-gray-200 bg-white">
									{data.map((person) => (
										<tr key={person.id} className="max-h-[100px] ">
											<td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
												{person.title}
											</td>
											<td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
												{dayjs(person.created_at).format("DD. MM. YYYY HH:mm:ss")}
											</td>
											<td className="whitespace-nowrap py-4 text-center pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
												{!!person.rating ? person.rating : "N/A"}
											</td>
											<td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
												<div className="flex justify-center">
													{!!person.visible ? (
														<EyeIcon className="size-4 text-green-600" />
													) : (
														<EyeSlashIcon className="size-4 text-red-600" />
													)}
												</div>
											</td>
											<td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
												<div className="flex justify-center">
													{!!person.allovComments ? (
														<CheckIcon className="size-4 text-green-600" />
													) : (
														<XMarkIcon className="size-4 text-red-600" />
													)}
												</div>
											</td>
											<td className=" text-sm font-medium ">
												<div className="flex justify-end items-end">
													<ButtonIcon
														press={() => handleOpenEditModal(person)}
														icon="PencilIcon"
														className="me-4 text-green-600"
													/>
												</div>
											</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};
