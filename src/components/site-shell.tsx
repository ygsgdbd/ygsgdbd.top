import { Link } from "@tanstack/react-router";
import { Github } from "lucide-react";

const navItems = [
	{ to: "/", label: "首页" },
	{ to: "/products", label: "软件" },
	{ to: "/about", label: "关于" },
] as const;

export function SiteHeader() {
	return (
		<header className="site-header">
			<div className="site-header-inner">
				<Link className="wordmark" to="/" aria-label="YGSGDBD 首页">
					<span className="wordmark-mark">Y</span>
					<span>YGSGDBD</span>
				</Link>

				<nav className="site-nav" aria-label="主导航">
					{navItems.map((item) => (
						<Link
							key={item.to}
							to={item.to}
							className="nav-link"
							activeProps={{ className: "nav-link is-active" }}
							activeOptions={{ exact: item.to === "/" }}
						>
							{item.label}
						</Link>
					))}
					<a
						className="nav-link nav-github"
						href="https://github.com/ygsgdbd"
						target="_blank"
						rel="noreferrer"
					>
						<Github aria-hidden="true" size={16} />
						<span>GitHub</span>
					</a>
				</nav>
			</div>
		</header>
	);
}

export function SiteFooter() {
	return (
		<footer className="site-footer">
			<div>
				<p className="footer-title">YGSGDBD</p>
				<p>一个独立开发者构建的实用软件。</p>
			</div>
			<div className="footer-links">
				<Link to="/products">全部软件</Link>
				<Link to="/about">关于我</Link>
				<a href="https://github.com/ygsgdbd" target="_blank" rel="noreferrer">
					GitHub
				</a>
			</div>
		</footer>
	);
}
