"use client";

import { ArrowLongRightIcon } from "@heroicons/react/20/solid";
import { clsx } from "clsx";

import {
  handleOpenNotification,
  handleTemplateNotification,
} from "@/store/features/notification/notificationSlice";
import { Button } from "@headlessui/react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import Image from "next/image";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import useMeasure from "react-use-measure";
import { EmptyReviewsList } from "./EmptyReviewsList";
import { NotificationSoon } from "./NotificationSoon";
import { Heading, Subheading } from "./Text";
import { Container } from "./layout/Container";

function TestimonialCard({
  name,
  title,
  img,
  children,
  bounds,
  scrollX,
  date,
  desc,
  ...props
}) {
  let ref = useRef(null);
  const [srcState, setSrcState] = useState(!img ? "/image/image.png" : img);

  let computeOpacity = useCallback(() => {
    let element = ref.current;
    if (!element || bounds.width === 0) return 1;

    let rect = element.getBoundingClientRect();

    if (rect.left < bounds.left) {
      let diff = bounds.left - rect.left;
      let percent = diff / rect.width;
      return Math.max(0.5, 1 - percent);
    } else if (rect.right > bounds.right) {
      let diff = rect.right - bounds.right;
      let percent = diff / rect.width;
      return Math.max(0.5, 1 - percent);
    } else {
      return 1;
    }
  }, [ref, bounds.width, bounds.left, bounds.right]);

  let opacity = useSpring(computeOpacity(), {
    stiffness: 154,
    damping: 23,
  });

  useLayoutEffect(() => {
    opacity.set(computeOpacity());
  }, [computeOpacity, opacity]);

  useMotionValueEvent(scrollX, "change", () => {
    opacity.set(computeOpacity());
  });

  return (
    <motion.div
      ref={ref}
      style={{ opacity }}
      {...props}
      className="relative flex aspect-[9/16] w-72 shrink-0 snap-start scroll-ml-[var(--scroll-padding)] flex-col justify-end overflow-hidden rounded-3xl sm:aspect-[3/4] sm:w-96"
    >
      <Image
        loading="lazy"
        alt={srcState}
        width={384}
        height={400}
        // style={{ width: "auto", height: "auto", objectFit:'cover' }}
        onError={() => setSrcState("/image/image.png")}
        src={srcState}
        className="absolute  top-0   aspect-[9/16] sm:aspect-[3/4] h-[400px]  object-cover"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black from-[calc(7/16*100%)] ring-1 ring-inset ring-gray-950/10 sm:from-25%"
      />
      <figure className="relative p-10">
        <blockquote>
          <p className="relative text-xl/7 text-white">
            <span aria-hidden="true" className="absolute -translate-x-full">
              “
            </span>
            {desc}
            <span aria-hidden="true" className="absolute">
              ”
            </span>
          </p>
        </blockquote>
        <figcaption className="mt-6 border-t border-white/20 pt-6">
          <p className="text-sm/6 font-medium text-white">{name}</p>
          <p className="text-sm/6 font-medium">
            <span className="bg-gradient-to-r from-[#fff1be] from-[28%] via-[#fdc065] via-[70%] to-[#d64b0b] bg-clip-text text-transparent">
              {title}
            </span>
          </p>
        </figcaption>
      </figure>
    </motion.div>
  );
}

const CallToAction = () => {
  const dispatch = useDispatch();

  const handleSoonNotification = () => {
    dispatch(handleTemplateNotification(() => <NotificationSoon />));
    dispatch(handleOpenNotification(true));
  };

  return (
    <div>
      <p className="max-w-sm text-sm/6 text-gray-600">
        Ak chces pridat produkt musis sa k nam pridat.
      </p>
      <div className="mt-2">
        <Button
          onClick={handleSoonNotification}
          type="button"
          className="inline-flex items-center gap-2 text-sm/6 font-medium text-pink-600"
        >
          Join us
          <ArrowLongRightIcon className="size-5" />
        </Button>
        {/* <Link
          href="#"
          className="inline-flex items-center gap-2 text-sm/6 font-medium text-pink-600"
        >
          Join us
          <ArrowLongRightIcon className="size-5" />
        </Link> */}
      </div>
    </div>
  );
};

export const SearchingSection = () => {
  let scrollRef = useRef(null);
  let { scrollX } = useScroll({ container: scrollRef });
  let [setReferenceWindowRef, bounds] = useMeasure();
  let [activeIndex, setActiveIndex] = useState(0);

  const reviews = useSelector((state) => state.createRecenze.searchDataReviews);
  const titles = useSelector((state) => state.searching.searchingSectionTitles);

  useMotionValueEvent(scrollX, "change", (x) => {
    setActiveIndex(Math.floor(x / scrollRef.current.children[0].clientWidth));
  });

  function scrollTo(index) {
    let gap = 32;
    let width = scrollRef.current.children[0].offsetWidth;
    scrollRef.current.scrollTo({ left: (width + gap) * index });
  }

  console.log(reviews);

  return (
    <div className="overflow-hidden py-8 md:py-32">
      <Container>
        <div ref={setReferenceWindowRef}>
          <Subheading>{titles.tag}</Subheading>
          <Heading as="h3" className="mt-2">
            {titles.title}
          </Heading>
        </div>
      </Container>

      {!reviews.length && <EmptyReviewsList />}

      <div
        ref={scrollRef}
        className={clsx([
          "mt-4 md:mt-16 flex gap-8 px-[var(--scroll-padding)]",
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          "snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth",
          "[--scroll-padding:max(theme(spacing.6),calc((100vw-theme(maxWidth.2xl))/2))] lg:[--scroll-padding:max(theme(spacing.8),calc((100vw-theme(maxWidth.7xl))/2))]",
        ])}
      >
        <AnimatePresence initial={false} mode={"sync"}>
          {reviews.map(
            (
              { title, firstname, lastname, subtitle, imagesrc, created_at },
              testimonialIndex
            ) => (
              <TestimonialCard
                key={`${created_at}${title}${testimonialIndex}`}
                name={`${firstname} ${lastname}`}
                title={title}
                img={imagesrc}
                bounds={bounds}
                scrollX={scrollX}
                date={created_at}
                onClick={() =>
                  scrollTo(`${created_at}${title}${testimonialIndex}`)
                }
                desc={subtitle}
              />
            )
          )}
        </AnimatePresence>
        <div className="w-[42rem] shrink-0 sm:w-[54rem]" />
      </div>
      <Container className="mt-8 md:mt-16">
        <div className="flex justify-between">
          <CallToAction />
          <div className="hidden sm:flex sm:gap-2">
            {reviews.map(({ title, created_at }, testimonialIndex) => (
              <Button
                type="button"
                key={`${title}${created_at}${testimonialIndex}`}
                onClick={() =>
                  scrollTo(`${title}${created_at}${testimonialIndex}`)
                }
                data-active={
                  activeIndex === testimonialIndex ? true : undefined
                }
                aria-label={`Scroll to testimonial from ${title}`}
                className={clsx(
                  "size-2.5 rounded-full border border-transparent bg-gray-300 transition",
                  "data-[active]:bg-gray-400 data-[hover]:bg-gray-400",
                  "forced-colors:data-[active]:bg-[Highlight] forced-colors:data-[focus]:outline-offset-4"
                )}
              />
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
};
