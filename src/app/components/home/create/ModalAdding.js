"use client";
import { addingActions } from "@/actions/adding/addingActions";
import { cn } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import { PaperAirplaneIcon, PhotoIcon } from "@heroicons/react/24/outline";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useRef, useState } from "react";
import { useFormState } from "react-dom";
import { Controller, useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { ButtonUploadImage } from "../../ButtonUploadImage";
import { StaticSizeSpinner } from "../../SpinnerDefault";
import { ValidateTextInput } from "../../ValidateTextInput";
import { validationAddReview } from "../assets/validations";
import { ButtonIcon } from "../../ButtonIcon";

export const ModalAdding = () => {
  const t = useI18n();
  const createState = useSelector((state) => state.createRecenze);

  const [imageId, setImageId] = useState(null);
  const [submitLoadingSubmit, setSubmitLoadingSubmit] = useState(false);

  const productTitle = useRef(createState.addingField);
  const subtitle = useRef();
  const category = useRef();
  const product = useRef();
  const urlLink = useRef();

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
      productTitle: !!createState.addingField ? createState.addingField : "",
      subtitle: "",
      category: "",
      companie: "",
      urlLink: "",
      base64: "",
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
    return state?.message;
  }, [state]);

  return (
    <form action={onSubmit} control={control}>
      <div className="text-lg text-red-400">{t(errorsCall())}</div>
      <div className="max-w-2xl">
        <div className="space-y-12">
          <div className="border-b border-amber-900/10 pb-12">
            <h2 className="text-base/7 font-semibold text-amber-950">
              {t("create.add")}
            </h2>
            <p className="mt-1 text-sm/6 text-amber-900">
              {t("create.addWarn")}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
              <Controller
                control={control}
                name="productTitle"
                render={({ field, fieldState }) => {
                  return (
                    <div>
                      <div className="sm:col-span-4">
                        <label
                          htmlFor="productTitle"
                          className="block text-sm/6 text-nowrap font-medium text-amber-950"
                        >
                          {t("create.productTitle")}
                        </label>
                        <div className="mt-2">
                          <div className="flex rounded-md shadow-sm sm:max-w-md">
                            <input
                              id="productTitle"
                              name="productTitle"
                              type="text"
                              className="block flex-1 border rounded-md  py-1.5 pl-1 text-amber-950 placeholder:text-amber-800  sm:text-sm/6"
                              value={field.value}
                              ref={productTitle}
                              onChange={field.onChange}
                            />
                            <ValidateTextInput
                              state={state}
                              name="productTitle"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }}
              />

              <div className="col-span-full">
                <label
                  htmlFor="about"
                  className="block text-sm/6 font-medium text-amber-950"
                >
                  About
                </label>
                <div className="mt-2">
                  <textarea
                    id="about"
                    name="about"
                    rows={3}
                    className="block w-full rounded-md border py-1.5 text-gray-900 shadow-sm  placeholder:text-gray-400  sm:text-sm/6"
                    defaultValue={""}
                  />
                </div>
                <p className="mt-2 text-sm/6 text-amber-800">
                  {t("create.aboutHelpText")}
                </p>
              </div>

              <div className="flex flex-row gap-4 col-span-full">
                <div className=" w-3/5">
                  <label
                    htmlFor="cover-photo"
                    className="block text-sm/6 font-medium text-amber-950"
                  >
                    Cover photo
                  </label>
                  <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                    <div className="text-center py-10">
                      <PhotoIcon
                        aria-hidden="true"
                        className="mx-auto size-12 text-gray-300"
                      />
                      <div className="mt-4 flex justify-center text-sm/6 text-gray-600">
                        <label
                          htmlFor="file-upload"
                          className="relative cursor-pointer border rounded-md p-1 px-2 shadow-sm mb-1 bg-white font-semibold text-amber-700 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 hover:text-indigo-500"
                        >
                          <span>Upload a photo</span>
                          <input
                            id="file-upload"
                            name="file-upload"
                            type="file"
                            className="sr-only"
                          />
                        </label>
                      </div>
                      <p className="text-xs/5 text-neutral-600">
                        PNG, JPG, GIF up to 10MB
                      </p>
                    </div>
                  </div>
                </div>
                <div className="">
                  <label
                    htmlFor="photo"
                    className="block text-sm/6 font-medium text-amber-950"
                  >
                    Photos
                  </label>
                  <div className="mt-2 flex flex-col items-center gap-2">
                    <div className="size-12 rounded-full bg-gray-100 border flex justify-center items-center">
                      <PhotoIcon className="size-6 text-neutral-400" />
                    </div>
                    <ButtonIcon
                      type="button"
                      icon="PlusIcon"
                      className="rounded-md border bg-gray-50 px-2.5 py-1.5 text-xs  text-amber-950 shadow-sm hover:bg-amber-50"
                      press={() => {}}
                    >
                      <div className="text-nowrap">{t("create.addPhotos")}</div>
                    </ButtonIcon>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-b border-amber-950/10 pb-12">
            <h2 className="text-base/7 font-semibold text-amber-950">
              Detail Information{" "}
              <span className="text-xs uppercase font-thin">(optional)</span>
            </h2>
            <p className="mt-1 text-sm/6 text-amber-950">
              Pre spresnenie produktu aby sa predchadzalo dezinformaciam
            </p>

            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">
              <div className="sm:col-span-3">
                <label
                  htmlFor="first-name"
                  className="block text-sm/6 font-medium text-amber-950"
                >
                  Predjca
                </label>
                <div className="mt-2">
                  <input
                    id="first-name"
                    name="first-name"
                    type="text"
                    autoComplete="given-name"
                    className="block w-full rounded-md border py-1.5 text-amber-950 shadow-sm  placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm/6"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="last-name"
                  className="block text-sm/6 font-medium text-amber-950"
                >
                  Znacka produktu
                </label>
                <div className="mt-2">
                  <input
                    id="last-name"
                    name="last-name"
                    type="text"
                    autoComplete="family-name"
                    className="block w-full rounded-md border py-1.5 text-amber-950 shadow-sm  placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm/6"
                  />
                </div>
              </div>

              <div className="sm:col-span-3">
                <label
                  htmlFor="country"
                  className="block text-sm/6 font-medium text-amber-950"
                >
                  Country
                </label>
                <div className="mt-2">
                  <select
                    id="country"
                    name="country"
                    autoComplete="country-name"
                    className="block w-full rounded-md border py-2.5 px-1 text-amber-950 shadow-sm sm:max-w-xs sm:text-sm/6"
                  >
                    <option>Slovensko</option>
                    <option>Česko</option>
                    <option>Zahraničie</option>
                  </select>
                </div>
              </div>
              <div className="sm:col-span-3">
                <label
                  htmlFor="city"
                  className="block text-sm/6 font-medium text-amber-950"
                >
                  City
                </label>
                <div className="mt-2">
                  <input
                    id="city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    className="block w-full rounded-md border py-1.5 text-amber-950 shadow-sm placeholder:text-gray-400 sm:text-sm/6"
                  />
                </div>
              </div>

              <div className="col-span-full">
                <label
                  htmlFor="street-address"
                  className="block text-sm/6 font-medium text-amber-950"
                >
                  Adresa predajneho miesta / Url link
                </label>
                <div className="mt-2">
                  <input
                    id="street-address"
                    name="street-address"
                    type="text"
                    autoComplete="street-address"
                    className="block w-full rounded-md border py-1.5 text-amber-950 shadow-sm placeholder:text-gray-400  sm:text-sm/6"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="border-b border-amber-950/10 pb-12">
            <h2 className="text-base/7 font-semibold text-amber-950">
              Zlepsovanie recenzie
            </h2>
            <p className="mt-1 text-sm/6 text-amber-950">
              Aby sa recenzia ujala treba aby bola kvalitna a zodpovedala otazky
              co najviac ludom.
            </p>

            <div className="mt-10 space-y-10">
              <fieldset>
                <legend className="text-sm/6 font-semibold text-amber-950">
                  Povolenia
                </legend>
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
                      <label
                        htmlFor="comments"
                        className="font-medium text-amber-950"
                      >
                        Comments
                      </label>
                      <p className="text-amber-900">
                        Komentare pod recenziou su defaultne zapnute.
                      </p>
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
                      <label
                        htmlFor="candidates"
                        className="font-medium text-amber-950"
                      >
                        Anonimne
                      </label>
                      <p className="text-amber-900 max-w-[300px]">
                        Recenzia a jej autor ostane v anonimite.
                      </p>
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
                      <label
                        htmlFor="offers"
                        className="font-medium text-amber-950"
                      >
                        Editovatelne
                      </label>
                      <p className="text-amber-900">
                        Kazdy uzivatel kory bude mat minimalne skore moze
                        editovat recenziu.
                      </p>
                    </div>
                  </div>
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-sm/6 font-semibold text-gray-900">
                  Podmienky
                </legend>
                <p className="mt-1 text-sm/6 text-gray-600">
                  Suhlasi s podmienkami na zdielanie
                </p>
                <div className="mt-6 space-y-6">
                  <div className="relative flex gap-x-3">
                    <div className="flex h-6 items-center">
                      <input
                        id="comments"
                        name="comments"
                        type="checkbox"
                        className="size-4 rounded border-gray-300 "
                      />
                    </div>
                    <div className="text-sm/6">
                      <label
                        htmlFor="comments"
                        className="font-medium text-amber-950"
                      >
                        Policy
                      </label>
                      <p className="text-amber-900">
                        {/* Komentare pod recenziou su defaultne zapnute. */}
                      </p>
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
            type="submit"
            className="flex-none rounded-md bg-amber-950 px-3.5 py-2.5 text-sm font-semibold text-amber-100 shadow-sm hover:text-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Save
          </button>
        </div>
      </div>
      {/* ------------------ */}
      <div className="p-5 flex flex-col gap-4">
        <div>
          <h3 className="text-xl font-bold text-neutral-600 mb-3">
            {t("create.add")}
          </h3>
        </div>
        <div>
          <Controller
            control={control}
            name="productTitle"
            render={({ field, fieldState }) => {
              return (
                <div>
                  <div className="mb-1 text-sm text-texts-basic-dim font-normal ">
                    <label className="text-neutral-500">
                      {t("create.productTitle")}
                    </label>
                  </div>
                  <input
                    className={cn(
                      "relative flex w-full h-10 px-3 py-1 md:text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-basic-dim rounded-esm "
                    )}
                    onChange={field.onChange}
                    type="text"
                    name="productTitle"
                    id="productTitle"
                    value={field.value}
                    ref={productTitle}
                  />
                  <ValidateTextInput state={state} name="productTitle" />
                </div>
              );
            }}
          />
        </div>

        <Controller
          control={control}
          name="subtitle"
          render={({ field, fieldState }) => {
            return (
              <div>
                <div className="mb-1 text-sm text-texts-basic-dim font-normal ">
                  <label className="text-neutral-500">
                    {t("create.productDesc")}
                  </label>
                </div>
                <textarea
                  className={cn(
                    "relative flex w-full  px-3 py-1 md:text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-basic-dim rounded-esm "
                  )}
                  type="text"
                  name="subtitle"
                  id="subtitle"
                  rows="7"
                  onChange={field.onChange}
                  value={field.value}
                  cols={7}
                  ref={subtitle}
                />
                <ValidateTextInput state={state} name="subtitle" />
              </div>
            );
          }}
        />
        <Controller
          control={control}
          name="category"
          render={({ field, fieldState }) => {
            return (
              <div>
                <div className="mb-1 text-sm text-texts-basic-dim font-normal ">
                  <label className="text-neutral-500">
                    {t("create.category")}
                  </label>
                </div>
                <input
                  className={cn(
                    "relative flex w-full h-10 px-3 py-1 md:text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-basic-dim rounded-esm "
                  )}
                  onChange={field.onChange}
                  value={field.value}
                  type="text"
                  name="category"
                  id="category"
                  ref={category}
                />
                <ValidateTextInput state={state} name="category" />
              </div>
            );
          }}
        />
        <Controller
          control={control}
          name="companie"
          render={({ field, fieldState }) => {
            return (
              <div>
                <div className="mb-1 text-sm text-texts-basic-dim font-normal ">
                  <label className="text-neutral-500">
                    {t("create.company")}
                  </label>
                </div>
                <input
                  className={cn(
                    "relative flex w-full h-10 px-3 py-1 md:text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-basic-dim rounded-esm "
                  )}
                  onChange={field.onChange}
                  value={field.value}
                  type="text"
                  name="companie"
                  id="companie"
                  ref={product}
                />
                <ValidateTextInput state={state} name="companie" />
              </div>
            );
          }}
        />
        <Controller
          control={control}
          name="urlLink"
          render={({ field, fieldState }) => {
            return (
              <div>
                <div className="mb-1 text-sm text-texts-basic-dim font-normal ">
                  <label className="text-neutral-500">{t("create.link")}</label>
                </div>
                <input
                  className={cn(
                    "relative flex w-full h-10 px-3 py-1 md:text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-basic-dim rounded-esm "
                  )}
                  onChange={field.onChange}
                  value={field.value}
                  type="text"
                  name="urlLink"
                  id="urlLink"
                  ref={urlLink}
                />
                <ValidateTextInput state={state} name="urlLink" />
              </div>
            );
          }}
        />
        <div className="flex flex-row justify-between">
          <div>
            <ButtonUploadImage id={imageId} set={(e) => setImageId(e)} />
          </div>
          <div>
            <button
              aria-label="btn"
              className="bg-neutral-50 flex items-center gap-2 outline-none disabled:cursor-not-allowed border  border-neutral-200 rounded p-2 text-neutral-500 font-semibold text-nowrap "
              name="submit"
              type="submit"
              value="button"
              onClick={() => setSubmitLoadingSubmit(true)}
            >
              {submitLoadingSubmit ? (
                <StaticSizeSpinner size="w-4 h-4 border-2 text-icons-critical-base me-2" />
              ) : (
                <PaperAirplaneIcon className="size-4 text-chateau-green-500" />
              )}
              {t("submit")}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};
