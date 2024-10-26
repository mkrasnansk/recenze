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
    <>
      {categories.map((item, idx) => {
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            key={item.id}
            className="bg-zinc-50 h-[250px] w-[250px] rounded-md relative cursor-pointer overflow-hidden flex justify-center items-center text-zinc-50 hover:text-chateau-green-300  transition delay-100 ease-out"
            onClick={() => handleSetCategory(item.idCategory)}
          >
            <Image
              src={item.imgSrc}
              alt={item.title}
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: "auto", height: "250px" }}
              className="absolute top-0 filter saturate-50  hover:saturate-0 transition delay-100 ease-out  "
            />
            <div className="  absolute  text-4xl  font-semibold  drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]  ">
              {item.title}
            </div>
          </motion.div>
        );
      })}
    </>
  );
};
