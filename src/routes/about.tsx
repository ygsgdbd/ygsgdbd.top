import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Eye, Feather, Github, Target } from "lucide-react";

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
		<main className="about-page">
			<header className="about-hero">
				<p className="about-eyebrow">About</p>
				<h1>关于我</h1>
				<p>
					我是 YGSGDBD，一名独立开发者，主要构建 macOS 原生工具与 Web 软件。
				</p>
			</header>

			<section className="about-story" aria-labelledby="about-story-title">
				<div className="about-section-heading">
					<p>为什么做这些软件</p>
					<h2 id="about-story-title">从真实问题开始。</h2>
				</div>
				<div className="about-story-copy">
					<p>
						很多项目都来自日常使用中的具体问题：切换应用时输入法不对、开发端口被占用却很难定位，或者常用信息需要打开太多页面才能看到。
					</p>
					<p>
						我更愿意从一个明确问题开始，做出足够直接的解决方式，再根据真实使用持续改进，而不是先堆积功能。
					</p>
				</div>
			</section>

			<section className="about-principles" aria-labelledby="principles-title">
				<header className="about-section-heading">
					<p>开发原则</p>
					<h2 id="principles-title">简单、清晰，并且真正有用。</h2>
				</header>
				<ul className="principle-grid">
					<li className="principle-card">
						<Target aria-hidden="true" size={24} />
						<h3>实用</h3>
						<p>先解决真实、可描述的问题，让软件在日常工作中确实有用。</p>
					</li>
					<li className="principle-card">
						<Feather aria-hidden="true" size={24} />
						<h3>轻量</h3>
						<p>减少不必要的常驻开销、界面层级和操作步骤。</p>
					</li>
					<li className="principle-card">
						<Eye aria-hidden="true" size={24} />
						<h3>透明</h3>
						<p>尽可能公开源代码、发行记录和当前限制。</p>
					</li>
				</ul>
			</section>

			<section className="about-connect" aria-labelledby="about-connect-title">
				<Github className="about-connect-icon" aria-hidden="true" size={32} />
				<div className="about-connect-copy">
					<h2 id="about-connect-title">在 GitHub 查看我的工作</h2>
					<p>源码、Issue、Release 和最新开发进展都保留在对应项目仓库中。</p>
				</div>
				<div className="about-connect-actions">
					<a
						className="button button-primary"
						href="https://github.com/ygsgdbd"
						target="_blank"
						rel="noreferrer"
					>
						打开 GitHub
						<ArrowRight aria-hidden="true" size={17} />
					</a>
					<Link className="button button-secondary" to="/products">
						浏览软件
						<ArrowRight aria-hidden="true" size={17} />
					</Link>
				</div>
			</section>
		</main>
	);
}
