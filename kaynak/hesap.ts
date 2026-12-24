/* Örnek hukuk hesaplama araçları. Oran ve tutarlar Aralık 2026 itibarıyla. */
export type Val = string | number | boolean;
export type Vals = Record<string, Val>;
export type Field = {
  k: string; l: string; t: "money" | "num" | "date" | "select" | "check";
  d: Val; min?: number; max?: number; step?: number; unit?: string; o?: [string, string][]; h?: string;
  show?: (v: Vals) => boolean;
};
export type Row = { l: string; v: string; s?: boolean };
export type Out = { label: string; n?: number; text?: string; unit?: string; rows: Row[]; bars?: { l: string; v: number; t: string }[]; warn?: string };
export type Tool = { id: string; name: string; short: string; cat: string; fields: Field[]; run: (v: Vals) => Out; note: string };

const DAY = 86400000;
const N = (x: Val) => { const n = Number(x); return Number.isFinite(n) ? Math.max(0, n) : 0; };
const nf = new Intl.NumberFormat("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const tl = (n: number) => nf.format(Math.round(n * 100) / 100) + " TL";
export const pct = (n: number) => "%" + new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 2 }).format(n);
const D = (s: Val) => { const t = Date.parse(String(s) + "T00:00:00Z"); return Number.isNaN(t) ? null : t; };
const AY = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
const GUN = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
export const fd = (t: number, g = false) => { const x = new Date(t); return `${x.getUTCDate()} ${AY[x.getUTCMonth()]} ${x.getUTCFullYear()}${g ? ", " + GUN[x.getUTCDay()] : ""}`; };
const addM = (t: number, m: number) => { const x = new Date(t); const d = x.getUTCDate(); const y = new Date(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + m, 1)); const last = new Date(Date.UTC(y.getUTCFullYear(), y.getUTCMonth() + 1, 0)).getUTCDate(); return Date.UTC(y.getUTCFullYear(), y.getUTCMonth(), Math.min(d, last)); };
export function span(a: number, b: number) { let m = 0; while (addM(a, m + 1) <= b) m++; return { y: Math.floor(m / 12), m: m % 12, d: Math.round((b - addM(a, m)) / DAY), tm: m }; }
const spanT = (s: { y: number; m: number; d: number }) => [s.y && `${s.y} yıl`, s.m && `${s.m} ay`, s.d && `${s.d} gün`].filter(Boolean).join(" ") || "0 gün";
const gunT = (n: number) => { const y = Math.floor(n / 365), m = Math.floor((n % 365) / 30), d = (n % 365) % 30; return spanT({ y, m, d }); };
const bad = (warn: string): Out => ({ label: "Sonuç", text: "Bilgileri kontrol edin", rows: [], warn });

const DAMGA = 0.00759;
export const TAVAN: [string, number][] = [["2024-01-01", 35058.58], ["2024-07-01", 41828.42], ["2025-01-01", 46655.43], ["2025-07-01", 53919.68], ["2026-01-01", 64948.77], ["2026-07-01", 73729.87]];
export const YASAL: [string, number][] = [["2006-01-01", 9], ["2024-06-01", 24], ["2026-07-31", 31], ["2027-01-01", 29.4]];
export const TICARI: [string, number][] = [["2017-01-01", 9.75], ["2018-07-01", 19.5], ["2020-01-01", 13.75], ["2021-01-01", 16.75], ["2022-01-01", 15.75], ["2023-01-01", 10.75], ["2023-07-01", 16.75], ["2024-01-01", 44.25], ["2024-07-01", 51.75], ["2025-01-01", 49.25], ["2025-07-01", 44.25], ["2026-01-01", 39.75], ["2027-01-01", 37.75]];
const DILIM: [number, number][] = [[800000, 16], [800000, 15], [1600000, 14], [1600000, 13], [2400000, 11], [3200000, 8], [4000000, 5], [4800000, 3], [5600000, 2], [Infinity, 1]];

