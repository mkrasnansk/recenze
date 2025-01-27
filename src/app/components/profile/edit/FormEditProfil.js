"use client";
import { useI18n } from "@/locales/client";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { ErrEditUserInfo } from "../../notifications/ErrEditUserInfo";
import { SuccessEditUserInfo } from "../../notifications/SuccessEditUserInfo";
import { useRouter } from "next/navigation";
import { useSWRConfig } from "swr";

const FormEditProfil = ({ user }) => {
	const t = useI18n();
	const dispatch = useDispatch();
	const { mutate } = useSWRConfig();

	const router = useRouter();
	const [formData, setFormData] = useState({
		firstName: user.firstname ?? "",
		lastName: user.lastname ?? "",
		alias: user.alias ?? "",
		bio: user.bio ?? "",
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
		const res = await fetch("/api/user/info", {
			method: "POST",
			body: JSON.stringify(formData),
			aceept: "application/json",
			next: {
				revalidate: 0,
			},
		});

		const info = await res.json();

		if (info.message === "save") {
			mutate(`/api/user/info`);
			dispatch(handleTemplateNotification(() => <SuccessEditUserInfo />));
			dispatch(handleOpenNotification(true));
		} else {
			dispatch(handleTemplateNotification(() => <ErrEditUserInfo />));
			dispatch(handleOpenNotification(true));
		}
		router.push("/");
	};

	return (
		<form onSubmit={handleSubmit} className="max-w-md mx-auto p-6 bg-secondary-100 rounded-lg shadow-md">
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
			<button
				type="submit"
				className="w-full bg-primary-500 text-white font-bold py-2 px-4 rounded-md hover:bg-primary-600   "
			>
				{t("form.saveChanges")}
			</button>
		</form>
	);
};

export default FormEditProfil;
