'use client';

import Link from 'next/link';
import { liste } from '@/dersler/liste';
import { useIlerleme } from './ilerleme';
import Resim from './Resim';

export default function Harita() {
  const ilerleme = useIlerleme();
  const siradaki = liste.find((d) => !(d.slug in ilerleme))?.slug;

  return (
    <ol className="hat-haritasi">
      {liste.map((ders) => {
        const bitti = ders.slug in ilerleme;
        const durum = bitti ? 'bitti' : ders.slug === siradaki ? 'siradaki' : 'bekliyor';
        return (
          <li key={ders.slug}>
            <Link href={`/ders/${ders.slug}`} className={`istasyon ${durum}`}>
              <span className="lamba" aria-hidden="true" />
              <span className="makine"><Resim slug={ders.slug} /></span>
              <span className="bant-parca" aria-hidden="true" />
              <span className="etiket">
                <strong>{ders.baslik}</strong>
                <span>{ders.kisa}</span>
                <span className="durum">
                  {bitti ? `Bitti, ${ilerleme[ders.slug]} doğru tahmin` : durum === 'siradaki' ? 'Buradan başla' : 'Bekliyor'}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
