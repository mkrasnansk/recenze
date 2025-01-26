import { cn } from "@/lib/utils";
import { clsx } from "clsx";

export function Gradient({ className, ...props }) {
	return (
		<div
			{...props}
			className={cn(
				"px-4 bg-[linear-gradient(115deg,var(--tw-gradient-stops))] from-primary-50 from-[28%] via-primary-500 via-[70%] to-primary-800 sm:bg-[linear-gradient(145deg,var(--tw-gradient-stops))]",
				className
			)}
		/>
	);
}
export function GradientNav({ className, ...props }) {
	return (
		<div
			{...props}
			className={clsx(
				className,
				" px-6 bg-[linear-gradient(115deg,var(--tw-gradient-stops))] from-primary-50 from-[28%] via-primary-500 via-[70%] to-primary-800 sm:bg-[linear-gradient(145deg,var(--tw-gradient-stops))]"
			)}
		/>
	);
}

export function GradientBackground() {
	return (
		<div className="hidden xl:block relative   mx-auto max-w-7xl">
			<div
				className={clsx(
					"absolute -right-60 -top-44 h-60 w-[36rem] transform-gpu md:right-0",
					"bg-[linear-gradient(115deg,var(--tw-gradient-stops))] from-primary-50 from-[28%] via-primary-500 via-[70%] to-primary-800 sm:bg-[linear-gradient(145deg,var(--tw-gradient-stops))]",
					"rotate-[-10deg] rounded-full blur-3xl"
				)}
			/>
		</div>
	);
}

export function GradientBackgroundCategory() {
	return (
		<div className="hidden xl:block relative mx-auto max-w-7xl ">
			<div
				className={clsx(
					"absolute -right-60 -top-44 h-60 w-[36rem] transform-gpu md:right-0",
					"bg-[linear-gradient(115deg,var(--tw-gradient-stops))] from-primary-50 from-[28%] via-primary-500 via-[70%] to-primary-800 sm:bg-[linear-gradient(145deg,var(--tw-gradient-stops))]",
					"rotate-[-10deg] rounded-full blur-3xl"
				)}
			/>
		</div>
	);
}
