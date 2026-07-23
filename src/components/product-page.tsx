import { Link } from "@tanstack/react-router";
import {
	ArrowLeft,
	CalendarDays,
	Check,
	CircleCheck,
	Download,
	ExternalLink,
	Github,
	Info,
	Monitor,
	Tag,
} from "lucide-react";

import type { Product } from "#/data/products";
import type { ProductRelease } from "#/lib/product-release";

import { ProductScreenshot } from "./product-screenshot";
import { ThemedImage } from "./themed-image";

function formatReleaseDate(publishedAt: string) {
	return new Intl.DateTimeFormat("zh-CN", {
		timeZone: "UTC",
		year: "numeric",
		month: "long",
		day: "numeric",
	}).format(new Date(publishedAt));
}

export function ProductPage({
	product,
	release,
}: {
	product: Product;
	release: ProductRelease;
}) {
	const cask = product.homebrewCask;

	return (
		<main className="product-detail">
			<section className="product-detail-hero" aria-labelledby="product-title">
				<Link className="product-detail-back" to="/products">
					<ArrowLeft aria-hidden="true" size={16} />
					全部软件
				</Link>

				<div className="product-detail-intro">
					<ThemedImage
						className="product-detail-icon"
						src={product.iconUrl}
						darkSrc={product.iconDarkUrl}
						alt={`${product.name} 图标`}
						pictureClassName="themed-icon"
					/>
					<p className="product-detail-eyebrow">{product.category}</p>
					<h1 id="product-title">{product.name}</h1>
					<p className="product-detail-summary">{product.summary}</p>

					<div className="product-detail-actions">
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
						<a
							className="product-detail-release-link"
							href={release.url}
							target="_blank"
							rel="noreferrer"
						>
							查看 Release
							<ExternalLink aria-hidden="true" size={15} />
						</a>
					</div>
				</div>

				<ul
					className="product-detail-facts"
					aria-label={`${product.name} 软件信息`}
				>
					<li>
						<Monitor aria-hidden="true" size={18} />
						<span>{product.platform}</span>
					</li>
					<li>
						<CircleCheck aria-hidden="true" size={18} />
						<span>{product.status}</span>
					</li>
					<li>
						<Tag aria-hidden="true" size={18} />
						<span>版本 {release.version}</span>
					</li>
					<li>
						<CalendarDays aria-hidden="true" size={18} />
						<span>{formatReleaseDate(release.publishedAt)} 发布</span>
					</li>
				</ul>
			</section>

			{product.screenshotUrl ? (
				<figure className="product-detail-media">
					<ProductScreenshot
						src={product.screenshotUrl}
						darkSrc={product.screenshotDarkUrl}
						alt={product.screenshotAlt ?? `${product.name} 界面截图`}
						width={product.screenshotWidth}
						height={product.screenshotHeight}
					/>
					<figcaption>{product.screenshotAlt}</figcaption>
				</figure>
			) : null}

			<section
				className="product-detail-installation"
				aria-labelledby="product-installation-title"
			>
				<div className="product-detail-section-heading">
					<p>安装软件</p>
					<h2 id="product-installation-title">使用 Homebrew 安装。</h2>
				</div>

				<div className="product-install-content">
					<div className="install-grid">
						<div className="install-homebrew">
							<h3>首次安装</h3>
							<ol className="install-command-list">
								<li>
									<span className="install-step-label">添加 tap</span>
									<code className="install-command">brew tap ygsgdbd/tap</code>
								</li>
								<li>
									<span className="install-step-label">信任 cask</span>
									<code className="install-command">
										brew trust --cask ygsgdbd/tap/{cask}
									</code>
								</li>
								<li>
									<span className="install-step-label">安装软件</span>
									<code className="install-command">
										brew install --cask {cask}
									</code>
								</li>
							</ol>
						</div>

						<div className="install-upgrade">
							<h3>后续升级</h3>
							<code className="install-command">brew upgrade {cask}</code>
						</div>
					</div>

					<p className="install-compatibility">
						Homebrew 5.1.14 及以前版本可跳过 trust 步骤；Homebrew 6.0+
						默认要求信任第三方 tap 中的 cask。
					</p>

					<a
						className="install-download"
						href={product.downloadUrl ?? release.url}
					>
						<Download aria-hidden="true" size={17} />
						手动下载最新版
					</a>

					<aside className="install-note" aria-labelledby="install-note-title">
						<Info aria-hidden="true" size={22} />
						<div>
							<h3 id="install-note-title">首次启动</h3>
							<p>
								当前公开版本尚未签名、未公证，首次启动时 macOS
								可能会阻止打开；请前往“系统设置 &gt; 隐私与安全性”确认。
							</p>
							{product.note ? <p>{product.note}</p> : null}
						</div>
					</aside>
				</div>
			</section>

			<section
				className="product-detail-story"
				aria-labelledby="product-story-title"
			>
				<div className="product-detail-section-heading">
					<p>关于这个项目</p>
					<h2 id="product-story-title">
						{product.detailHeadline ?? product.summary}
					</h2>
				</div>
				<p className="product-detail-description">{product.description}</p>
			</section>

			<section
				className="product-detail-capabilities"
				aria-labelledby="product-capabilities-title"
			>
				<div className="product-detail-section-heading">
					<p>主要能力</p>
					<h2 id="product-capabilities-title">为日常而设计。</h2>
				</div>
				<ul className="product-capability-grid">
					{product.features.map((feature) => (
						<li key={feature}>
							<Check aria-hidden="true" size={20} />
							<span>{feature}</span>
						</li>
					))}
				</ul>
			</section>
		</main>
	);
}
