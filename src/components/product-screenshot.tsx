import type { ImgHTMLAttributes } from "react";

import { ThemedImage } from "./themed-image";

type ProductScreenshotProps = Omit<
	ImgHTMLAttributes<HTMLImageElement>,
	"alt" | "src"
> & {
	src: string;
	darkSrc?: string;
	alt: string;
};

export function ProductScreenshot({
	src,
	darkSrc,
	alt,
	...imageProps
}: ProductScreenshotProps) {
	return (
		<ThemedImage
			{...imageProps}
			src={src}
			darkSrc={darkSrc}
			alt={alt}
			pictureClassName="product-screenshot"
		/>
	);
}
