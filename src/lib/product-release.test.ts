import { describe, expect, it, vi } from "vitest";

import type { ProductReleaseCache } from "./product-release";
import { loadProductRelease } from "./product-release";

function createCache(cachedResponse?: Response) {
	return {
		match: vi.fn().mockResolvedValue(cachedResponse),
		put: vi.fn().mockResolvedValue(undefined),
	} satisfies ProductReleaseCache;
}

describe("loadProductRelease", () => {
	it("loads and caches a valid latest GitHub release for one hour", async () => {
		const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(
			new Response(
				JSON.stringify({
					tag_name: "v1.0.0",
					published_at: "2026-07-22T08:00:00Z",
					html_url: "https://github.com/ygsgdbd/TypeSwitch/releases/tag/v1.0.0",
				}),
				{ status: 200 },
			),
		);
		const cache = createCache();

		await expect(
			loadProductRelease("typeswitch", { fetch: fetchMock, cache }),
		).resolves.toEqual({
			version: "v1.0.0",
			publishedAt: "2026-07-22T08:00:00Z",
			url: "https://github.com/ygsgdbd/TypeSwitch/releases/tag/v1.0.0",
		});
		expect(fetchMock).toHaveBeenCalledWith(
			"https://api.github.com/repos/ygsgdbd/TypeSwitch/releases/latest",
			expect.objectContaining({ headers: expect.any(Object) }),
		);
		const cachedResponse = cache.put.mock.calls[0]?.[1];
		expect(cachedResponse?.headers.get("Cache-Control")).toBe(
			"public, max-age=3600",
		);
	});

	it("falls back for five minutes on a non-2xx response", async () => {
		const cache = createCache();

		await expect(
			loadProductRelease("listenbar", {
				fetch: vi
					.fn<typeof fetch>()
					.mockResolvedValue(new Response(null, { status: 503 })),
				cache,
			}),
		).resolves.toEqual({
			version: "v0.4.0",
			publishedAt: "2026-07-16",
			url: "https://github.com/ygsgdbd/ListenBar/releases/tag/v0.4.0",
		});
		const cachedResponse = cache.put.mock.calls[0]?.[1];
		expect(cachedResponse?.headers.get("Cache-Control")).toBe(
			"public, max-age=300",
		);
	});

	it("falls back when GitHub fetch throws", async () => {
		const fetchMock = vi
			.fn<typeof fetch>()
			.mockRejectedValue(new Error("network unavailable"));

		await expect(
			loadProductRelease("v2bar", { fetch: fetchMock, cache: null }),
		).resolves.toMatchObject({ version: "v0.1.1", publishedAt: "2024-12-29" });
	});

	it("falls back when GitHub returns an invalid release payload", async () => {
		const fetchMock = vi
			.fn<typeof fetch>()
			.mockResolvedValue(
				new Response(JSON.stringify({ tag_name: "v1.0.0" }), { status: 200 }),
			);

		await expect(
			loadProductRelease("typeswitch", { fetch: fetchMock, cache: null }),
		).resolves.toMatchObject({ version: "v0.9.0", publishedAt: "2026-07-21" });
	});

	it("returns a valid cached release without fetching GitHub", async () => {
		const cachedRelease = {
			version: "v0.9.0",
			publishedAt: "2026-07-21T10:00:00Z",
			url: "https://github.com/ygsgdbd/TypeSwitch/releases/tag/v0.9.0",
		};
		const cache = createCache(
			new Response(JSON.stringify(cachedRelease), { status: 200 }),
		);
		const fetchMock = vi.fn<typeof fetch>();

		await expect(
			loadProductRelease("typeswitch", { fetch: fetchMock, cache }),
		).resolves.toEqual(cachedRelease);
		expect(fetchMock).not.toHaveBeenCalled();
		expect(cache.put).not.toHaveBeenCalled();
	});

	it("rejects unknown product slugs before reading cache or fetching", async () => {
		const cache = createCache();
		const fetchMock = vi.fn<typeof fetch>();

		await expect(
			loadProductRelease("unknown", { fetch: fetchMock, cache }),
		).rejects.toThrow("未知产品");
		expect(cache.match).not.toHaveBeenCalled();
		expect(fetchMock).not.toHaveBeenCalled();
	});
});
