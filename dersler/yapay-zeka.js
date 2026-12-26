'use client';

import { useState } from 'react';
import { Bant, Kod, Kutu, bekle } from '@/bilesenler/Parcalar';

function Sahne({ olay }) {
  const [urun, setUrun] = useState('Kapak');
  const [yer, setYer] = useState('sunucu');        // anahtar: sunucu | ekran | yok
  const [paket1, setPaket1] = useState(null);
  const [paket2, setPaket2] = useState(null);
  const [not, setNot] = useState(null);
  const [yanan, setYanan] = useState([]);
  const [mesgul, setMesgul] = useState(false);

  async function tasi(ayarla, yazi, yon, kotu) {
    ayarla({ no: Date.now(), yazi, yon, kotu });
    await bekle(1000);
    ayarla(null);
  }

  async function notYaz() {
    const ad = urun.trim() || 'Kapak';
    setMesgul(true); setNot(null); setYanan([1]);
    await tasi(setPaket1, ad, 'git');
    setYanan([2, 3]);
    const anahtarVar = yer !== 'yok';
    await tasi(setPaket2, anahtarVar ? 'prompt + anahtar' : 'prompt', 'git');
    setYanan([4, 5]);
    await tasi(setPaket2, anahtarVar ? 'cevap' : 'reddedildi', 'don', !anahtarVar);
    setYanan([anahtarVar ? 7 : 9]);
    await tasi(setPaket1, anahtarVar ? '200' : '500', 'don', !anahtarVar);
    setNot(anahtarVar
      ? { yazi: `${ad} için: Sevkiyattan önce yüzeyde çizik ve çapak kontrolü yapın.` }
      : { yazi: 'Hata: yapay zekâ cevap vermedi', kotu: true });
    setMesgul(false);
    olay(yer === 'ekran' ? 'sizdi' : anahtarVar ? 'yazdi' : 'anahtarsiz');
  }

  function yerDegistir(yeni) {
    setYer(yeni); setNot(null); setYanan(yeni === 'sunucu' ? [2] : []);
    if (yeni === 'ekran') olay('gorundu');
  }

  return (
    <>
      <div className="kumanda">
        <label>Ürün <input value={urun} maxLength={12} onChange={(e) => setUrun(e.target.value)} /></label>
        <button className="ana" disabled={mesgul} onClick={notYaz}>Not yaz</button>
        <label>API anahtarı
          <select value={yer} disabled={mesgul} onChange={(e) => yerDegistir(e.target.value)}>
            <option value="sunucu">sunucuda (.env.local)</option>
            <option value="yok">hiç yok</option>
            <option value="ekran">ekran kodunda</option>
          </select>
        </label>
      </div>
      <div className="uclu">
        <Kutu baslik="Ekran" className={yer === 'ekran' ? 'tehlike' : ''}>
          {not ? <div className={`cevap ${not.kotu ? 'kotu' : ''}`}><p>{not.yazi}</p></div> : <p className="bos">Henüz not yok</p>}
          {yer === 'ekran' && <div className="anahtar acikta">Anahtar: ornek-123<small>F12’ye basan herkes görür</small></div>}
        </Kutu>
        <Bant paket={paket1} />
        <Kutu baslik="Senin sunucun">
          <div className="kayit">/api/not</div>
          {yer === 'sunucu' && <div className="anahtar">Anahtar: •••••<small>dışarıdan görünmez</small></div>}
        </Kutu>
        <Bant paket={paket2} />
        <Kutu baslik="Yapay zekâ modeli"><p className="bos">Prompt alır, metin üretir</p></Kutu>
      </div>
      <p className="bant-not">Bu sahne temsilidir: cevap hazır metindir, gerçek bir modele istek gitmez.</p>
      <Kod dosya="app/api/not/route.js (kısaltılmış)" aktif={yanan} satirlar={[
        ['export async function POST(request) {'],
        ['  const gelen = await request.json();', 'ekrandan gelen ürün adı'],
        ['  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });', 'gizli anahtar'],
        ['  try {'],
        ['    const cevap = await ai.interactions.create({', 'modele gönder ve bekle'],
        ["      model: 'gemini-3.8-flash', input: `\"${gelen.urun}\" için uyarı yaz` });", 'prompt'],
        [''],
        ['    return Response.json({ not: cevap.output_text });', 'metni ekrana yolla'],
        ['  } catch (hata) {'],
        ["    return Response.json({ hata: 'cevap vermedi' }, { status: 500 });", 'bir şey ters giderse'],
        ['  }'],
        ['}'],
      ]} />
    </>
  );
}

const ders = {
  Sahne,
  nedir: 'LLM, verdiğin yazılı isteği (prompt) alıp metin üreten modeldir. Entegrasyon, programının bu modele API ile istek atmasıdır. API anahtarı, isteğin senden geldiğini kanıtlar.',
  benzetme: 'Anahtar şirket kartı gibidir. Kartı satın alma sorumlusu (sunucu) taşır; vitrine (ekrana) koyarsan gelen geçen senin hesabından harcar.',
  gorevler: [
    { soru: '“Not yaz”a basınca ekran modele doğrudan mı gider?', secenekler: ['Evet, doğrudan', 'Hayır, önce senin sunucuna'], dogru: 1, olay: 'yazdi', yap: 'anahtar sunucudayken “Not yaz”a bas ve paketin yolunu izle.', aciklama: 'Ekran yalnızca ürün adını yolladı. Prompt’u ve anahtarı sunucu ekledi, modelin cevabını da ekrana o iletti.' },
    { soru: 'Anahtar hiç yoksa ne olur?', secenekler: ['Model yine cevap verir', 'Model reddeder, ekranda hata görünür'], dogru: 1, olay: 'anahtarsiz', yap: 'anahtarı “hiç yok” yap ve “Not yaz”a bas.', aciklama: 'İstek reddedildi, try içindeki kod yarıda kaldı ve catch çalıştı. Bu sayede program çökmedi, düzgün bir hata mesajı döndü.' },
    { soru: 'Anahtarı ekran koduna yazarsan kim görebilir?', secenekler: ['Yalnızca sen', 'Siteyi açan herkes'], dogru: 1, olay: 'gorundu', yap: 'anahtarın yerini “ekran kodunda” yap.', aciklama: 'Ekran kodu ziyaretçinin bilgisayarına iner, F12 ile okunur. Anahtarı bu yüzden .env.local dosyasında tuttuk ve GitHub’a yüklemedik.' },
  ],
  ozet: ['Yol: ekran, sunucu, model ve aynı yoldan geri.', 'Anahtar yalnızca sunucuda durur.', 'Dış servis hata verebilir, try / catch bunun içindir.'],
};

export default ders;
