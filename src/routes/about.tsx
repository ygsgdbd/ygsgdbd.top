import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Github } from "lucide-react";

import { createSeo } from "#/lib/seo";

export const Route = createFileRoute("/about")({
	head: () =>
		createSeo({
			title: "关于",
			description: "关于独立开发者 YGSGDBD，以及这些软件背后的设计和开发原则。",
			path: "/about",
		}),
	component: About,
});

function About() {
	return (
		<main className="document about-document">
			<div className="document-path">
				<span>YGSGDBD</span>
				<span>/</span>
				<span>关于</span>
			</div>
			<header className="page-header about-header">
				<p className="document-kicker">About</p>
				<h1>关于我</h1>
				<p>
					我是 YGSGDBD，一名独立开发者，主要构建 macOS 原生工具与 Web 软件。
				</p>
			</header>

			<section className="content-section prose-section">
				<h2>为什么做这些软件</h2>
				<p>
					很多项目都来自日常使用中的具体问题：切换应用时输入法不对、开发端口被占用却很难定位，或者常用信息需要打开太多页面才能看到。
				</p>
				<p>
					我更愿意从一个明确问题开始，做出足够直接的解决方式，再根据真实使用持续改进，而不是先堆积功能。
				</p>
			</section>

			<section className="content-section">
				<h2>开发原则</h2>
				<dl className="principle-list">
					<div>
						<dt>实用</dt>
						<dd>先解决真实、可描述的问题，让软件在日常工作中确实有用。</dd>
					</div>
					<div>
						<dt>轻量</dt>
						<dd>减少不必要的常驻开销、界面层级和操作步骤。</dd>
					</div>
					<div>
						<dt>透明</dt>
						<dd>尽可能公开源代码、发行记录和当前限制。</dd>
					</div>
				</dl>
			</section>

			<aside className="document-callout">
				<Github aria-hidden="true" size={20} />
				<div>
					<strong>在 GitHub 查看我的工作</strong>
					<p>源码、Issue、Release 和最新开发进展都保留在对应项目仓库中。</p>
					<div className="callout-actions">
						<a
							href="https://github.com/ygsgdbd"
							target="_blank"
							rel="noreferrer"
						>
							打开 GitHub
							<ArrowRight aria-hidden="true" size={14} />
						</a>
						<Link to="/products">
							浏览软件
							<ArrowRight aria-hidden="true" size={14} />
						</Link>
					</div>
				</div>
			</aside>
		</main>
	);
}
