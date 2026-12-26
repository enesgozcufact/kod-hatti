'use client';

import { useState } from 'react';
import { Kod, Kutu } from '@/bilesenler/Parcalar';

const durumlar = ['bekliyor', 'üretimde', 'teslim'];

// Gerçek bir component: aşağıdaki kartların hepsi bundan çıkar
function UrunKarti({ ad, durum, yuvarlak, vurgu }) {
  return (
    <div className={`urun-karti ${vurgu ? 'yeni' : ''}`} style={{ borderRadius: yuvarlak ? 22 : 2 }}>
      <strong>{ad || '(boş)'}</strong>
      <span>{durum}</span>
    </div>
  );
}

function Sahne({ olay }) {
  const [kartlar, setKartlar] = useState([{ ad: 'Kapak', durum: 'bekliyor' }, { ad: 'Kasa', durum: 'üretimde' }]);
  const [yuvarlak, setYuvarlak] = useState(false);
  const [degisen, setDegisen] = useState([]);      // son değişen kartlar
  const [yanan, setYanan] = useState([]);

  function propsDegistir(i, yeni) {
    setKartlar(kartlar.map((k, n) => (n === i ? { ...k, ...yeni } : k)));
    setDegisen([i]); setYanan([10 + i]);
    olay('prop');
  }
  function kalipDegistir() {
    setYuvarlak(!yuvarlak);
    setDegisen(kartlar.map((_, i) => i)); setYanan([2]);
    olay('kalip');
  }
  function kartEkle() {
    setKartlar([...kartlar, { ad: 'Bidon', durum: 'bekliyor' }]);
    setDegisen([kartlar.length]); setYanan([10 + kartlar.length]);
    olay('yeni');
  }

  const kod = [
    ['function UrunKarti({ ad, durum }) {', 'kalıp: dışarıdan ad ve durum alır'],
    ['  return ('],
    [`    <div style={{ borderRadius: ${yuvarlak ? 22 : 2} }}>`, 'kalıbın şekli'],
    ['      <strong>{ad}</strong>', 'gelen ad buraya yazılır'],
    ['      <span>{durum}</span>'],
    ['    </div>'],
    ['  );'],
    ['}'],
    [''],
    ['', 'Kalıbın kullanıldığı yer'],
    ...kartlar.map((k) => [`<UrunKarti ad="${k.ad}" durum="${k.durum}" />`]),
  ];

  return (
    <>
      <div className="kumanda">
        <button onClick={kalipDegistir}>Kalıbın köşesini değiştir</button>
        <button disabled={kartlar.length > 3} onClick={kartEkle}>Aynı kalıptan bir tane daha bas</button>
      </div>
      <div className="kart-sirasi">
        {kartlar.map((k, i) => (
          <Kutu key={i} baslik={`${i + 1}. kart`}>
            <label>ad <input value={k.ad} maxLength={12} onChange={(e) => propsDegistir(i, { ad: e.target.value })} /></label>
            <label>durum
              <select value={k.durum} onChange={(e) => propsDegistir(i, { durum: e.target.value })}>
                {durumlar.map((d) => <option key={d}>{d}</option>)}
              </select>
            </label>
            <UrunKarti {...k} yuvarlak={yuvarlak} vurgu={degisen.includes(i)} />
          </Kutu>
        ))}
      </div>
      <Kod dosya="UrunKarti.jsx" satirlar={kod} aktif={yanan} />
    </>
  );
}

const ders = {
  Sahne,
  nedir: 'React’te ekran, component denen parçalardan kurulur. Component, ekran parçası döndüren bir fonksiyondur. Props ise ona dışarıdan verdiğin bilgidir.',
  benzetme: 'Component bir kalıp, props ise kalıba koyduğun malzemedir. Malzemeyi değiştirirsen tek parça, kalıbı değiştirirsen o kalıptan çıkan bütün parçalar değişir.',
  gorevler: [
    { soru: '1. kartın adını değiştirirsen hangi kartlar değişir?', secenekler: ['Yalnızca 1. kart', 'Hepsi, çünkü aynı component'], dogru: 0, olay: 'prop', yap: '1. kartın “ad” kutusuna başka bir şey yaz.', aciklama: 'Her kullanım kendi props’unu alır. Kodda da yalnızca o satır değişti, kalıba dokunulmadı.' },
    { soru: 'Peki kalıbın kendisini değiştirirsen?', secenekler: ['Yalnızca ilk kart değişir', 'Bütün kartlar birden değişir'], dogru: 1, olay: 'kalip', yap: '“Kalıbın köşesini değiştir”e bas.', aciklama: 'Kod tek yerde yazılı olduğu için tek değişiklik her yere yansır. Component kullanmanın en büyük kazancı budur.' },
    { soru: 'Üçüncü kart için ne kadar kod yazmak gerekir?', secenekler: ['Bütün fonksiyonu kopyalamak', 'Tek satır'], dogru: 1, olay: 'yeni', yap: '“Aynı kalıptan bir tane daha bas”a bas ve kodun altına bak.', aciklama: '<UrunKarti ... /> satırı yeterli. Listelerde bu satırı da elle yazmayız, map her kayıt için üretir.' },
  ],
  ozet: ['Component: ekran parçası döndüren fonksiyon.', 'Props: dışarıdan verilen bilgi.', 'Bir kez yaz, farklı bilgilerle çok kez kullan.'],
};

export default ders;
