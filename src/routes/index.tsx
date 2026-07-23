import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Github } from "lucide-react";

import { ProductShowcase } from "#/components/product-showcase";
import { Reveal } from "#/components/reveal";
import { ThemedImage } from "#/components/themed-image";
import { featuredProducts, getProductRoute } from "#/data/products";
import { createSeo } from "#/lib/seo";

const showcasePresentation = [
	{ headline: "让输入法，跟上你的工作。", tone: "violet", reverse: false },
	{ headline: "端口状态，一眼看清。", tone: "cyan", reverse: true },
	{ headline: "V2EX，就在菜单栏。", tone: "blue", reverse: false },
] as const;

export const Route = createFileRoute("/")({
	head: () =>
		createSeo({
			description: "YGSGDBD 的个人软件主页，展示独立开发的 macOS 菜单栏工具。",
		}),
	component: Home,
});

function Home() {
	return (
		<main className="home-page">
			<section className="home-hero marketing-section">
				<div className="home-hero-copy">
					<p className="eyebrow">独立开发 · macOS · Web</p>
					<h1>
						<span className="hero-title-phrase">把日常问题，</span>
						<span>做成好用的软件。</span>
					</h1>
					<p className="hero-lede">
						我是
						YGSGDBD，一名独立开发者。专注构建原生、轻量、直接的工具，让工作少一点打断，多一点顺畅。
					</p>
					<div className="hero-actions">
						<Link className="button button-primary" to="/products">
							浏览全部软件
							<ArrowRight aria-hidden="true" size={17} />
						</Link>
						<a
							className="button button-secondary"
							href="https://github.com/ygsgdbd"
							target="_blank"
							rel="noreferrer"
						>
							<Github aria-hidden="true" size={17} />
							GitHub
						</a>
					</div>
				</div>

				<nav className="hero-product-orbit" aria-label="主要软件">
					{featuredProducts.map((product, index) => {
						const productRoute = getProductRoute(product.slug);

						return productRoute ? (
							<Link
								key={product.slug}
								className="hero-product-icon"
								to={productRoute}
								data-position={index + 1}
								aria-label={`了解 ${product.name}`}
							>
								<ThemedImage
									src={product.iconUrl}
									darkSrc={product.iconDarkUrl}
									alt=""
									width="112"
									height="112"
									pictureClassName="themed-icon"
								/>
								<span>{product.name}</span>
							</Link>
						) : null;
					})}
				</nav>
			</section>

			<section className="featured-products" aria-labelledby="featured-title">
				<div className="section-intro">
					<p className="eyebrow">主要作品</p>
					<h2 id="featured-title">为真实需求而构建。</h2>
					<p>每一款软件都从一个明确问题开始，并在日常使用中持续打磨。</p>
				</div>

				{featuredProducts.map((product, index) => {
					const presentation = showcasePresentation[index];

					return presentation ? (
						<Reveal key={product.slug}>
							<ProductShowcase
								product={product}
								headline={presentation.headline}
								tone={presentation.tone}
								reverse={presentation.reverse}
							/>
						</Reveal>
					) : null;
				})}
			</section>

			<section className="maker-section">
				<div>
					<p className="eyebrow">独立设计与开发</p>
					<h2>保持简单，把细节做好。</h2>
				</div>
				<div className="maker-copy">
					<p>
						所有项目都由我独立设计、开发和维护。源代码、发行记录与当前限制保持公开，让每一次下载都有清晰预期。
					</p>
					<a
						className="text-link"
						href="https://github.com/ygsgdbd"
						target="_blank"
						rel="noreferrer"
					>
						查看我的 GitHub
						<ArrowRight aria-hidden="true" size={16} />
					</a>
				</div>
			</section>
		</main>
	);
}
