import { handleSetActiveCategory } from "@/store/features/category/categorySlice";
import Image from "next/image";
import React from "react";
import { useDispatch } from "react-redux";
import { motion } from "framer-motion";

export const CategoriesListChoise = ({ categories }) => {
  const dispatch = useDispatch();
  const handleSetCategory = (id) => {
    dispatch(handleSetActiveCategory(id));
  };
  return (
    <div className=" flex flex-wrap 2xl:w-8/12 justify-center gap-2">
      {categories.map((item, idx) => {
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            key={idx}
            className="bg-zinc-50 min-h-[150px] min-w-[150px] lg:min-h-[250px] lg:min-w-[250px] rounded-md relative cursor-pointer overflow-hidden flex justify-center items-center text-zinc-50 hover:text-chateau-green-300  transition delay-100 ease-out"
            onClick={() => handleSetCategory(item.idCategory)}
          >
            <Image
              src={item.imgSrc}
              alt={item.title}
              width={250}
              height={250}
              objectFit="contain"
              style={{ objectFit: "cover", width: "auto", height: "250px" }}
              className="absolute top-0  brightness-[0.5] contrast-[1] hover:brightness-[1] hover:saturate-0 transition delay-100 ease-out  "
            />
            <div className="  absolute  lg:text-4xl  font-semibold  drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]  ">
              {item.title}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
