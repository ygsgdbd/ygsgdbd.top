// @vitest-environment jsdom

import { beforeEach, describe, expect, it } from "vitest";

import {
	applyThemePreference,
	getNextThemePreference,
	getThemeStorage,
	parseThemePreference,
	readThemePreference,
	saveThemePreference,
	THEME_INITIALIZER_SCRIPT,
	THEME_STORAGE_KEY,
} from "./theme";

describe("theme preferences", () => {
	beforeEach(() => {
		window.localStorage.clear();
		document.documentElement.removeAttribute("data-theme");
		document.documentElement.removeAttribute("data-resolved-theme");
		document.head.innerHTML = '<meta name="theme-color" content="#f5f5f7">';
	});

	it("falls back to system for missing or invalid stored values", () => {
		expect(parseThemePreference(null)).toBe("system");
		expect(parseThemePreference("sepia")).toBe("system");
		expect(parseThemePreference("light")).toBe("light");
		expect(parseThemePreference("dark")).toBe("dark");
	});

	it("cycles from system to light to dark and back to system", () => {
		expect(getNextThemePreference("system")).toBe("light");
		expect(getNextThemePreference("light")).toBe("dark");
		expect(getNextThemePreference("dark")).toBe("system");
	});

	it("reads and saves the preference with the expected storage key", () => {
		saveThemePreference(window.localStorage, "dark");

		expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("dark");
		expect(readThemePreference(window.localStorage)).toBe("dark");

		window.localStorage.setItem(THEME_STORAGE_KEY, "invalid");
		expect(readThemePreference(window.localStorage)).toBe("system");
	});

	it("falls back to system when storage access or reading fails", () => {
		const browserWindow = {} as Pick<Window, "localStorage">;
		Object.defineProperty(browserWindow, "localStorage", {
			get() {
				throw new Error("Storage is unavailable");
			},
		});
		const throwingStorage = {
			getItem() {
				throw new Error("Reading is unavailable");
			},
		};

		expect(getThemeStorage(browserWindow)).toBeUndefined();
		expect(readThemePreference(throwingStorage)).toBe("system");
	});

	it("ignores storage write failures", () => {
		const throwingStorage = {
			setItem() {
				throw new Error("Writing is unavailable");
			},
		};

		expect(() => saveThemePreference(throwingStorage, "dark")).not.toThrow();
	});

	it("updates the explicit theme and browser theme color", () => {
		applyThemePreference(document, "dark", false);

		expect(document.documentElement.dataset.theme).toBe("dark");
		expect(document.documentElement.dataset.resolvedTheme).toBe("dark");
		expect(
			document
				.querySelector('meta[name="theme-color"]')
				?.getAttribute("content"),
		).toBe("#000000");

		applyThemePreference(document, "light", true);

		expect(document.documentElement.dataset.theme).toBe("light");
		expect(document.documentElement.dataset.resolvedTheme).toBe("light");
		expect(
			document
				.querySelector('meta[name="theme-color"]')
				?.getAttribute("content"),
		).toBe("#f5f5f7");
	});

	it("restores system mode and follows the current system theme", () => {
		applyThemePreference(document, "dark", true);
		applyThemePreference(document, "system", false);

		expect(document.documentElement.hasAttribute("data-theme")).toBe(false);
		expect(document.documentElement.dataset.resolvedTheme).toBe("light");
		expect(
			document
				.querySelector('meta[name="theme-color"]')
				?.getAttribute("content"),
		).toBe("#f5f5f7");

		applyThemePreference(document, "system", true);
		expect(document.documentElement.dataset.resolvedTheme).toBe("dark");
		expect(
			document
				.querySelector('meta[name="theme-color"]')
				?.getAttribute("content"),
		).toBe("#000000");
	});

	it("initializes the resolved theme before React runs", () => {
		expect(THEME_INITIALIZER_SCRIPT).toContain(
			'document.documentElement.setAttribute("data-resolved-theme", resolvedTheme)',
		);
	});
});
