export type ThemePreference = "system" | "light" | "dark";

export const THEME_STORAGE_KEY = "ygsgdbd-theme";
export const THEME_MEDIA_QUERY = "(prefers-color-scheme: dark)";

const LIGHT_THEME_COLOR = "#f5f5f7";
const DARK_THEME_COLOR = "#000000";

export function parseThemePreference(value: string | null): ThemePreference {
	return value === "light" || value === "dark" ? value : "system";
}

export function getNextThemePreference(
	preference: ThemePreference,
): ThemePreference {
	if (preference === "system") {
		return "light";
	}

	if (preference === "light") {
		return "dark";
	}

	return "system";
}

export function getThemeStorage(
	browserWindow: Pick<Window, "localStorage">,
): Storage | undefined {
	try {
		return browserWindow.localStorage;
	} catch {
		return undefined;
	}
}

export function readThemePreference(
	storage: Pick<Storage, "getItem"> | undefined,
): ThemePreference {
	try {
		return parseThemePreference(storage?.getItem(THEME_STORAGE_KEY) ?? null);
	} catch {
		return "system";
	}
}

export function saveThemePreference(
	storage: Pick<Storage, "setItem"> | undefined,
	preference: ThemePreference,
) {
	try {
		storage?.setItem(THEME_STORAGE_KEY, preference);
	} catch {}
}

export function applyThemePreference(
	document: Document,
	preference: ThemePreference,
	prefersDark: boolean,
) {
	if (preference === "system") {
		document.documentElement.removeAttribute("data-theme");
	} else {
		document.documentElement.dataset.theme = preference;
	}

	const resolvedTheme =
		preference === "system" ? (prefersDark ? "dark" : "light") : preference;
	document.documentElement.dataset.resolvedTheme = resolvedTheme;
	const themeColor =
		resolvedTheme === "dark" ? DARK_THEME_COLOR : LIGHT_THEME_COLOR;
	const meta = document.querySelector<HTMLMetaElement>(
		'meta[name="theme-color"]',
	);

	meta?.setAttribute("content", themeColor);
}

export const THEME_INITIALIZER_SCRIPT = `(() => {
	const storageKey = "${THEME_STORAGE_KEY}";
	const mediaQuery = "${THEME_MEDIA_QUERY}";
	let preference = "system";

	try {
		const storedPreference = window.localStorage.getItem(storageKey);
		if (storedPreference === "light" || storedPreference === "dark") {
			preference = storedPreference;
		}
	} catch {}

	if (preference === "system") {
		document.documentElement.removeAttribute("data-theme");
	} else {
		document.documentElement.setAttribute("data-theme", preference);
	}

	const prefersDark = window.matchMedia(mediaQuery).matches;
	const resolvedTheme = preference === "system"
		? (prefersDark ? "dark" : "light")
		: preference;
	document.documentElement.setAttribute("data-resolved-theme", resolvedTheme);
	const themeColor = resolvedTheme === "dark" ? "${DARK_THEME_COLOR}" : "${LIGHT_THEME_COLOR}";
	document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColor);
})();`;
