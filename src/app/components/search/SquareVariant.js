"use client";
import { useI18n } from "@/locales/client";
import {
  ExclamationTriangleIcon,
  PhotoIcon,
  UserIcon
} from "@heroicons/react/24/outline";
import { ImageWrapper } from "../ImageWrapper";

export const SquareVariant = ({ post }) => {
  const t = useI18n();
  return (
    <div className=" rounded  bg-neutral-50 h-[180px] w-[180px] border  ">
      <div className="p-2 flex flex-col gap-2 h-full  ">
        {!!post.created && (
          <div className=" flex flex-row items-center relative gap-1">
            {!!post.imagesrc ? (
              <div className="min-w-[50px] min-h-[50px] border border-neutral-300">
                <ImageWrapper
                  src={post.imagesrc}
                  alt={post.subtitle}
                  h={0}
                  w={0}
                  className="absolute top-0 filter saturate-50  hover:saturate-0 transition delay-100 ease-out border border-neutral-300 "
                />
              </div>
            ) : (
              <div className="min-w-[50px] min-h-[50px] bg-neutral-200 flex items-center justify-center ">
                <PhotoIcon className="size-8 text-neutral-300" />
              </div>
            )}
            <div className=" w-full">
              <h3 className=" font-semibold text-sm text-center text-neutral-900 line-clamp-2 ">
                {post.title}
              </h3>
            </div>
          </div>
        )}
        <div className="flex flex-col  w-full justify-center gap-1 h-full ">
          <div className="flex flex-col gap-1 ">
            <p className=" text-xs  text-gray-600 line-clamp-5 sm:line-clamp-3">
              {post.subtitle === "notFound" || post.subtitle === "notFoundother"
                ? t(`search.${post.subtitle}`)
                : post.subtitle}
            </p>
          </div>
          <div className="hidden sm:flex flex-col items-center justify-end gap-1 h-full ">
            {!!post.created && (
              <div className=" flex ">
                <div className="relative flex items-center">
                  <UserIcon className="size-6 bg-neutral-100 text-neutral-400 p-1 rounded-full" />
                  <div className="text-sm leading-6">
                    <p className=" text-neutral-900">
                      {post.firstname} {post.lastname}
                    </p>
                    <p className="text-neutral-600">{post.userrole}</p>
                  </div>
                </div>
              </div>
            )}
            {!post.created && (
              <ExclamationTriangleIcon className="size-20  text-neutral-200 " />
            )}
            <div className="text-neutral-500 text-end text-xs">
              {!!post.created && new Date(post.created).toLocaleDateString()}{" "}
              {!!post.created && new Date(post.created).toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
