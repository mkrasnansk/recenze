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

export const ModalAdding = () => {
  const t = useI18n();
  const createState = useSelector((state) => state.createRecenze);

  const [imageId, setImageId] = useState(null);
  const [submitLoadingSubmit, setSubmitLoadingSubmit] = useState(false);

  const title = useRef(createState.addingField);
  const subtitle = useRef();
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
      title: createState.addingField,
      subtitle: "",
      product: "",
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
  console.log(createState.addingField, "titletitletitle");

  return (
    <form action={onSubmit} control={control}>
      <div className="text-lg text-red-400">{t(errorsCall())}</div>
      <div className="p-5 flex flex-col gap-4">
        <div>
          <h3 className="text-xl font-bold text-zinc-600 mb-3">
            {t("create.addPlaceholder")}
          </h3>
        </div>

        <div>
          <Controller
            control={control}
            name="title"
            render={({ field, fieldState }) => {
              return (
                <div>
                  <div className="mb-1 text-sm text-texts-basic-dim font-normal ">
                    <label className="text-zinc-500">
                      Konkretny nadpis recenzie
                    </label>
                  </div>
                  <input
                    className={cn(
                      "relative flex w-full h-10 px-3 py-1 md:text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-basic-dim rounded-esm "
                    )}
                    type="text"
                    name="title"
                    id="title"
                    value={field.value}
                    ref={title}
                    placeholder={"Strucny nadpis recenzie"}
                  />
                  <ValidateTextInput state={state} name="title" />
                </div>
              );
            }}
          />
        </div>
        <div>
          <div className="mb-1 text-sm text-texts-basic-dim font-normal ">
            <label className="text-zinc-500">Opis</label>
          </div>
          <textarea
            className={cn(
              "relative flex w-full  px-3 py-1 md:text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-basic-dim rounded-esm "
            )}
            type="text"
            name="subtitle"
            id="subtitle"
            rows="7"
            cols={7}
            ref={subtitle}
            placeholder={"Opis udalosti, ktore sa ti pacili / nepacili"}
          />
        </div>
        <div>
          <div className="mb-1 text-sm text-texts-basic-dim font-normal ">
            <label className="text-zinc-500">Produkt / Sluzba</label>
          </div>
          <input
            className={cn(
              "relative flex w-full h-10 px-3 py-1 md:text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-basic-dim rounded-esm "
            )}
            type="text"
            name="product"
            id="product"
            ref={product}
            placeholder={"Vypln nazov firmy alebo sluzby"}
          />
          <ValidateTextInput state={state} name="product" />
        </div>
        <div>
          <div className="mb-1 text-sm text-texts-basic-dim font-normal ">
            <label className="text-zinc-500">Vloz link</label>
          </div>
          <input
            className={cn(
              "relative flex w-full h-10 px-3 py-1 md:text-sm transition-all duration-300 border border-borders-basic-subdued bg-backgrounds-primary focus-visible:outline-none focus-visible:border-borders-basic-subdued focus-visible:ring-0 file:border-0 file:bg-backgrounds-primary file:text-sm placeholder:text-texts-basic-dim rounded-esm "
            )}
            type="text"
            name="urlLink"
            id="urlLink"
            ref={urlLink}
            placeholder={"Vloz link kde sa sluzba / produkt nachadza"}
          />
          <ValidateTextInput state={state} name="urlLink" />
        </div>
        <div className="flex flex-row justify-between">
          <div>
            <ButtonUploadImage id={imageId} set={(e) => setImageId(e)} />
          </div>
          <div>
            <button
              aria-label="btn"
              className="bg-zinc-50 flex items-center gap-2 outline-none disabled:cursor-not-allowed border  border-zinc-200 rounded p-2 text-zinc-500 font-semibold text-nowrap "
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
