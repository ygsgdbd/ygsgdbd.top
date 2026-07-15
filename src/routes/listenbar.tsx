import { createFileRoute } from "@tanstack/react-router";

import { ProductPage } from "#/components/product-page";
import { getFeaturedProduct } from "#/data/products";
import { createSeo } from "#/lib/seo";

const product = getFeaturedProduct("listenbar");

if (!product) {
	throw new Error("ListenBar 产品数据缺失");
}

export const Route = createFileRoute("/listenbar")({
	head: () =>
		createSeo({
			title: product.name,
			description: product.summary,
			path: "/listenbar",
			image: product.screenshotUrl,
		}),
	component: () => <ProductPage product={product} />,
});
