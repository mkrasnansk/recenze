import React from "react";
import { motion } from "framer-motion";
export const NotFoundSearch = ({ searchString }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, delay: 300, ease: "easeInOut" }}
      key={'awdaw'}
      className=""
    >
      <div className="flex justify-center gap-2">
        <div className=" rounded border border-neutral-300   h-[90px] w-[90px] lg:h-[140px] lg:w-[140px] bg-neutral-200">
          <div className="min-h-[90px] min-w-[90px] lg:min-h-[140px] lg:min-w-[140px]">
            <div className="flex flex-col items-center pt-2 text-neutral-300 uppercase text-xl">
              not
            </div>
          </div>
        </div>
        <div className=" rounded border border-neutral-300   h-[90px] w-[90px] lg:h-[140px] lg:w-[140px] bg-neutral-200">
          <div className="min-h-[90px] min-w-[90px] h-full lg:min-h-[140px] lg:min-w-[140px]">
            <div className="flex flex-col h-full justify-end items-center pb-2 text-neutral-300 uppercase text-xl">
              found
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
