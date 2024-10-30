"use client";
import React, { useEffect, useRef, useState } from "react";
import { ButtonIcon } from "./ButtonIcon";
import { TrashIcon } from "@heroicons/react/24/outline";
import { TextTruncate } from "./TextTruncate";
import { getBase64String } from "@/lib/utils";
import { useI18n } from "@/locales/client";

export const ButtonUploadImage = ({ base64, set }) => {
  const t = useI18n();
  const fileRef = useRef(null);
  const [stateBase64, setStateBase64] = useState("");
  const [image, setImage] = useState(null);
  const [imageProps, setImageProps] = useState(null);
  const [unloadImage, setUnloadImage] = useState(false);
  const [imageBase, setImageBase] = useState(base64);

  const handleAddFromFile = async (e) => {
    setUnloadImage(false);
    setImageProps(e.target.files[0]);
    setImage(URL.createObjectURL(e.target.files[0]));
    const base = await getBase64String(e.target.files[0]);
    setStateBase64(base);
  };

  const handleClearImage = async (e) => {
    setImage(null);
    setImageProps(null);
    fileRef.current.value = null;
    setStateBase64("");
    setImageBase(null);
    setUnloadImage(true);
    !!set && set(null);
  };

  useEffect(() => {
    setImageBase(base64);
  }, [base64]);

  return (
    <div>
      <input
        type="file"
        ref={fileRef}
        onChange={handleAddFromFile}
        name="image"
        id="image"
        className="hidden"
        accept="image/*"
      />
      <input type="hidden" value={stateBase64} name="base64" />
      <input
        type="hidden"
        value={unloadImage ? "unload" : ""}
        name="unloadImage"
      />
      {!!image || !!imageBase ? (
        <div className="flex flex-col gap-2 max-w-[160px]">
          <div className="h-[160px] w-[160px] relative ">
            {!image ? (
              <img
                alt="imageId"
                src={imageBase}
                className="object-contain object-center w-full h-[160px]"
              />
            ) : (
              <img
                alt="imageIdi"
                src={image}
                className="object-contain object-center w-full h-[160px]"
              />
            )}
            {!imageProps?.name && (
              <div className="absolute p-2 rounded-full bg-neutral-50 opacity-80 transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 ">
                <TrashIcon
                  className="size-5 cursor-pointer text-icons-basic-intense z-40 "
                  onClick={handleClearImage}
                />
              </div>
            )}
          </div>
          {imageProps?.name && (
            <div className="flex flex-row gap-2 items-center justify-between ">
              <TextTruncate
                size="sm"
                className="text-texts-basic-dim text-sm underline"
              >
                {imageProps?.name}
              </TextTruncate>
              <div>
                <TrashIcon
                  className="size-5 cursor-pointer text-icons-basic-intense"
                  onClick={handleClearImage}
                />
              </div>
            </div>
          )}
        </div>
      ) : (
        <div>
          <ButtonIcon
            type="button"
            icon="CameraIcon"
            className="p-2 font-semibold border rounded border-neutral-200 text-neutral-500 text-nowrap  bg-neutral-50 px-4"
            press={() => fileRef.current.click()}
          >
            <div className="text-nowrap">{t("uploadImg")}</div>
          </ButtonIcon>
        </div>
      )}
    </div>
  );
};
