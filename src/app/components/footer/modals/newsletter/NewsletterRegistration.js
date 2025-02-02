"use client";
import { newsletterRegisterActions } from "@/actions/newsletter/newsletterRegisterActions.";
import { SuccessNewsletterRegistered } from "@/app/components/notifications/SuccessNewsletterRegistered";
import { useI18n } from "@/locales/client";
import { handleOpenModal } from "@/store/features/modal/modalSlice";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { Checkbox, Field, Label } from "@headlessui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useCallback, useState } from "react";
import { useFormState } from "react-dom";
import { Controller, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { validationNewsletterRegistration } from "../../assets/validations";
import { StaticSizeSpinner } from "@/app/components/SpinnerDefault";
import { ValidateTextInput } from "@/app/components/ValidateTextInput";
import { IntroNewsletter } from "./IntroNewsletter";
import { ButtonIcon } from "@/app/components/ButtonIcon";
import { useRouter } from "next/navigation";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { DuplicateNewsletterRegistered } from "@/app/components/notifications/DuplicateNewsletterRegistered";
import NoReplyPreRegistration from "@/app/emails/NoReplyPreRegistration";

export const NewsletterRegistration = () => {
	const t = useI18n();
	const dispatch = useDispatch();
	const [submitLoadingSubmit, setSubmitLoadingSubmit] = useState(false);
	const router = useRouter();
	const {
		values: TFieldValues,
		control,
		formState: { errors, isSubmitting },
	} = useForm({
		resolver: zodResolver(validationNewsletterRegistration),
		defaultValues: {
			email: "",
			policy: false,
		},
		mode: "onChange",
	});

	const [state, formAction] = useFormState(newsletterRegisterActions, {
		message: "",
	});

	const onSubmit = (data) => {
		return new Promise((resolve) => {
			resolve();
			formAction(data);
			setSubmitLoadingSubmit(false);
		});
	};
	const errorsCall = useCallback(() => {
		if (state.message === "save") {
			dispatch(handleTemplateNotification(() => <SuccessNewsletterRegistered />));
			dispatch(handleOpenNotification(true));
			dispatch(handleOpenModal(false));
		}
		if (state.message === "duplicateEmail") {
			dispatch(handleTemplateNotification(() => <DuplicateNewsletterRegistered />));
			dispatch(handleOpenNotification(true));
			dispatch(handleOpenModal(false));
		}

		return t(state.message);
	}, [state?.message]);

	const handleGoToPolicy = () => {
		dispatch(toggleVisibleEventSpiner(true));
		dispatch(handleOpenModal(false));
		router.push("/policy/newsletter");
	};

	return (
		<div className="">
			<div className="  ">
				<IntroNewsletter />
			</div>
			<div className="  ">
				<form action={onSubmit} control={control} className="">
					<div className="text-lg text-primary-600 ">{t(errorsCall())}</div>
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
								<ButtonIcon press={handleGoToPolicy} className="text-primary-950 text-base/7 font-semibold ">
									<span className="underline hover:text-primary-800">{t("form.termsTitle")}</span>{" "}
									<span className="text-xs uppercase font-thin">({t("create.required")})</span>
								</ButtonIcon>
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
	);
};
