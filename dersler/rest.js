'use client';

import { useState } from 'react';
import { Bant, Kod, Kutu, bekle } from '@/bilesenler/Parcalar';

const ilkListe = [{ id: 1, urun: 'Kapak', durum: 'bekliyor' }, { id: 2, urun: 'Kasa', durum: 'bekliyor' }];

const kod = [
  ["app.get('/is-emirleri', (req, res) => {"],
  ['  res.json(isEmirleri);', 'listeyi olduğu gibi döndür'],
  ['});'],
  ["app.post('/is-emirleri', (req, res) => {"],
  ["  if (!req.body?.urun) return res.status(400).send('urun zorunlu');", 'boşsa dur'],
  ['  isEmirleri.push(yeni);', 'listeye ekle'],
  ['  res.status(201).json(yeni);', '201: oluşturuldu'],
  ['});'],
  ["app.patch('/is-emirleri/:id', (req, res) => {"],
  ['  emir.durum = req.body.durum;', 'yalnızca durumu değiştir'],
  ['  res.json(emir);'],
  ['});'],
  ["app.delete('/is-emirleri/:id', (req, res) => {"],
  ['  isEmirleri.splice(sira, 1);', 'o kaydı çıkar'],
  ['  res.json(silinen);'],
  ['});'],
];

function Liste({ kayitlar, vurgu }) {
  if (!kayitlar.length) return <p className="bos">Liste boş</p>;
  return kayitlar.map((k) => (
    <div key={k.id} className={`kayit ${vurgu === k.id ? 'yeni' : ''}`}>{k.id}. {k.urun}<small>{k.durum}</small></div>
  ));
}

function Sahne({ olay }) {
  const [sunucu, setSunucu] = useState(ilkListe);
  const [ekran, setEkran] = useState([]);
  const [urun, setUrun] = useState('Bidon');
  const [vurgu, setVurgu] = useState(null);
  const [paket, setPaket] = useState(null);
  const [yanan, setYanan] = useState([]);
  const [sonuc, setSonuc] = useState('Henüz istek yok');
  const [mesgul, setMesgul] = useState(false);
  const son = sunucu.at(-1);

  // Her istek aynı yolu izler: git, sunucuda işlen, cevapla dön
  async function istek(yazi, isle) {
    setMesgul(true); setVurgu(null); setYanan([]);
    setPaket({ no: Date.now(), yazi, yon: 'git' });
    await bekle(1000);
    const c = isle();
    setYanan(c.satir);
    setPaket(null);
    await bekle(500);
    setPaket({ no: Date.now(), yazi: c.kod, yon: 'don', kotu: c.kod >= 400 });
    await bekle(1000);
    setPaket(null);
    c.bitince?.();
    setSonuc(`${c.kod}: ${c.not}`);
    setMesgul(false);
    olay(c.olay);
  }

  const getir = () => istek('GET', () => ({ kod: 200, satir: [0, 1], not: 'liste geldi', olay: 'get', bitince: () => setEkran(sunucu) }));
  const ekle = () => istek(`POST ${urun.trim() || '(boş)'}`, () => {
    if (!urun.trim()) return { kod: 400, satir: [4], not: 'ürün adı eksik', olay: 'bos' };
    const yeni = { id: (son?.id ?? 0) + 1, urun: urun.trim(), durum: 'bekliyor' };
    setSunucu([...sunucu, yeni]); setVurgu(yeni.id);
    return { kod: 201, satir: [5, 6], not: 'kayıt oluşturuldu', olay: 'post' };
  });
  const guncelle = () => istek(`PATCH /${son?.id ?? 1}`, () => {
    if (!son) return { kod: 404, satir: [8], not: 'kayıt yok', olay: 'yok' };
    setSunucu(sunucu.map((k) => (k === son ? { ...k, durum: 'üretimde' } : k))); setVurgu(son.id);
    return { kod: 200, satir: [9, 10], not: 'durum değişti', olay: 'patch' };
  });
  const sil = () => istek(`DELETE /${son?.id ?? 1}`, () => {
    if (!son) return { kod: 404, satir: [12], not: 'kayıt yok', olay: 'yok' };
    setSunucu(sunucu.slice(0, -1));
    return { kod: 200, satir: [13, 14], not: 'kayıt silindi', olay: 'delete' };
  });
  function yenidenBaslat() {
    setSunucu(ilkListe); setVurgu(null); setYanan([]);
    setSonuc('Sunucu yeniden başladı');
    olay('yeniden');
  }

  return (
    <>
      <div className="kumanda">
        <button className="ana" disabled={mesgul} onClick={getir}>GET listele</button>
        <label>Ürün <input value={urun} maxLength={12} onChange={(e) => setUrun(e.target.value)} /></label>
        <button disabled={mesgul || sunucu.length > 5} onClick={ekle}>POST ekle</button>
        <button disabled={mesgul} onClick={guncelle}>PATCH sonuncuyu güncelle</button>
        <button disabled={mesgul} onClick={sil}>DELETE sonuncuyu sil</button>
        <button disabled={mesgul} onClick={yenidenBaslat}>Sunucuyu yeniden başlat</button>
      </div>
      <div className="karsilikli">
        <Kutu baslik="Ekran"><Liste kayitlar={ekran} /></Kutu>
        <div><Bant paket={paket} /><p className="bant-not">{sonuc}</p></div>
        <Kutu baslik="Sunucudaki liste"><Liste kayitlar={sunucu} vurgu={vurgu} /></Kutu>
      </div>
      <Kod dosya="server.js (kısaltılmış)" satirlar={kod} aktif={yanan} />
    </>
  );
}

