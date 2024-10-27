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
      className="relative bg-zinc-100 p-6 rounded  flex flex-col gap-8 lg:flex-row lg:w-[400px] h-auto"
    >
      <div className="relative w-[180px] h-[180px] lg:shrink-0 rounded overflow-hidden ">
        {!!post.imagesrc ? (
          <Image
            src={post.imagesrc}
            alt={post.subtitle}
            width={0}
            height={0}
            sizes="100vw"
            style={{ width: "auto", height: "180px" }}
            className="absolute top-0 filter saturate-50  hover:saturate-0 transition delay-100 ease-out  "
          />
        ) : (
          <div className="w-[180px] h-[180px] bg-zinc-200 flex items-center justify-center ">
            <PhotoIcon className="size-8 text-zinc-300" />
          </div>
        )}

        <div className="absolute inset-0 rounded ring-1 ring-inset ring-zinc-900/10" />
      </div>
      <div className=" flex flex-col justify-between gap-2">
        <div className=" flex flex-col  gap-1">
          <div className="flex items-center gap-x-4 text-xs">
            <div className="text-zinc-400">
              {new Date(post.created).toLocaleDateString()}{" "}
              {new Date(post.created).toLocaleTimeString()}
            </div>
          </div>
          <div className="group relative max-w-xl">
            <h3 className=" text-lg font-semibold leading-6 text-zinc-600 group-hover:text-zinc-800">
              <a href={"#"}>
                <span className="absolute inset-0" />
                {post.title}
              </a>
            </h3>
            <p className=" text-sm leading-6 text-zinc-600">{post.subtitle}</p>
          </div>
        </div>
        <div className=" flex justify-center border-t pt-4 border-zinc-900/5 ">
          <div className="relative flex flex-col justify-center items-center">
            <UserIcon className="size-8 bg-zinc-200 text-zinc-400 p-2 rounded-full" />

            <div className="text-sm leading-6">
              <p className="font-semibold text-zinc-600">
                <a href={"#"}>
                  <span className="absolute inset-0" />
                  {post.firstname} {post.lastname}
                </a>
              </p>
              <p className="text-zinc-400">{post.userrole}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
