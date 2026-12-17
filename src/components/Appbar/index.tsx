import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Tooltip from '@mui/material/Tooltip';
import MenuIcon from '@mui/icons-material/Menu';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import TwilightIcon from '@mui/icons-material/WbTwilight';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

import { LightThemeContext } from '@/hooks/ThemeContext';
import { Themes } from '@/constants/themes';
import styles from './styles.module.scss';

const pages = [['Home', '/home'], ['Work History', '/history'], ['Education', '/education'], ['Projects', '/projects'], ['Contact', '/contact']];

const themeIcons = {
  [Themes.LIGHT]: { Icon: Brightness7Icon, label: 'Light Mode' },
  [Themes.TWILIGHT]: { Icon: TwilightIcon, label: 'Twilight Mode' },
  [Themes.DARK]: { Icon: DarkModeIcon, label: 'Dark Mode' },
};

function ThemeToggle() {
  const { theme, toggleTheme } = React.useContext(LightThemeContext);
  const { Icon, label } = themeIcons[theme] || themeIcons[Themes.DARK];

  return (
    <Tooltip title={label}>
      <IconButton onClick={() => toggleTheme()} color="inherit" aria-label="switch theme">
        <Icon key={theme} className={styles.themeIcon} />
      </IconButton>
    </Tooltip>
  )
}

function ResponsiveAppBar() {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const pathname = usePathname() || '';
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const closeMenu = () => setAnchorEl(null);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/home" className={styles.wordmark}>
          Deuvarney<span>.</span>
        </Link>

        <nav className={styles.nav} aria-label="Main">
          {pages.map(([name, href]) => (
            <Link key={href} href={href} className={styles.navLink} aria-current={isActive(href) ? 'page' : undefined}>
              {name}
            </Link>
          ))}
        </nav>

        <ThemeToggle />

        <div className={styles.menuButton}>
          <IconButton color="inherit" aria-label="open menu" onClick={(event) => setAnchorEl(event.currentTarget)}>
            <MenuIcon />
          </IconButton>
        </div>
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={closeMenu}>
          {pages.map(([name, href]) => (
            <MenuItem key={href} component={Link} href={href} selected={isActive(href)} onClick={closeMenu}>
              {name}
            </MenuItem>
          ))}
        </Menu>
      </div>
    </header>
  );
}
export default ResponsiveAppBar;
