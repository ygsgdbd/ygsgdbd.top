import { describe, expect, it } from "vitest";

import { createSeo } from "./seo";

function getOpenGraphImage(image: string) {
	return createSeo({ description: "测试描述", image }).meta.find(
		(meta) => "property" in meta && meta.property === "og:image",
	)?.content;
}

describe("createSeo", () => {
	it("converts a relative image path to an absolute URL", () => {
		expect(getOpenGraphImage("/products/typeswitch/screenshot.png")).toBe(
			"https://ygsgdbd.top/products/typeswitch/screenshot.png",
		);
	});

	it("preserves an absolute GitHub raw image URL", () => {
		const image =
			"https://raw.githubusercontent.com/ygsgdbd/TypeSwitch/main/Documentation/Screenshots/zh-Hans-light.png";

		expect(getOpenGraphImage(image)).toBe(image);
	});
});
