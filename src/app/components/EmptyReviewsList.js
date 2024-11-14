"use client";

import React from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
export const EmptyReviewsList = () => {
  return (
    <div class=" flex flex-col mt-4 md:px-16 md:py-10 text-center ">
      <div className="flex justify-center">
        <ExclamationTriangleIcon className="size-8 text-amber-900" />
      </div>
      <h2 class="font-semibold text-amber-950">No results found</h2>
      <div class="flex flex-col justify-center items-center text-sm/3 text-amber-900 ">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.4, ease: "easeInOut" }}
          key={"first"}
          className="bg-neutral-50 border border-amber-300 p-2 rounded-md"
        >
          We can’t find anything with that term
        </motion.div>{" "}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, delay: 0.8, ease: "easeInOut" }}
          key={"second"}
          className="bg-neutral-50 border border-amber-300 p-2 rounded-md"
        >
          at the moment, try searching
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, delay: 1.2, ease: "easeInOut" }}
          key={"third"}
          className="bg-neutral-50 border border-amber-300 p-2 rounded-md"
        >
          something else.
        </motion.div>
      </div>
    </div>
  );
};
