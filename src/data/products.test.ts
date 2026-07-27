import { describe, expect, it } from "vitest";

import { featuredProducts } from "./products";

const expectedAssets = {
	typeswitch: {
		iconUrl:
			"https://raw.githubusercontent.com/ygsgdbd/TypeSwitch/main/Design/AppIcon/Previews/typeswitch-icon-default.png",
		iconDarkUrl:
			"https://raw.githubusercontent.com/ygsgdbd/TypeSwitch/main/Design/AppIcon/Previews/typeswitch-icon-dark.png",
		screenshotUrl:
			"https://raw.githubusercontent.com/ygsgdbd/TypeSwitch/main/Documentation/Screenshots/zh-Hans-light.png",
		screenshotDarkUrl:
			"https://raw.githubusercontent.com/ygsgdbd/TypeSwitch/main/Documentation/Screenshots/zh-Hans-dark.png",
		screenshotWidth: 733,
		screenshotHeight: 520,
	},
	listenbar: {
		iconUrl:
			"https://raw.githubusercontent.com/ygsgdbd/ListenBar/main/Design/AppIcon/Previews/listenbar-icon-default.png",
		iconDarkUrl:
			"https://raw.githubusercontent.com/ygsgdbd/ListenBar/main/Design/AppIcon/Previews/listenbar-icon-dark.png",
		screenshotUrl:
			"https://raw.githubusercontent.com/ygsgdbd/ListenBar/main/Documentation/Screenshots/zh-Hans-light.png",
		screenshotDarkUrl:
			"https://raw.githubusercontent.com/ygsgdbd/ListenBar/main/Documentation/Screenshots/zh-Hans-dark.png",
		screenshotWidth: 2018,
		screenshotHeight: 942,
	},
	v2bar: {
		iconUrl:
			"https://raw.githubusercontent.com/ygsgdbd/V2Bar/main/Design/AppIcon/Previews/v2bar-icon-default.png",
		iconDarkUrl:
			"https://raw.githubusercontent.com/ygsgdbd/V2Bar/main/Design/AppIcon/Previews/v2bar-icon-dark.png",
		screenshotUrl:
			"https://raw.githubusercontent.com/ygsgdbd/V2Bar/main/Screenshots/preview-light.png",
		screenshotDarkUrl:
			"https://raw.githubusercontent.com/ygsgdbd/V2Bar/main/Screenshots/preview-dark.png",
		screenshotWidth: 616,
		screenshotHeight: 570,
	},
} as const;

const expectedReleaseData = {
	typeswitch: {
		homebrewCask: "typeswitch",
		fallbackRelease: { version: "v0.9.0", publishedAt: "2026-07-21" },
	},
	listenbar: {
		homebrewCask: "listenbar",
		fallbackRelease: { version: "v0.5.0", publishedAt: "2026-07-25" },
	},
	v2bar: {
		homebrewCask: "v2bar",
		fallbackRelease: { version: "v0.2.0", publishedAt: "2026-07-27" },
	},
} as const;

describe("product catalog", () => {
	it("only lists the three maintained products", () => {
		expect(featuredProducts.map((product) => product.slug)).toEqual([
			"typeswitch",
			"listenbar",
			"v2bar",
		]);
	});

	it("provides complete detail data for featured products", () => {
		for (const product of featuredProducts) {
			const assets =
				expectedAssets[product.slug as keyof typeof expectedAssets];

			expect(product.detailHeadline?.trim()).toBeTruthy();
			expect(product.repositoryUrl).toMatch(
				/^https:\/\/github\.com\/ygsgdbd\//,
			);
			expect(product.downloadUrl).toMatch(/^https:\/\//);
			expect(product.iconUrl).toBe(assets.iconUrl);
			expect(product.iconDarkUrl).toBe(assets.iconDarkUrl);
			expect(product.screenshotUrl).toBe(assets.screenshotUrl);
			expect(product.screenshotDarkUrl).toBe(assets.screenshotDarkUrl);
			expect(product.screenshotWidth).toBe(assets.screenshotWidth);
			expect(product.screenshotHeight).toBe(assets.screenshotHeight);
			expect(product.features.length).toBeGreaterThanOrEqual(3);
		}
	});

	it("uses GitHub latest release links for every downloadable product", () => {
		const downloadableProducts = featuredProducts.filter(
			(product) => product.downloadUrl,
		);

		expect(downloadableProducts).toHaveLength(3);

		for (const product of downloadableProducts) {
			expect(product.releaseUrl).toBe(
				`${product.repositoryUrl}/releases/latest`,
			);
			expect(product.downloadUrl).toContain("/releases/latest/download/");
		}
	});

	it("provides Homebrew casks and fallback release metadata", () => {
		for (const product of featuredProducts) {
			const expected =
				expectedReleaseData[product.slug as keyof typeof expectedReleaseData];

			expect(product.homebrewCask).toBe(expected.homebrewCask);
			expect(product.fallbackRelease).toEqual(expected.fallbackRelease);
		}
	});

	it("describes the current V2Bar release without versioning its screenshot", () => {
		const v2bar = featuredProducts.find((product) => product.slug === "v2bar");

		expect(v2bar?.platform).toBe("macOS 14+ · Apple Silicon / Intel");
		expect(v2bar?.summary).toContain("通知");
		expect(v2bar?.features.join(" ")).toContain("聚合");
		expect(v2bar?.downloadUrl).toBe(
			"https://github.com/ygsgdbd/V2Bar/releases/latest/download/V2Bar-macOS-universal.zip",
		);
		expect(v2bar?.screenshotAlt).toBe("V2Bar 界面截图");
		expect(v2bar?.note).toBe(
			"截图跟随 main 分支开发状态，可能领先于公开 Release。",
		);
	});
});
