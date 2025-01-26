"use client";
import { useI18n } from "@/locales/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFormState } from "react-dom";
import { Controller, useForm } from "react-hook-form";
import { validationHelpForm } from "../assets/validations";
import { helpActions } from "@/actions/help/helpCenterAction";
import { SuccessAddHelpMessage } from "../../notifications/SuccessAddHelpMessage";
import { handleOpenModal } from "@/store/features/modal/modalSlice";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { useCallback, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ValidateTextInput } from "../../ValidateTextInput";
import { StaticSizeSpinner } from "../../SpinnerDefault";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { signIn, useSession } from "next-auth/react";
import { templates } from "@/templates";
import { addBlockedEmail } from "@/store/features/noreply/noreplySlice";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import Loading from "@/app/[locale]/loading";

export const HelpCenterModal = () => {
	const t = useI18n();
	const dispatch = useDispatch();
	const [submitLoadingSubmit, setSubmitLoadingSubmit] = useState(false);
	const { data: session, status } = useSession();
	const noreply = useSelector((state) => state.noreply);

	const {
		values: TFieldValues,
		control,
		formState: { errors, isSubmitting },
	} = useForm({
		resolver: zodResolver(validationHelpForm),
		defaultValues: {
			email: session?.user?.email,
			subject: "",
			message: "",
		},
		mode: "onChange",
	});

	const [state, formAction] = useFormState(helpActions, {
		message: "",
	});

	const errorsCall = useCallback(() => {
		if (state.message === "save") {
			dispatch(handleOpenModal(false));
			dispatch(handleTemplateNotification(() => <SuccessAddHelpMessage />));
			dispatch(handleOpenNotification(true));
			!!session?.user?.email && handleSend(session?.user?.email);
		}

		return state.message;
	}, [state?.message]);

	const onSubmit = (data) => {
		return new Promise((resolve) => {
			resolve();
			formAction(data);
			setSubmitLoadingSubmit(false);
		});
	};

	const handleSend = async (email) => {
		const template = templates.find((t) => t.name === "helpDeskTemplate");
		const hasBloecked = !!noreply.blockedEmails.length
			? noreply.blockedEmails.find((e) => e.name === template.name)
			: null;

		if (!!hasBloecked) {
			if (hasBloecked.exp > new Date()) {
				return;
			}
		}

		const res = await fetch("/api/send", {
			method: "POST",
			body: JSON.stringify({
				recipients: email,
				subject: t(`admin.templates.${template.subject}`),
				template: template?.template,
			}),
		});

		const expirationDate = new Date();
		expirationDate.setDate(expirationDate.getDate() + 1);
		dispatch(addBlockedEmail({ name: template.name, exp: expirationDate }));
	};

	if (status === "unauthenticated") {
		dispatch(handleOpenModal(false));
		dispatch(toggleVisibleEventSpiner(true));
		signIn();
		return;
	}

	return (
		<form action={onSubmit} control={control} className="text-secondary-900">
			<div className="text-lg text-secondary-600 ">{t(errorsCall())}</div>
			<div className="flex flex-col">
				<div className="space-y-12">
					<div>
						<h2 className="text-2xl/7 font-semibold ">{t("help.addformTitle")}</h2>
						<p className="mt-4 text-sm/6 font-semibold text-secondary-900">{t("help.subtitle")}</p>
					</div>
					<div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-6">
						<div className="col-span-1 md:col-span-4">
							<Controller
								control={control}
								name="email"
								render={({ field, fieldState }) => {
									return (
										<div className="relative flex flex-col gap-1">
											<label htmlFor="email" className="block text-sm/6 text-nowrap font-medium ">
												{t("help.email")}
											</label>
											<div className="flex rounded-md shadow-sm sm:max-w-md">
												<input
													id="email"
													name="email"
													type="email"
													className=" block flex-1  rounded outline-none  py-1.5 pl-1   text-sm md:text-lg border border-secondary-700 "
													value={field.value}
													readOnly
													autoFocus
												/>
											</div>
											<ValidateTextInput state={state} name="email" />
										</div>
									);
								}}
							/>
						</div>
						<div className="col-span-1 md:col-span-4">
							<Controller
								control={control}
								name="subject"
								render={({ field, fieldState }) => {
									return (
										<div className="relative flex flex-col gap-1">
											<label htmlFor="subject" className="block text-sm/6 text-nowrap font-medium ">
												{t("help.subject")}
											</label>
											<div className="flex rounded shadow-sm sm:max-w-md">
												<input
													id="subject"
													name="subject"
													type="text"
													className=" block flex-1  rounded outline-none  py-1.5 pl-1   text-sm md:text-lg border border-secondary-700 "
													value={field.value}
													onChange={field.onChange}
													autoFocus
												/>
											</div>
											<ValidateTextInput state={state} name="subject" />
										</div>
									);
								}}
							/>
						</div>
						<div className="col-span-1 md:col-span-6">
							<Controller
								control={control}
								name="message"
								render={({ field, fieldState }) => {
									return (
										<div className="relative flex flex-col gap-1">
											<label htmlFor="message" className="block text-sm/6 text-nowrap font-medium ">
												{t("help.message")}
											</label>
											<textarea
												className="block w-full rounded-md py-1.5  shadow-sm  text-sm md:text-lg border border-secondary-700"
												type="text"
												name="message"
												id="message"
												rows="5"
												onChange={field.onChange}
												value={field.value}
												maxLength={500}
												cols={5}
											/>
											<div className="absolute bottom-0 end-0 flex justify-between">
												<div className="text-sm text-secondary-800 w-full text-end">
													<span>{field.value.length}</span>
													<span> / {500}</span>
												</div>
											</div>
											<p className=" text-sm/6 text-secondary-800">{t("help.messageHelpText")}</p>
											<ValidateTextInput state={state} name="message" />
										</div>
									);
								}}
							/>
						</div>
					</div>
					<div className="mt-6 flex flex-col sm:flex-row items-center justify-end gap-x-6">
						<button
							type="button"
							className=" rounded-md  px-3.5 py-2.5 text-sm font-semibold   hover:text-primary-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
							onClick={() => dispatch(handleOpenModal(false))}
						>
							{t("cancel")}
						</button>
						<button
							aria-label="btn"
							className="flex gap-2 ps-6 rounded-md bg-primary-950 px-3.5 py-2.5 text-sm font-semibold text-secondary-100 shadow-sm hover:text-secondary-100/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
							name="submit"
							type="submit"
							value="button"
							onClick={() => setSubmitLoadingSubmit(true)}
						>
							{t("submit")}
							{submitLoadingSubmit ? (
								<StaticSizeSpinner size="w-4 h-4 border-2 " className="text-primary-50" />
							) : (
								<PaperAirplaneIcon className="size-4 text-primary-50" />
							)}
						</button>
					</div>
				</div>
			</div>
		</form>
	);
};
