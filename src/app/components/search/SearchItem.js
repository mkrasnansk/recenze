import { PhotoIcon, UserIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import { ImageWrapper } from "../ImageWrapper";
import { SquareVariant } from "./SquareVariant";
import { RectangleVariant } from "./RectangleVariant";

export const SearchItem = ({ post, index, variant }) => {
  const delayNum = index * 0.2;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, delay: delayNum, ease: "easeInOut" }}
      key={index}
      className=""
    >
      {variant === "square" ? (
        <SquareVariant post={post} />
      ) : (
        <RectangleVariant post={post} />
      )}
    </motion.div>
  );
};
