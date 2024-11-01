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

const dummy = [
  {
    idCategory: 1,
    title: "elektronika",
    imgSrc: placeholder,
    description: "Recenzie na elektronické zariadenia a gadgety.",
    created_at: "2024-10-27T11:08:35.000Z",
    updated_at: "2024-10-27T13:04:16.000Z",
  },
  {
    idCategory: 2,
    title: "moda",
    imgSrc: placeholder,
    description: "Recenzie na oblečenie, obuv a módne doplnky.",
    created_at: "2024-10-27T11:08:35.000Z",
    updated_at: "2024-10-27T13:05:32.000Z",
  },
  {
    idCategory: 3,
    title: "kozmetika",
    imgSrc: placeholder,
    description: "Recenzie na kozmetické produkty a starostlivosť o pleť.",
    created_at: "2024-10-27T11:08:35.000Z",
    updated_at: "2024-10-27T13:05:32.000Z",
  },
  {
    idCategory: 4,
    title: "potraviny",
    imgSrc: placeholder,
    description: "Recenzie na potraviny, nápoje a zdravé snacky.",
    created_at: "2024-10-27T11:08:35.000Z",
    updated_at: "2024-10-27T13:05:32.000Z",
  },
  {
    idCategory: 5,
    title: "domacnost",
    imgSrc: placeholder,
    description: "Recenzie na nábytok, spotrebiče a domácu výbavu.",
    created_at: "2024-10-27T11:08:35.000Z",
    updated_at: "2024-10-27T13:05:32.000Z",
  },
  {
    idCategory: 6,
    title: "zdravie",
    imgSrc: placeholder,
    description: "Recenzie na produkty súvisiace so zdravím a fitness.",
    created_at: "2024-10-27T11:08:35.000Z",
    updated_at: "2024-10-27T13:07:19.000Z",
  },
  {
    idCategory: 7,
    title: "hry",
    imgSrc: placeholder,
    description: "Recenzie na hry a hračky pre deti a dospelých.",
    created_at: "2024-10-27T11:08:35.000Z",
    updated_at: "2024-10-27T13:08:39.000Z",
  },
  {
    idCategory: 8,
    title: "cestovanie",
    imgSrc: placeholder,
    description: "Recenzie na cestovné služby, ubytovanie a zážitky.",
    created_at: "2024-10-27T11:08:35.000Z",
    updated_at: "2024-10-27T13:05:32.000Z",
  },
  {
    idCategory: 9,
    title: "technologie",
    imgSrc: placeholder,
    description: "Recenzie na softvér, aplikácie a technologické inovácia.",
    created_at: "2024-10-27T11:08:35.000Z",
    updated_at: "2024-10-27T13:05:32.000Z",
  },
  {
    idCategory: 10,
    title: "knihy",
    imgSrc: placeholder,
    description: "Recenzie na knihy, filmy a hudobné dielo.",
    created_at: "2024-10-27T11:08:35.000Z",
    updated_at: "2024-10-27T13:05:32.000Z",
  },
  {
    idCategory: 11,
    title: "sluzby",
    imgSrc: placeholder,
    description: null,
    created_at: "2024-10-28T05:38:38.000Z",
    updated_at: "2024-10-28T05:40:38.000Z",
  },
  {
    idCategory: 12,
    title: "cars",
    imgSrc: placeholder,
    description: null,
    created_at: "2024-10-28T05:40:32.000Z",
    updated_at: "2024-10-28T05:41:05.000Z",
  },
  {
    idCategory: 13,
    title: "hotels",
    imgSrc: placeholder,
    description: null,
    created_at: "2024-10-28T05:42:31.000Z",
    updated_at: "2024-10-28T05:43:11.000Z",
  },
  {
    idCategory: 14,
    title: "restaurants",
    imgSrc: placeholder,
    description: null,
    created_at: "2024-10-28T05:42:42.000Z",
    updated_at: "2024-10-28T05:43:12.000Z",
  },
  {
    idCategory: 15,
    title: "ine",
    imgSrc: placeholder,
    description: null,
    created_at: "2024-10-28T06:50:58.000Z",
    updated_at: "2024-10-30T07:31:37.000Z",
  },
];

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
                {t(`categories.list.${categories[activeCategory]?.title}`)}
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
                  src={categories[activeCategory]?.imgSrc}
                  alt={categories[activeCategory]?.title}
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
