"use client";
import { handleSetActiveCategory } from "@/store/features/category/categorySlice";
import Image from "next/image";
import React from "react";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { ImageWrapper } from "../ImageWrapper";
import { ThreeSquares } from "../ThreeSquares";
import { useI18n } from "@/locales/client";

const EmptyCategoryItem = () => {
  return (
    <div className="hidden xxl:block rounded border border-neutral-300   min-h-[90px] min-w-[90px] lg:min-h-[140px] lg:min-w-[140px] bg-neutral-200">
      <div className="min-h-[90px] min-w-[90px] lg:min-h-[140px] lg:min-w-[140px]"></div>
    </div>
  );
};

export const CategoriesListChoise = ({ categories }) => {
  const t = useI18n();
  const dispatch = useDispatch();
  const handleSetCategory = (id) => {
    console.log(id);

    dispatch(handleSetActiveCategory(id));
  };
  return (
    <div className=" flex flex-wrap 2xl:w-8/12 justify-center gap-2">
      <EmptyCategoryItem />
      <EmptyCategoryItem />
      {categories.map((item, idx) => {
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            key={idx}
            className=" bg-neutral-50 min-h-[90px] min-w-[90px] lg:min-h-[140px]  lg:min-w-[140px] h-[140px] w-[140px]  cursor-pointer filter saturate-50 hover:saturate-200  text-neutral-50 hover:text-chateau-green-300  transition delay-100 ease-out"
            onClick={() => handleSetCategory(item.id)}
          >
            <div className="relative w-full h-full flex justify-center items-center overflow-hidden rounded">
              <ImageWrapper
                h={140}
                w={140}
                src={item.imgsrc}
                alt={item.title}
              />

              <div className="  absolute text-sm  lg:text-xl  lg:font-semibold text-center  drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]  ">
                {t(`categories.list.${item.title}`)}
              </div>
              <ThreeSquares
                vertical
                left
                size="xs"
                className="border-neutral-600"
              />
            </div>
          </motion.div>
        );
      })}
      <EmptyCategoryItem />
      <EmptyCategoryItem />
    </div>
  );
};
