// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-router", () => ({
	Link: ({
		to,
		children,
		...props
	}: {
		to: string;
		children: React.ReactNode;
	} & React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
		<a href={to} {...props}>
			{children}
		</a>
	),
}));

import type { Product } from "#/data/products";
import type { ProductRelease } from "#/lib/product-release";

import { ProductPage } from "./product-page";

afterEach(cleanup);

const release: ProductRelease = {
	version: "v0.9.0",
	publishedAt: "2026-07-21T23:30:00-07:00",
	url: "https://github.com/ygsgdbd/TypeSwitch/releases/tag/v0.9.0",
};

const product = {
	slug: "typeswitch",
	name: "TypeSwitch",
	summary: "根据当前应用，自动切换到合适的输入法。",
	description: "一款原生 macOS 菜单栏工具。",
	category: "macOS 工具",
	platform: "macOS 14+ · Apple Silicon / Intel",
	status: "持续维护",
	repositoryUrl: "https://github.com/ygsgdbd/TypeSwitch",
	releaseUrl: "https://github.com/ygsgdbd/TypeSwitch/releases/latest",
	downloadUrl:
		"https://github.com/ygsgdbd/TypeSwitch/releases/latest/download/TypeSwitch-macOS-universal.zip",
	iconUrl: "/typeswitch.png",
	iconDarkUrl: "/typeswitch-dark.png",
	features: ["按应用创建输入法切换规则"],
	note: "当前公开版本未签名、未公证。",
	homebrewCask: "typeswitch",
	fallbackRelease: release,
} as Product;

describe("ProductPage", () => {
	it("shows the release version and a date formatted in UTC", () => {
		render(<ProductPage product={product} release={release} />);

		expect(screen.getByText("版本 v0.9.0")).toBeTruthy();
		expect(screen.getByText("2026年7月22日 发布")).toBeTruthy();
	});

	it("shows the exact Homebrew install and upgrade commands", () => {
		render(<ProductPage product={product} release={release} />);

		expect(screen.getByText("brew tap ygsgdbd/tap")).toBeTruthy();
		expect(
			screen.getByText("brew trust --cask ygsgdbd/tap/typeswitch"),
		).toBeTruthy();
		expect(screen.getByText("brew install --cask typeswitch")).toBeTruthy();
		expect(screen.getByText("brew upgrade typeswitch")).toBeTruthy();
	});

	it("links to the manual download and the resolved release", () => {
		render(<ProductPage product={product} release={release} />);

		expect(
			screen.getByRole("link", { name: "手动下载最新版" }).getAttribute("href"),
		).toBe(product.downloadUrl);
		expect(
			screen.getByRole("link", { name: "查看 Release" }).getAttribute("href"),
		).toBe(release.url);
	});
});
