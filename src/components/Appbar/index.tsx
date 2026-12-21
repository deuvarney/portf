import * as React from 'react';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Tooltip from '@mui/material/Tooltip';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import HomeIcon from '@mui/icons-material/HomeOutlined';
import WorkIcon from '@mui/icons-material/WorkOutline';
import SchoolIcon from '@mui/icons-material/SchoolOutlined';
import CodeIcon from '@mui/icons-material/Code';
import MailIcon from '@mui/icons-material/MailOutline';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import TwilightIcon from '@mui/icons-material/WbTwilight';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

import Nudge from '@/components/Nudge';
import { LightThemeContext } from '@/hooks/ThemeContext';
import { Themes } from '@/constants/themes';
import styles from './styles.module.scss';
import Wordmark from './Wordmark';
import { themeActs, themePayoffs } from './themeNudge';

const pages = [
  { name: 'Home', href: '/home', Icon: HomeIcon },
  { name: 'Work History', href: '/history', Icon: WorkIcon },
  { name: 'Education', href: '/education', Icon: SchoolIcon },
  { name: 'Projects', href: '/projects', Icon: CodeIcon },
  { name: 'Contact', href: '/contact', Icon: MailIcon },
];

const themeIcons = {
  [Themes.LIGHT]: { Icon: Brightness7Icon, label: 'Light Mode' },
  [Themes.TWILIGHT]: { Icon: TwilightIcon, label: 'Twilight Mode' },
  [Themes.DARK]: { Icon: DarkModeIcon, label: 'Dark Mode' },
};

function ThemeToggle() {
  const { theme, toggleTheme } = React.useContext(LightThemeContext);
  const { Icon, label } = themeIcons[theme] || themeIcons[Themes.DARK];
  // the theme button only asks for attention where there is a sky to change
  const onHome = usePathname() === '/home';

  return (
    <Nudge id="theme" acts={themeActs} payoff={themePayoffs[theme]} enabled={onHome}>
      <Tooltip title={label}>
        <IconButton onClick={() => toggleTheme()} color="inherit" aria-label={`Switch theme, now ${label}`}>
          <Icon key={theme} className={styles.themeIcon} />
        </IconButton>
      </Tooltip>
    </Nudge>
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
        <Wordmark />

        <nav className={styles.nav} aria-label="Main">
          {pages.map(({ name, href }) => (
            <Link key={href} href={href} className={styles.navLink} aria-current={isActive(href) ? 'page' : undefined}>
              {name}
            </Link>
          ))}
        </nav>

        <ThemeToggle />

        <div className={styles.menuButton}>
          <IconButton color="inherit" aria-label="open menu" aria-expanded={Boolean(anchorEl)} onClick={(event) => setAnchorEl(event.currentTarget)}>
            {anchorEl ? <CloseIcon /> : <MenuIcon />}
          </IconButton>
        </div>
        {/* a full-width sheet under the header */}
        <Menu
          anchorReference="anchorPosition"
          anchorPosition={{ top: 65, left: 0 }}
          marginThreshold={0}
          open={Boolean(anchorEl)}
          onClose={closeMenu}
          className={styles.menuRoot}
          disableScrollLock // done in CSS, see .menuRoot
          slotProps={{ paper: { className: styles.menuSheet } }}
        >
          {pages.map(({ name, href, Icon }) => (
            <MenuItem key={href} component={Link} href={href} selected={isActive(href)} onClick={closeMenu} className={styles.menuItem}>
              <Icon />
              {name}
            </MenuItem>
          ))}
        </Menu>
      </div>
    </header>
  );
}
export default ResponsiveAppBar;
