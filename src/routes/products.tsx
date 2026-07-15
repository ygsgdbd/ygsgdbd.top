import { createFileRoute } from "@tanstack/react-router";

import { ProjectRow } from "#/components/project-row";
import { featuredProducts, otherProducts } from "#/data/products";
import { createSeo } from "#/lib/seo";

export const Route = createFileRoute("/products")({
	head: () =>
		createSeo({
			title: "软件",
			description: "浏览 YGSGDBD 独立开发的 macOS 工具、Web 软件和浏览器扩展。",
			path: "/products",
		}),
	component: Products,
});

function Products() {
	return (
		<main className="document listing-document">
			<div className="document-path">
				<span>YGSGDBD</span>
				<span>/</span>
				<span>软件</span>
			</div>
			<header className="page-header">
				<p className="document-kicker">Products</p>
				<h1>软件</h1>
				<p>一些为真实需求而构建的 macOS 工具、Web 软件和浏览器扩展。</p>
			</header>

			<section className="content-section">
				<div className="section-heading">
					<div>
						<h2>主要项目</h2>
						<p>当前持续维护和改进的产品。</p>
					</div>
				</div>
				<div className="project-list">
					{featuredProducts.map((product) => (
						<ProjectRow key={product.slug} product={product} />
					))}
				</div>
			</section>

			<section className="content-section">
				<div className="section-heading">
					<div>
						<h2>更多作品</h2>
						<p>已经发布或仍可在线使用的其他项目。</p>
					</div>
				</div>
				<div className="project-list compact-list">
					{otherProducts.map((product) => (
						<ProjectRow key={product.slug} product={product} compact />
					))}
				</div>
			</section>
		</main>
	);
}
