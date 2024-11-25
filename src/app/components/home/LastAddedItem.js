"use client";
import { cn } from "@/lib/utils";
import { PhotoIcon, UserIcon } from "@heroicons/react/24/outline";
import { motion } from "framer-motion";
import { ImageWrapper } from "../ImageWrapper";
import { useRouter } from "next/navigation";

export const LastAddedItem = ({ post, index, alowedDivider }) => {
  const router = useRouter();


  console.log(post);
  

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      key={index}
      className={cn("relative  ", {
        "xl:pe-2 xxl:pe-5 xl:border-r-2 xl:border-neutral-400": alowedDivider,
      })}
    >
      <div
        className=" flex flex-col gap-1 lg:gap-4 cursor-pointer hover:bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neutral-200 via-neutral-100 to-neutral-100 hover:inset-10 "
        onClick={() => router.push(`/product/${post.id}`)}
      >
        <div className="flex flex-row gap-1 lg:gap-4">
          <div className="relative  min-w-[140px] min-h-[140px] w-[140px] h-[140px] lg:shrink-0 border border-neutral-300 rounded overflow-hidden ">
            {!!post.imagesrc ? (
              <ImageWrapper
                src={post.imagesrc}
                alt={post.subtitle}
                h={140}
                w={140}
                className="absolute top-0 filter saturate-50  hover:saturate-0 transition delay-100 ease-out  "
              />
            ) : (
              <div className="w-[140px] h-[140px] bg-neutral-200 flex items-center justify-center">
                <PhotoIcon className="size-8 text-neutral-300" />
              </div>
            )}
          </div>
          <div className="rounded border border-neutral-300  w-[140px] h-[140px] bg-neutral-200">
            <div className="w-[140px] h-[140px] flex flex-col items-center justify-between  p-2">
              <div className="group relative max-w-xl">
                <h3 className=" text-sm font-semibold  text-neutral-500 ">
                  {post.title}
                </h3>
              </div>
              <div className="flex items-center gap-x-4 text-xs ">
                <div className="text-neutral-500">
                  {new Date(post.created_at).toLocaleDateString()}{" "}
                  {new Date(post.created_at).toLocaleTimeString()}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-row gap-1 lg:gap-4 ">
          <div className=" rounded border border-neutral-300 flex justify-center bg-neutral-100  w-[140px] h-[140px] bg-">
            <div className="relative flex flex-col justify-center items-center w-[140px] h-[140px]">
              <UserIcon className="size-8 bg-neutral-200 text-neutral-400 p-2 rounded-full" />

              <div className="text-sm  text-center">
                <div className="font-semibold text-neutral-500">
                  {post.firstname} {post.lastname}
                </div>
                <div className="text-neutral-400">{post.userrole}</div>
              </div>
            </div>
          </div>
          <div className="rounded border border-neutral-300  w-[140px] h-[140px] bg-neutral-100 p-2">
            <div className=" text-xs  text-balance  w-full text-neutral-400  flex justify-center ">
              <div className="line-clamp-5">{post.subtitle}</div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
