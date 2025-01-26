import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
export const SpinnerDefault = () => {
	return (
		<div className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2 z-50">
			<div
				className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary-800 border-e-transparent align-[-0.125em] text-primary-800 motion-reduce:animate-[spin_1.5s_linear_infinite]"
				role="status"
			></div>
		</div>
	);
};
export const StaticSizeSpinner = ({ size = "size-8 border-4 ", className }) => {
	return (
		<motion.div
			initial={{ opacity: 0 }}
			animate={{ opacity: 1 }}
			exit={{ opacity: 0 }}
			transition={{ duration: 0.4, ease: "easeInOut" }}
			key={"sizespiner"}
			className={cn(
				`inline-block animate-spin rounded-full  border-solid border-primary-600  border-e-transparent align-[-0.125em] text-brand-400 motion-reduce:animate-[spin_1.5s_linear_infinite]  ${size}`,
				className
			)}
			role="status"
		></motion.div>
	);
};
