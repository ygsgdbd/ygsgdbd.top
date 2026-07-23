import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-router", () => ({
	createFileRoute: () => (options: unknown) => options,
	Link: ({
		to,
		children,
		...props
	}: {
		to: string;
		children: React.ReactNode;
	} & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
		<a href={to} {...props}>
			{children}
		</a>
	),
}));

import { featuredProducts } from "#/data/products";

import { ProductCard } from "./products";

describe("ProductCard", () => {
	it("uses one focusable internal link for every maintained product card", () => {
		for (const product of featuredProducts) {
			const { unmount } = render(<ProductCard product={product} />);
			const link = screen.getByRole("link", {
				name: `了解 ${product.name}`,
			});

			expect(link.getAttribute("href")).toBe(`/${product.slug}`);
			expect(link.className).toBe("product-card-hitarea");
			expect(link.contains(screen.getByText(product.summary))).toBe(true);
			expect(link.querySelector("a")).toBeNull();
			expect(
				link
					.querySelector("picture.themed-icon source")
					?.getAttribute("srcset"),
			).toBe(product.iconDarkUrl);

			link.focus();
			expect(document.activeElement).toBe(link);
			unmount();
		}
	});
});
