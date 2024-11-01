"use client";
import React from "react";
import { ImageWrapper } from "../ImageWrapper";
import {
  ExclamationTriangleIcon,
  PhotoIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import { useI18n } from "@/locales/client";

export const RectangleVariant = ({ post }) => {
  const t = useI18n();
  return (
    <div className=" rounded  bg-neutral-50  w-full border ">
      <div className="p-2 flex flex-row gap-4">
        {!!post.created && (
          <div className="relative w-[50px] min-w-[50px]  h-[50px]  ">
            {!!post.imagesrc ? (
              <ImageWrapper
                src={post.imagesrc}
                alt={post.subtitle}
                h={0}
                w={0}
                className="absolute top-0 filter saturate-50  hover:saturate-0 transition delay-100 ease-out  "
              />
            ) : (
              <div className="w-[50px] h-[50px] bg-neutral-200 flex items-center justify-center ">
                <PhotoIcon className="size-8 text-neutral-300" />
              </div>
            )}

            <div className="absolute inset-0 rounded overflow-hidden border  border-neutral-900/10" />
          </div>
        )}
        <div className="flex flex-row  w-full justify-between gap-1">
          <div className="flex flex-col gap-1 ">
            {!!post.created && (
              <div>
                <h3 className=" font-semibold leading-6 text-neutral-900 group-hover:text-neutral-600">
                  <a href={"#"}>
                    <span className="absolute " />
                    {post.title}
                  </a>
                </h3>
              </div>
            )}
            <div className=" ">
              <p className=" text-sm leading-6 text-gray-600">
                {post.subtitle === "notFound" ||
                post.subtitle === "notFoundother"
                  ? t(`search.${post.subtitle}`)
                  : post.subtitle}
              </p>
            </div>
          </div>
          <div className="flex flex-col  gap-1">
            {!!post.created && (
              <div className=" flex ">
                <div className="relative flex items-center gap-x-4">
                  <UserIcon className="size-7 bg-neutral-100 text-neutral-400 p-1 rounded-full" />
                  <div className="text-sm leading-6">
                    <p className="font-semibold text-neutral-900">
                      <a href={"#"}>
                        <span className="absolute inset-0" />
                        {post.firstname} {post.lastname}
                      </a>
                    </p>
                    <p className="text-neutral-600">{post.userrole}</p>
                  </div>
                </div>
              </div>
            )}
            {!post.created && (
              <ExclamationTriangleIcon className="size-6  text-neutral-400 " />
            )}
            {!!post.created && (
              <div className="text-neutral-500 text-end text-xs">
                {new Date(post.created).toLocaleDateString()}{" "}
                {new Date(post.created).toLocaleTimeString()}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
