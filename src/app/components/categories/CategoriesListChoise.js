import { handleSetActiveCategory } from "@/store/features/category/categorySlice";
import Image from "next/image";
import React from "react";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";
import { ImageWrapper } from "../ImageWrapper";
import { ThreeSquares } from "../ThreeSquares";

const EmptyCategoryItem = () => {
  return (
    <div className="hidden xxl:block rounded border border-neutral-300   min-h-[90px] min-w-[90px] lg:min-h-[140px] lg:min-w-[140px] bg-neutral-200">
      <div className="min-h-[90px] min-w-[90px] lg:min-h-[140px] lg:min-w-[140px]"></div>
    </div>
  );
};

export const CategoriesListChoise = ({ categories }) => {
  const dispatch = useDispatch();
  const handleSetCategory = (id) => {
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
            className=" bg-neutral-50 min-h-[90px] min-w-[90px] lg:min-h-[140px]  lg:min-w-[140px] h-[140px] w-[140px]  cursor-pointer   text-neutral-50 hover:text-chateau-green-300  transition delay-100 ease-out"
            onClick={() => handleSetCategory(item.idCategory)}
          >
            <div className="relative w-full h-full flex justify-center items-center overflow-hidden rounded">
              <ImageWrapper
                h={140}
                w={140}
                src={item.imgSrc}
                alt={item.title}
              />

              <div className="  absolute text-sm  lg:text-xl  lg:font-semibold  drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]  ">
                {item.title}
              </div>
              <ThreeSquares
                vertical
                left
                size="xs"
                className="border-chateau-green-300 text-chateau-green-400"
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
