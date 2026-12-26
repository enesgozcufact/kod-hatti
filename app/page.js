import Harita from '@/bilesenler/Harita';

export default function AnaSayfa() {
  return (
    <main className="sayfa">
      <h1 className="dev">Kodun ne yaptığını gör</h1>
      <p className="giris">
        Her istasyonda önce ne olacağını tahmin et, sonra düğmeye bas ve ekranda neyin
        değiştiğini izle. O değişikliği yapan kod satırı da aynı anda yanar.
      </p>
      <Harita />
    </main>
  );
}
