import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import './globals.css';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import ReactQueryProvider from './ReactQueryProvider';

export const metadata: Metadata = {
  title: {
    template: '%s | Coasting',
    default: 'Coasting',
  },
  description: 'My personal platform',
  icons: {
    icon: [
      {
        media: '(prefers-color-scheme: light)',
        url: '/sparkle_light.svg',
        href: '/sparkle_light.svg',
      },
      {
        media: '(prefers-color-scheme: dark)',
        url: '/sparkle_dark.svg',
        href: '/sparkle_dark.svg',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} font-sans tracking-tight`}>
        <ReactQueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            <TooltipProvider>{children}</TooltipProvider>
          </ThemeProvider>
          <Toaster />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
