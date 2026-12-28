import type { Metadata } from 'next';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-800-italic.css';
import '@fontsource/barlow/latin-500.css';
import '@fontsource/barlow/latin-700.css';
import '@fontsource/anton/latin-400.css';
import './globals.css';
import './zine.css';

export const metadata: Metadata = {
  title: 'Afterglow Circuit — Skate Prism Bay',
  description: 'A free, open-world inline skating adventure. Chain tricks, paint murals and throw a festival across Prism Bay. Play in your browser.',
  icons: { icon: '/icon.png' },
  openGraph:{
    type:'website',title:'Afterglow Circuit',description:'Skate, paint and throw a festival across Prism Bay.',
    images:['https://nearbycoder.github.io/afterglow-circuit/og.png']
  },
  twitter:{card:'summary_large_image',title:'Afterglow Circuit',images:['https://nearbycoder.github.io/afterglow-circuit/og.png']},
};

export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
