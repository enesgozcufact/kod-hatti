'use client';

import { useState } from 'react';
import { Kod, Kutu } from '@/bilesenler/Parcalar';

function Sahne({ olay }) {
  const [klasor, setKlasor] = useState(false);
  const [sayfa, setSayfa] = useState(false);
  const [cakisma, setCakisma] = useState(false);
  const [istemci, setIstemci] = useState(true);
  const [adres, setAdres] = useState('/iletisim');
  const [ekran, setEkran] = useState(null);

  function git() {
    if (cakisma) {
      setEkran({ hata: true, baslik: 'Derleme hatası', yazi: 'Conflicting route and page at /api/is-emirleri' });
      return olay('cakisma');
    }
    if (adres === '/is-emirleri' && !istemci) {
      setEkran({ hata: true, baslik: 'Derleme hatası', yazi: 'useState yalnızca Client Component içinde çalışır. “use client” satırı eksik.' });
      return olay('istemci');
    }
    if (adres === '/iletisim' && !(klasor && sayfa)) {
      setEkran({ hata: true, baslik: '404', yazi: 'Bu sayfa bulunamadı.' });
      return olay(klasor ? 'sayfasiz' : 'yok');
    }
    const sonuc = {
      '/': ['Ana sayfa', 'app/page.js'],
      '/iletisim': ['İletişim', 'app/iletisim/page.js'],
      '/is-emirleri': ['İş emirleri', 'app/is-emirleri/page.js'],
      '/api/is-emirleri': ['[{"id":1,"urun":"bidon"}]', 'app/api/is-emirleri/route.js'],
    }[adres];
    setEkran({ baslik: sonuc[0], yazi: `Bunu gösteren dosya: ${sonuc[1]}`, dosya: sonuc[1] });
    olay(adres === '/iletisim' ? 'acildi' : 'diger');
  }

  const Dosya = ({ yol, ad, derin, yeni }) => (
    <li style={{ paddingLeft: derin * 20 }} className={ekran?.dosya === yol ? 'acik' : yeni ? 'taze' : ''}>{ad}</li>
  );

  return (
    <>
      <div className="kumanda">
        <button aria-pressed={klasor} onClick={() => { setKlasor(!klasor); setSayfa(false); setEkran(null); }}>{klasor ? 'iletisim klasörünü sil' : 'iletisim klasörü aç'}</button>
        <button disabled={!klasor} aria-pressed={sayfa} onClick={() => { setSayfa(!sayfa); setEkran(null); }}>{sayfa ? 'İçinden page.js’i sil' : 'İçine page.js koy'}</button>
        <button aria-pressed={cakisma} onClick={() => { setCakisma(!cakisma); setEkran(null); }}>{cakisma ? 'api klasöründen page.js’i sil' : 'api klasörüne page.js koy'}</button>
        <button aria-pressed={istemci} onClick={() => { setIstemci(!istemci); setEkran(null); }}>{istemci ? '‘use client’ satırını sil' : '‘use client’ satırını ekle'}</button>
      </div>
      <div className="ikili">
        <Kutu baslik="Proje klasörü">
          <ul className="agac">
            {Dosya({ ad: 'app/', derin: 0 })}
            {Dosya({ ad: 'page.js', derin: 1, yol: 'app/page.js' })}
            {klasor && Dosya({ ad: 'iletisim/', derin: 1, yeni: true })}
            {sayfa && Dosya({ ad: 'page.js', derin: 2, yol: 'app/iletisim/page.js', yeni: true })}
            {Dosya({ ad: 'is-emirleri/', derin: 1 })}
            {Dosya({ ad: 'page.js', derin: 2, yol: 'app/is-emirleri/page.js' })}
            {Dosya({ ad: 'api/is-emirleri/', derin: 1 })}
            {Dosya({ ad: 'route.js', derin: 2, yol: 'app/api/is-emirleri/route.js' })}
            {cakisma && Dosya({ ad: 'page.js', derin: 2, yeni: true })}
          </ul>
        </Kutu>
        <Kutu baslik="Tarayıcı">
          <div className="adres-cubugu">
            <label>Adres
              <select value={adres} onChange={(e) => setAdres(e.target.value)}>
                <option>/iletisim</option><option>/</option><option>/is-emirleri</option><option>/api/is-emirleri</option>
              </select>
            </label>
            <button className="ana" onClick={git}>Git</button>
          </div>
          {ekran ? <div className={`cevap ${ekran.hata ? 'kotu' : ''}`}><b>{ekran.baslik}</b><p>{ekran.yazi}</p></div> : <p className="bos">Bir adrese git</p>}
        </Kutu>
      </div>
      <Kod dosya="app/is-emirleri/page.js" aktif={istemci ? [] : [0]} satirlar={[
        istemci ? ["'use client';", 'bu dosya tarayıcıda da çalışsın'] : ['', '(satır silindi)'],
        ["import { useState } from 'react';"],
        [''],
        ['export default function IsEmirleri() {'],
        ['  const [liste, setListe] = useState([]);', 'state tarayıcıda yaşar'],
        ['  return <h1>İş emirleri</h1>;'],
        ['}'],
      ]} />
    </>
  );
}

