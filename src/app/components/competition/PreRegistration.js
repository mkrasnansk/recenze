"use client";
import { preRegisterActions } from "@/actions/registered/preRegisterActions.";
import { useI18n } from "@/locales/client";
import { handleOpenModal } from "@/store/features/modal/modalSlice";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { Checkbox, Field, Label } from "@headlessui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useState } from "react";
import { useFormState } from "react-dom";
import { Controller, useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { SuccessPreRegistered } from "../notifications/SuccessPreRegistered";
import { StaticSizeSpinner } from "../SpinnerDefault";
import { ValidateTextInput } from "../ValidateTextInput";
import { validationPreRegistration } from "./assets/validations";
import Link from "next/link";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import Image from "next/image";
import { ErrPreRegistered } from "../notifications/ErrPreRegistered";
import { addBlockedEmail } from "@/store/features/noreply/noreplySlice";
import { templates } from "@/templates";

export const PreRegistration = () => {
	const t = useI18n();
	const dispatch = useDispatch();
	const [submitLoadingSubmit, setSubmitLoadingSubmit] = useState(false);
	const noreply = useSelector((state) => state.noreply);

	const {
		values: TFieldValues,
		control,
		getValues,
		formState: {
			errors,
			isSubmitting,
			isValid,
			isDirty,
			isSubmitted,
			touchedFields,
			submitCount,
			dirtyFields,
			isSubmitSuccessful,
		},
	} = useForm({
		resolver: zodResolver(validationPreRegistration),
		defaultValues: {
			email: "",
			policy: false,
		},
		mode: "onChange",
	});

	const [state, formAction] = useFormState(preRegisterActions, {
		message: "",
	});

	const onSubmit = (data) => {
		return new Promise((resolve) => {
			resolve();
			formAction(data);
			// handleSend(getValues("email"));
			setSubmitLoadingSubmit(false);
		});
	};
	const errorsCall = useCallback(() => {

		if (state.message === "save") {
			dispatch(handleOpenModal(false));
			dispatch(handleTemplateNotification(() => <SuccessPreRegistered />));
			dispatch(handleOpenNotification(true));
		} else {
			if (!!state.message) {
				dispatch(handleTemplateNotification(() => <ErrPreRegistered />));
				dispatch(handleOpenModal(false));
				dispatch(handleOpenNotification(true));
			}
		}

		return t(state.message);
	}, [state?.message]);

	const handleSend = async (email) => {
		const template = templates.find((t) => t.name === "preRegistrationTemplate");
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

	return (
		<div className=" flex flex-col lg:flex-row gap-10">
			<div className=" lg:mt-24 min-w-1/2 max-w-1/2 lg:w-1/2 p-4 ">
				<div className="">
					<div className="pr-10 border-r border-primary-600  ">
						<h1 className="text-3xl font-bold text-primary-900 mb-4">{t("preregistration.title")}</h1>
						<p className="text-lg text-primary-800 mb-4">{t("preregistration.greeting")}</p>
						<p className="text-secondary-700 mb-4">{t("preregistration.intro")}</p>
						<p className="text-secondary-700 mb-4 ">{t("preregistration.assurance")}</p>
						<p className="text-secondary-700 mb-6">{t("preregistration.closing")}</p>
					</div>
					<div className="pr-10 border-r border-primary-600  ">
						<form action={onSubmit} control={control} className="">
							<div className="text-lg text-brand-600 ">{t(errorsCall())}</div>
							<div className="flex flex-col">
								<div className="space-y-12">
									<div className="mt-10 grid grid-cols-1  gap-y-8 ">
										<div className="col-span-1 ">
											<Controller
												control={control}
												name="email"
												render={({ field, fieldState }) => {
													return (
														<div className="relative flex flex-col gap-1">
															<label htmlFor="productTitle" className="block text-sm/6 text-nowrap font-medium ">
																{t("form.email")}
															</label>
															<div className="flex rounded-md shadow-sm sm:max-w-md">
																<input
																	id="email"
																	name="email"
																	type="text"
																	className=" block flex-1  rounded-md outline-none  py-1.5 pl-1   text-sm md:text-lg border border-primary-700 "
																	value={field.value}
																	onChange={field.onChange}
																	autoFocus
																/>
															</div>
															<ValidateTextInput state={state} name="email" />
														</div>
													);
												}}
											/>
										</div>
									</div>
									<fieldset>
										<Link
											onClick={() => {
												dispatch(toggleVisibleEventSpiner(true));
											}}
											href="/competition/preregistration/policy"
											className=" text-base/7 font-semibold "
										>
											<span className="underline hover:text-primary-800">{t("form.termsTitle")}</span>{" "}
											<span className="text-xs uppercase font-thin">({t("create.required")})</span>
										</Link>
										<div className="mt-2 space-y-6">
											<Controller
												control={control}
												name="policy"
												render={({ field, fieldState }) => {
													return (
														<Field className="relative flex flex-col gap-1">
															<div className="flex flex-row itemsce gap-3">
																<Checkbox
																	{...field}
																	checked={field.value}
																	id="policy"
																	onChange={field.onChange}
																	className="group block size-5 rounded bg-primary-50  text-sm md:text-lg border border-primary-700 data-[disabled]:bg-secondary-200 data-[disabled]:border-secondary-400 data-[checked]:border-primary-900  data-[checked]:bg-primary-700"
																>
																	<svg
																		className="stroke-white opacity-0 group-data-[checked]:opacity-100"
																		viewBox="0 0 14 14"
																		fill="none"
																	>
																		<path
																			d="M3 8L6 11L11 3.5"
																			strokeWidth={2}
																			strokeLinecap="round"
																			strokeLinejoin="round"
																		/>
																	</svg>
																</Checkbox>
																<Label htmlFor="policy" className="text-sm font-medium ">
																	{t("form.termsPolicy")}
																</Label>
															</div>
															<ValidateTextInput state={state} name="policy" />
														</Field>
													);
												}}
											/>
										</div>
									</fieldset>
									<button
										aria-label="btn"
										className="flex gap-2 px-6 rounded-md bg-primary-950  py-2.5 text-sm font-semibold text-primary-100 shadow-sm hover:text-primary-100/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
										name="submit"
										type="submit"
										value="button"
										onClick={() => setSubmitLoadingSubmit(true)}
									>
										{t("form.registerButton")}
									</button>
									{submitLoadingSubmit && <StaticSizeSpinner size="w-4 h-4 border-2 " className="text-primary-950" />}
								</div>
							</div>
						</form>
					</div>
				</div>
			</div>
			<div className="mt-20 max-w-1/2 w-1/2  hidden lg:block    	  ">
				<Image
					alt="Ukážka pripravovaných súťaží"
					src="https://media.istockphoto.com/id/1392411734/photo/wooden-block-cubes-with-arrows.jpg?s=612x612&w=0&k=20&c=ZaY924tmP1jIz6ykkoDKJdrCivzoBILDVySAw9F7EGE="
					width={612}
					height={612}
					className="  rounded-2xl inset-0 w-full bg-secondary-50 object-cover blur-xs grayscale "
				/>
			</div>
		</div>
	);
};
