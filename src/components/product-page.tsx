import { Link } from "@tanstack/react-router";
import { ArrowLeft, Download, Github } from "lucide-react";

import type { Product } from "#/data/products";

import { GitHubStarsBadge } from "./github-stars-badge";

export function ProductPage({ product }: { product: Product }) {
	return (
		<main className="document product-document">
			<div className="document-path">
				<Link to="/products">
					<ArrowLeft aria-hidden="true" size={14} />
					全部软件
				</Link>
				<span>/</span>
				<span>{product.name}</span>
			</div>

			<header className="product-hero">
				<img
					className="product-hero-icon"
					src={product.iconUrl}
					alt={`${product.name} 图标`}
				/>
				<div>
					<p className="document-kicker">{product.category}</p>
					<h1>{product.name}</h1>
					<p className="product-summary">{product.summary}</p>
				</div>
			</header>

			<dl className="property-table" aria-label={`${product.name} 软件信息`}>
				<div>
					<dt>平台</dt>
					<dd>{product.platform}</dd>
				</div>
				<div>
					<dt>状态</dt>
					<dd>
						<span className="status-dot" aria-hidden="true" />
						{product.status}
					</dd>
				</div>
				<div>
					<dt>Stars</dt>
					<dd>
						<GitHubStarsBadge
							repositoryUrl={product.repositoryUrl}
							productName={product.name}
						/>
					</dd>
				</div>
				<div>
					<dt>源码</dt>
					<dd>
						<a href={product.repositoryUrl} target="_blank" rel="noreferrer">
							GitHub
						</a>
					</dd>
				</div>
				<div>
					<dt>发布</dt>
					<dd>
						{product.releaseUrl ? (
							<a href={product.releaseUrl} target="_blank" rel="noreferrer">
								查看 Release
							</a>
						) : (
							"在线使用"
						)}
					</dd>
				</div>
			</dl>

			<div className="product-actions">
				{product.downloadUrl ? (
					<a className="button button-primary" href={product.downloadUrl}>
						<Download aria-hidden="true" size={17} />
						下载最新版
					</a>
				) : null}
				<a
					className="button button-secondary"
					href={product.repositoryUrl}
					target="_blank"
					rel="noreferrer"
				>
					<Github aria-hidden="true" size={17} />
					查看源码
				</a>
			</div>

			{product.screenshotUrl ? (
				<figure className="product-preview">
					<img
						src={product.screenshotUrl}
						alt={product.screenshotAlt ?? `${product.name} 界面截图`}
					/>
					<figcaption>{product.screenshotAlt}</figcaption>
				</figure>
			) : null}

			<section className="content-section prose-section">
				<h2>关于这个项目</h2>
				<p>{product.description}</p>
			</section>

			<section className="content-section">
				<h2>主要能力</h2>
				<ul className="feature-list">
					{product.features.map((feature) => (
						<li key={feature}>{feature}</li>
					))}
				</ul>
			</section>

			{product.note ? (
				<aside className="document-callout">
					<span aria-hidden="true">ℹ️</span>
					<div>
						<strong>下载说明</strong>
						<p>{product.note}</p>
					</div>
				</aside>
			) : null}
		</main>
	);
}
