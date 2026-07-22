import { type ImgHTMLAttributes, useSyncExternalStore } from "react";

import { THEME_MEDIA_QUERY } from "#/lib/theme";

type ResolvedTheme = "light" | "dark" | null;

type ProductScreenshotProps = Omit<
	ImgHTMLAttributes<HTMLImageElement>,
	"alt" | "src"
> & {
	src: string;
	darkSrc?: string;
	alt: string;
};

function getResolvedTheme(): ResolvedTheme {
	const theme = document.documentElement.dataset.resolvedTheme;
	return theme === "light" || theme === "dark" ? theme : null;
}

function getServerResolvedTheme(): ResolvedTheme {
	return null;
}

function subscribeToResolvedTheme(onStoreChange: () => void) {
	const observer = new MutationObserver(onStoreChange);

	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["data-resolved-theme"],
	});

	return () => observer.disconnect();
}

export function ProductScreenshot({
	src,
	darkSrc,
	alt,
	...imageProps
}: ProductScreenshotProps) {
	const resolvedTheme = useSyncExternalStore(
		subscribeToResolvedTheme,
		getResolvedTheme,
		getServerResolvedTheme,
	);
	const darkMedia =
		resolvedTheme === "dark"
			? "all"
			: resolvedTheme === "light"
				? "not all"
				: THEME_MEDIA_QUERY;

	return (
		<picture className="product-screenshot">
			<source srcSet={darkSrc ?? src} media={darkMedia} />
			<img {...imageProps} src={src} alt={alt} />
		</picture>
	);
}
