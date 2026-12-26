'use client';

import { useState } from 'react';
import { Bant, Kod, Kutu, bekle } from '@/bilesenler/Parcalar';

const kapilar = { '/merhaba': 'Selam!', '/hakkinda': 'İş Emri API' };

const kod = [
  ["const express = require('express');", 'Express paketini çağır'],
  ['const app = express();', 'uygulamayı oluştur'],
  [''],
  ["app.get('/merhaba', (req, res) => {", 'bu adrese istek gelirse'],
  ["  res.send('Selam!');", 'bu cevabı gönder'],
  ['});'],
  ["app.get('/hakkinda', (req, res) => {"],
  ["  res.send('İş Emri API');"],
  ['});'],
  [''],
  ['app.listen(3000);', '3000 numaralı kapıda beklemeye başla'],
];

function Sahne({ olay }) {
  const [acik, setAcik] = useState(false);
  const [adres, setAdres] = useState('/merhaba');
  const [paket, setPaket] = useState(null);
  const [cevap, setCevap] = useState(null);
  const [yanan, setYanan] = useState([]);
  const [mesgul, setMesgul] = useState(false);

  async function gonder() {
    setMesgul(true); setCevap(null); setYanan([]);
    setPaket({ no: Date.now(), yazi: `GET ${adres}`, yon: 'git' });
    await bekle(1000);

    if (!acik) {
      setPaket(null);
      setCevap({ kod: 'Bağlanılamadı', yazi: 'Adreste kimse dinlemiyor.', kotu: true });
      olay('kapali');
    } else {
      const bulunan = kapilar[adres];
      setYanan(adres === '/merhaba' ? [3, 4] : adres === '/hakkinda' ? [6, 7] : []);
      setPaket({ no: Date.now(), yazi: bulunan ? '200' : '404', yon: 'don', kotu: !bulunan });
      await bekle(1000);
      setPaket(null);
      setCevap(bulunan ? { kod: '200', yazi: bulunan } : { kod: '404', yazi: `Cannot GET ${adres}`, kotu: true });
      olay(bulunan ? 'bulundu' : 'yok');
    }
    setMesgul(false);
  }

  return (
    <>
      <div className="kumanda">
        <button disabled={mesgul} aria-pressed={acik} onClick={() => { setAcik(!acik); setYanan(acik ? [] : [10]); setCevap(null); }}>
          {acik ? 'Sunucuyu durdur (Ctrl+C)' : 'node server.js çalıştır'}
        </button>
        <label>Adres
          <select value={adres} onChange={(e) => setAdres(e.target.value)}>
            <option>/merhaba</option><option>/hakkinda</option><option>/kampanya</option>
          </select>
        </label>
        <button className="ana" disabled={mesgul} onClick={gonder}>İstek gönder</button>
      </div>
      <div className="karsilikli">
        <Kutu baslik="Tarayıcı">
          {cevap ? <div className={`cevap ${cevap.kotu ? 'kotu' : ''}`}><b>{cevap.kod}</b><p>{cevap.yazi}</p></div> : <p className="bos">Henüz cevap yok</p>}
        </Kutu>
        <Bant paket={paket} />
        <Kutu baslik={acik ? 'Sunucu dinliyor' : 'Sunucu kapalı'} className={acik ? '' : 'kapali'}>
          {Object.keys(kapilar).map((k) => <div key={k} className={`kayit ${acik && adres === k && yanan.length > 1 ? 'yeni' : ''}`}>{k}</div>)}
        </Kutu>
      </div>
      <Kod dosya="server.js" satirlar={kod} aktif={yanan} />
    </>
  );
}

const ders = {
  Sahne,
  nedir: 'Node.js, JavaScript’i tarayıcının dışında çalıştırır. Express ise Node.js’e kurulan bir pakettir ve sunucu yazmayı kolaylaştırır. Sunucu, gelen isteği bekleyip cevap veren programdır.',
  benzetme: 'Sunucuyu bir depo gibi düşün: her adres ayrı bir kapıdır. Depo kapalıysa ya da öyle bir kapı yoksa malı alamazsın.',
  gorevler: [
    { soru: 'Sunucu kapalıyken istek gönderirsen ne olur?', secenekler: ['404 cevabı gelir', 'Hiç cevap gelmez, bağlantı kurulamaz', 'Sunucu kendiliğinden açılır'], dogru: 1, olay: 'kapali', yap: 'sunucuyu açmadan “İstek gönder”e bas.', aciklama: '404 bile bir cevaptır ve onu sunucu verir. Program çalışmıyorsa cevap verecek kimse yoktur. Bu yüzden önce node server.js yazıyoruz.' },
    { soru: 'Sunucu açıkken /merhaba adresine istek gidince hangi kod çalışır?', secenekler: ['Yalnızca /merhaba için yazılan kısım', 'Dosyadaki bütün app.get’ler', 'En alttaki satır'], dogru: 0, olay: 'bulundu', yap: 'sunucuyu çalıştır, /merhaba seçiliyken istek gönder ve yanan satırlara bak.', aciklama: 'Express adrese bakar, eşleşen kapıyı bulur ve yalnızca onun içindeki kodu çalıştırır. res.send cevabı geri yollar.' },
    { soru: 'Kodda olmayan /kampanya adresini istersen?', secenekler: ['Sunucu çöker', 'Boş sayfa gelir', '404 gelir: böyle bir adres yok'], dogru: 2, olay: 'yok', yap: 'adresi /kampanya yap ve istek gönder.', aciklama: 'Sunucu ayakta ve cevap veriyor, ama eşleşen kapı bulamadı. 404 bunu anlatır. Kodda hiçbir satırın yanmadığına dikkat et.' },
  ],
  ozet: ['Node.js çalıştırır, Express kolaylaştırır.', 'app.get(adres, ...) bir kapı açar.', 'Cevap hiç yoksa sunucu kapalıdır, 404 varsa adres yanlıştır.'],
};

export default ders;
