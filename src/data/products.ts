export type Product = {
	slug: string;
	name: string;
	summary: string;
	detailHeadline?: string;
	description: string;
	category: string;
	platform: string;
	status: string;
	repositoryUrl: string;
	homebrewCask: string;
	fallbackRelease: {
		version: string;
		publishedAt: string;
	};
	releaseUrl?: string;
	downloadUrl?: string;
	iconUrl: string;
	iconDarkUrl: string;
	screenshotUrl?: string;
	screenshotDarkUrl?: string;
	screenshotWidth?: number;
	screenshotHeight?: number;
	screenshotAlt?: string;
	features: string[];
	note?: string;
};

export const featuredProducts: Product[] = [
	{
		slug: "typeswitch",
		name: "TypeSwitch",
		summary: "根据当前应用，自动切换到合适的输入法。",
		detailHeadline: "输入法，跟着应用走。",
		description:
			"TypeSwitch 是一款原生 macOS 菜单栏工具。你可以为不同应用设置输入法规则，在切换前台应用时自动应用，减少反复手动调整输入法的打断。",
		category: "macOS 工具",
		platform: "macOS 14+ · Apple Silicon / Intel",
		status: "持续维护",
		repositoryUrl: "https://github.com/ygsgdbd/TypeSwitch",
		homebrewCask: "typeswitch",
		fallbackRelease: {
			version: "v0.9.0",
			publishedAt: "2026-07-21",
		},
		releaseUrl: "https://github.com/ygsgdbd/TypeSwitch/releases/latest",
		downloadUrl:
			"https://github.com/ygsgdbd/TypeSwitch/releases/latest/download/TypeSwitch-macOS-universal.zip",
		iconUrl:
			"https://raw.githubusercontent.com/ygsgdbd/TypeSwitch/main/Design/AppIcon/Previews/typeswitch-icon-default.png",
		iconDarkUrl:
			"https://raw.githubusercontent.com/ygsgdbd/TypeSwitch/main/Design/AppIcon/Previews/typeswitch-icon-dark.png",
		screenshotUrl:
			"https://raw.githubusercontent.com/ygsgdbd/TypeSwitch/main/Documentation/Screenshots/zh-Hans-light.png",
		screenshotDarkUrl:
			"https://raw.githubusercontent.com/ygsgdbd/TypeSwitch/main/Documentation/Screenshots/zh-Hans-dark.png",
		screenshotWidth: 733,
		screenshotHeight: 520,
		screenshotAlt: "TypeSwitch 简体中文界面截图",
		features: [
			"按应用创建输入法切换规则",
			"前台应用变化时自动执行",
			"原生菜单栏交互，轻量常驻",
			"支持 Apple Silicon 与 Intel Mac",
		],
	},
	{
		slug: "listenbar",
		name: "ListenBar",
		summary: "在菜单栏查看和管理 Mac 上正在监听的端口。",
		detailHeadline: "端口与进程，一眼看清。",
		description:
			"ListenBar 把本机 TCP、UDP 监听端口和所属进程整理到菜单栏中，适合开发时快速确认端口占用、定位进程，并在明确目标后安全地结束进程。",
		category: "macOS 工具",
		platform: "macOS 14+ · Apple Silicon / Intel",
		status: "持续维护",
		repositoryUrl: "https://github.com/ygsgdbd/ListenBar",
		homebrewCask: "listenbar",
		fallbackRelease: {
			version: "v0.5.0",
			publishedAt: "2026-07-25",
		},
		releaseUrl: "https://github.com/ygsgdbd/ListenBar/releases/latest",
		downloadUrl:
			"https://github.com/ygsgdbd/ListenBar/releases/latest/download/ListenBar-macOS-universal.zip",
		iconUrl:
			"https://raw.githubusercontent.com/ygsgdbd/ListenBar/main/Design/AppIcon/Previews/listenbar-icon-default.png",
		iconDarkUrl:
			"https://raw.githubusercontent.com/ygsgdbd/ListenBar/main/Design/AppIcon/Previews/listenbar-icon-dark.png",
		screenshotUrl:
			"https://raw.githubusercontent.com/ygsgdbd/ListenBar/main/Documentation/Screenshots/zh-Hans-light.png",
		screenshotDarkUrl:
			"https://raw.githubusercontent.com/ygsgdbd/ListenBar/main/Documentation/Screenshots/zh-Hans-dark.png",
		screenshotWidth: 2018,
		screenshotHeight: 942,
		screenshotAlt: "ListenBar 简体中文界面截图",
		features: [
			"集中查看本机 TCP 与 UDP 监听端口",
			"显示端口对应的进程和运行信息",
			"按端口与进程快速筛选",
			"确认目标后安全结束相关进程",
		],
	},
	{
		slug: "v2bar",
		name: "V2Bar",
		summary: "在 macOS 菜单栏查看 V2EX 通知、账户信息和常用入口。",
		detailHeadline: "V2EX 常用信息，留在菜单栏。",
		description:
			"V2Bar 是一款面向 V2EX 用户的原生菜单栏工具，可集中查看账户资料和按主题聚合的最近通知，快速打开相关主题或用户主页，并管理 Token、刷新频率和登录启动。",
		category: "macOS 工具",
		platform: "macOS 14+ · Apple Silicon / Intel",
		status: "持续改进",
		repositoryUrl: "https://github.com/ygsgdbd/V2Bar",
		homebrewCask: "v2bar",
		fallbackRelease: {
			version: "v0.2.0",
			publishedAt: "2026-07-27",
		},
		releaseUrl: "https://github.com/ygsgdbd/V2Bar/releases/latest",
		downloadUrl:
			"https://github.com/ygsgdbd/V2Bar/releases/latest/download/V2Bar-macOS-universal.zip",
		iconUrl:
			"https://raw.githubusercontent.com/ygsgdbd/V2Bar/main/Design/AppIcon/Previews/v2bar-icon-default.png",
		iconDarkUrl:
			"https://raw.githubusercontent.com/ygsgdbd/V2Bar/main/Design/AppIcon/Previews/v2bar-icon-dark.png",
		screenshotUrl:
			"https://raw.githubusercontent.com/ygsgdbd/V2Bar/main/Screenshots/preview-light.png",
		screenshotDarkUrl:
			"https://raw.githubusercontent.com/ygsgdbd/V2Bar/main/Screenshots/preview-dark.png",
		screenshotWidth: 616,
		screenshotHeight: 570,
		screenshotAlt: "V2Bar 界面截图",
		features: [
			"原生 SwiftUI 菜单栏体验",
			"按主题聚合回复、收藏与感谢通知",
			"快速打开相关主题和用户主页",
			"管理 Token、自动刷新与登录启动",
		],
		note: "截图跟随 main 分支开发状态，可能领先于公开 Release。",
	},
];

export type ProductRoute = "/typeswitch" | "/listenbar" | "/v2bar";

export function getProductRoute(slug: string): ProductRoute | null {
	switch (slug) {
		case "typeswitch":
			return "/typeswitch";
		case "listenbar":
			return "/listenbar";
		case "v2bar":
			return "/v2bar";
		default:
			return null;
	}
}

export function getFeaturedProduct(slug: string) {
	return featuredProducts.find((product) => product.slug === slug);
}