const ders = {
  Sahne,
  nedir: 'REST, bir API’nin düzenidir. Adres neyle ilgilendiğini (/is-emirleri), istek türü ise ne yapmak istediğini söyler: GET oku, POST ekle, PATCH güncelle, DELETE sil.',
  benzetme: 'Depoya aynı kapıdan farklı formlarla gidersin: sayım formu, giriş formu, düzeltme formu, çıkış formu.',
  gorevler: [
    { soru: 'GET gönderince sunucudaki liste değişir mi?', secenekler: ['Evet, liste ekrana taşınır', 'Hayır, yalnızca okunur'], dogru: 1, olay: 'get', yap: '“GET listele”ye bas ve iki kutuyu karşılaştır.', aciklama: 'GET bir kopya getirir. Sunucudaki liste yerinde kalır, ekranda onun aynısı belirir.' },
    { soru: 'POST ile ürün ekledin. Ekrandaki liste kendiliğinden yenilenir mi?', secenekler: ['Evet, ikisi bağlıdır', 'Hayır, yeniden GET gerekir'], dogru: 1, olay: 'post', yap: '“POST ekle”ye bas. Yeni kayıt hangi kutuda çıkıyor?', aciklama: 'Kayıt yalnızca sunucuya eklendi, ekranda hâlâ eski kopya var. İş emri uygulamasında ekle() içinde getir() çağırmamızın nedeni buydu.' },
    { soru: 'Ürün kutusu boşken POST gönderirsen?', secenekler: ['400 döner, liste değişmez', 'Adsız bir kayıt eklenir', '404 döner'], dogru: 0, olay: 'bos', yap: 'ürün kutusunu temizle ve “POST ekle”ye bas.', aciklama: 'if satırı eksik veriyi yakaladı ve push satırına hiç gelinmedi. 400, “isteğin hatalı” demektir; 404 ise “aradığın şey yok”.' },
    { soru: 'PATCH kaydın nesini değiştirir?', secenekler: ['Kaydı silip yenisini ekler', 'Yalnızca gönderdiğin alanı'], dogru: 1, olay: 'patch', yap: '“PATCH sonuncuyu güncelle”ye bas ve sunucudaki son kayda bak.', aciklama: 'Ürün adı ve numarası aynı kaldı, yalnızca durum “üretimde” oldu.' },
    { soru: 'Sunucu yeniden başlarsa eklediklerine ne olur?', secenekler: ['Kaybolur, ilk listeye döner', 'Kaldığı yerden devam eder'], dogru: 0, olay: 'yeniden', yap: '“Sunucuyu yeniden başlat”a bas.', aciklama: 'Liste programın belleğindeydi. Program kapanınca bellek de silinir. Kalıcı olması için veritabanı gerekir; bu, hattın ileriki istasyonlarından biri olabilir.' },
  ],
  ozet: ['GET okur, POST ekler, PATCH günceller, DELETE siler.', '200 tamam, 201 oluşturuldu, 400 eksik istek, 404 bulunamadı.', 'Ekran ile sunucu ayrı kopyalar tutar.'],
};

export default ders;
