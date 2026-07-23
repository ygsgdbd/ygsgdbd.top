import { Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";

import { getProductRoute, type Product } from "#/data/products";

import { ProductScreenshot } from "./product-screenshot";
import { ThemedImage } from "./themed-image";

type ProductShowcaseProps = {
	product: Product;
	headline: string;
	tone: "violet" | "cyan" | "blue";
	reverse?: boolean;
};

export function ProductShowcase({
	product,
	headline,
	tone,
	reverse = false,
}: ProductShowcaseProps) {
	const productRoute = getProductRoute(product.slug) ?? "/products";

	return (
		<article
			className="product-showcase"
			data-tone={tone}
			data-reverse={reverse || undefined}
		>
			<div className="product-showcase-copy">
				<div className="product-identity">
					<ThemedImage
						src={product.iconUrl}
						darkSrc={product.iconDarkUrl}
						alt=""
						width="72"
						height="72"
						pictureClassName="themed-icon"
					/>
					<div>
						<p className="eyebrow">{product.category}</p>
						<p className="product-platform">{product.platform}</p>
					</div>
				</div>
				<h2>{headline}</h2>
				<p className="product-showcase-description">{product.description}</p>
				<div className="inline-actions">
					<Link className="text-link" to={productRoute}>
						进一步了解
						<ArrowRight aria-hidden="true" size={16} />
					</Link>
					{product.downloadUrl ? (
						<a className="text-link" href={product.downloadUrl}>
							下载
							<Download aria-hidden="true" size={15} />
						</a>
					) : null}
				</div>
			</div>

			{product.screenshotUrl ? (
				<div className="product-showcase-visual">
					<ProductScreenshot
						src={product.screenshotUrl}
						darkSrc={product.screenshotDarkUrl}
						alt={product.screenshotAlt ?? `${product.name} 界面截图`}
						width={product.screenshotWidth}
						height={product.screenshotHeight}
						loading="lazy"
						decoding="async"
					/>
				</div>
			) : null}
		</article>
	);
}
