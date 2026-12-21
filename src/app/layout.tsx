import type { Metadata, Viewport } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { cookies } from 'next/headers'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'
import ui from '@/styles/ui.module.scss'
import AppHeaders from '@/components/AppHeaders'
import PageTransitions from '@/components/PageTransitions'
import ScrollReveal from '@/components/ScrollReveal'
import { ThemeProvider } from '@/hooks/ThemeContext';
import { Themes, isLightTheme, themeColors } from '@/constants/themes'
import { headline, siteName, siteUrl } from '@/utils/site'

const inter = Inter({ subsets: ['latin'], variable: '--font-body' })
const heading = Space_Grotesk({ subsets: ['latin'], variable: '--font-heading' })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // pages give a short title; the name is added after it
  title: { default: `${siteName} | ${headline}`, template: `%s | ${siteName}` },
  description: 'Work history, education and personal projects of Deuvarney, a software engineer building web and desktop applications.',
  applicationName: `${siteName}'s Portfolio`,
  openGraph: { type: 'website', siteName: `${siteName}'s Portfolio`, locale: 'en_US' },
  twitter: { card: 'summary_large_image' },
}

// the address bar and scroll bars follow the theme
export function generateViewport(): Viewport {
  const theme = cookies().get('theme')?.value || Themes.TWILIGHT
  return {
    themeColor: themeColors[theme as Themes] ?? themeColors[Themes.TWILIGHT],
    colorScheme: isLightTheme(theme) ? 'light' : 'dark',
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const cookieStore = cookies()
  const theme = cookieStore.get('theme')?.value || Themes.TWILIGHT;

  return (
    <html lang="en">
      <body className={`${inter.className} ${inter.variable} ${heading.variable} app-theme-${theme}`}>
        <a href="#main" className={ui.skipLink}>Skip to content</a>
        <ThemeProvider serverTheme={theme}>
            <AppHeaders>
              {children}
            </AppHeaders>
            <ScrollReveal />
            <PageTransitions />
        </ThemeProvider>
        {/* visitor counts and real-visitor speed; they only report once deployed on Vercel */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
