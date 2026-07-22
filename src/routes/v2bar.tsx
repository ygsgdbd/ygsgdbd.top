import { createFileRoute } from "@tanstack/react-router";

import { ProductPage } from "#/components/product-page";
import { getFeaturedProduct } from "#/data/products";
import { getProductRelease } from "#/lib/product-release";
import { createSeo } from "#/lib/seo";

const product = getFeaturedProduct("v2bar");

if (!product) {
	throw new Error("V2Bar 产品数据缺失");
}

const v2BarProduct = product;

export const Route = createFileRoute("/v2bar")({
	loader: () => getProductRelease({ data: "v2bar" }),
	staleTime: 60 * 60 * 1000,
	head: () =>
		createSeo({
			title: product.name,
			description: product.summary,
			path: "/v2bar",
			image: product.screenshotUrl,
		}),
	component: V2BarPage,
});

function V2BarPage() {
	return <ProductPage product={v2BarProduct} release={Route.useLoaderData()} />;
}
