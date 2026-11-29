import { Geist, Geist_Mono } from 'next/font/google';
import type { Metadata } from 'next';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const DESCRIPTION = 'A personal React component library. Install the components you need, own the source code, and build from there.';
const SITE_URL    = 'https://ui.ryangarfinkel.dev';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | DaFink UI',
    default: 'DaFink UI',
  },
  description: DESCRIPTION,
  applicationName: 'DaFink UI',
  keywords: [
    'react', 'component library', 'design system', 'tailwind', 'tailwind v4',
    'ui components', 'accessible', 'next.js', 'open source',
    'headless', 'radix', 'react components', 'typescript',
    'wcag', 'keyboard navigation', 'dark mode', 'theming', 'css variables',
  ],
  authors: [{ name: 'DaFink UI', url: 'https://github.com/RyanGarfinkel/DaFinkUI' }],
  openGraph: {
    title: 'DaFink UI',
    description: DESCRIPTION,
    type: 'website',
    url: SITE_URL,
    siteName: 'DaFink UI',
  },
  twitter: {
    card: 'summary',
    title: 'DaFink UI',
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

// Applied before first paint. Reading the theme on the server would make every page dynamic.
const THEME_SCRIPT = `
  try
  {
    const stored = localStorage.getItem('theme');
    const dark = stored ? stored === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', dark);
  }
  catch {}
`;

const RootLayout = ({ children }: Readonly<{ children: React.ReactNode; }>) => {
  return (
    <html
      lang='en'
      suppressHydrationWarning
      className={[
        geistSans.variable,
        geistMono.variable,
        'h-full antialiased',
      ].join(' ')}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className='min-h-full bg-surface text-text'>{children}</body>
    </html>
  );
};

export default RootLayout;
