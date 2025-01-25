import { cn } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useState } from "react";
export const ImageWrapper = ({ src, alt, w = 150, h = 150, className }) => {
	const [srcState, setSrcState] = useState(!src ? "/image/image.png" : src);

	useEffect(() => {
		setSrcState(src);
	}, [src]);

	return (
		<Image
			loading="lazy"
			alt={srcState}
			width={w}
			height={h}
			// style={{ width: "auto", height: "auto", objectFit:'cover' }}
			onError={() => setSrcState("/image/image.png")}
			src={srcState}
			className={cn(
				"  top-0   aspect-[9/16] sm:aspect-[3/4]   object-cover",
				!!h ? `h-[${h}px]` : "",
				!!w ? `h-[${w}px]` : "",
				className
			)}
		/>
	);
};
