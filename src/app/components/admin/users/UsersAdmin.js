"use client";
import { TableUsersAdmin } from "./TableUsersAdmin";

export const UsersAdmin = ({ data }) => {
	return (
		<div>
			<h1 className="text-center text-3xl font-semibold text-primary-900 my-4">Users Admin</h1>
			<TableUsersAdmin data={data} />;
		</div>
	);
};
