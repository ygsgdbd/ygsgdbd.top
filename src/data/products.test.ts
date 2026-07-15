import { describe, expect, it } from "vitest";

import { allProducts, featuredProducts } from "./products";

describe("product catalog", () => {
	it("keeps product slugs unique", () => {
		const slugs = allProducts.map((product) => product.slug);

		expect(new Set(slugs).size).toBe(slugs.length);
	});

	it("provides complete detail data for featured products", () => {
		expect(featuredProducts).toHaveLength(3);

		for (const product of featuredProducts) {
			expect(product.repositoryUrl).toMatch(
				/^https:\/\/github\.com\/ygsgdbd\//,
			);
			expect(product.downloadUrl).toMatch(/^https:\/\//);
			expect(product.screenshotUrl).toMatch(/^https:\/\//);
			expect(product.features.length).toBeGreaterThanOrEqual(3);
		}
	});

	it("uses GitHub latest release links for every downloadable product", () => {
		const downloadableProducts = allProducts.filter(
			(product) => product.downloadUrl,
		);

		expect(downloadableProducts).toHaveLength(4);

		for (const product of downloadableProducts) {
			expect(product.releaseUrl).toBe(
				`${product.repositoryUrl}/releases/latest`,
			);
			expect(product.downloadUrl).toContain("/releases/latest/download/");
		}
	});

	it("keeps V2Bar copy aligned with the public v0.1.1 release", () => {
		const v2bar = featuredProducts.find((product) => product.slug === "v2bar");

		expect(v2bar?.platform).toBe("macOS 13+ · Apple Silicon / Intel");
		expect(v2bar?.summary).not.toContain("通知");
		expect(v2bar?.features.join(" ")).not.toContain("聚合");
		expect(v2bar?.screenshotUrl).toContain("/v0.1.1/");
	});
});
