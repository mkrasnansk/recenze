import { cn } from "@/lib/utils";

export function Heading({ className, as: Element = "h2", dark = false, ...props }) {
	return (
		<Element
			{...props}
			data-dark={dark ? "true" : undefined}
			className={cn(
				"text-pretty text-4xl font-medium tracking-tighter text-primary-500  sm:text-6xl",
				className
			)}
		/>
	);
}

export function Subheading({ className, as: Element = "h2", dark = false, ...props }) {
	return (
		<Element
			{...props}
			data-dark={dark ? "true" : undefined}
			className={cn(
				"font-mono text-xs/5 font-semibold uppercase tracking-widest text-brand-500 ",
				className
			)}
		/>
	);
}

export function Lead({ className, ...props }) {
	return <p className={cn("text-2xl font-medium text-primary-500", className)} {...props} />;
}
