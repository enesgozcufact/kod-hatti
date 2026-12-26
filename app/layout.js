import '@fontsource/barlow/400.css';
import '@fontsource/barlow/600.css';
import '@fontsource/barlow-semi-condensed/700.css';
import './globals.css';

export const metadata = {
  title: 'Kod Hattı',
  description: 'Web geliştirmeyi görerek ve deneyerek öğreten oyun.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
