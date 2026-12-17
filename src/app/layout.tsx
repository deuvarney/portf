import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import { cookies } from 'next/headers'
import './globals.css'
import AppHeaders from '@/components/AppHeaders'
import PageTransitions from '@/components/PageTransitions'
import ScrollReveal from '@/components/ScrollReveal'
import { ThemeProvider } from '@/hooks/ThemeContext';
import { Themes } from '@/constants/themes'

const inter = Inter({ subsets: ['latin'], variable: '--font-body' })
const heading = Space_Grotesk({ subsets: ['latin'], variable: '--font-heading' })

export const metadata: Metadata = {
  title: 'Deuvarney\'s Portfolio',
  description: 'Work history, education and personal projects of Deuvarney.',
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
        <ThemeProvider serverTheme={theme}>
            <AppHeaders>
              {children}
            </AppHeaders>
            <ScrollReveal />
            <PageTransitions />
        </ThemeProvider>
      </body>
    </html>
  )
}