const giris: Field = { k: "g", l: "İşe giriş tarihi", t: "date", d: "2021-03-01" };
const cikis: Field = { k: "c", l: "İşten çıkış tarihi", t: "date", d: "2026-12-15" };
const vergi: Field = { k: "v", l: "Gelir vergisi dilimi", t: "select", d: "15", o: [["15", "%15"], ["20", "%20"], ["27", "%27"], ["35", "%35"], ["40", "%40"]] };

function kidem(v: Vals): Out {
  const a = D(v.g), b = D(v.c); if (a === null || b === null || b <= a) return bad("Çıkış tarihi giriş tarihinden sonra olmalı.");
  const s = span(a, b); const hit = [...TAVAN].reverse().find(([d]) => D(d)! <= b);
  if (!hit) return bad("Bu örnek araç 2024 ve sonrasındaki çıkışları hesaplar.");
  const u = N(v.u), esas = Math.min(u, hit[1]); const kat = s.y + s.m / 12 + s.d / 365;
  const br = esas * kat, dv = br * DAMGA;
  const w = s.tm < 12 ? "Kıdem tazminatı için aynı işverende en az 1 yıl çalışmış olmak gerekir." : b >= D("2027-01-01")! ? "2027 tavanı bu araca henüz girilmedi, son bilinen tavan kullanıldı." : u > hit[1] ? "Ücretiniz tavanı aştığı için hesap tavan üzerinden yapıldı." : undefined;
  if (s.tm < 12) return { label: "Net kıdem tazminatı", n: 0, unit: "TL", rows: [{ l: "Çalışma süresi", v: spanT(s) }], warn: w };
  return { label: "Net kıdem tazminatı", n: br - dv, unit: "TL", warn: w, rows: [{ l: "Çalışma süresi", v: spanT(s) }, { l: "Uygulanan tavan", v: tl(hit[1]) }, { l: "Hesaba esas ücret", v: tl(esas) }, { l: "Brüt tazminat", v: tl(br) }, { l: "Damga vergisi", v: "− " + tl(dv) }] };
}
function ihbar(v: Vals): Out {
  const a = D(v.g), b = D(v.c); if (a === null || b === null || b <= a) return bad("Çıkış tarihi giriş tarihinden sonra olmalı.");
  const s = span(a, b); const hf = s.tm < 6 ? 2 : s.tm < 18 ? 4 : (s.tm < 36 || (s.tm === 36 && s.d === 0)) ? 6 : 8;
  const br = N(v.u) / 30 * hf * 7, gv = br * N(v.v) / 100, dv = br * DAMGA;
  return { label: "Net ihbar tazminatı", n: br - gv - dv, unit: "TL", rows: [{ l: "Çalışma süresi", v: spanT(s) }, { l: "İhbar süresi", v: `${hf} hafta (${hf * 7} gün)` }, { l: "Brüt tazminat", v: tl(br) }, { l: "Gelir vergisi", v: "− " + tl(gv) }, { l: "Damga vergisi", v: "− " + tl(dv) }] };
}
function izin(v: Vals): Out {
  const y = N(v.y), h = y < 1 ? 0 : y <= 5 ? 14 : y < 15 ? 20 : 26; const hak = h && v.yas ? Math.max(20, h) : h;
  const gun = N(v.u) / 30; return { label: "Brüt izin ücreti", n: gun * N(v.k), unit: "TL", rows: [{ l: "Yıllık izin hakkı", v: hak ? `${hak} iş günü` : "Henüz doğmadı" }, { l: "Günlük brüt ücret", v: tl(gun) }, { l: "Kullanılmayan izin", v: `${N(v.k)} gün` }], warn: y < 1 ? "Yıllık izin hakkı bir yıllık çalışmanın sonunda doğar." : undefined };
}
function mesai(v: Vals): Out {
  const sa = N(v.u) / 225, fm = sa * 1.5 * N(v.s) * N(v.h), tt = N(v.u) / 30 * N(v.t);
  return { label: "Brüt alacak", n: fm + tt, unit: "TL", rows: [{ l: "Saatlik brüt ücret", v: tl(sa) }, { l: "Zamlı saat ücreti (%50)", v: tl(sa * 1.5) }, { l: "Toplam fazla mesai", v: `${N(v.s) * N(v.h)} saat` }, { l: "Fazla mesai ücreti", v: tl(fm) }, { l: "Resmî tatil ücreti", v: tl(tt) }], bars: [{ l: "Fazla mesai", v: fm, t: tl(fm) }, { l: "Resmî tatil", v: tt, t: tl(tt) }], warn: N(v.s) * N(v.h) > 270 ? "Fazla çalışma yılda 270 saati aşamaz. Aşan süre de ücretlendirilir, ispat koşulları önem kazanır." : undefined };
}
function faiz(v: Vals): Out {
  const a = D(v.a), b = D(v.b), p = N(v.p); if (a === null || b === null || b <= a) return bad("Bitiş tarihi başlangıçtan sonra olmalı.");
  const tab: [string, number][] = v.t === "ozel" ? [["1900-01-01", N(v.o)]] : v.t === "ticari" ? TICARI : YASAL;
  if (a < D(tab[0][0])!) return bad(`Bu tür için en erken başlangıç: ${fd(D(tab[0][0])!)}.`);
  let top = 0; const rows: Row[] = [], bars: Out["bars"] = [];
  tab.forEach(([s, r], i) => { const x = Math.max(a, D(s)!), y = Math.min(b, i + 1 < tab.length ? D(tab[i + 1][0])! : b); const g = Math.round((y - x) / DAY); if (g <= 0) return; const f = p * r / 100 * g / 365; top += f; bars!.push({ l: `${fd(x)} sonrası, ${pct(r)}, ${g} gün`, v: f, t: tl(f) }); });
  rows.push({ l: "Gün sayısı", v: String(Math.round((b - a) / DAY)) }, { l: "Ana para", v: tl(p) }, { l: "Ana para + faiz", v: tl(p + top), s: true });
  return { label: "İşleyen faiz", n: top, unit: "TL", rows, bars, warn: v.t !== "ozel" && b > D("2027-01-01")! ? "2027 oranı, 31 Aralık 2026'daki Merkez Bankası oranına göre kesinleşir." : undefined };
}
function kira(v: Vals): Out {
  const k = N(v.k), r = N(v.r), art = k * r / 100;
  return { label: "Yeni kira", n: k + art, unit: "TL", rows: [{ l: "Aylık artış", v: tl(art) }, { l: "Uygulanan oran", v: pct(r) }, { l: "Yıllık toplam kira", v: tl((k + art) * 12) }], bars: [{ l: "Mevcut kira", v: k, t: tl(k) }, { l: "Yeni kira", v: k + art, t: tl(k + art) }], warn: v.b ? "Beş yılı dolduran kiralarda bedelin mahkemece emsale göre belirlenmesi istenebilir." : r > 31.13 ? "Oran, Aralık 2026 yasal üst sınırı olan %31,13'ün üzerinde." : undefined };
}
function harc(v: Vals): Out {
  const bv = v.m === "sulh" ? 335.2 : 732, d = N(v.d); const nis = v.n === "maktu" ? 732 : Math.max(732, d * 0.06831), pes = v.n === "maktu" ? 732 : Math.max(732, nis / 4);
  return { label: "Dava açılırken ödenecek harç", n: bv + pes, unit: "TL", rows: [{ l: "Başvurma harcı", v: tl(bv) }, { l: "Peşin karar harcı", v: tl(pes) }, { l: "Toplam karar ve ilam harcı", v: tl(nis) }, { l: "Karar sonrası kalan", v: tl(nis - pes) }] };
}
function vekalet(v: Vals): Out {
  const d = N(v.d), mk = N(v.m); let kalan = d, top = 0; const bars: NonNullable<Out["bars"]> = [];
  for (const [w, r] of DILIM) { const x = Math.min(kalan, w); if (x <= 0) break; const u = x * r / 100; top += u; kalan -= x; bars.push({ l: `${pct(r)} dilimi`, v: u, t: tl(u) }); }
  const son = Math.min(d, Math.max(top, mk));
  return { label: "Asgari vekâlet ücreti", n: son, unit: "TL", rows: [{ l: "Nispi hesap", v: tl(top) }, { l: "Maktu alt sınır", v: tl(mk) }], bars, warn: d > 0 && d < mk ? "Ücret, dava konusu tutarı geçemediği için bu tutarla sınırlandı." : top < mk ? "Nispi hesap düşük kaldığı için maktu ücret esas alındı." : undefined };
}
const SURE: Record<string, [string, number, "g" | "h" | "a", string]> = {
  hist: ["Hukuk davası: istinaf", 2, "h", "HMK"], htem: ["Hukuk davası: temyiz", 2, "h", "HMK"], hcev: ["Hukuk davası: cevap dilekçesi", 2, "h", "HMK"],
  cist: ["Ceza davası: istinaf", 2, "h", "CMK"], ctem: ["Ceza davası: temyiz", 2, "h", "CMK"], citi: ["Ceza: karara itiraz", 2, "h", "CMK"],
  idav: ["İdare mahkemesi: dava açma", 60, "g", "İYUK"], vdav: ["Vergi mahkemesi: dava açma", 30, "g", "İYUK"], iist: ["İdari yargı: istinaf", 30, "g", "İYUK"],
  icra: ["İlamsız icra: ödeme emrine itiraz", 7, "g", "İİK"], kamb: ["Kambiyo takibi: itiraz", 5, "g", "İİK"], iade: ["İşe iade: arabulucuya başvuru", 1, "a", "İş Kanunu"], mred: ["Mirasın reddi", 3, "a", "TMK"],
};
const TATIL = ["01-01", "04-23", "05-01", "05-19", "07-15", "08-30", "10-29"];
function sure(v: Vals): Out {
  const a = D(v.a), s = SURE[String(v.t)]; if (a === null || !s) return bad("Tarihi kontrol edin.");
  const ham = s[2] === "a" ? addM(a, s[1]) : a + s[1] * (s[2] === "h" ? 7 : 1) * DAY; let son = ham;
  const kapali = (t: number) => { const x = new Date(t); return [0, 6].includes(x.getUTCDay()) || TATIL.includes(x.toISOString().slice(5, 10)); };
  while (kapali(son)) son += DAY;
  const md = new Date(ham).toISOString().slice(5, 10); const adli = ["HMK", "CMK", "İYUK"].includes(s[3]) && md >= "07-20" && md <= "08-31";
  return { label: "Son gün", text: fd(son, true), rows: [{ l: "Süre", v: `${s[1]} ${s[2] === "h" ? "hafta" : s[2] === "a" ? "ay" : "gün"}` }, { l: "Dayanak", v: s[3] }, { l: "Başlangıç", v: fd(a) }, ...(son !== ham ? [{ l: "Uzama", v: "Tatil gününden ilk iş gününe" }] : [])], warn: adli ? "Son gün adli tatile denk geliyor. Süre ayrıca uzayabilir, dosyanıza göre kontrol edilmeli." : undefined };
}
export function mirasPay(es: boolean, c: number, ana: boolean, baba: boolean, k: number) {
  const o: { l: string; v: number }[] = [];
  if (c > 0) { const r = es ? 0.75 : 1; if (es) o.push({ l: "Eş", v: 0.25 }); for (let i = 1; i <= c; i++) o.push({ l: `${i}. çocuk`, v: r / c }); return o; }
  const var2 = ana || baba || k > 0; if (!var2) return es ? [{ l: "Eş", v: 1 }] : [];
  const r = es ? 0.5 : 1; if (es) o.push({ l: "Eş", v: 0.5 });
  let A = ana ? r / 2 : 0, B = baba ? r / 2 : 0, K = (ana ? 0 : r / 2) + (baba ? 0 : r / 2);
  if (k === 0 && K > 0) { if (ana) A += K; else B += K; K = 0; }
  if (A) o.push({ l: "Anne", v: A }); if (B) o.push({ l: "Baba", v: B }); for (let i = 1; i <= k && K > 0; i++) o.push({ l: `${i}. kardeş`, v: K / k });
  return o;
}
const kesir = (x: number) => { for (let q = 1; q <= 480; q++) { const p = x * q; if (Math.abs(p - Math.round(p)) < 1e-9) return `${Math.round(p)}/${q}`; } return pct(x * 100); };
function miras(v: Vals): Out {
  const t = N(v.t), c = Math.floor(N(v.c)); const p = mirasPay(!!v.e, c, !!v.a, !!v.b, Math.floor(N(v.k)));
  if (!p.length) return { label: "Mirasçı", text: "Bir sonraki derece", rows: [], warn: "Büyükanne, büyükbaba ve onların altsoyu, hiçbiri yoksa Devlet mirasçı olur." };
  const m = p[0]; return { label: `${m.l} payı`, n: t * m.v, unit: "TL", rows: [], bars: p.map(x => ({ l: `${x.l}, ${kesir(x.v)}`, v: x.v, t: tl(t * x.v) })), warn: !!v.e && p.length === 1 ? "Büyükanne veya büyükbaba hayattaysa eşin payı 3/4 olur." : undefined };
}
function infaz(v: Vals): Out {
  if (v.t !== "sureli") { const agr = v.t === "agir"; const y = agr ? (v.m ? 39 : 30) : (v.m ? 33 : 24); return { label: "Koşullu salıverilme için süre", text: `${y} yıl`, rows: [{ l: "Ceza türü", v: agr ? "Ağırlaştırılmış müebbet" : "Müebbet hapis" }], warn: "Terör ve örgüt suçlarında süreler farklıdır." }; }
  const top = Math.round(N(v.y) * 365 + N(v.a) * 30 + N(v.g)); if (!top) return bad("Ceza süresini girin.");
  const r0 = v.s === "a" ? 1 / 2 : v.s === "b" ? 2 / 3 : 3 / 4; const r = v.m ? Math.max(2 / 3, r0) : r0; const ks = Math.ceil(top * r - 1e-9), ds = Math.min(ks, Math.max(ks - 365, Math.ceil(ks / 10), 5)); const mah = N(v.h);
  return { label: "Koşullu salıverilmeye kadar", text: gunT(Math.max(0, ks - mah)), rows: [{ l: "Toplam ceza", v: `${top} gün` }, { l: "Uygulanan oran", v: r === 1 / 2 ? "1/2" : r === 2 / 3 ? "2/3" : "3/4" }, { l: "Mahsup", v: `${mah} gün` }, { l: "Denetimli serbestliğe kadar", v: gunT(Math.max(0, ds - mah)), s: true }], bars: [{ l: "Kurumda", v: ds, t: `${ds} gün` }, { l: "Denetimli serbestlik", v: ks - ds, t: `${ks - ds} gün` }, { l: "Koşullu salıverilme", v: top - ks, t: `${top - ks} gün` }] };
}
function zaman(v: Vals): Out {
  const a = D(v.a), y = N(v.c); if (a === null) return bad("Suç tarihini girin.");
  return { label: "Olağan zamanaşımı", text: fd(addM(a, y * 12)), rows: [{ l: "Olağan süre", v: `${y} yıl` }, { l: "Kesilme hâlinde en geç", v: fd(addM(a, y * 18)), s: true }, { l: "Uzamış süre", v: `${y * 1.5} yıl`.replace(".", ",") }] };
}
const ucret = (d: number, l = "Aylık brüt ücret"): Field => ({ k: "u", l, t: "money", d, min: 20000, max: 250000, step: 1000 });
export const CATS = ["Tümü", "İş", "Kira ve alacak", "Dava", "Miras", "Ceza"];
export const TOOLS: Tool[] = [
  { id: "kidem", name: "Kıdem tazminatı", short: "Süre, tavan ve damga vergisiyle", cat: "İş", run: kidem, fields: [giris, cikis, { ...ucret(60000, "Giydirilmiş brüt ücret"), h: "Yemek, yol ve düzenli ek ödemeler dahil" }], note: "Temmuz-Aralık 2026 tavanı 73.729,87 TL." },
  { id: "ihbar", name: "İhbar tazminatı", short: "Bildirim süresine göre", cat: "İş", run: ihbar, fields: [giris, cikis, { ...ucret(60000, "Giydirilmiş brüt ücret") }, vergi], note: "4857 sayılı İş Kanunu m. 17'deki asgari süreler esas alınır." },
  { id: "izin", name: "Yıllık izin ücreti", short: "Kullanılmayan günlerin karşılığı", cat: "İş", run: izin, fields: [ucret(60000), { k: "y", l: "Çalışılan yıl", t: "num", d: 4, min: 0, max: 40, unit: "yıl" }, { k: "k", l: "Kullanılmayan izin", t: "num", d: 18, min: 0, max: 150, unit: "gün" }, { k: "yas", l: "18 yaş ve altı ya da 50 yaş ve üstü", t: "check", d: false }], note: "Tutar brüttür, prim ve vergi kesintileri düşülmez." },
  { id: "mesai", name: "Fazla mesai", short: "Haftalık 45 saatin üstü", cat: "İş", run: mesai, fields: [ucret(60000), { k: "s", l: "Haftalık fazla mesai", t: "num", d: 6, min: 0, max: 30, unit: "saat" }, { k: "h", l: "Çalışılan hafta", t: "num", d: 40, min: 0, max: 260, unit: "hafta" }, { k: "t", l: "Çalışılan resmî tatil", t: "num", d: 4, min: 0, max: 80, unit: "gün" }], note: "Tüm dönem için tek ücret kullanılır. Dosyada her dönemin kendi ücreti esas alınır." },
  { id: "kira", name: "Kira artışı", short: "TÜFE 12 aylık ortalaması", cat: "Kira ve alacak", run: kira, fields: [{ k: "k", l: "Mevcut aylık kira", t: "money", d: 25000, min: 1000, max: 200000, step: 500 }, { k: "r", l: "Artış oranı", t: "num", d: 31.13, min: 0, max: 100, step: 0.01, unit: "%", h: "Aralık 2026 için üst sınır %31,13" }, { k: "b", l: "Kiracı beş yılını doldurdu", t: "check", d: false }], note: "Oran her ay TÜİK verisiyle değişir." },
  { id: "faiz", name: "Faiz", short: "Yasal, ticari ya da sözleşme oranı", cat: "Kira ve alacak", run: faiz, fields: [{ k: "p", l: "Ana para", t: "money", d: 250000, min: 1000, max: 5000000, step: 1000 }, { k: "t", l: "Faiz türü", t: "select", d: "yasal", o: [["yasal", "Yasal faiz"], ["ticari", "Ticari temerrüt (avans) faizi"], ["ozel", "Kendi oranım"]] }, { k: "o", l: "Yıllık oran", t: "num", d: 36, min: 0, max: 200, step: 0.01, unit: "%", show: v => v.t === "ozel" }, { k: "a", l: "Başlangıç", t: "date", d: "2025-01-15" }, { k: "b", l: "Bitiş", t: "date", d: "2026-12-24" }], note: "Basit faiz, 365 gün üzerinden. Oran değişimleri dönem dönem ayrılır." },
  { id: "harc", name: "Dava harcı", short: "Açılışta ve karar sonrası", cat: "Dava", run: harc, fields: [{ k: "m", l: "Mahkeme", t: "select", d: "asliye", o: [["asliye", "Asliye, aile, iş, ticaret"], ["sulh", "Sulh hukuk"]] }, { k: "n", l: "Dava türü", t: "select", d: "nispi", o: [["nispi", "Konusu para olan"], ["maktu", "Konusu para olmayan"]] }, { k: "d", l: "Dava değeri", t: "money", d: 500000, min: 1000, max: 10000000, step: 5000, show: v => v.n === "nispi" }], note: "2026 harç tarifesi. Gider avansı, vekâlet harcı ve özel muafiyetler dahil değildir." },
  { id: "vekalet", name: "Vekâlet ücreti", short: "2026-2027 asgari tarife", cat: "Dava", run: vekalet, fields: [{ k: "d", l: "Dava değeri", t: "money", d: 1500000, min: 1000, max: 30000000, step: 10000 }, { k: "m", l: "Mahkeme", t: "select", d: "62000", o: [["62000", "Asliye mahkemesi"], ["40000", "Sulh hukuk mahkemesi"], ["30000", "Tüketici mahkemesi"]] }], note: "3 Kasım 2026 tarihli Avukatlık Asgari Ücret Tarifesi, konusu para olan işler." },
  { id: "sure", name: "Süre takvimi", short: "İstinaf, itiraz, dava açma", cat: "Dava", run: sure, fields: [{ k: "t", l: "İşlem", t: "select", d: "hist", o: Object.entries(SURE).map(([k, s]) => [k, s[0]]) }, { k: "a", l: "Tebliğ veya öğrenme tarihi", t: "date", d: "2026-12-24" }], note: "Hafta sonu ve sabit resmî tatiller dikkate alınır. Dinî bayramları ayrıca kontrol edin." },
  { id: "miras", name: "Miras payı", short: "Yasal mirasçılara göre", cat: "Miras", run: miras, fields: [{ k: "t", l: "Mirasın değeri", t: "money", d: 4000000, min: 10000, max: 50000000, step: 10000 }, { k: "e", l: "Eş hayatta", t: "check", d: true }, { k: "c", l: "Çocuk sayısı", t: "num", d: 2, min: 0, max: 10, unit: "çocuk" }, { k: "a", l: "Anne hayatta", t: "check", d: true, show: v => N(v.c) === 0 }, { k: "b", l: "Baba hayatta", t: "check", d: false, show: v => N(v.c) === 0 }, { k: "k", l: "Kardeş sayısı", t: "num", d: 1, min: 0, max: 10, unit: "kardeş", show: v => N(v.c) === 0 }], note: "Vasiyet, mal rejimi ve önce ölen çocuğun altsoyu hesaba katılmaz. Kardeşler anne ve baba bir kabul edilir." },
  { id: "infaz", name: "İnfaz süresi", short: "Koşullu salıverilme ve denetim", cat: "Ceza", run: infaz, fields: [{ k: "t", l: "Ceza türü", t: "select", d: "sureli", o: [["sureli", "Süreli hapis"], ["muebbet", "Müebbet hapis"], ["agir", "Ağırlaştırılmış müebbet"]] }, { k: "y", l: "Yıl", t: "num", d: 5, min: 0, max: 30, unit: "yıl", show: v => v.t === "sureli" }, { k: "a", l: "Ay", t: "num", d: 0, min: 0, max: 11, unit: "ay", show: v => v.t === "sureli" }, { k: "g", l: "Gün", t: "num", d: 0, min: 0, max: 29, unit: "gün", show: v => v.t === "sureli" }, { k: "s", l: "Suç grubu", t: "select", d: "a", o: [["a", "Genel suçlar (1/2)"], ["b", "Kanunda 2/3 öngörülen suçlar"], ["c", "Kanunda 3/4 öngörülen suçlar"]], show: v => v.t === "sureli" }, { k: "m", l: "Tekerrür uygulanıyor", t: "check", d: false }, { k: "h", l: "Gözaltı ve tutukluluk", t: "num", d: 0, min: 0, max: 2000, unit: "gün", show: v => v.t === "sureli" }], note: "Bir yıl 365, bir ay 30 gün sayılır. Suç tarihi, geçici maddeler, çocuk hükümlü ve ikinci kez tekerrür kapsam dışıdır. Kesin süreyi müddetname gösterir." },
  { id: "zaman", name: "Dava zamanaşımı", short: "Ceza davalarında", cat: "Ceza", run: zaman, fields: [{ k: "a", l: "Suç tarihi", t: "date", d: "2022-05-10" }, { k: "c", l: "Suçun cezasının üst sınırı", t: "select", d: "8", o: [["8", "5 yıla kadar hapis veya adli para"], ["15", "5 yıldan fazla, 20 yıldan az"], ["20", "20 yıl ve üzeri hapis"], ["25", "Müebbet hapis"], ["30", "Ağırlaştırılmış müebbet"]] }], note: "TCK m. 66 ve 67. Durma, çocuk failler ve zamanaşımı uygulanmayan suçlar kapsam dışıdır." },
];
export const defaults = (t: Tool): Vals => Object.fromEntries(t.fields.map(f => [f.k, f.d]));
