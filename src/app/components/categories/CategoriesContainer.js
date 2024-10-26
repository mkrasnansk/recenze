"use client";
import { handleSetActiveCategory } from "@/store/features/category/categorySlice";
import Image from "next/image";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { CategoriesListChoise } from "./CategoriesListChoise";
import { AnimatePresence, motion } from "framer-motion";

const dummyCategories = [
  {
    id: 1,
    idCategory: 1,
    title: "Products",
    imgSrc:
      "https://img.freepik.com/free-photo/modern-stationary-collection-arrangement_23-2149309649.jpg",
  },
  {
    id: 2,
    idCategory: 2,
    title: "Cars",
    imgSrc:
      "https://www.sgcarmart.com/_next/image?url=https%3A%2F%2Fmedia.i-sgcm.com%2Farticle%2FarticleImages%2Fgallery%2F35145%2F35145_1.jpg&w=1920&q=75",
  },
  {
    id: 3,
    idCategory: 3,
    title: "Hotels",
    imgSrc:
      "https://www.cvent.com/sites/default/files/styles/focus_scale_and_crop_800x450/public/image/2021-08/gold%20sign%20on%20exterior%20of%20hotel.jpg?h=140710cd&itok=VirV0yDB",
  },
  {
    id: 4,
    idCategory: 4,
    title: "Services",
    imgSrc: "https://cdn.cobone.com/deals/uae/181694/1.webp?v=17",
  },
  {
    id: 5,
    idCategory: 5,
    title: "Restaurants",
    imgSrc:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1d/30/54/b2/bidri-ambience.jpg?w=600&h=-1&s=1",
  },
];

export const CategoriesContainer = () => {
  const dispatch = useDispatch();
  const activeCategory = useSelector((state) => state.category.active);
  return (
    <AnimatePresence initial={false} mode={"sync"}>
      <div className="mt-10 flex flex-row gap-4 items-center justify-center">
        {!!activeCategory ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            key={5454}
            onClick={() => dispatch(handleSetActiveCategory(null))}
            className="bg-zinc-50 h-[250px] w-[250px] rounded-md relative cursor-pointer overflow-hidden flex justify-center items-center text-zinc-50 hover:text-chateau-green-300  transition delay-100 ease-out"
          >
            <Image
              src={dummyCategories[activeCategory - 1].imgSrc}
              alt={dummyCategories[activeCategory - 1].title}
              width={0}
              height={0}
              sizes="100vw"
              style={{ width: "auto", height: "250px" }}
              className="absolute top-0 filter saturate-50  hover:saturate-0 transition delay-100 ease-out  "
            />
            <div className="  absolute  text-4xl  font-semibold  drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]  ">
              {dummyCategories[activeCategory - 1].title}
            </div>
          </motion.div>
        ) : (
          <CategoriesListChoise categories={dummyCategories} />
        )}
      </div>
    </AnimatePresence>
  );
};
