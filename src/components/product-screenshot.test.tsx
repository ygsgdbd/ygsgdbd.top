// @vitest-environment jsdom

import { cleanup, render, waitFor } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { THEME_MEDIA_QUERY } from "#/lib/theme";

import { ProductScreenshot } from "./product-screenshot";

afterEach(() => {
	cleanup();
	document.documentElement.removeAttribute("data-resolved-theme");
});

describe("ProductScreenshot", () => {
	it("renders one picture source and image with a no-JS dark-mode fallback", () => {
		const markup = renderToStaticMarkup(
			<ProductScreenshot
				src="/light.png"
				darkSrc="/dark.png"
				alt="产品界面截图"
				className="product-image"
				width={731}
				height={520}
				loading="lazy"
				decoding="async"
			/>,
		);
		const container = document.createElement("div");
		container.innerHTML = markup;

		expect(
			container.querySelectorAll("picture.product-screenshot"),
		).toHaveLength(1);
		expect(container.querySelectorAll("source")).toHaveLength(1);
		expect(container.querySelectorAll("img")).toHaveLength(1);
		expect(container.querySelector("source")?.getAttribute("srcset")).toBe(
			"/dark.png",
		);
		expect(container.querySelector("source")?.getAttribute("media")).toBe(
			THEME_MEDIA_QUERY,
		);

		const image = container.querySelector("img");
		expect(image?.getAttribute("src")).toBe("/light.png");
		expect(image?.getAttribute("alt")).toBe("产品界面截图");
		expect(image?.className).toBe("product-image");
		expect(image?.getAttribute("width")).toBe("731");
		expect(image?.getAttribute("height")).toBe("520");
		expect(image?.getAttribute("loading")).toBe("lazy");
		expect(image?.getAttribute("decoding")).toBe("async");
	});

	it("switches the source media when the resolved theme changes", async () => {
		const { container } = render(
			<ProductScreenshot
				src="/light.png"
				darkSrc="/dark.png"
				alt="产品界面截图"
			/>,
		);
		const source = container.querySelector("source");

		expect(source?.getAttribute("media")).toBe(THEME_MEDIA_QUERY);

		document.documentElement.dataset.resolvedTheme = "dark";
		await waitFor(() => expect(source?.getAttribute("media")).toBe("all"));

		document.documentElement.dataset.resolvedTheme = "light";
		await waitFor(() => expect(source?.getAttribute("media")).toBe("not all"));
	});
});
