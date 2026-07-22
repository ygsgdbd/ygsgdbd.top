import { createFileRoute } from "@tanstack/react-router";

import { ProductPage } from "#/components/product-page";
import { getFeaturedProduct } from "#/data/products";
import { getProductRelease } from "#/lib/product-release";
import { createSeo } from "#/lib/seo";

const product = getFeaturedProduct("typeswitch");

if (!product) {
	throw new Error("TypeSwitch 产品数据缺失");
}

const typeSwitchProduct = product;

export const Route = createFileRoute("/typeswitch")({
	loader: () => getProductRelease({ data: "typeswitch" }),
	staleTime: 60 * 60 * 1000,
	head: () =>
		createSeo({
			title: product.name,
			description: product.summary,
			path: "/typeswitch",
			image: product.screenshotUrl,
		}),
	component: TypeSwitchPage,
});

function TypeSwitchPage() {
	return (
		<ProductPage product={typeSwitchProduct} release={Route.useLoaderData()} />
	);
}
