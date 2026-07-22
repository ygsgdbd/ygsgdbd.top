import { Link } from "@tanstack/react-router";
import { Github } from "lucide-react";

import { ThemeToggle } from "#/components/theme-toggle";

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
					<span className="wordmark-name">YGSGDBD</span>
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
					<ThemeToggle />
				</nav>
			</div>
		</header>
	);
}

export function SiteFooter() {
	return (
		<footer className="site-footer">
			<div className="footer-brand">
				<p className="footer-title">YGSGDBD</p>
				<p>一个独立开发者，为日常工作构建实用软件。</p>
			</div>
			<div className="footer-links">
				<Link to="/products">软件</Link>
				<Link to="/about">关于</Link>
				<a href="https://github.com/ygsgdbd" target="_blank" rel="noreferrer">
					GitHub
				</a>
			</div>
			<p className="footer-copyright">© {new Date().getFullYear()} YGSGDBD</p>
		</footer>
	);
}
