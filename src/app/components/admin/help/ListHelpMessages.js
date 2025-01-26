import { deleteHelpMsgById } from "@/actions/db/admin/deleteHelpMsgById";
import { TrashIcon } from "@heroicons/react/24/outline";
import dayjs from "dayjs";
import { TextTruncate } from "../../TextTruncate";

export default function ListHelpMessages({ data }) {
	const handleDelete = async (id) => {
		const res = await deleteHelpMsgById(id);
		console.log(res);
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
											E-mail
										</th>
										<th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-secondary-900">
											Subject
										</th>
										<th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-secondary-900">
											Message
										</th>
										<th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-secondary-900">
											Created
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
												{item.email}
											</td>
											<td className="whitespace-nowrap px-3 py-4 text-sm text-secondary-500">{item.subject}</td>
											<td className="whitespace-nowrap px-3 py-4 text-sm text-secondary-500 max-w-[300px]  text-wrap overflow-auto">
												<TextTruncate tooltip>{item.message}</TextTruncate>
											</td>
											<td className="whitespace-nowrap px-3 py-4 text-sm text-secondary-500">
												{dayjs(item.created_at).format("DD. MM. YYYY HH:MM:ss")}
											</td>
											<td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
												<div className="flex justify-end space-x-3">
													<div className="text-primary-600 hover:text-primary-900">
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
}
