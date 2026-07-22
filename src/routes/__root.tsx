import { TanStackDevtools } from "@tanstack/react-devtools";
import type { QueryClient } from "@tanstack/react-query";
import {
	createRootRouteWithContext,
	HeadContent,
	Link,
	Scripts,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";

import { SiteFooter, SiteHeader } from "#/components/site-shell";
import { THEME_INITIALIZER_SCRIPT } from "#/lib/theme";

import TanStackQueryDevtools from "../integrations/tanstack-query/devtools";
import appCss from "../styles.css?url";

interface RouterContext {
	queryClient: QueryClient;
}

export const Route = createRootRouteWithContext<RouterContext>()({
	head: () => ({
		links: [
			{ rel: "stylesheet", href: appCss },
			{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
			{ rel: "manifest", href: "/manifest.json" },
		],
	}),
	notFoundComponent: NotFound,
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="zh-CN" suppressHydrationWarning>
			<head>
				<meta charSet="utf-8" />
				<meta
					name="viewport"
					content="width=device-width, initial-scale=1, viewport-fit=cover"
				/>
				<meta name="theme-color" content="#f5f5f7" suppressHydrationWarning />
				<script>{THEME_INITIALIZER_SCRIPT}</script>
				<HeadContent />
			</head>
			<body>
				<div className="site-frame">
					<SiteHeader />
					{children}
					<SiteFooter />
				</div>
				{import.meta.env.DEV ? (
					<TanStackDevtools
						config={{ position: "bottom-right" }}
						plugins={[
							{
								name: "TanStack Router",
								render: <TanStackRouterDevtoolsPanel />,
							},
							TanStackQueryDevtools,
						]}
					/>
				) : null}
				<Scripts />
			</body>
		</html>
	);
}

function NotFound() {
	return (
		<main className="empty-document">
			<p className="eyebrow">404</p>
			<h1>这个页面不存在</h1>
			<p>地址可能已经改变，或者内容还没有发布。</p>
			<Link className="button button-primary" to="/">
				返回首页
			</Link>
		</main>
	);
}
