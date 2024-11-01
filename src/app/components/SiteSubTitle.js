"use client";
import { useI18n } from "@/locales/client";
import React from "react";
import { AnimatePresence, delay, motion } from "framer-motion";
import { ThreeSquares } from "./ThreeSquares";

const variant1 = {
  anim: {
    color: ["#d4d4d8", "#52525b", "#d4d4d8"],
  },
  trans: {
    duration: 10,
    ease: "easeInOut",
    times: [0.2, 0.5, 1.5],
    repeat: Infinity,
    repeatDelay: 20,
  },
};
const variant2 = {
  anim: {
    color: ["#d4d4d8", "#52525b", "#d4d4d8"],
  },
  trans: {
    duration: 10,
    ease: "easeInOut",
    times: [0.2, 0.5, 1.5],
    repeat: Infinity,
    repeatDelay: 20,
    delay: 10,
  },
};
const variant3 = {
  anim: {
    color: ["#d4d4d8", "#52525b", "#d4d4d8"],
  },
  trans: {
    duration: 10,
    ease: "easeInOut",
    times: [0.2, 0.5, 1.5],
    repeat: Infinity,
    repeatDelay: 20,
    delay: 20,
  },
};

export const SiteSubTitle = () => {
  const t = useI18n();
  return (
    // <p className="mt-4 text-3xl lg:text-4xl font-semibold  text-neutral-400     ">
    //   {/* {t("home.topSubTitle")} */}

    // </p>
    <div className="relative py-8 px-4 text-xl lg:text-2xl font-semibold  w-full h-full items-center  text-neutral-300 flex flex-wrap gap-1   justify-center ">
      <ThreeSquares vertical right size='xs' className='border-neutral-500 text-neutral-500' />
      {/* <AnimatePresence initial={false} mode={"sync"}> */}
      <motion.div
        //1
        animate={variant1.anim}
        transition={variant1.trans}
      >
        {t("home.subtitle.kazdy")}
      </motion.div>{" "}
      <motion.div>{t("home.subtitle.znas")}</motion.div>{" "}
      <motion.div
        //1
        animate={variant1.anim}
        transition={variant1.trans}
      >
        {t("home.subtitle.moze")}
      </motion.div>{" "}
      <motion.div>{t("home.subtitle.prispiet")}</motion.div>{" "}
      <motion.div>{t("home.subtitle.klepsiemu")}</motion.div>{" "}
      <motion.div
        //2
        animate={variant2.anim}
        transition={variant2.trans}
      >
        {t("home.subtitle.ajMaly")}
      </motion.div>{" "}
      <motion.div>{t("home.subtitle.ma")}</motion.div>{" "}
      <motion.div>{t("home.subtitle.valkuSilu")}</motion.div>
      <motion.div>{t("home.subtitle.dostLudi")}</motion.div>{" "}
      <motion.div>{t("home.subtitle.zapojteSa")}</motion.div>{" "}
      <motion.div
        //2
        animate={variant2.anim}
        transition={variant2.trans}
      >
        {t("home.subtitle.pomozeOkoliu")}
      </motion.div>{" "}
      <motion.div
        //3
        animate={variant3.anim}
        transition={variant3.trans}
      >
        {t("home.subtitle.spolocneMozeme")}
      </motion.div>{" "}
      <motion.div
        //1
        animate={variant1.anim}
        transition={variant1.trans}
      >
        {t("home.subtitle.dosiahnut")}
      </motion.div>{" "}
      <motion.div>{t("home.subtitle.a")}</motion.div>{" "}
      <motion.div
        //3
        animate={variant3.anim}
        transition={variant3.trans}
      >
        {t("home.subtitle.vytvoritKrajsie")}
      </motion.div>{" "}
      <motion.div>{t("home.subtitle.a")}</motion.div>{" "}
      <motion.div>{t("home.subtitle.prijemnejsie")}</motion.div>{" "}
      <motion.div
        //3
        animate={variant3.anim}
        transition={variant3.trans}
      >
        {t("home.subtitle.miestoPre")}
      </motion.div>
      {/* </AnimatePresence> */}
    </div>
  );
};
