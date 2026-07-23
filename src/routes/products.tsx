import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { ProductScreenshot } from "#/components/product-screenshot";
import { ThemedImage } from "#/components/themed-image";
import {
	featuredProducts,
	getProductRoute,
	type Product,
} from "#/data/products";
import { createSeo } from "#/lib/seo";

export const Route = createFileRoute("/products")({
	head: () =>
		createSeo({
			title: "软件",
			description: "浏览 YGSGDBD 独立开发并持续维护的 macOS 工具。",
			path: "/products",
		}),
	component: Products,
});

export function ProductCard({ product }: { product: Product }) {
	const productRoute = getProductRoute(product.slug);

	if (!productRoute) {
		return null;
	}

	return (
		<article className="product-card is-featured">
			<Link
				className="product-card-hitarea"
				to={productRoute}
				aria-label={`了解 ${product.name}`}
			>
				<div className="product-card-copy">
					<ThemedImage
						className="product-card-icon"
						src={product.iconUrl}
						darkSrc={product.iconDarkUrl}
						alt={`${product.name} 图标`}
						loading="lazy"
						pictureClassName="themed-icon"
					/>
					<p className="product-card-category">{product.category}</p>
					<h3>
						{product.name}
						<ArrowRight aria-hidden="true" size={20} />
					</h3>
					<p className="product-card-summary">{product.summary}</p>
					<div className="product-card-meta">
						<span>{product.platform}</span>
						<span>{product.status}</span>
					</div>
				</div>

				{product.screenshotUrl ? (
					<figure className="product-card-media">
						<ProductScreenshot
							src={product.screenshotUrl}
							darkSrc={product.screenshotDarkUrl}
							alt={product.screenshotAlt ?? `${product.name} 界面截图`}
							width={product.screenshotWidth}
							height={product.screenshotHeight}
							loading="lazy"
						/>
					</figure>
				) : null}
			</Link>
		</article>
	);
}

function Products() {
	return (
		<main className="products-page">
			<header className="products-hero">
				<p className="products-eyebrow">Products</p>
				<h1>软件</h1>
				<p>一些为真实需求而构建，并持续维护和改进的 macOS 工具。</p>
			</header>

			<section
				className="products-section"
				aria-labelledby="featured-products-title"
			>
				<header className="products-section-header">
					<h2 id="featured-products-title">主要项目</h2>
					<p>当前持续维护和改进的产品。</p>
				</header>
				<div className="product-grid product-grid-featured">
					{featuredProducts.map((product) => (
						<ProductCard key={product.slug} product={product} />
					))}
				</div>
			</section>
		</main>
	);
}
