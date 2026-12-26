// Bütün sahnelerin ortak parçaları

export const bekle = (ms) => new Promise((bitir) => setTimeout(bitir, ms));

// Kod kutusu. satirlar: [kod, yorum] çiftleri, aktif: yanacak satır numaraları (0'dan başlar)
export function Kod({ dosya, satirlar, aktif = [] }) {
  return (
    <figure className="kod">
      <figcaption>{dosya}</figcaption>
      <pre>
        {satirlar.map(([kod, yorum], i) => (
          <span key={i} className={aktif.includes(i) ? 'satir yanan' : 'satir'}>
            {kod || ' '}{yorum && <i>{kod ? '  ' : ''}{'// ' + yorum}</i>}
          </span>
        ))}
      </pre>
    </figure>
  );
}

// Taşıma bandı. paket: { no, yazi, yon: 'git' | 'don', kotu }
export function Bant({ paket }) {
  return (
    <div className="bant">
      {paket && (
        <span key={paket.no} className={`paket ${paket.yon} ${paket.kotu ? 'kotu' : ''}`}>
          <span>{paket.yazi}</span>
        </span>
      )}
    </div>
  );
}

export function Kutu({ baslik, children, className = '' }) {
  return (
    <section className={`kutu ${className}`}>
      <h3>{baslik}</h3>
      {children}
    </section>
  );
}
