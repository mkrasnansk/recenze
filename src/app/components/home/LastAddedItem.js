import { PhotoIcon, UserIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

export const LastAddedItem = ({ post, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      key={index}
      className="relative bg-zinc-50 p-6 rounded-3xl  flex flex-col gap-8 lg:flex-row lg:w-[450px]"
    >
      <div className="relative w-[200px] lg:shrink-0 rounded-3xl overflow-hidden ">
        {!!post.imagesrc ? (
          <Image
            src={post.imagesrc}
            alt={post.subtitle}
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: "auto", height: "200px" }}
            className="absolute top-0 filter saturate-50  hover:saturate-0 transition delay-100 ease-out  "
          />
        ) : (
          <div className="w-[200px] h-[200px] bg-zinc-200 flex items-center justify-center ">
            <PhotoIcon className="size-8 text-zinc-300" />
          </div>
        )}

        <div className="absolute inset-0 rounded-xl ring-1 ring-inset ring-gray-900/10" />
      </div>
      <div>
        <div className="flex items-center gap-x-4 text-xs">
          <div className="text-gray-500">
            {new Date(post.created).toLocaleDateString()}{" "}
            {new Date(post.created).toLocaleTimeString()}
          </div>
        </div>
        <div className="group relative max-w-xl">
          <h3 className="mt-3 text-lg font-semibold leading-6 text-gray-900 group-hover:text-gray-600">
            <a href={"#"}>
              <span className="absolute inset-0" />
              {post.title}
            </a>
          </h3>
          <p className="mt-5 text-sm leading-6 text-gray-600">
            {post.subtitle}
          </p>
        </div>
        <div className="mt-6 flex border-t border-gray-900/5 pt-6">
          <div className="relative flex items-center gap-x-4">
            <UserIcon className="size-14 bg-zinc-100 text-zinc-400 p-2 rounded-full" />

            <div className="text-sm leading-6">
              <p className="font-semibold text-gray-900">
                <a href={"#"}>
                  <span className="absolute inset-0" />
                  {post.firstname} {post.lastname}
                </a>
              </p>
              <p className="text-gray-600">{post.userrole}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
