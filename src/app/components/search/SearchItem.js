import { PhotoIcon, UserIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

export const SearchItem = ({ post, index }) => {
  const delayNum = index * 0.2;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, delay: delayNum, ease: "easeInOut" }}
      key={index}
      className="relative bg-zinc-50  w-full md:w-5/12 xl:w-3/12 rounded border "
    >
      <div className="p-2 flex flex-row gap-4">
        <div className="relative w-[50px] min-w-[50px]  h-[50px] overflow-hidden  ">
          {!!post.imagesrc ? (
            <Image
              src={post.imagesrc}
              alt={post.subtitle}
              width={0}
              height={0}
              sizes="100vw"
              priorit={false}
              style={{ width: "50px", height: "50px" }}
              className="absolute top-0 filter saturate-50  hover:saturate-0 transition delay-100 ease-out  "
            />
          ) : (
            <div className="w-[50px] h-[50px] bg-zinc-200 flex items-center justify-center ">
              <PhotoIcon className="size-8 text-zinc-300" />
            </div>
          )}

          <div className="absolute inset-0 rounded overflow-hidden border  border-zinc-900/10" />
        </div>
        <div className="flex flex-row  w-full justify-between gap-1">
          <div className="flex flex-col gap-1 ">
            <div>
              <h3 className=" font-semibold leading-6 text-zinc-900 group-hover:text-zinc-600">
                <a href={"#"}>
                  <span className="absolute " />
                  {post.title}
                </a>
              </h3>
            </div>
            <div className=" ">
              <p className=" text-sm leading-6 text-gray-600">
                {post.subtitle}
              </p>
            </div>
          </div>
          <div className="flex flex-col  gap-1">
            <div className=" flex ">
              <div className="relative flex items-center gap-x-4">
                <UserIcon className="size-7 bg-zinc-100 text-zinc-400 p-1 rounded-full" />
                <div className="text-sm leading-6">
                  <p className="font-semibold text-zinc-900">
                    <a href={"#"}>
                      <span className="absolute inset-0" />
                      {post.firstname} {post.lastname}
                    </a>
                  </p>
                  <p className="text-zinc-600">{post.userrole}</p>
                </div>
              </div>
            </div>
            <div className="text-zinc-500 text-end text-xs">
              {new Date(post.created).toLocaleDateString()}{" "}
              {new Date(post.created).toLocaleTimeString()}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
