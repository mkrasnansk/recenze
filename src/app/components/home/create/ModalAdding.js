"use client";
import { addingActions } from "@/actions/adding/addingActions";
import { useI18n } from "@/locales/client";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useRef, useState } from "react";
import { useFormState } from "react-dom";
import { Controller, useForm } from "react-hook-form";
import { CoverPhoroUploadImage } from "../../CoverPhoroUploadImage";
import { PhotoListUploadImages } from "../../PhotoListUploadImages";
import { StaticSizeSpinner } from "../../SpinnerDefault";
import { ValidateTextInput } from "../../ValidateTextInput";
import { validationAddReview } from "../assets/validations";

export const ModalAdding = () => {
	const t = useI18n();

	const [imageId, setImageId] = useState(null);
	const [submitLoadingSubmit, setSubmitLoadingSubmit] = useState(false);

	const productTitle = useRef();
	const subtitle = useRef();
	const seller = useRef();
	const brand = useRef();
	const country = useRef();
	const city = useRef();
	const address = useRef();

	const {
		values: TFieldValues,
		resolver,
		context,
		control,
		values,
		formState: { errors, isSubmitting },
		watch,
		setValue,
	} = useForm({
		resolver: zodResolver(validationAddReview),
		defaultValues: {
			productTitle: "",
			subtitle: "",
			seller: "",
			brand: "",
			country: "",
			city: "",
			address: "",
			policy: null,
		},
		mode: "onChange",
	});

	const [state, formAction] = useFormState(addingActions, {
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
		return state.message;
	}, [state]);

	return (
		<form action={onSubmit} control={control}>
			<div className="text-lg text-amber-600">{t(errorsCall())}</div>
			<div className="max-w-2xl">
				<div className="space-y-12">
					<div className="border-b border-amber-900/10 pb-12">
						<h2 className="text-base/7 font-semibold text-amber-950">{t("create.add")}</h2>
						<p className="mt-1 text-sm/6 text-amber-900">{t("create.addWarn")}</p>

						<div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
							<Controller
								control={control}
								name="productTitle"
								render={({ field, fieldState }) => {
									return (
										<>
											<div className="sm:col-span-4">
												<label
													htmlFor="productTitle"
													className="block text-sm/6 text-nowrap font-medium text-amber-950"
												>
													{t("create.productTitle")}
												</label>
												<div className="flex rounded-md shadow-sm sm:max-w-md">
													<input
														id="productTitle"
														name="productTitle"
														type="text"
														className="block flex-1 border rounded-md outline-none  py-1.5 pl-1 text-amber-950 placeholder:text-amber-800  sm:text-sm/6"
														value={field.value}
														ref={productTitle}
														onChange={field.onChange}
													/>
													<ValidateTextInput state={state} name="productTitle" />
												</div>
											</div>
										</>
									);
								}}
							/>

							<div className="col-span-full">
								<Controller
									control={control}
									name="subtitle"
									render={({ field, fieldState }) => {
										return (
											<div>
												<label htmlFor="subtitle" className="block text-sm/6 text-nowrap font-medium text-amber-950">
													{t("create.productDesc")}
												</label>
												<textarea
													className="block w-full rounded-md border py-1.5 text-gray-900 shadow-sm  placeholder:text-gray-400  sm:text-sm/6"
													type="text"
													name="subtitle"
													id="subtitle"
													rows="5"
													onChange={field.onChange}
													value={field.value}
													cols={5}
													ref={subtitle}
												/>
												<p className="mt-1 text-sm/6 text-amber-800">{t("create.aboutHelpText")}</p>
												<ValidateTextInput state={state} name="subtitle" />
											</div>
										);
									}}
								/>
							</div>

							<div className="flex flex-row gap-4 col-span-full">
								<div className=" w-3/5">
									<label htmlFor="cover-photo" className="block text-sm/6 font-medium text-amber-950">
										Cover photo
									</label>
									<CoverPhoroUploadImage id={imageId} set={(e) => setImageId(e)} />
								</div>
								<div className="">
									<label htmlFor="photo" className="block text-sm/6 font-medium text-amber-950">
										Photos
									</label>
									<div className="mt-2 flex flex-col items-center gap-2">
										<PhotoListUploadImages />
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className="border-b border-amber-950/10 pb-12">
						<h2 className="text-base/7 font-semibold text-amber-950">
							Detail Information <span className="text-xs uppercase font-thin">(optional)</span>
						</h2>
						<p className="mt-1 text-sm/6 text-amber-950">Pre spresnenie produktu aby sa predchadzalo dezinformaciam</p>

						<div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
							<Controller
								control={control}
								name="seller"
								render={({ field, fieldState }) => {
									return (
										<div className="sm:col-span-3">
											<label htmlFor="seller" className="block text-sm/6 text-nowrap font-medium text-amber-950">
												{t("create.seller")}
											</label>
											<input
												onChange={field.onChange}
												value={field.value}
												ref={seller}
												id="seller"
												name="seller"
												type="text"
												className="block w-full flex-1 border rounded-md outline-none  py-1.5 pl-1 text-amber-950 placeholder:text-amber-800  sm:text-sm/6"
											/>
											<ValidateTextInput state={state} name="seller" />
										</div>
									);
								}}
							/>

							<Controller
								control={control}
								name="brand"
								render={({ field, fieldState }) => {
									return (
										<div className="sm:col-span-3">
											<label htmlFor="brand" className="block text-sm/6 text-nowrap font-medium text-amber-950">
												{t("create.brand")}
											</label>
											<input
												onChange={field.onChange}
												value={field.value}
												ref={brand}
												id="brand"
												name="brand"
												type="text"
												className="block w-full flex-1 border rounded-md outline-none  py-1.5 pl-1 text-amber-950 placeholder:text-amber-800  sm:text-sm/6"
											/>
											<ValidateTextInput state={state} name="brand" />
										</div>
									);
								}}
							/>

							<Controller
								control={control}
								name="country"
								render={({ field, fieldState }) => {
									return (
										<div className="sm:col-span-3">
											<label htmlFor="country" className="block text-sm/6 text-nowrap font-medium text-amber-950">
												{t("create.country")}
											</label>

											<select
												onChange={field.onChange}
												value={field.value}
												ref={country}
												id="country"
												name="country"
												className="block w-full flex-1 border rounded-md outline-none  py-2.5 pl-1 text-amber-950 placeholder:text-amber-800  sm:text-sm/6"
											>
												<option>Slovensko</option>
												<option>Česko</option>
												<option>Zahraničie</option>
											</select>
											<ValidateTextInput state={state} name="country" />
										</div>
									);
								}}
							/>
							<Controller
								control={control}
								name="city"
								render={({ field, fieldState }) => {
									return (
										<div className="sm:col-span-3">
											<label htmlFor="city" className="block text-sm/6 text-nowrap font-medium text-amber-950">
												{t("create.city")}
											</label>
											<input
												onChange={field.onChange}
												value={field.value}
												ref={city}
												id="city"
												name="city"
												type="text"
												className="block  w-full flex-1 border rounded-md outline-none  py-1.5 pl-1 text-amber-950 placeholder:text-amber-800  sm:text-sm/6"
											/>
											<ValidateTextInput state={state} name="city" />
										</div>
									);
								}}
							/>

							<Controller
								control={control}
								name="address"
								render={({ field, fieldState }) => {
									return (
										<div className="col-span-full">
											<label htmlFor="address" className="block text-sm/6 text-nowrap font-medium text-amber-950">
												{t("create.address")}
											</label>
											<input
												onChange={field.onChange}
												value={field.value}
												ref={address}
												id="address"
												name="address"
												type="text"
												className="block w-full flex-1 border rounded-md outline-none  py-1.5 pl-1 text-amber-950 placeholder:text-amber-800  sm:text-sm/6"
											/>
											<ValidateTextInput state={state} name="address" />
										</div>
									);
								}}
							/>
						</div>
					</div>

					<div className="border-b border-amber-950/10 pb-12">
						<h2 className="text-base/7 font-semibold text-amber-950">Zlepsovanie recenzie</h2>
						<p className="mt-1 text-sm/6 text-amber-950">
							Aby sa recenzia ujala treba aby bola kvalitna a zodpovedala otazky co najviac ludom.
						</p>

						<div className="mt-10 space-y-10">
							<fieldset>
								<legend className="text-sm/6 font-semibold text-amber-950">Povolenia</legend>
								<div className="mt-6 space-y-6">
									<div className="relative flex gap-x-3">
										<div className="flex h-6 items-center">
											<input
												id="comments"
												name="comments"
												type="checkbox"
												checked
												disabled
												className="size-4 rounded border-gray-300 "
											/>
										</div>
										<div className="text-sm/6">
											<label htmlFor="comments" className="font-medium text-amber-950">
												Comments
											</label>
											<p className="text-amber-900">Komentare pod recenziou su defaultne zapnute.</p>
										</div>
									</div>
									<div className="relative flex gap-x-3">
										<div className="flex h-6 items-center">
											<input
												id="candidates"
												name="candidates"
												type="checkbox"
												className="size-4 rounded border-gray-300 text-amber-950"
											/>
										</div>
										<div className="text-sm/6">
											<label htmlFor="candidates" className="font-medium text-amber-950">
												Anonimne
											</label>
											<p className="text-amber-900 max-w-[300px]">Recenzia a jej autor ostane v anonimite.</p>
										</div>
									</div>
									<div className="relative flex gap-x-3">
										<div className="flex h-6 items-center">
											<input
												id="offers"
												name="offers"
												type="checkbox"
												className="size-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"
											/>
										</div>
										<div className="text-sm/6">
											<label htmlFor="offers" className="font-medium text-amber-950">
												Editovatelne
											</label>
											<p className="text-amber-900">
												Kazdy uzivatel kory bude mat minimalne skore moze editovat recenziu.
											</p>
										</div>
									</div>
								</div>
							</fieldset>
							<fieldset>
								<legend className="text-sm/6 font-semibold text-gray-900">Podmienky</legend>
								<p className="mt-1 text-sm/6 text-gray-600">Suhlasi s podmienkami na zdielanie</p>
								<div className="mt-6 space-y-6">
									<div className="relative flex gap-x-3">
										<div className="flex h-6 items-center">
											<input id="policy" name="policy" type="checkbox" className="size-4 rounded border-gray-300 " />
										</div>
										<div className="text-sm/6">
											<label htmlFor="comments" className="font-medium text-amber-950">
												{t("create.policy")}
											</label>
											<p className="text-amber-900">{/* Komentare pod recenziou su defaultne zapnute. */}</p>
											<ValidateTextInput state={state} name="policy" />
										</div>
									</div>
								</div>
							</fieldset>
						</div>
					</div>
				</div>

				<div className="mt-6 flex items-center justify-end gap-x-6">
					<button
						type="button"
						className="flex-none rounded-md  px-3.5 py-2.5 text-sm font-semibold text-amber-950  hover:text-amber-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
					>
						Cancel
					</button>
					<button
						aria-label="btn"
						className="flex gap-2 pe-6 rounded-md bg-amber-950 px-3.5 py-2.5 text-sm font-semibold text-amber-100 shadow-sm hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
						name="submit"
						type="submit"
						value="button"
						onClick={() => setSubmitLoadingSubmit(true)}
					>
						{submitLoadingSubmit ? (
							<StaticSizeSpinner size="w-4 h-4 border-2 " className="text-amber-50" />
						) : (
							<PaperAirplaneIcon className="size-4 text-amber-50" />
						)}
						{t("submit")}
					</button>
				</div>
			</div>
		</form>
	);
};
