'use client';

import { useState } from 'react';
import { Kod, Kutu } from '@/bilesenler/Parcalar';

const kod = [
  ['function Sayac() {', 'ekran her yenilendiğinde baştan çalışır'],
  ['  let normal = 0;', 'sıradan değişken'],
  ['  const [state, setState] = useState(0);', 'React’in hatırladığı değer'],
  [''],
  ['  <button onClick={() => { normal = normal + 1; }}>', 'React’in haberi olmaz'],
  ['  <button onClick={() => setState(state + 1)}>', 'React’e haber verir, ekran yenilenir'],
  ['}'],
  [''],
  ['const oee = (kullanilabilirlik * performans * kalite) / 10000;', 'her yenilemede yeniden hesaplanır'],
];

const alanlar = [['kullanilabilirlik', 'Kullanılabilirlik'], ['performans', 'Performans'], ['kalite', 'Kalite']];

function Sahne({ olay }) {
  // Sıradan değişkeni göstermek için bellekteki değeri ayrıca tutuyoruz
  const [bellek, setBellek] = useState(0);
  const [state, setState] = useState(0);
  const [cizim, setCizim] = useState(1);
  const [oran, setOran] = useState({ kullanilabilirlik: 90, performans: 95, kalite: 98 });
  const [yanan, setYanan] = useState([]);
  const oee = (oran.kullanilabilirlik * oran.performans * oran.kalite) / 10000;

  function normalArtir() {
    setBellek(bellek + 1); setYanan([4]);
    olay('normal');
  }
  function stateArtir() {
    setState(state + 1); setBellek(0); setCizim(cizim + 1); setYanan([0, 1, 2, 5]);
    olay('state');
  }
  function oranDegistir(ad, deger) {
    setOran({ ...oran, [ad]: deger }); setYanan([8]);
    olay('oee');
  }

  return (
    <>
      <div className="ikili">
        <Kutu baslik="Sıradan değişken">
          <div className="gostergeler">
            <div><small>Bellekte</small><b key={bellek} className="sayi">{bellek}</b></div>
            <div><small>Ekranda</small><b className="sayi buyuk">0</b></div>
          </div>
          <button onClick={normalArtir}>normal + 1</button>
        </Kutu>
        <Kutu baslik="State">
          <div className="gostergeler">
            <div><small>Bellekte</small><b className="sayi">{state}</b></div>
            <div><small>Ekranda</small><b key={cizim} className={`sayi buyuk ${cizim > 1 ? 'parla' : ''}`}>{state}</b></div>
          </div>
          <button className="ana" onClick={stateArtir}>setState(state + 1)</button>
        </Kutu>
      </div>
      <p className="bant-not">Sayaç component’i {cizim} kez çizildi.</p>

      <Kutu baslik="OEE hesaplayıcı">
        <div className="oee">
          <div>
            {alanlar.map(([ad, yazi]) => (
              <label key={ad}>{yazi} %{oran[ad]}
                <input type="range" min="0" max="100" value={oran[ad]} onChange={(e) => oranDegistir(ad, Number(e.target.value))} />
              </label>
            ))}
          </div>
          <div className="oee-sonuc"><small>OEE</small><b>%{oee.toFixed(1)}</b><span className="cubuk"><span style={{ width: `${oee}%` }} /></span></div>
        </div>
      </Kutu>
      <Kod dosya="Sayac.jsx (kısaltılmış)" satirlar={kod} aktif={yanan} />
    </>
  );
}

const ders = {
  Sahne,
  nedir: 'State, bir component’in kendi hafızasıdır. useState iki şey verir: değerin kendisi ve onu değiştiren fonksiyon. O fonksiyonu çağırınca React ekranı yeniden çizer.',
  benzetme: 'Tezgâhın yanındaki deftere sayı yazarsan üretim panosu değişmez. State, panoya bağlı sayaçtır: sen artırınca herkes görür.',
  gorevler: [
    { soru: 'Sıradan bir değişkeni artırırsan ekrandaki sayı ne olur?', secenekler: ['O da artar', 'Aynı kalır'], dogru: 1, olay: 'normal', yap: '“normal + 1”e birkaç kez bas, bellek ile ekranı karşılaştır.', aciklama: 'Değer bellekte arttı ama React’in haberi olmadı, ekranı yeniden çizmedi.' },
    { soru: 'State’i artırınca sol taraftaki sıradan değişkene ne olur?', secenekler: ['Sıfırlanır', 'Değerini korur', 'O da bir artar'], dogru: 0, olay: 'state', yap: '“normal + 1”e bas, sonra “setState(state + 1)”e bas.', aciklama: 'Ekran yenilenirken fonksiyon baştan çalışır, let normal = 0 satırı da yeniden işler. State ise React’in elinde olduğu için korunur.' },
    { soru: 'Yalnızca kaliteyi düşürürsen OEE kendiliğinden değişir mi?', secenekler: ['Hayır, “hesapla” düğmesi gerekir', 'Evet'], dogru: 1, olay: 'oee', yap: 'kalite kaydırıcısını sola çek.', aciklama: 'Kaydırıcı state’i değiştirir, component baştan çalışır, oee satırı da yeniden hesaplanır. OEE’yi ayrıca state’te tutmaya gerek yok.' },
  ],
  ozet: ['State değişir, ekran yeniden çizilir.', 'Sıradan değişken ekranı yenilemez, yenilenince de sıfırlanır.', 'Props dışarıdan gelir, state içeride tutulur.'],
};

export default ders;
