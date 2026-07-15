import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Github } from "lucide-react";

import { ProjectRow } from "#/components/project-row";
import { featuredProducts, otherProducts } from "#/data/products";
import { createSeo } from "#/lib/seo";

export const Route = createFileRoute("/")({
	head: () =>
		createSeo({
			description:
				"YGSGDBD 的个人软件主页，展示独立开发的 macOS 菜单栏工具与 Web 软件。",
		}),
	component: Home,
});

function Home() {
	return (
		<main className="document home-document">
			<div className="document-path">
				<span>YGSGDBD</span>
				<span>/</span>
				<span>独立开发者</span>
			</div>

			<header className="home-hero">
				<p className="document-kicker">macOS · Web · Open Source</p>
				<h1>为日常工作构建实用、轻量的软件。</h1>
				<p className="hero-lede">
					我是
					YGSGDBD，一名独立开发者。我关注那些每天都会遇到的小问题，并尝试用原生、直接的软件把它们解决得更简单。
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
						查看 GitHub
					</a>
				</div>
			</header>

			<dl className="property-table home-properties" aria-label="开发者信息">
				<div>
					<dt>身份</dt>
					<dd>独立开发者</dd>
				</div>
				<div>
					<dt>方向</dt>
					<dd>macOS 原生工具与 Web 软件</dd>
				</div>
				<div>
					<dt>原则</dt>
					<dd>实用、轻量、保持简单</dd>
				</div>
				<div>
					<dt>代码</dt>
					<dd>
						<a
							href="https://github.com/ygsgdbd"
							target="_blank"
							rel="noreferrer"
						>
							github.com/ygsgdbd
						</a>
					</dd>
				</div>
			</dl>

			<section className="content-section selected-work">
				<div className="section-heading">
					<div>
						<p className="document-kicker">Selected work</p>
						<h2>正在维护的软件</h2>
					</div>
					<Link to="/products">
						查看全部
						<ArrowRight aria-hidden="true" size={15} />
					</Link>
				</div>
				<div className="project-list">
					{featuredProducts.map((product) => (
						<ProjectRow key={product.slug} product={product} />
					))}
				</div>
			</section>

			<section className="content-section more-work">
				<div className="section-heading">
					<div>
						<p className="document-kicker">More work</p>
						<h2>其他作品</h2>
					</div>
				</div>
				<div className="project-list compact-list">
					{otherProducts.map((product) => (
						<ProjectRow key={product.slug} product={product} compact />
					))}
				</div>
			</section>

			<aside className="document-callout home-callout">
				<span aria-hidden="true">✦</span>
				<div>
					<strong>这些软件由我独立设计和开发</strong>
					<p>项目持续演进，最新进展、源代码和发行版本都可以在 GitHub 查看。</p>
				</div>
			</aside>
		</main>
	);
}
