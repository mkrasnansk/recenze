"use client";
import { useI18n } from "@/locales/client";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { useSWRConfig } from "swr";
import { SuccessEditUserInfo } from "@/app/components/notifications/SuccessEditUserInfo";
import { ErrEditUserInfo } from "@/app/components/notifications/ErrEditUserInfo";
import dayjs from "dayjs";
import Image from "next/image";
import { handleOpenModal } from "@/store/features/modal/modalSlice";

export const FormEditUserAdmin = ({ user }) => {
	console.log(user, "user from form edit user admin");

	const t = useI18n();
	const dispatch = useDispatch();
	const [formData, setFormData] = useState({
		email: user.email ?? "",
		firstName: user.firstname ?? "",
		lastName: user.lastname ?? "",
		alias: user.alias ?? "",
		bio: user.bio ?? "",
		role: user.userrole ?? "",
	});

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData({
			...formData,
			[name]: value,
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		const res = await fetch("/api/admin/user/info", {
			method: "POST",
			body: JSON.stringify({ ...formData, id: user.id }),
			aceept: "application/json",
			next: {
				revalidate: 0,
			},
		});

		const info = await res.json();

		if (info.message === "save") {
			dispatch(handleTemplateNotification(() => <SuccessEditUserInfo />));
			dispatch(handleOpenNotification(true));
			dispatch(handleOpenModal(false));
		} else {
			dispatch(handleTemplateNotification(() => <ErrEditUserInfo />));
			dispatch(handleOpenNotification(true));
		}
	};

	return (
		<form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
			<div className="text-xs flex flex-row justify-between mb-4">
				<div>create: {dayjs(user.created_at).format("DD. MM. YYYY HH:mm")}</div>
				<div>edit: {dayjs(user.updated_at).format("DD. MM. YYYY HH:mm")}</div>
			</div>

			<div className="flex justify-center">
				<Image src={user.imageurl} alt="user image" width={100} height={100} className="rounded-full" />
			</div>
			<div className="mb-4">
				<label htmlFor="email" className="block text-secondary-700 font-bold mb-2">
					{t("form.email")}
				</label>
				<input
					type="text"
					id="email"
					name="email"
					value={formData.email}
					onChange={handleChange}
					className="w-full px-3 py-2 border border-secondary-300 rounded-md   "
				/>
			</div>
			<div className="mb-4">
				<label htmlFor="firstName" className="block text-secondary-700 font-bold mb-2">
					{t("form.firstName")}
				</label>
				<input
					type="text"
					id="firstName"
					name="firstName"
					value={formData.firstName}
					onChange={handleChange}
					className="w-full px-3 py-2 border border-secondary-300 rounded-md   "
				/>
			</div>
			<div className="mb-4">
				<label htmlFor="lastName" className="block text-secondary-700 font-bold mb-2">
					{t("form.lastName")}
				</label>
				<input
					type="text"
					id="lastName"
					name="lastName"
					value={formData.lastName}
					onChange={handleChange}
					className="w-full px-3 py-2 border border-secondary-300 rounded-md   "
				/>
			</div>
			<div className="mb-4">
				<label htmlFor="alias" className="block text-secondary-700 font-bold mb-2">
					{t("form.alias")}
				</label>
				<input
					type="text"
					id="alias"
					name="alias"
					value={formData.alias}
					onChange={handleChange}
					className="w-full px-3 py-2 border border-secondary-300 rounded-md   "
				/>
			</div>
			<div className="mb-4">
				<label htmlFor="bio" className="block text-secondary-700 font-bold mb-2">
					{t("form.bio")}
				</label>
				<textarea
					id="bio"
					name="bio"
					value={formData.bio}
					onChange={handleChange}
					className="w-full px-3 py-2 border border-secondary-300 rounded-md   "
				/>
			</div>
			<div className="mb-4">
				<label htmlFor="role" className="block text-secondary-700 font-bold mb-2">
					{t("form.role")}
				</label>
				<input
					type="text"
					id="role"
					name="role"
					value={formData.role}
					onChange={handleChange}
					className="w-full px-3 py-2 border border-secondary-300 rounded-md   "
				/>
			</div>
			<button
				type="submit"
				className="w-full bg-primary-500 text-white font-bold py-2 px-4 rounded-md hover:bg-primary-600   "
			>
				{t("form.saveChanges")}
			</button>
		</form>
	);
};
