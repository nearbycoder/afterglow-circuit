import type { Metadata } from 'next';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-800-italic.css';
import '@fontsource/barlow/latin-500.css';
import '@fontsource/barlow/latin-700.css';
import '@fontsource/anton/latin-400.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'Afterglow Circuit — Skate Prism Bay',
  description: 'A free, open-world inline skating adventure. Chain tricks, paint murals and throw a festival across Prism Bay. Play in your browser.',
  icons: { icon: '/icon.png' },
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
