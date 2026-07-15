import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { otherProducts } from "../data/products";
import { ProjectRow } from "./project-row";

describe("GitHub Stars badge", () => {
	it("renders a separate Shields badge link without nesting anchors", () => {
		const product = otherProducts.find((item) => item.slug === "jms-url");

		if (!product) {
			throw new Error("JMS URL test product is missing");
		}

		const { container } = render(<ProjectRow product={product} compact />);
		const badge = screen.getByAltText("JMS URL GitHub Stars");
		const badgeLink = badge.closest("a");

		expect(badge.getAttribute("src")).toBe(
			"https://img.shields.io/github/stars/ygsgdbd/jms-url?style=flat&label=Stars&logo=github&color=252525&labelColor=f1f1ef",
		);
		expect(badgeLink?.getAttribute("href")).toBe(
			"https://github.com/ygsgdbd/jms-url",
		);
		expect(badgeLink?.getAttribute("target")).toBe("_blank");
		expect(badgeLink?.getAttribute("rel")).toBe("noreferrer");
		expect(container.querySelector("a a")).toBeNull();

		fireEvent.error(badge);
		expect(badgeLink?.hasAttribute("hidden")).toBe(true);
	});
});
