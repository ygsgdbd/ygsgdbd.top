import { Monitor, Moon, Sun } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
	applyThemePreference,
	getNextThemePreference,
	getThemeStorage,
	readThemePreference,
	saveThemePreference,
	THEME_MEDIA_QUERY,
	type ThemePreference,
} from "#/lib/theme";

const themeLabels: Record<
	ThemePreference,
	{ current: string; next: string; icon: typeof Monitor }
> = {
	system: { current: "跟随系统", next: "浅色", icon: Monitor },
	light: { current: "浅色", next: "深色", icon: Sun },
	dark: { current: "深色", next: "跟随系统", icon: Moon },
};

export function ThemeToggle() {
	const [preference, setPreference] = useState<ThemePreference>("system");
	const preferenceRef = useRef<ThemePreference>("system");

	useEffect(() => {
		const mediaQuery = window.matchMedia(THEME_MEDIA_QUERY);
		const storedPreference = readThemePreference(getThemeStorage(window));

		preferenceRef.current = storedPreference;
		setPreference(storedPreference);
		applyThemePreference(document, storedPreference, mediaQuery.matches);

		const handleSystemThemeChange = (event: MediaQueryListEvent) => {
			if (preferenceRef.current === "system") {
				applyThemePreference(document, "system", event.matches);
			}
		};

		mediaQuery.addEventListener("change", handleSystemThemeChange);
		return () => {
			mediaQuery.removeEventListener("change", handleSystemThemeChange);
		};
	}, []);

	const handleClick = () => {
		const nextPreference = getNextThemePreference(preferenceRef.current);
		const prefersDark = window.matchMedia(THEME_MEDIA_QUERY).matches;

		preferenceRef.current = nextPreference;
		setPreference(nextPreference);
		applyThemePreference(document, nextPreference, prefersDark);
		saveThemePreference(getThemeStorage(window), nextPreference);
	};

	const theme = themeLabels[preference];
	const Icon = theme.icon;
	const label = `当前主题：${theme.current}。切换为${theme.next}模式`;

	return (
		<button
			type="button"
			className="theme-toggle"
			aria-label={label}
			title={label}
			onClick={handleClick}
		>
			<Icon aria-hidden="true" size={16} />
		</button>
	);
}
