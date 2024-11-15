"use client";
import { cn } from "@/lib/utils";
import { useI18n } from "@/locales/client";
import React, { useCallback, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { ButtonUploadImage } from "../../ButtonUploadImage";
import { StaticSizeSpinner } from "../../SpinnerDefault";
import { PaperAirplaneIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { zodResolver } from "@hookform/resolvers/zod";
import { useFormState } from "react-dom";
import { Controller, useForm } from "react-hook-form";
import { validationAddReview } from "../assets/validations";
import { addingActions } from "@/actions/adding/addingActions";
import { ValidateTextInput } from "../../ValidateTextInput";
import FormExample from "./FormExample";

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
      <FormExample />
      <div className="text-lg text-red-400">{t(errorsCall())}</div>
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