const ders = {
  Sahne,
  nedir: 'Next.js, React’in üzerine kurulu bir çatıdır. Adresleri tek tek yazmazsın: app içinde açtığın klasörün adı adres olur. page.js ekran gösterir, route.js API’dir.',
  benzetme: 'Express’te her kapıyı kendin açıyordun. Next.js’te rafı yerleştirmen yeterli, kapı kendiliğinden açılıyor.',
  gorevler: [
    { soru: 'Yalnızca iletisim klasörünü açtın, içi boş. /iletisim açılır mı?', secenekler: ['Evet, boş sayfa gelir', 'Hayır, 404 gelir'], dogru: 1, olay: 'sayfasiz', yap: '“iletisim klasörü aç”a bas, sonra /iletisim adresine git.', aciklama: 'Klasör adresin adını belirler, sayfayı ise page.js gösterir. İçinde page.js yoksa adres de yoktur.' },
    { soru: 'İçine page.js koyunca başka bir yere adres yazman gerekir mi?', secenekler: ['Hayır, sayfa hemen açılır', 'Evet, app.get gibi bir satır gerekir'], dogru: 0, olay: 'acildi', yap: '“İçine page.js koy”a bas ve yeniden git.', aciklama: 'Next.js klasörlere bakıp adresi kendisi kurdu. Sana Express’teki app.get satırını yazdırmayan özellik bu.' },
    { soru: 'route.js olan klasöre page.js de koyarsan?', secenekler: ['İkisi birlikte çalışır', 'Hata verir'], dogru: 1, olay: 'cakisma', yap: '“api klasörüne page.js koy”a bas ve herhangi bir adrese git.', aciklama: 'Aynı adres hem ekran hem API olamaz, Next.js hangisini vereceğini bilemez. Biz de bu hatayı yaşamıştık.' },
    { soru: 'useState kullanan sayfadan ‘use client’ satırını silersen?', secenekler: ['Hata verir', 'Bir şey değişmez', 'Sayfa yavaşlar'], dogru: 0, olay: 'istemci', yap: 'api klasöründeki page.js’i sil, ‘use client’ satırını sil ve /is-emirleri adresine git.', aciklama: 'Next.js’te sayfalar varsayılan olarak sunucuda çalışır. Orada tıklama ve state yoktur. ‘use client’ bu dosyayı tarayıcıya da gönderir; siteyi yayınlamakla ilgisi yoktur.' },
  ],
  ozet: ['Klasör adı adres olur.', 'page.js ekran, route.js API.', 'Tıklama ya da useState varsa ‘use client’ gerekir.'],
};

export default ders;
