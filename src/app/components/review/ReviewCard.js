import { motion, useSpring, useMotionValueEvent } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState, useCallback, useLayoutEffect } from "react";
import { TextTruncate } from "../TextTruncate";
import { CheckIcon } from "@heroicons/react/24/outline";
import { useDispatch } from "react-redux";
import { toggleVisibleEventSpiner } from "@/store/features/eventSpiner/spinerSlice";

export const ReviewCard = ({ id, name, title, img, children, bounds, scrollX, date, desc, ...props }) => {
	const router = useRouter();
	const dispatch = useDispatch();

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

	const handleChangePage = (href) => {
		dispatch(toggleVisibleEventSpiner(true));
		router.push(href);
	};

	return (
		<motion.div
			ref={ref}
			style={{ opacity }}
			{...props}
			className="cursor-pointer relative flex aspect-[9/16] w-72 shrink-0 snap-start scroll-ml-[var(--scroll-padding)] flex-col justify-end overflow-hidden rounded-3xl sm:aspect-[3/4] sm:w-96"
			onClick={() => handleChangePage(`/product/${id}`)}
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
				className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black from-[calc(7/16*100%)] ring-1 ring-inset ring-secondary-950/10 sm:from-25%"
			/>
			<figure className="relative p-10">
				<blockquote>
					<div className="relative text-xl/7 text-white">
						<span aria-hidden="true" className="absolute -top-4 text-brand-600 border border-brand-600">
							<CheckIcon className="size-2 fill-brand-500 " />
						</span>
						<TextTruncate size="lg" className="text-wrap line-clamp-4">
							{desc}
						</TextTruncate>
					</div>
				</blockquote>
				<figcaption className="mt-6 border-t border-white/20 pt-6">
					<p className="text-sm/6 font-medium text-white">{name}</p>
					<div className="text-sm/6 font-medium">
						<span className="bg-gradient-to-r from-brand-300 from-[28%] via-brand-500 via-[70%] to-brand-300 bg-clip-text text-transparent">
							{title}
						</span>
					</div>
				</figcaption>
			</figure>
		</motion.div>
	);
};
