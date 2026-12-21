import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'

export const metadata: Metadata = {
  title: 'Deepak Singh | AI / ML Developer',
  description:
    "Deepak Singh's AI/ML, IoT & Software Engineering portfolio — 13 featured builds across Machine Learning, Computer Vision, Embedded IoT Hardware, and Full-Stack Web.",
  keywords: [
    'Deepak Singh',
    'AI Developer',
    'Machine Learning Engineer',
    'Data Science',
    'Python',
    'Computer Vision',
    'YOLO',
    'Scikit-learn',
    'GLS University',
    'Ahmedabad',
  ],
  authors: [{ name: 'Deepak Singh' }],
  creator: 'Deepak Singh',
  metadataBase: new URL('https://deepak-ai-lab.vercel.app'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://deepak-ai-lab.vercel.app',
    title: 'Deepak Singh | AI / ML Developer',
    description:
      "Explore Deepak Singh's 13 deployed AI, Machine Learning, Computer Vision, IoT Hardware, and Web projects.",
    siteName: 'DEEPAK SINGH',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Deepak Singh | AI / ML Developer',
    description:
      "Explore Deepak Singh's 13 deployed AI, Machine Learning, Computer Vision, IoT Hardware, and Web projects.",
  },
  icons: {
    icon: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" data-theme="obsidian" suppressHydrationWarning>
      <body className="bg-black text-white antialiased selection:bg-[#ff3b1d]/35 selection:text-white">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
