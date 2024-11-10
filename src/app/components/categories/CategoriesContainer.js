"use client";
import {
  handleSetActiveCategory,
  handleSetCategories,
} from "@/store/features/category/categorySlice";
import Image from "next/image";
import React, { Suspense, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CategoriesListChoise } from "./CategoriesListChoise";
import { AnimatePresence, motion } from "framer-motion";
import { getCategories } from "@/actions/db/getCategories";
import { ImageWrapper } from "../ImageWrapper";
import placeholder from "/assets/image/image.png";
import { ArrowUturnLeftIcon } from "@heroicons/react/24/outline";
import { ThreeSquares } from "../ThreeSquares";
import { useI18n } from "@/locales/client";

const getCategoriesCall = async () => {
  try {
    const category = await getCategories();
    return category;
  } catch (error) {
    return [];
  }
};

export const CategoriesContainer = () => {
  const t = useI18n();
  const dispatch = useDispatch();
  const activeCategory = useSelector((state) => state.category.active);
  const categories = useSelector((state) => state.category.categories);

  useEffect(() => {
    getCategoriesCall().then((res) => {
      dispatch(handleSetCategories(res));
    });
  }, []);

  if (!categories?.length) {
    return;
  }

  return (
    <div>
      <AnimatePresence initial={false} mode={"sync"}>
        <div className=" flex flex-row gap-4 items-center justify-center ">
          {activeCategory !== null && activeCategory >= 0 ? (
            <div
              className=" relative flex justify-center items-center min-h-[473px] xxs:min-h-[375px] xs:min-h-[286px] md:min-h-[200px] lg:min-h-[400px] xl:min-h-[280px]  "
              onClick={() => dispatch(handleSetActiveCategory(null))}
            >
              <p className="z-40  absolute text-center text-4xl sm:text-5xl  cursor-pointer   lg:text-6xl  font-semibold drop-shadow-[0_1.2px_1.2px_rgba(0,0,0,0.8)]  text-chateau-green-500  ">
                {t(`categories.list.${categories[activeCategory-1]?.title}`)}
              </p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
                key={5454}
                className="bg-neutral-50 hover:saturate-0   w-[200px] h-[200px] lg:w-[250px] lg:h-[250px] rounded overflow-hidden relative cursor-pointer  flex justify-center items-center text-neutral-50  transition delay-100 ease-out"
              >
                <ImageWrapper
                  layout="responsive"
                  sizes="(max-width: 768px) 100vw,
                     (max-width: 1200px) 50vw,
                     33vw"
                  h={250}
                  w={250}
                  src={categories[activeCategory - 1]?.imgsrc}
                  alt={categories[activeCategory - 1]?.title}
                />
                <ThreeSquares
                  horizontal
                  left
                  size="xs"
                  className="border-neutral-400 text-neutral-400"
                />
                <ArrowUturnLeftIcon className="top-1 right-1 size-7 absolute text-neutral-50 " />
              </motion.div>
            </div>
          ) : (
            <CategoriesListChoise categories={categories} />
          )}
        </div>
      </AnimatePresence>
    </div>
  );
};
