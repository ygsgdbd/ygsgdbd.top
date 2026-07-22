import { createServerFn } from "@tanstack/react-start";

import { getFeaturedProduct } from "#/data/products";

export type ProductRelease = {
	version: string;
	publishedAt: string;
	url: string;
};

export type ProductSlug = "typeswitch" | "listenbar" | "v2bar";

export type ProductReleaseCache = {
	match(key: RequestInfo | URL): Promise<Response | undefined>;
	put(key: RequestInfo | URL, response: Response): Promise<void>;
};

type LoadProductReleaseOptions = {
	fetch?: typeof fetch;
	cache?: ProductReleaseCache | null;
};

const SUCCESS_CACHE_SECONDS = 60 * 60;
const FALLBACK_CACHE_SECONDS = 5 * 60;

const repositories: Record<ProductSlug, string> = {
	typeswitch: "TypeSwitch",
	listenbar: "ListenBar",
	v2bar: "V2Bar",
};

export function isProductSlug(value: unknown): value is ProductSlug {
	return value === "typeswitch" || value === "listenbar" || value === "v2bar";
}

export function parseGitHubRelease(payload: unknown): ProductRelease | null {
	if (!payload || typeof payload !== "object") {
		return null;
	}

	const { tag_name, published_at, html_url } = payload as Record<
		string,
		unknown
	>;

	if (
		typeof tag_name !== "string" ||
		!tag_name.trim() ||
		typeof published_at !== "string" ||
		!published_at.trim() ||
		Number.isNaN(Date.parse(published_at)) ||
		typeof html_url !== "string" ||
		!html_url.startsWith("https://github.com/")
	) {
		return null;
	}

	return {
		version: tag_name,
		publishedAt: published_at,
		url: html_url,
	};
}

export async function fetchLatestProductRelease(
	slug: ProductSlug,
	fetchImpl: typeof fetch = fetch,
): Promise<ProductRelease | null> {
	try {
		const response = await fetchImpl(getGitHubReleaseUrl(slug), {
			headers: {
				Accept: "application/vnd.github+json",
				"User-Agent": "ygsgdbd.top",
				"X-GitHub-Api-Version": "2022-11-28",
			},
		});

		if (!response.ok) {
			return null;
		}

		return parseGitHubRelease(await response.json());
	} catch {
		return null;
	}
}

export async function loadProductRelease(
	slug: unknown,
	options: LoadProductReleaseOptions = {},
): Promise<ProductRelease> {
	if (!isProductSlug(slug)) {
		throw new Error("未知产品");
	}

	const product = getFeaturedProduct(slug);

	if (!product) {
		throw new Error(`产品数据缺失: ${slug}`);
	}

	const cache = options.cache === undefined ? getDefaultCache() : options.cache;
	const cacheKey = getGitHubReleaseUrl(slug);
	const cachedRelease = await readCachedRelease(cache, cacheKey);

	if (cachedRelease) {
		return cachedRelease;
	}

	const latestRelease = await fetchLatestProductRelease(
		slug,
		options.fetch ?? fetch,
	);
	const release =
		latestRelease ??
		({
			version: product.fallbackRelease.version,
			publishedAt: product.fallbackRelease.publishedAt,
			url: `${product.repositoryUrl}/releases/tag/${product.fallbackRelease.version}`,
		} satisfies ProductRelease);
	const maxAge = latestRelease ? SUCCESS_CACHE_SECONDS : FALLBACK_CACHE_SECONDS;

	await writeCachedRelease(cache, cacheKey, release, maxAge);

	return release;
}

export const getProductRelease = createServerFn({ method: "GET" })
	.validator((slug: unknown) => {
		if (!isProductSlug(slug)) {
			throw new Error("未知产品");
		}

		return slug;
	})
	.handler(({ data }) => loadProductRelease(data));

function getGitHubReleaseUrl(slug: ProductSlug) {
	return `https://api.github.com/repos/ygsgdbd/${repositories[slug]}/releases/latest`;
}

function getDefaultCache(): ProductReleaseCache | null {
	try {
		return (
			(
				globalThis as typeof globalThis & {
					caches?: CacheStorage & { default?: ProductReleaseCache };
				}
			).caches?.default ?? null
		);
	} catch {
		return null;
	}
}

async function readCachedRelease(
	cache: ProductReleaseCache | null,
	cacheKey: string,
): Promise<ProductRelease | null> {
	if (!cache) {
		return null;
	}

	try {
		const response = await cache.match(cacheKey);

		if (!response) {
			return null;
		}

		return parseCachedRelease(await response.json());
	} catch {
		return null;
	}
}

async function writeCachedRelease(
	cache: ProductReleaseCache | null,
	cacheKey: string,
	release: ProductRelease,
	maxAge: number,
) {
	if (!cache) {
		return;
	}

	try {
		await cache.put(
			cacheKey,
			new Response(JSON.stringify(release), {
				headers: {
					"Cache-Control": `public, max-age=${maxAge}`,
					"Content-Type": "application/json",
				},
			}),
		);
	} catch {
		// Cloudflare Cache API 不可用时，直接返回本次请求结果。
	}
}

function parseCachedRelease(payload: unknown): ProductRelease | null {
	if (!payload || typeof payload !== "object") {
		return null;
	}

	const { version, publishedAt, url } = payload as Record<string, unknown>;

	if (
		typeof version !== "string" ||
		!version.trim() ||
		typeof publishedAt !== "string" ||
		Number.isNaN(Date.parse(publishedAt)) ||
		typeof url !== "string" ||
		!url.startsWith("https://github.com/")
	) {
		return null;
	}

	return { version, publishedAt, url };
}
