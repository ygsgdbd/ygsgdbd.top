// @vitest-environment jsdom

import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { ThemeToggle } from "./theme-toggle";

const originalLocalStorage = Object.getOwnPropertyDescriptor(
	window,
	"localStorage",
);

describe("ThemeToggle", () => {
	beforeEach(() => {
		Object.defineProperty(window, "matchMedia", {
			configurable: true,
			value: () => ({
				matches: false,
				addEventListener() {},
				removeEventListener() {},
			}),
		});
		document.documentElement.removeAttribute("data-theme");
		document.head.innerHTML = '<meta name="theme-color" content="#f5f5f7">';
	});

	afterEach(() => {
		if (originalLocalStorage) {
			Object.defineProperty(window, "localStorage", originalLocalStorage);
		}
	});

	it("applies the next theme when saving the preference fails", () => {
		Object.defineProperty(window, "localStorage", {
			configurable: true,
			get: () => ({
				getItem: () => null,
				setItem: () => {
					throw new Error("Writing is unavailable");
				},
			}),
		});

		render(<ThemeToggle />);
		fireEvent.click(screen.getByRole("button", { name: /切换为浅色模式/ }));

		expect(document.documentElement.dataset.theme).toBe("light");
		expect(screen.getByRole("button", { name: /当前主题：浅色/ })).toBeTruthy();
	});
});
