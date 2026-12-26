'use client';

import { useState } from 'react';
import { Kod, Kutu } from '@/bilesenler/Parcalar';

function Sahne({ olay }) {
  const [renk, setRenk] = useState('#17525a');
  const [kose, setKose] = useState(0);
  const [bosluk, setBosluk] = useState(8);
  const [yon, setYon] = useState('row');
  const [yanan, setYanan] = useState([]);

  function degistir(ayarla, deger, satir, ad) {
    ayarla(deger); setYanan([satir]); olay(ad);
  }

  const kod = [
    ['.dugme {', 'class’ı "dugme" olan her şey'],
    [`  background: ${renk};`, 'arka plan rengi'],
    [`  border-radius: ${kose}px;`, 'köşe yuvarlaklığı'],
    [`  padding: ${bosluk}px;`, 'yazı ile kenar arasındaki boşluk'],
    ['}'],
    ['.kutu {'],
    ['  display: flex;', 'içindekileri diz'],
    [`  flex-direction: ${yon};`, yon === 'row' ? 'yan yana' : 'alt alta'],
    ['}'],
  ];
  const stil = { background: renk, borderRadius: kose, padding: bosluk };

  return (
    <>
      <div className="ikili">
        <Kutu baslik="Ayarlar">
          <label>background <input type="color" value={renk} onChange={(e) => degistir(setRenk, e.target.value, 1, 'renk')} /></label>
          <label>border-radius {kose}px <input type="range" min="0" max="40" value={kose} onChange={(e) => degistir(setKose, Number(e.target.value), 2, 'kose')} /></label>
          <label>padding {bosluk}px <input type="range" min="0" max="36" value={bosluk} onChange={(e) => degistir(setBosluk, Number(e.target.value), 3, 'bosluk')} /></label>
          <button onClick={() => degistir(setYon, yon === 'row' ? 'column' : 'row', 7, 'yon')}>flex-direction: {yon === 'row' ? 'column' : 'row'} yap</button>
        </Kutu>
        <Kutu baslik="Sonuç">
          <div className="css-alan" style={{ flexDirection: yon }}>
            {['Ekle', 'Getir'].map((yazi) => <div key={yazi} className="css-dugme" style={stil}><span>{yazi}</span></div>)}
          </div>
        </Kutu>
      </div>
      <Kod dosya="stil.css" satirlar={kod} aktif={yanan} />
    </>
  );
}

const ders = {
  Sahne,
  nedir: 'HTML ekranda ne olduğunu, CSS nasıl göründüğünü söyler. Bir CSS kuralı iki parçadır: kime uygulanacağı (.dugme) ve hangi özelliğin ne olacağı (padding: 8px).',
  benzetme: 'HTML ürünün kendisi, CSS boyası ve ambalajıdır. Ambalajı değiştirmek ürünün içindekini değiştirmez.',
  gorevler: [
    { soru: '.dugme kuralında köşeyi yuvarlatırsan kaç düğme değişir?', secenekler: ['Yalnızca ilki', 'İkisi de'], dogru: 1, olay: 'kose', yap: 'border-radius kaydırıcısını sağa çek.', aciklama: 'İki düğmenin de class’ı “dugme”. Baştaki nokta “bu class’a sahip olanların hepsi” demektir.' },
    { soru: 'padding artınca yazı büyür mü?', secenekler: ['Evet, her şey büyür', 'Hayır, yazının çevresindeki boşluk büyür'], dogru: 1, olay: 'bosluk', yap: 'padding kaydırıcısını oynat. Kesikli çizgi yazının sınırını gösterir.', aciklama: 'Padding iç boşluktur. Yazının boyutunu font-size belirler. Elemanın dışındaki boşluğun adı ise margin.' },
    { soru: 'Düğmeleri alt alta dizmek için hangi kuralı değiştirmek gerekir?', secenekler: ['İçinde durdukları .kutu’yu', 'Her düğmeyi ayrı ayrı'], dogru: 0, olay: 'yon', yap: '“flex-direction: column yap”a bas ve yanan satıra bak.', aciklama: 'Diziliş, içindekilerin değil onları saran kutunun işidir. display: flex kutuya “içindekileri ben dizeceğim” dedirtir.' },
  ],
  ozet: ['.isim, o class’a sahip bütün elemanları seçer.', 'padding iç, margin dış boşluktur.', 'Dizilişi saran kutu belirler: display: flex.'],
};

export default ders;
