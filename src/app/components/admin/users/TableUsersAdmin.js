"use client";
import { deleteUserById } from "@/actions/db/admin/deleteUserById";
import { handleOpenModal, handleTemplateModal } from "@/store/features/modal/modalSlice";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";
import React from "react";
import { useDispatch } from "react-redux";
import { EditUserAdmin } from "./edit/EditUserAdmin";

export const TableUsersAdmin = ({ data }) => {
	const dispatch = useDispatch();
	const handleDelete = async (id) => {
		const res = await deleteUserById(id);
		console.log(res);
	};
	const handleEdit = async (row) => {
		dispatch(
			handleTemplateModal(() => (
				<div className="w-full md:w-[888px] p-4">
					<EditUserAdmin data={row} />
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
							<table className="min-w-full divide-y divide-secondary-300">
								<thead className="bg-secondary-50">
									<tr>
										<th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-secondary-900 sm:pl-6">
											ID
										</th>
										<th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-secondary-900 sm:pl-6">
											E-mail
										</th>
										<th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-secondary-900 sm:pl-6">
											Nick name
										</th>
										<th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-secondary-900 sm:pl-6">
											Name
										</th>
										<th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-secondary-900 sm:pl-6">
											Role
										</th>
										<th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-secondary-900">
											Created
										</th>
										<th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-secondary-900">
											Last updated
										</th>
										<th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
											<span className="sr-only">Edit</span>
										</th>
									</tr>
								</thead>
								<tbody className="divide-y divide-secondary-200 bg-white">
									{data.map((item) => (
										<tr key={item.id} className="max-h-[100px]">
											<td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-secondary-900 sm:pl-6">
												{item.id}
											</td>
											<td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-secondary-900 sm:pl-6">
												{item.email}
											</td>
											<td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-secondary-900 sm:pl-6">
												{item.alias}
											</td>
											<td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-secondary-900 sm:pl-6">
												{item.firstname} {item.lastname}
											</td>
											<td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-secondary-900 sm:pl-6">
												{item.userrole}
											</td>
											<td className="whitespace-nowrap px-3 py-4 text-sm text-secondary-500">
												{dayjs(item.created_at).format("DD. MM. YYYY HH:MM:ss")}
											</td>
											<td className="whitespace-nowrap px-3 py-4 text-sm text-secondary-500">
												{dayjs(item.updated_at).format("DD. MM. YYYY HH:MM:ss")}
											</td>
											<td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
												<td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
													<div className="flex justify-end space-x-3">
														<div className="text-primary-600 hover:text-primary-900">
															<PencilIcon className="h-5 w-5" aria-hidden="true" onClick={() => handleEdit(item)} />
														</div>
														<div className="text-primary-600 hover:text-primary-900">
															<TrashIcon className="h-5 w-5" aria-hidden="true" onClick={() => handleDelete(item.id)} />
														</div>
													</div>
												</td>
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
