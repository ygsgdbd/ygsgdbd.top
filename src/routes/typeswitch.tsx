import { createFileRoute } from "@tanstack/react-router";

import { ProductPage } from "#/components/product-page";
import { getFeaturedProduct } from "#/data/products";
import { createSeo } from "#/lib/seo";

const product = getFeaturedProduct("typeswitch");

if (!product) {
	throw new Error("TypeSwitch 产品数据缺失");
}

export const Route = createFileRoute("/typeswitch")({
	head: () =>
		createSeo({
			title: product.name,
			description: product.summary,
			path: "/typeswitch",
			image: product.screenshotUrl,
		}),
	component: () => <ProductPage product={product} />,
});
