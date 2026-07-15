export type Product = {
	slug: string;
	name: string;
	summary: string;
	description: string;
	category: string;
	platform: string;
	status: string;
	repositoryUrl: string;
	releaseUrl?: string;
	downloadUrl?: string;
	websiteUrl?: string;
	iconUrl: string;
	screenshotUrl?: string;
	screenshotAlt?: string;
	features: string[];
	note?: string;
};

export const featuredProducts: Product[] = [
	{
		slug: "typeswitch",
		name: "TypeSwitch",
		summary: "根据当前应用，自动切换到合适的输入法。",
		description:
			"TypeSwitch 是一款原生 macOS 菜单栏工具。你可以为不同应用设置输入法规则，在切换前台应用时自动应用，减少反复手动调整输入法的打断。",
		category: "macOS 工具",
		platform: "macOS 14+ · Apple Silicon / Intel",
		status: "持续维护",
		repositoryUrl: "https://github.com/ygsgdbd/TypeSwitch",
		releaseUrl: "https://github.com/ygsgdbd/TypeSwitch/releases/latest",
		downloadUrl:
			"https://github.com/ygsgdbd/TypeSwitch/releases/latest/download/TypeSwitch-macOS-universal.zip",
		iconUrl:
			"https://raw.githubusercontent.com/ygsgdbd/TypeSwitch/main/Design/AppIcon/Previews/typeswitch-icon-default.png",
		screenshotUrl:
			"https://raw.githubusercontent.com/ygsgdbd/TypeSwitch/main/Documentation/Screenshots/zh-Hans-light.png",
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
		description:
			"ListenBar 把本机 TCP、UDP 监听端口和所属进程整理到菜单栏中，适合开发时快速确认端口占用、定位进程，并在明确目标后安全地结束进程。",
		category: "macOS 工具",
		platform: "macOS 14+ · Apple Silicon / Intel",
		status: "持续维护",
		repositoryUrl: "https://github.com/ygsgdbd/ListenBar",
		releaseUrl: "https://github.com/ygsgdbd/ListenBar/releases/latest",
		downloadUrl:
			"https://github.com/ygsgdbd/ListenBar/releases/latest/download/ListenBar-macOS-universal.zip",
		iconUrl:
			"https://raw.githubusercontent.com/ygsgdbd/ListenBar/main/Design/AppIcon/Previews/listenbar-icon-default.png",
		screenshotUrl:
			"https://raw.githubusercontent.com/ygsgdbd/ListenBar/main/Documentation/Screenshots/zh-Hans-light.png",
		screenshotAlt: "ListenBar 简体中文界面截图",
		features: [
			"集中查看本机 TCP 与 UDP 监听端口",
			"显示端口对应的进程和运行信息",
			"按端口与进程快速筛选",
			"确认目标后安全结束相关进程",
		],
		note: "当前公开版本未签名、未公证。首次打开时可能需要在系统设置中确认，具体步骤请查看项目 README。",
	},
	{
		slug: "v2bar",
		name: "V2Bar",
		summary: "在 macOS 菜单栏快速查看 V2EX 消息和个人信息。",
		description:
			"V2Bar 是一款面向 V2EX 用户的原生菜单栏工具，用更短的路径查看消息、个人信息并访问常用版块。",
		category: "macOS 工具",
		platform: "macOS 13+ · Apple Silicon / Intel",
		status: "持续改进",
		repositoryUrl: "https://github.com/ygsgdbd/V2Bar",
		releaseUrl: "https://github.com/ygsgdbd/V2Bar/releases/latest",
		downloadUrl:
			"https://github.com/ygsgdbd/V2Bar/releases/latest/download/V2Bar.dmg",
		iconUrl:
			"https://raw.githubusercontent.com/ygsgdbd/V2Bar/main/Design/AppIcon/Previews/v2bar-icon-default.png",
		screenshotUrl:
			"https://raw.githubusercontent.com/ygsgdbd/V2Bar/v0.1.1/Screenshots/preview-light.png",
		screenshotAlt: "V2Bar v0.1.1 浅色界面截图",
		features: [
			"原生 SwiftUI 菜单栏体验",
			"快速查看消息和个人信息",
			"一键访问 V2EX 常用版块",
			"支持浅色与深色模式",
		],
		note: "当前公开版本为 v0.1.1，尚不包含 main 分支正在开发的通知聚合、自动刷新和登录时启动；当前版本未签名、未公证。",
	},
];

export const otherProducts: Product[] = [
	{
		slug: "jms-url",
		name: "JMS URL",
		summary: "在浏览器中调整 JustMySocks 订阅链接。",
		description:
			"通过关键词和协议规则整理 JustMySocks 订阅内容，无需安装客户端。",
		category: "Web 工具",
		platform: "Web",
		status: "在线可用",
		repositoryUrl: "https://github.com/ygsgdbd/jms-url",
		websiteUrl: "https://jmsurl.ygsgdbd.top",
		iconUrl:
			"https://raw.githubusercontent.com/ygsgdbd/jms-url/main/public/favicon.svg",
		features: ["关键词排除", "协议筛选", "浏览器直接使用"],
	},
	{
		slug: "dance-kunkun",
		name: "DanceKunKun",
		summary: "让菜单栏动画速度跟随 CPU 使用率变化。",
		description: "一款把系统状态变成有趣菜单栏动画的原生 macOS 小工具。",
		category: "趣味工具",
		platform: "macOS 13+",
		status: "已发布",
		repositoryUrl: "https://github.com/ygsgdbd/DanceKunKun",
		releaseUrl: "https://github.com/ygsgdbd/DanceKunKun/releases/latest",
		downloadUrl:
			"https://github.com/ygsgdbd/DanceKunKun/releases/latest/download/DanceKunKun.dmg",
		iconUrl:
			"https://raw.githubusercontent.com/ygsgdbd/DanceKunKun/main/DanceKunKun/Resources/Assets/Assets.xcassets/AppIcon.appiconset/icon_512x512.png",
		features: ["CPU 使用率联动", "菜单栏动画", "原生 macOS 工具"],
	},
	{
		slug: "github-repo-radar",
		name: "GitHub Repo Radar",
		summary: "直接在 Google 搜索结果中补充 GitHub 仓库信息。",
		description:
			"在搜索页面显示仓库 Stars、主要语言、许可证和更新时间，减少反复打开仓库确认信息的步骤。",
		category: "浏览器扩展",
		platform: "Chrome",
		status: "已发布",
		repositoryUrl: "https://github.com/ygsgdbd/github-repo-radar",
		websiteUrl:
			"https://chromewebstore.google.com/detail/ahagjhfplmcmjcokpcicegacliahfckb",
		iconUrl:
			"https://raw.githubusercontent.com/ygsgdbd/github-repo-radar/main/assets/icon.svg",
		features: ["搜索结果增强", "仓库元数据展示", "Manifest V3"],
	},
];

export const allProducts = [...featuredProducts, ...otherProducts];

export function getFeaturedProduct(slug: string) {
	return featuredProducts.find((product) => product.slug === slug);
}
