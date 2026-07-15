import { createFileRoute } from "@tanstack/react-router";

import { ProductPage } from "#/components/product-page";
import { getFeaturedProduct } from "#/data/products";
import { createSeo } from "#/lib/seo";

const product = getFeaturedProduct("v2bar");

if (!product) {
	throw new Error("V2Bar 产品数据缺失");
}

export const Route = createFileRoute("/v2bar")({
	head: () =>
		createSeo({
			title: product.name,
			description: product.summary,
			path: "/v2bar",
			image: product.screenshotUrl,
		}),
	component: () => <ProductPage product={product} />,
});
