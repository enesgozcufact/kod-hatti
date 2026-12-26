// İstasyonların küçük çizimleri. Çizimi olmayan yeni ders kutu gösterir.
const cizimler = {
  sunucu: <><rect x="14" y="8" width="52" height="16" rx="2" /><rect x="14" y="30" width="52" height="16" rx="2" /><circle className="v" cx="23" cy="16" r="3" /><circle className="v" cx="23" cy="38" r="3" /><path className="c" d="M34 16h24M34 38h24" /></>,
  rest: <><rect x="6" y="10" width="22" height="34" rx="2" /><rect x="52" y="10" width="22" height="34" rx="2" /><path className="k" d="M31 20h16m-5-5 5 5-5 5M49 35H33m5-5-5 5 5 5" /></>,
  props: <><path d="M22 4h36v14H48v6H32v-6H22z" /><rect className="v" x="6" y="32" width="18" height="14" rx="2" /><rect x="31" y="32" width="18" height="14" rx="7" /><rect className="v" x="56" y="32" width="18" height="14" rx="2" /></>,
  state: <><rect x="10" y="8" width="60" height="38" rx="3" /><path className="c" d="M18 38a22 22 0 0 1 44 0" /><path className="s" d="M40 38 53 22" /></>,
  css: <><rect x="8" y="12" width="28" height="30" /><rect className="v" x="44" y="12" width="28" height="30" rx="12" /></>,
  nextjs: <><path d="M8 10h22l5 6h37v30H8z" /><path className="c" d="M18 28h30M18 36h20" /></>,
  'yapay-zeka': <><circle className="v" cx="26" cy="27" r="13" /><circle cx="26" cy="27" r="5" /><path className="k" d="M39 27h33v10M60 27v8" /></>,
};

export default function Resim({ slug }) {
  return (
    <svg viewBox="0 0 80 54" className="resim" aria-hidden="true">
      {cizimler[slug] ?? <rect x="20" y="10" width="40" height="34" rx="3" />}
    </svg>
  );
}
