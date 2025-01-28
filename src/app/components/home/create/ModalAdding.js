"use client";
import { addingActions } from "@/actions/adding/addingActions";
import { getBrands } from "@/actions/db/getBrands";
import { getCities } from "@/actions/db/getCities";
import { getCountries } from "@/actions/db/getCountries";
import { getSellers } from "@/actions/db/getSellers";
import { useI18n } from "@/locales/client";
import { handleOpenModal } from "@/store/features/modal/modalSlice";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { Checkbox, Field, Label } from "@headlessui/react";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useEffect, useRef, useState } from "react";
import { useFormState } from "react-dom";
import { Controller, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import AsyncCreatableSelect from "react-select/async-creatable";
import { CoverPhoroUploadImage } from "../../CoverPhoroUploadImage";
import { PhotoListUploadImages } from "../../PhotoListUploadImages";
import { StaticSizeSpinner } from "../../SpinnerDefault";
import { ValidateTextInput } from "../../ValidateTextInput";
import { SuccessAddProduct } from "../../notifications/SuccessAddProduct";
import { validationAddReview } from "../assets/validations";
import { customSelectStyles } from "../../assets/customStyles";
import { Container } from "../../layout/Container";
import { useRouter } from "next/navigation";
import { UnautorizedAddProduct } from "../../notifications/UnautorizedAddProduct";
import { signIn, useSession } from "next-auth/react";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";

export const ModalAdding = () => {
	const router = useRouter();
	const { data: session, status } = useSession();

	const t = useI18n();
	const dispatch = useDispatch();

	const [brandsList, setBrandsList] = useState([]);
	const [sellersList, setSellersList] = useState([]);
	const [countriesList, setCountriesList] = useState([]);
	const [compresion, setCompresion] = useState(100);

	const [imageId, setImageId] = useState(null);
	const [submitLoadingSubmit, setSubmitLoadingSubmit] = useState(false);

	const productTitle = useRef();
	const subtitle = useRef();
	const address = useRef();

	const citiesList = useRef([]);

	const loadOptionsCity = (inputValue, callback) => {
		let searchtimer;
		clearTimeout(searchtimer); // <--- The solution is here
		searchtimer = setTimeout(() => {
			getCities(inputValue).then((e) => {
				citiesList.current = e.map((j) => {
					return { label: j.title, value: j.id };
				});
				return callback(filterCities(inputValue));
			});
		}, 800);

		// const time = setTimeout(() => {
		// 	callback(filterCities(inputValue));
		// 	return clearTimeout(time);
		// }, 500);
	};

	const loadOptionsCountry = (inputValue, callback) => {
		setTimeout(() => {
			callback(filterCountry(inputValue));
			clearTimeout(this);
		}, 500);
	};
	const loadOptionsSellers = (inputValue, callback) => {
		setTimeout(() => {
			callback(filterSellers(inputValue));
			clearTimeout(this);
		}, 500);
	};
	const loadOptionsBrands = (inputValue, callback) => {
		setTimeout(() => {
			callback(filterBrands(inputValue));
			clearTimeout(this);
		}, 500);
	};

	const filterBrands = (e) => brandsList.filter((f) => f.label.toLowerCase().includes(e.toLowerCase()));
	const filterCities = (e) => citiesList.current;
	const filterCountry = (e) => countriesList.filter((f) => f.label.toLowerCase().includes(e.toLowerCase()));
	const filterSellers = (e) => sellersList.filter((f) => f.label.toLowerCase().includes(e.toLowerCase()));

	const {
		values: TFieldValues,
		resolver,
		context,
		control,
		values,
		formState: { errors, isSubmitting },
		watch,
		setValue,
		register,
	} = useForm({
		resolver: zodResolver(validationAddReview),
		defaultValues: {
			productTitle: "",
			subtitle: "",
			seller: "",
			brand: "",
			country: { value: "", label: "" },
			city: { value: "", label: "" },
			address: "",
			policy: false,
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
		if (state.message === "save") {
			dispatch(handleOpenModal(false));
			dispatch(handleTemplateNotification(() => <SuccessAddProduct />));
			dispatch(handleOpenNotification(true));
			router.push("/");
		}
		if (state.message === "err.unautorized") {
			dispatch(handleOpenModal(false));
			dispatch(handleTemplateNotification(() => <UnautorizedAddProduct />));
			dispatch(handleOpenNotification(true));
		}

		return state.message;
	}, [state?.message]);

	useEffect(() => {
		getSellers().then((e) =>
			setSellersList(
				e.map((j) => {
					return { label: j.title, value: j.id };
				})
			)
		);
		getCountries().then((e) =>
			setCountriesList(
				e.map((j) => {
					return { label: j.title, value: j.id };
				})
			)
		);
		getCities().then(
			(e) =>
				(citiesList.current = e.map((j) => {
					return { label: j.title, value: j.id };
				}))
		);
		getBrands().then((e) =>
			setBrandsList(
				e.map((j) => {
					return { label: j.title, value: j.id };
				})
			)
		);
	}, []);

	if (status === "unauthenticated") {
		dispatch(toggleVisibleEventSpiner(true));
		signIn();
		return <div>Unauthenticated</div>;
	}

	return (
		<Container className="relative m-8">
			<div className="relative flex flex-col gap-4">
				<form action={onSubmit} control={control} className="">
					<div className="text-lg text-primary-600 ">{t(errorsCall())}</div>
					<div className="flex flex-col">
						<div className="space-y-12">
							<div>
								<h2 className="text-2xl/7 font-semibold ">{t("create.add")}</h2>
								<p className="mt-4 text-sm/6 font-semibold text-primary-900 max-w-[500px] ">{t("create.addWarn")}</p>
							</div>

							<div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-6">
								<div className="col-span-1 md:col-span-4">
									<Controller
										control={control}
										name="productTitle"
										render={({ field, fieldState }) => {
											return (
												<div className="relative flex flex-col gap-1">
													<label htmlFor="productTitle" className="block text-sm/6 text-nowrap font-medium ">
														{t("create.productTitle")}
													</label>
													<div className="flex rounded-md shadow-sm sm:max-w-md">
														<input
															id="productTitle"
															name="productTitle"
															type="text"
															className=" block flex-1  rounded-md outline-none  py-1.5 pl-1   text-sm md:text-lg border border-primary-700 "
															value={field.value}
															ref={productTitle}
															onChange={field.onChange}
															autoFocus
														/>
													</div>
													<ValidateTextInput state={state} name="productTitle" />
												</div>
											);
										}}
									/>
								</div>

								<div className="col-span-1 md:col-span-4">
									<Controller
										control={control}
										name="subtitle"
										render={({ field, fieldState }) => {
											return (
												<div className="relative flex flex-col gap-1 max-w-[750px]">
													<label htmlFor="subtitle" className="block text-sm/6 text-nowrap font-medium ">
														{t("create.productDesc")}
													</label>
													<textarea
														className="block  rounded-md py-2.5  shadow-sm  text-sm md:text-lg border border-primary-700"
														type="text"
														name="subtitle"
														id="subtitle"
														rows="5"
														onChange={field.onChange}
														value={field.value}
														maxLength={1200}
														cols={5}
														ref={subtitle}
													/>
													<div className="flex justify-between">
														<p className=" text-sm/6 text-primary-800">{t("create.aboutHelpText")}</p>
														<div className=" flex justify-between">
															<div className="text-sm text-primary-800  text-end">
																<span>{field.value.length}</span>
																<span> / {1200}</span>
															</div>
														</div>
													</div>
													<ValidateTextInput state={state} name="subtitle" />
												</div>
											);
										}}
									/>
								</div>

								<div className="flex flex-col justify-center md:justify-start md:flex-row gap-4 col-span-full">
									<div className="w-full md:w-fit flex flex-col md:flex-none items-center md:items-start ">
										<label htmlFor="cover-photo" className="block text-sm/6 font-medium ">
											{t("create.coverPhoto")}
										</label>
										<CoverPhoroUploadImage
											id={imageId}
											set={(e) => setImageId(e)}
											compresion={compresion}
											setCompresion={setCompresion}
										/>
									</div>
									<div className="w-full flex flex-col  justify-start items-center md:items-start ">
										<label htmlFor="photo" className="text-start block text-sm/6 font-medium  w-full ">
											{t("create.photos")}
										</label>
										<div className="mt-2 flex flex-col  w-full h-full  justify-end gap-2">
											<PhotoListUploadImages compresion={compresion} setCompresion={setCompresion} />
										</div>
									</div>
								</div>
							</div>
							<div className="border-b border-primary-900/10 max-w-[750px]"></div>

							<div className="border-b border-primary-950/10 pb-12 max-w-[750px]">
								<h2 className="text-base/7 font-semibold ">
									{t("create.detailInfoSection")}{" "}
									<span className="text-xs uppercase font-thin">({t("create.optional")})</span>
								</h2>
								<p className="mt-1 text-sm/6 ">{t("create.detailInfoSectionMsg")}</p>

								<div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-4 max-w-3xl text-lg">
									<Controller
										control={control}
										name="seller"
										render={({ field, fieldState }) => {
											return (
												<div className="sm:col-span-2">
													<label htmlFor="seller" className="block text-sm/6 text-nowrap font-medium ">
														{t("create.seller")}
													</label>
													<AsyncCreatableSelect
														cacheOptions
														styles={customSelectStyles}
														loadOptions={loadOptionsSellers}
														isClearable
														name="seller"
														defaultOptions={sellersList}
														placeholder={t("create.sellerPlaceholder")}
													/>
												</div>
											);
										}}
									/>

									<Controller
										control={control}
										name="brand"
										render={({ field, fieldState }) => {
											return (
												<div className="sm:col-span-2">
													<label htmlFor="brand" className="block text-sm/6 text-nowrap font-medium ">
														{t("create.brand")}
													</label>
													<AsyncCreatableSelect
														cacheOptions
														styles={customSelectStyles}
														loadOptions={loadOptionsBrands}
														isClearable
														name="brand"
														defaultOptions={brandsList}
														placeholder={t("create.brandPlaceholder")}
													/>
												</div>
											);
										}}
									/>

									<Controller
										control={control}
										name="country"
										render={({ field, fieldState }) => {
											return (
												<div className="sm:col-span-2">
													<label htmlFor="country" className="block text-sm/6 text-nowrap font-medium ">
														{t("create.country")}
													</label>
													<AsyncCreatableSelect
														cacheOptions
														styles={customSelectStyles}
														loadOptions={loadOptionsCountry}
														isClearable
														name="country"
														placeholder={t("create.countryPlaceholder")}
														defaultOptions={countriesList}
													/>
												</div>
											);
										}}
									/>
									<Controller
										control={control}
										name="city"
										render={({ field, fieldState }) => {
											return (
												<div className="sm:col-span-2">
													<label htmlFor="city" className="block text-sm/6 text-nowrap font-medium ">
														{t("create.city")}
													</label>

													<AsyncCreatableSelect
														className="bg-transparent"
														styles={customSelectStyles}
														cacheOptions
														loadOptions={loadOptionsCity}
														isClearable
														name="city"
														defaultOptions={citiesList.current}
														placeholder={t("create.cityPlaceholder")}
													/>
												</div>
											);
										}}
									/>
									{/* <Controller
								control={control}
								name="city"
								render={({ field, fieldState }) => {
									return (
										<div className="sm:col-span-3">
											<label htmlFor="city" className="block text-sm/6 text-nowrap font-medium ">
												{t("create.city")}
											</label>
											<input
												onChange={field.onChange}
												value={field.value}
												ref={city}
												id="city"
												name="city"
												type="text"
												className="block  w-full flex-1 border rounded-md outline-none  py-1.5 pl-1  placeholder:text-primary-800  sm:text-sm/6"
											/>
											<ValidateTextInput state={state} name="city" />
										</div>
									);
								}}
							/> */}

									<Controller
										control={control}
										name="address"
										render={({ field, fieldState }) => {
											return (
												<div className="col-span-full">
													<label htmlFor="address" className="block text-sm/6 text-nowrap font-medium ">
														{t("create.address")}
													</label>
													<input
														onChange={field.onChange}
														value={field.value}
														ref={address}
														id="address"
														name="address"
														type="text"
														className="block w-full flex-1 rounded-md outline-none  py-1.5 pl-1  text-sm md:text-lg border border-primary-700"
													/>
													<ValidateTextInput state={state} name="address" />
												</div>
											);
										}}
									/>
								</div>
							</div>

							<div className="border-b border-primary-950/10 pb-12 max-w-[750px]">
								{/* <h2 className="text-base/7 font-semibold ">{t("create.improvingSection")}</h2>
								<p className="mt-1 text-sm/6 ">{t("create.improvingSectionMsg")}</p> */}

								<div className="mt-10 space-y-10">
									{/* <fieldset>
										<h2 className="text-base/7 font-semibold ">{t("create.permissions")}</h2>
										<div className="flex flex-col gap-3 mt-6 space-y-6">
											<Field className="relative flex gap-x-3">
												<Checkbox
													checked={true}
													disabled={true}
													id="comments"
													name="comments"
													className="group block size-5 rounded  text-sm md:text-lg border border-primary-700 data-[disabled]:bg-secondary-200 data-[disabled]:border-secondary-400 data-[checked]:border-primary-700 bg-white data-[checked]:bg-secondary-300"
												>
													<svg
														className="stroke-white opacity-0 group-data-[disabled]:stroke-secondary-900 group-data-[checked]:opacity-100"
														viewBox="0 0 14 14"
														fill="none"
													>
														<path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
													</svg>
												</Checkbox>
												<Label htmlFor="comments" className="text-sm font-medium text-secondary-500 ">
													{t("create.comments")}
												</Label>
												<p className="absolute -bottom-8 xs:-bottom-5 text-xs text-primary-600 font-light">
													{t("create.commentsInfo")}
												</p>
											</Field>
										</div>
									</fieldset> */}
									{/* 
									<Field className="relative flex gap-x-3">
										<Checkbox
											id="anonim"
											name="anonim"
											className="group block size-5 rounded  border border-secondary-600 data-[disabled]:bg-primary-300 data-[disabled]:border-primary-400 data-[checked]:border-primary-600 bg-white data-[checked]:bg-primary-500"
										>
											<svg
												className="stroke-white opacity-0 group-data-[disabled]:stroke-primary-950 group-data-[checked]:opacity-100"
												viewBox="0 0 14 14"
												fill="none"
											>
												<path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
											</svg>
										</Checkbox>
										<Label htmlFor="anonim" className="text-sm font-medium ">
											Anonimne
										</Label>
										<p className="absolute -bottom-5 text-xs text-primary-600 font-light">
											Recenzia a jej autor ostane v anonimite.
										</p>
									</Field>
									<Field className="relative flex gap-x-3">
										<Checkbox
											id="edited"
											name="edited"
											className="group block size-5 rounded  border border-secondary-600 data-[disabled]:bg-primary-300 data-[disabled]:border-primary-400 data-[checked]:border-primary-600 bg-white data-[checked]:bg-primary-500"
										>
											<svg
												className="stroke-white opacity-0 group-data-[disabled]:stroke-primary-950 group-data-[checked]:opacity-100"
												viewBox="0 0 14 14"
												fill="none"
											>
												<path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
											</svg>
										</Checkbox>
										<Label htmlFor="edited" className="text-sm font-medium ">
											Editovatelne
										</Label>
										<p className="absolute -bottom-8 xs:-bottom-5 text-xs text-primary-600 font-light">
											Kazdy uzivatel kory bude mat minimalne skore moze editovat recenziu.
										</p>
									</Field> */}

									<fieldset>
										<h2 className="text-base/7 font-semibold ">
											{t("create.policies")}{" "}
											<span className="text-xs uppercase font-thin">({t("create.required")})</span>
										</h2>
										<div className="mt-6 space-y-6">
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
																<Label
																	className="text-sm font-medium hover:text-brand-500 cursor-pointer"
																	onClick={() => router.push("/policy")}
																>
																	{t("create.policy")}
																</Label>
															</div>
															<ValidateTextInput state={state} name="policy" />
														</Field>
													);
												}}
											/>
										</div>
									</fieldset>
								</div>
							</div>
						</div>

						<div className="my-6 flex flex-col sm:flex-row items-center  gap-x-6">
							<button
								type="button"
								className=" rounded-md  px-3.5 py-2.5 text-sm font-semibold   hover:text-primary-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
								onClick={() => dispatch(handleOpenModal(false))}
							>
								{t("cancel")}
							</button>
							<button
								aria-label="btn"
								className="flex gap-2 ps-6 rounded-md bg-primary-950 px-3.5 py-2.5 text-sm font-semibold text-primary-100 shadow-sm hover:text-primary-100/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
				</form>
			</div>
		</Container>
	);
};
