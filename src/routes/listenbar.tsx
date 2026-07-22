import { createFileRoute } from "@tanstack/react-router";

import { ProductPage } from "#/components/product-page";
import { getFeaturedProduct } from "#/data/products";
import { getProductRelease } from "#/lib/product-release";
import { createSeo } from "#/lib/seo";

const product = getFeaturedProduct("listenbar");

if (!product) {
	throw new Error("ListenBar 产品数据缺失");
}

const listenBarProduct = product;

export const Route = createFileRoute("/listenbar")({
	loader: () => getProductRelease({ data: "listenbar" }),
	staleTime: 60 * 60 * 1000,
	head: () =>
		createSeo({
			title: product.name,
			description: product.summary,
			path: "/listenbar",
			image: product.screenshotUrl,
		}),
	component: ListenBarPage,
});

function ListenBarPage() {
	return (
		<ProductPage product={listenBarProduct} release={Route.useLoaderData()} />
	);
}
