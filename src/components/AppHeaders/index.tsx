'use client'

import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import ResponsiveAppBar from '@/components/Appbar';
import { LightThemeContext } from '@/hooks/ThemeContext';
import { useContext, useEffect } from 'react';
import useBodyClass from '@/hooks/UseBodyClass';
import { Themes, isLightTheme, themeColors } from '@/constants/themes';
// import styles from './styles.module.scss';

const buildTheme = (mode: 'light' | 'dark') => createTheme({
  palette: {
    mode,
    primary: { main: mode === 'dark' ? '#6cc8ff' : '#1458c9' },
  },
  typography: { fontFamily: 'var(--font-body), sans-serif' },
});

const darkTheme = buildTheme('dark');
const lightTheme = buildTheme('light');


function AppHeaders({children}) {
    const {theme} = useContext(LightThemeContext);
    const bodyClassTheme = `app-theme-${theme}`;
    const {updateBodyClass} = useBodyClass(bodyClassTheme);

    useEffect(() => {
        updateBodyClass(bodyClassTheme)
    }, [bodyClassTheme])
    // the address bar and scroll bars follow the theme (the server sets them for the first load)
    useEffect(() => {
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColors[theme] ?? themeColors[Themes.TWILIGHT]);
        document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', isLightTheme(theme) ? 'light' : 'dark');
    }, [theme]);
    const lightDarkTheme = theme === Themes.DARK || theme === Themes.TWILIGHT ? darkTheme : lightTheme;

    return (
        <ThemeProvider theme={lightDarkTheme}>
            <CssBaseline />
            <ResponsiveAppBar/>
            {children}
        </ThemeProvider>
    );
    

}

export default AppHeaders;