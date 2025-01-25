"use client";
import { deleteProductById } from "@/actions/db/admin/deleteProductById";
import { handleOpenModal, handleTemplateModal } from "@/store/features/modal/modalSlice";
import { EyeIcon, PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";
import { useDispatch } from "react-redux";
import { EditProductReview } from "../../profile/reviews/edit/EditProductReview";
import { TextTruncate } from "../../TextTruncate";
import { useRouter } from "next/navigation";

export const TableProductsAdmin = ({ data }) => {
	console.log(data);
	const dispatch = useDispatch();
	const router = useRouter();
	const handleDelete = async (id) => {
		const res = await deleteProductById(id);
		console.log(res);
	};
	const handleEdit = async (row) => {
		router.push(`/profile/reviews/edit/${row.id}`);
	};
	const handleDetail = async (row) => {
		router.push(`/profile/reviews/detail/${row.id}`);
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
											ID
										</th>
										<th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
											USER ID
										</th>
										<th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
											title
										</th>
										<th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
											text
										</th>
										<th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
											visible
										</th>
										<th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">
											allovComments
										</th>
										<th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
											Created
										</th>
										<th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">
											Last updated
										</th>
										<th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
											<span className="sr-only">Edit</span>
										</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-gray-200 bg-white">
									{data.map((item) => (
										<tr key={item.id} className="max-h-[100px]">
											<td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
												{item.id}
											</td>
											<td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
												{item.userCreatedId}
											</td>

											<td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
												{item.title}
											</td>
											<td className=" py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
												<TextTruncate tooltip>{item.subtitle}</TextTruncate>
											</td>
											<td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
												{item.visible}
											</td>
											<td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6">
												{item.allovComments}
											</td>
											<td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
												{dayjs(item.created_at).format("DD. MM. YYYY HH:MM:ss")}
											</td>
											<td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
												{dayjs(item.updated_at).format("DD. MM. YYYY HH:MM:ss")}
											</td>
											<td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
												<div className="flex justify-end space-x-3">
													<div className="text-amber-600 hover:text-amber-900">
														<EyeIcon className="h-5 w-5" aria-hidden="true" onClick={() => handleDetail(item)} />
													</div>
													<div className="text-amber-600 hover:text-amber-900">
														<PencilIcon className="h-5 w-5" aria-hidden="true" onClick={() => handleEdit(item)} />
													</div>
													<div className="text-amber-600 hover:text-amber-900">
														<TrashIcon className="h-5 w-5" aria-hidden="true" onClick={() => handleDelete(item.id)} />
													</div>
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
