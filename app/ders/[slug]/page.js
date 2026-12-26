import Link from 'next/link';
import { liste } from '@/dersler/liste';
import DersOyunu from '@/bilesenler/DersOyunu';

export const dynamicParams = false;

// Listedeki her ders için bir sayfa üretilir
export function generateStaticParams() {
  return liste.map((ders) => ({ slug: ders.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: `${liste.find((d) => d.slug === slug).baslik} | Kod Hattı` };
}

export default async function DersSayfasi({ params }) {
  const { slug } = await params;
  const sira = liste.findIndex((d) => d.slug === slug);

  return (
    <main className="sayfa">
      <Link href="/" className="geri">Hatta dön</Link>
      <DersOyunu key={slug} slug={slug} baslik={liste[sira].baslik} sonraki={liste[sira + 1]} />
    </main>
  );
}
