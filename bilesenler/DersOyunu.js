'use client';

import { useEffect, useReducer } from 'react';
import Link from 'next/link';
import { dersler } from '@/dersler';
import { kaydet } from './ilerleme';

const baslangic = { sira: 0, secim: null, yapildi: false, dogru: 0 };

// Oyunun kuralı: tahmin et, dene, sonucu gör, sıradakine geç
function oyun(durum, hamle) {
  const gorev = hamle.gorevler?.[durum.sira];
  switch (hamle.tur) {
    case 'tahmin':
      return { ...durum, secim: hamle.secim, dogru: durum.dogru + (hamle.secim === gorev.dogru ? 1 : 0) };
    case 'olay':                                 // sahnede bir şey oldu
      return durum.secim !== null && gorev?.olay === hamle.ad ? { ...durum, yapildi: true } : durum;
    case 'sonraki':
      return { ...durum, sira: durum.sira + 1, secim: null, yapildi: false };
    default:
      return baslangic;
  }
}

export default function DersOyunu({ slug, baslik, sonraki }) {
  const { nedir, benzetme, gorevler, ozet, Sahne } = dersler[slug];
  const [durum, hamle] = useReducer(oyun, baslangic);
  const { sira, secim, yapildi, dogru } = durum;
  const gorev = gorevler[sira];
  const bitti = sira === gorevler.length;

  useEffect(() => {
    if (bitti) kaydet(slug, dogru);
  }, [bitti, slug, dogru]);

  return (
    <>
      <header className="ders-bas">
        <h1>{baslik}</h1>
        <div>
          <p>{nedir}</p>
          <p className="benzetme">{benzetme}</p>
        </div>
      </header>

      <div className="oyun">
        <section className="gorev" aria-live="polite">
          <p className="adim">{bitti ? 'Bütün görevler bitti' : `Görev ${sira + 1} / ${gorevler.length}`}</p>

          {bitti ? (
            <>
              <h2>{gorevler.length} tahminden {dogru} tanesi doğru</h2>
              <p>Aklında kalması gerekenler:</p>
              <ul className="ozet">{ozet.map((m) => <li key={m}>{m}</li>)}</ul>
              <p>Sahne açık, istediğin gibi oynayabilirsin.</p>
              <div className="dugmeler">
                {sonraki
                  ? <Link className="ana" href={`/ders/${sonraki.slug}`}>Sıradaki: {sonraki.baslik}</Link>
                  : <Link className="ana" href="/">Hatta dön</Link>}
                <button onClick={() => hamle({ tur: 'bastan' })}>Baştan oyna</button>
              </div>
            </>
          ) : (
            <>
              <h2>{gorev.soru}</h2>
              <div className="secenekler">
                {gorev.secenekler.map((yazi, i) => {
                  let sinif = secim === i ? 'secili' : '';
                  if (yapildi && i === gorev.dogru) sinif = 'dogru';
                  else if (yapildi && i === secim) sinif = 'yanlis';
                  return (
                    <button key={yazi} className={sinif} disabled={secim !== null} aria-pressed={secim === i}
                      onClick={() => hamle({ tur: 'tahmin', secim: i, gorevler })}>
                      {yazi}
                    </button>
                  );
                })}
              </div>

              {secim !== null && !yapildi && <p className="yap"><strong>Şimdi dene:</strong> {gorev.yap}</p>}

              {yapildi && (
                <div className="sonuc">
                  <h3>{secim === gorev.dogru ? 'Doğru tahmin' : 'Farklı çıktı'}</h3>
                  <p>{gorev.aciklama}</p>
                  <button className="ana" onClick={() => hamle({ tur: 'sonraki' })}>
                    {sira + 1 === gorevler.length ? 'Dersi bitir' : 'Sonraki görev'}
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        <fieldset className="sahne" disabled={secim === null && !bitti}>
          <legend>{secim === null && !bitti ? 'Sahne, tahminini seçince açılır' : 'Sahne açık'}</legend>
          <Sahne olay={(ad) => hamle({ tur: 'olay', ad, gorevler })} />
        </fieldset>
      </div>
    </>
  );
}
