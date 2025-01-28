"use client";

import { editProductActions } from "@/actions/adding/editProductActions";
import { getBrands } from "@/actions/db/getBrands";
import { getCategories } from "@/actions/db/getCategories";
import { getCities, getCitiesById } from "@/actions/db/getCities";
import { getCountries } from "@/actions/db/getCountries";
import { getSellers } from "@/actions/db/getSellers";
import { StaticSizeSpinner } from "@/app/components/SpinnerDefault";
import { ValidateTextInput } from "@/app/components/ValidateTextInput";
import { customSelectStyles } from "@/app/components/assets/customStyles";
import { validationEditReview } from "@/app/components/home/assets/validations";
import { Container } from "@/app/components/layout/Container";
import { SuccessEditProduct } from "@/app/components/notifications/SuccessEditProduct";
import { useI18n } from "@/locales/client";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";
import { handleOpenModal } from "@/store/features/modal/modalSlice";
import { handleOpenNotification, handleTemplateNotification } from "@/store/features/notification/notificationSlice";
import { Button, Checkbox, Field, Label } from "@headlessui/react";
import { PaperAirplaneIcon } from "@heroicons/react/24/outline";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useFormState } from "react-dom";
import { Controller, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import AsyncSelect from "react-select/async";
import AsyncCreatableSelect from "react-select/async-creatable";

export const EditProductReview = ({ data, mutate }) => {
	const t = useI18n();
	const dispatch = useDispatch();
	const router = useRouter();

	const [enabledComments, setEnabledComments] = useState(!!data.allovComments);
	const [enabledVisiblity, setEnabledVisiblity] = useState(!!data.visible);

	const [brandsList, setBrandsList] = useState([]);
	const [sellersList, setSellersList] = useState([]);
	const [countriesList, setCountriesList] = useState([]);
	const [categoryList, setCategoryList] = useState([]);
	// const [compresion, setCompresion] = useState(100);
	// const [imageId, setImageId] = useState(null);
	const [submitLoadingSubmit, setSubmitLoadingSubmit] = useState(false);

	const subtitle = useRef();
	const address = useRef();
	const citiesList = useRef([]);
	const defaultSelectValues = useRef({});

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
	const loadOptionsCategory = (inputValue, callback) => {
		setTimeout(() => {
			callback(filterCategory(inputValue));
			clearTimeout(this);
		}, 500);
	};

	const filterBrands = (e) => brandsList.filter((f) => f.label.toLowerCase().includes(e.toLowerCase()));
	const filterCities = (e) => citiesList.current;
	const filterCountry = (e) => countriesList.filter((f) => f.label.toLowerCase().includes(e.toLowerCase()));
	const filterSellers = (e) => sellersList.filter((f) => f.label.toLowerCase().includes(e.toLowerCase()));
	const filterCategory = (e) => categoryList.filter((f) => f.label.toLowerCase().includes(e.toLowerCase()));

	useEffect(() => {
		loadOptionsCity(data.cityId, filterCities);
	}, []);

	const {
		values: TFieldValues,
		control,
		formState: { errors, isSubmitting },
	} = useForm({
		resolver: zodResolver(validationEditReview),
		defaultValues: {
			productTitle: data.title,
			subtitle: data.subtitle,
			seller: sellersList.find((e) => e.value === data.sellerId),
			brand: brandsList.find((e) => e.value === data.brandId),
			country: countriesList.find((e) => e.value === data.countryId),
			category: categoryList.find((e) => e.value === data.categoryId),
			city: citiesList.current,
			address: data.address,
		},
		mode: "onChange",
	});

	const [state, formAction] = useFormState(editProductActions, {
		message: "",
	});

	const errorsCall = useCallback(() => {
		if (state.message === "save") {
			dispatch(handleOpenModal(false));
			dispatch(handleTemplateNotification(() => <SuccessEditProduct />));
			dispatch(handleOpenNotification(true));
			mutate();
			handleCloseEdit();
		}
		return state.message;
	}, [state?.message]);

	useEffect(() => {
		getSellers().then((e) => {
			const def = e.find((e) => e.id === data.sellerId);
			if (!!def)
				defaultSelectValues.current = { ...defaultSelectValues.current, seller: { label: def.title, value: def.id } };
			setSellersList(
				e.map((j) => {
					return { label: j.title, value: j.id };
				})
			);
		});
		getCountries().then((e) => {
			const def = e.find((e) => e.id === data.countryId);
			if (!!def)
				defaultSelectValues.current = { ...defaultSelectValues.current, country: { label: def.title, value: def.id } };
			setCountriesList(
				e.map((j) => {
					return { label: j.title, value: j.id };
				})
			);
		});
		getCitiesById(data.cityId).then((e) => {
			const def = e.find((e) => e.id === data.cityId);
			if (!!def)
				defaultSelectValues.current = { ...defaultSelectValues.current, city: { label: def.title, value: def.id } };

			citiesList.current = e.map((j) => {
				return { label: j.title, value: j.id };
			});
		});
		getBrands().then((e) => {
			const def = e.find((e) => e.id === data.brandId);
			if (!!def)
				defaultSelectValues.current = { ...defaultSelectValues.current, brand: { label: def.title, value: def.id } };
			setBrandsList(
				e.map((j) => {
					return { label: j.title, value: j.id };
				})
			);
		});
		getCategories().then((e) => {
			const def = e.find((e) => e.id === data.categoryId);
			if (!!def)
				defaultSelectValues.current = { ...defaultSelectValues.current, category: { label: def.title, value: def.id } };
			setCategoryList(
				e.map((j) => {
					return { label: t(`categories.list.${j.title}`), value: j.id };
				})
			);
		});
	}, []);

	const handleCloseEdit = () => {
		dispatch(toggleVisibleEventSpiner(true));
		router.push("/profile/reviews");
	};

	const onSubmit = (data) => {
		return new Promise((resolve) => {
			resolve();
			formAction(data);
			setSubmitLoadingSubmit(false);
		});
	};

	return (
		<Container className="relative m-8">
			<div className="relative flex flex-col gap-4">
				<form action={onSubmit} control={control} className="">
					<input type="hidden" name="id" value={data.id} />
					<div className="text-lg text-primary-600 ">{t(errorsCall())}</div>
					<div className="flex flex-col">
						<div className="space-y-12">
							<div>
								<h2 className="text-2xl/7 font-semibold ">{t("create.edit.title")}</h2>
							</div>

							<div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 md:grid-cols-6">
								<div className="col-span-1 md:col-span-4">
									<Controller
										control={control}
										name="productTitle"
										disabled={true}
										render={({ field, fieldState }) => {
											return (
												<div className="relative flex flex-col gap-1">
													<label htmlFor="productTitle" className="block text-sm/6 text-nowrap font-medium ">
														{t("create.productTitle")}
													</label>
													<div className="flex rounded-md shadow-sm sm:max-w-md">
														<input
															disaaled={true}
															id="productTitle"
															name="productTitle"
															type="text"
															className=" block flex-1  rounded-md outline-none  py-1.5 pl-1   text-sm md:text-lg border border-secondary-400 text-secondary-400"
															value={data.title}
														/>
													</div>
												</div>
											);
										}}
									/>
								</div>
								<div className="col-span-1 md:col-span-4">
									<Controller
										control={control}
										name="category"
										render={({ field, fieldState }) => {
											return (
												<div className="relative flex flex-col gap-1">
													<label htmlFor="category" className="block text-sm/6 text-nowrap font-medium ">
														{t("create.category")}
													</label>
													<AsyncSelect
														cacheOptions
														loadOptions={loadOptionsCategory}
														styles={customSelectStyles}
														name="category"
														defaultOptions={categoryList}
														value={defaultSelectValues.current.category}
														onChange={(e) => {
															defaultSelectValues.current.category = e;
															field.onChange(e);
														}}
													/>
												</div>
											);
										}}
									/>
								</div>

								<div className="col-span-full">
									<Controller
										control={control}
										name="subtitle"
										render={({ field, fieldState }) => {
											return (
												<div className="relative flex flex-col gap-1">
													<label htmlFor="subtitle" className="block text-sm/6 text-nowrap font-medium ">
														{t("create.productDesc")}
													</label>
													<textarea
														className="block w-full rounded-md py-1.5  shadow-sm  text-sm md:text-base border border-primary-700"
														type="text"
														name="subtitle"
														id="subtitle"
														rows="10"
														onChange={field.onChange}
														value={field.value}
														maxLength={1200}
														cols={5}
														ref={subtitle}
													/>
													<div className="absolute -bottom-6 end-0 flex justify-between">
														<div className="text-sm text-primary-800 w-full text-end">
															<span>{field.value.length}</span>
															<span> / {1200}</span>
														</div>
													</div>
													<ValidateTextInput state={state} name="subtitle" />
												</div>
											);
										}}
									/>
								</div>
								{/* 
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
						</div> */}
							</div>

							<h2 className="text-base/7 font-semibold ">{t("create.detailInfoSection")} </h2>

							<div className="mt-4 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6 text-lg">
								<Controller
									control={control}
									name="seller"
									render={({ field, fieldState }) => {
										return (
											<div className="sm:col-span-3">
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
													value={defaultSelectValues.current.seller}
													onChange={(e) => {
														defaultSelectValues.current.seller = e;
														field.onChange(e);
													}}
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
											<div className="sm:col-span-3">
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
													value={defaultSelectValues.current.brand}
													placeholder={t("create.brandPlaceholder")}
													onChange={(e) => {
														defaultSelectValues.current.brand = e;
														field.onChange(e);
													}}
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
											<div className="sm:col-span-3">
												<label htmlFor="country" className="block text-sm/6 text-nowrap font-medium ">
													{t("create.country")}
												</label>
												<AsyncCreatableSelect
													cacheOptions
													styles={customSelectStyles}
													loadOptions={loadOptionsCountry}
													isClearable
													name="country"
													defaultOptions={countriesList}
													value={defaultSelectValues.current.country}
													placeholder={t("create.countryPlaceholder")}
													onChange={(e) => {
														defaultSelectValues.current.country = e;
														field.onChange(e);
													}}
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
											<div className="sm:col-span-3">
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
													value={defaultSelectValues.current.city}
													placeholder={t("create.cityPlaceholder")}
													onChange={(e) => {
														defaultSelectValues.current.city = e;
														field.onChange(e);
													}}
												/>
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

							<div className="mt-4 ">
								<fieldset>
									<h2 className="text-base/7 font-semibold ">{t("create.permissions")}</h2>
									<div className="flex flex-col gap-3 mt-4 ">
										<Field className="relative flex gap-x-3">
											<Checkbox
												checked={enabledComments}
												onChange={setEnabledComments}
												id="comments"
												name="comments"
												className="group block size-5 rounded bg-primary-50  text-sm md:text-lg border border-primary-700 data-[disabled]:bg-secondary-200 data-[disabled]:border-secondary-400 data-[checked]:border-primary-900  data-[checked]:bg-primary-700"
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
												{t("create.edit.allovComments")}
											</Label>
										</Field>
										<Field className="relative flex gap-x-3">
											<Checkbox
												checked={enabledVisiblity}
												onChange={setEnabledVisiblity}
												id="visiblity"
												name="visiblity"
												className="group block size-5 rounded bg-primary-50  text-sm md:text-lg border border-primary-700 data-[disabled]:bg-secondary-200 data-[disabled]:border-secondary-400 data-[checked]:border-primary-900  data-[checked]:bg-primary-700"
											>
												<svg
													className="stroke-white opacity-0 group-data-[disabled]:stroke-secondary-900 group-data-[checked]:opacity-100"
													viewBox="0 0 14 14"
													fill="none"
												>
													<path d="M3 8L6 11L11 3.5" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
												</svg>
											</Checkbox>
											<Label htmlFor="visiblity" className="text-sm font-medium text-secondary-500 ">
												{t("create.edit.showReview")}
											</Label>
										</Field>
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
									</div>
								</fieldset>
							</div>
						</div>

						<div className="mt-6 flex flex-col sm:flex-row items-center justify-end gap-x-6">
							<button
								type="button"
								className=" rounded-md  px-3.5 py-2.5 text-sm font-semibold   hover:text-primary-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
								onClick={() => handleCloseEdit()}
							>
								{t("cancel")}
							</button>
							<Button
								aria-label="btn"
								className="flex gap-2 ps-6 rounded-md bg-primary-950 px-3.5 py-2.5 text-sm font-semibold text-primary-100 shadow-sm hover:text-primary-100/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
								name="submit"
								type="submit"
								value="button"
								onClick={() => setSubmitLoadingSubmit(true)}
							>
								{t("form.saveChanges")}
								{submitLoadingSubmit ? (
									<StaticSizeSpinner size="w-4 h-4 border-2 " className="text-primary-50" />
								) : (
									<PaperAirplaneIcon className="size-4 text-primary-50" />
								)}
							</Button>
						</div>
					</div>
				</form>
			</div>
		</Container>
	);
};
