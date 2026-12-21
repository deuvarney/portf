export enum Themes {
    LIGHT = 'light',
    TWILIGHT = 'twilight',
    DARK = 'dark',
}

// The page color of each theme, for the browser's address bar and scroll bars (see `--bg` in globals.css)
export const themeColors = {
    [Themes.LIGHT]: '#f5f7fb',
    [Themes.TWILIGHT]: '#12131f',
    [Themes.DARK]: '#0b0d12',
};

export const isLightTheme = (theme: string) => theme === Themes.LIGHT;

