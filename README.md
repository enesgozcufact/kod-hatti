# Kod Hattı

Web geliştirme konularını görerek ve deneyerek öğreten oyun. Her derste önce ne olacağını tahmin eder, sonra düğmeye basar ve değişikliği ekranda izlersin. O değişikliği yapan kod satırı da aynı anda yanar.

**Site:** https://enesgozcufact.github.io/kod-hatti/

## Dersler

1. Node.js ve Express: sunucu, adres, 404
2. REST API: GET, POST, PATCH, DELETE ve durum kodları
3. Component ve props
4. State ve OEE hesaplayıcı
5. CSS: seçici, padding, flex
6. Next.js: klasör = adres, `page.js`, `route.js`, `'use client'`
7. Yapay zekâ entegrasyonu: istek yolu ve API anahtarı (temsili)

## Bilgisayarda çalıştırma

```bash
npm install     # paketleri indirir
npm run dev     # http://localhost:3000
```

## Yeni ders ekleme

1. `dersler/liste.js`: haritaya bir satır ekle (`slug`, `baslik`, `kisa`).
2. `dersler/yeni-ders.js`: mevcut bir dersi (en kısası `css.js`) kopyala, `Sahne` ve `gorevler` kısmını değiştir.
3. `dersler/index.js`: yeni dosyayı içeri al ve listeye ekle.

Sahne, bir şey olunca `olay('ad')` çağırır. Görevdeki `olay` aynı adı taşıyorsa görev tamamlanır.

## Klasörler

- `app/`: sayfalar ve CSS
- `bilesenler/`: harita, oyun kuralı, taşıma bandı, kod kutusu
- `dersler/`: ders içerikleri ve sahneler
- `.github/workflows/`: `main` değişince siteyi GitHub Pages'te yayınlar

## Sıradaki ders fikirleri

Veritabanı, Git ve GitHub, giriş yapma (kimlik doğrulama), TypeScript

Kullanılanlar: Next.js, React, düz CSS. İlerleme yalnızca kendi tarayıcında saklanır.
