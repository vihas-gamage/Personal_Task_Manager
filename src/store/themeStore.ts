import { create } from 'zustand';

type Theme = 'light' | 'dark';

const THEME_KEY = 'taskflow-theme';

// Read the saved theme. If nothing is saved, or the value is broken, use light.
function loadTheme(): Theme {
    try {
        const saved = localStorage.getItem(THEME_KEY);
        if (saved === 'dark' || saved === 'light') {
            return saved;
        }
    } catch {
        // localStorage can be blocked by the browser, so we just use the default.
    }
    return 'light';
}

// Put the theme on the <html> tag, so the CSS can react to it.
function applyTheme(theme: Theme) {
    document.documentElement.dataset.theme = theme;
}

interface ThemeState {
    theme: Theme;
    setTheme: (theme: Theme) => void;
}

const startTheme = loadTheme();
applyTheme(startTheme);

export const useThemeStore = create<ThemeState>((set) => ({
    theme: startTheme,

    setTheme: (theme) => {
        try {
            localStorage.setItem(THEME_KEY, theme);
        } catch {
            // If saving fails, the theme still changes for this visit.
        }
        applyTheme(theme);
        set({ theme: theme });
    },
}));