import { type ImgHTMLAttributes, useSyncExternalStore } from "react";

import { THEME_MEDIA_QUERY } from "#/lib/theme";

type ResolvedTheme = "light" | "dark" | null;

type ThemedImageProps = Omit<
	ImgHTMLAttributes<HTMLImageElement>,
	"alt" | "src"
> & {
	src: string;
	darkSrc?: string;
	alt: string;
	pictureClassName?: string;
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

export function ThemedImage({
	src,
	darkSrc,
	alt,
	pictureClassName,
	...imageProps
}: ThemedImageProps) {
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
		<picture className={pictureClassName}>
			<source srcSet={darkSrc ?? src} media={darkMedia} />
			<img {...imageProps} src={src} alt={alt} />
		</picture>
	);
}
