import { TOOLS, defaults, tl, type Val, type Vals, type Tool, type Field } from "./hesap";
import { AREAS } from "./alanlar";
declare const gsap: any, ScrollTrigger: any, SplitText: any;
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as unknown as T;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const WA = (m: string) => "https://wa.me/905415351229?text=" + encodeURIComponent(m);

/* ---------- kumaş: siyah saten, ışık imleci takip eder ---------- */
function kumas(c: HTMLCanvasElement) {
  const gl = c.getContext("webgl", { antialias: false, alpha: false }); if (!gl) return;
  const vs = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const fs = `precision highp float;uniform vec2 r,m;uniform float t;
  float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float k(vec2 p){float w=n(p*vec2(.9,.35)+t*.03)*2.4;float a=sin(p.x*3.1+w*2.2+p.y*.35);float b=sin(p.x*7.3-w*1.7+p.y*.9+t*.05);return a*.5+b*.16+n(p*vec2(5.,1.1))*.22;}
  void main(){vec2 p=(gl_FragCoord.xy/r.y)*2.1;float e=.012;float z=k(p);vec2 g=vec2(k(p+vec2(e,0.))-z,k(p+vec2(0.,e))-z)/e;
  vec3 N=normalize(vec3(-g*.42,1.));vec2 q=(m/r.y)*2.1;vec3 L=normalize(vec3(q-p+vec2(-.3,.7),1.25));
  float d=max(dot(N,L),0.);float s=pow(max(dot(reflect(-L,N),vec3(0,0,1)),0.),16.);
  float y=.5+.5*sin((gl_FragCoord.x+gl_FragCoord.y)*1.57);
  vec3 col=vec3(.045,.042,.04)+vec3(.085,.08,.077)*d*d+vec3(.27,.255,.24)*s*.62;col*=.93+.07*y;col+=(h(gl_FragCoord.xy)-.5)*.022;gl_FragColor=vec4(col,1.);}`;
  const sh = (ty: number, s: string) => { const o = gl.createShader(ty)!; gl.shaderSource(o, s); gl.compileShader(o); return o; };
  const pr = gl.createProgram()!; gl.attachShader(pr, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(pr, "p"), 2, gl.FLOAT, false, 0, 0);
  const U = (n: string) => gl.getUniformLocation(pr, n); const ur = U("r"), um = U("m"), ut = U("t"); let mx = .3, my = .7, tx = .3, ty = .7, on = true, last = 0;
  const boy = () => { const s = Math.min(devicePixelRatio || 1, 1.25) * (innerWidth > 900 ? .8 : 1); c.width = Math.round(c.clientWidth * s); c.height = Math.round(c.clientHeight * s); gl.viewport(0, 0, c.width, c.height); ciz(0); };
  const ciz = (t: number) => { mx += (tx - mx) * .06; my += (ty - my) * .06; gl.uniform2f(ur, c.width, c.height); gl.uniform2f(um, mx * c.width, my * c.height); gl.uniform1f(ut, t / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const dongu = (t: number) => { if (on && t - last > 30) { ciz(t); last = t; } requestAnimationFrame(dongu); };
  new ResizeObserver(boy).observe(c); boy();
  addEventListener("pointermove", e => { const b = c.getBoundingClientRect(); tx = (e.clientX - b.left) / b.width; ty = 1 - (e.clientY - b.top) / b.height; }, { passive: true });
  new IntersectionObserver(x => { on = x[0].isIntersecting; }).observe(c); if (!calm) requestAnimationFrame(dongu);
}

/* ---------- yaka ---------- */
const yaka = { o: calm ? 1 : .04 };
function yakaCiz() {
  const h = $(".cubbe"), s = $<SVGSVGElement>(".yaka"); if (!h) return; const W = h.clientWidth, H = h.clientHeight, mob = W < 760;
  const ax = W * (mob ? .8 : .7), ay = (mob ? Math.min(390, H * .5) : H * .66), g = W * (mob ? .31 : .2) * yaka.o, w = mob ? 13 : Math.max(24, W * .024);
  s.setAttribute("viewBox", `0 0 ${W} ${H}`);
  const serit = (yn: number, i0: number, i1: number) => { const a = i0 * w * yn, b = i1 * w * yn, tx = ax + yn * g; return `M${tx + a} -4L${tx + b} -4L${ax + b} ${ay}L${ax + b} ${H + 4}L${ax + a} ${H + 4}L${ax + a} ${ay}Z`; };
  $("#gomlek", s).setAttribute("d", `M${ax - g - 2} -4L${ax + g + 2} -4L${ax} ${ay + 6}Z`);
  $("#sy", s).setAttribute("d", serit(1, 0, 1.9)); $("#lk", s).setAttribute("d", serit(-1, 0, 1.9));
  const dik = (yn: number, i: number) => { const a = i * w * yn, tx = ax + yn * g; return `M${tx + a} -4L${ax + a} ${ay}L${ax + a} ${H}`; };
  $("#dikis", s).setAttribute("d", [dik(-1, .12), dik(-1, 1.78), dik(1, .12), dik(1, 1.78)].join(""));
  h.style.setProperty("--ax", ax + "px"); h.style.setProperty("--w", w + "px");
}

/* ---------- hesap cümleleri ---------- */
type Soz = { soru: string; ana?: string; t: (v: Vals) => string; sec?: Record<string, Record<string, string>>; tog?: Record<string, [string, string]> };
const say = (v: Val) => Number(v) || 0;
const V: Record<string, Soz> = {
  kidem: { soru: "kıdem tazminatı", ana: "u", t: () => "İşe {g} tarihinde girdim, {c} tarihinde ayrıldım. Giydirilmiş brüt ücretim {u}." },
  ihbar: { soru: "ihbar tazminatı", ana: "u", t: () => "İşe {g} tarihinde girdim, {c} tarihinde çıkarıldım. Giydirilmiş brüt ücretim {u}, vergi dilimim {v}." },
  izin: { soru: "izin ücreti", ana: "k", tog: { yas: ["18 yaş ve altında ya da 50 yaş ve üstündeyim", "18 yaşından büyük, 50 yaşından küçüğüm"] }, t: () => "{y} yıldır çalışıyorum, {k} gün iznim duruyor. Aylık brüt ücretim {u}. {yas}." },
  mesai: { soru: "fazla mesai", ana: "s", t: () => "{h} hafta boyunca haftada {s} saat fazla çalıştım. {t} resmî tatil gününde de işteydim. Aylık brüt ücretim {u}." },
  kira: { soru: "kira artışı", ana: "k", tog: { b: ["beş yılını doldurdu", "beş yılını doldurmadı"] }, t: () => "Kira şu an {k}. Artış oranı yüzde {r}. Kiracı {b}." },
  faiz: { soru: "faiz", ana: "p", sec: { t: { yasal: "yasal faiz", ticari: "ticari temerrüt faizi", ozel: "kendi oranım" } }, t: v => "{p} alacağıma {a} ile {b} arasında {t} işlesin." + (v.t === "ozel" ? " Oran yıllık yüzde {o}." : "") },
  harc: { soru: "dava harcı", ana: "d", sec: { m: { asliye: "Asliye, aile, iş veya ticaret", sulh: "Sulh hukuk" }, n: { nispi: "konusu para olan", maktu: "konusu para olmayan" } }, t: v => "{m} mahkemesinde, {n} bir dava açacağım." + (v.n === "nispi" ? " Dava değeri {d}." : "") },
  vekalet: { soru: "vekâlet ücreti", ana: "d", sec: { m: { "62000": "Asliye", "40000": "Sulh hukuk", "30000": "Tüketici" } }, t: () => "{m} mahkemesinde görülecek davanın değeri {d}." },
  sure: { soru: "son gün", sec: {}, t: () => "{t} için süre {a} tarihinde başladı." },
  miras: { soru: "miras payı", ana: "t", tog: { e: ["Eşi hayatta", "Eşi hayatta değil"], a: ["Annesi hayatta", "Annesi hayatta değil"], b: ["babası hayatta", "babası hayatta değil"] }, t: v => "Geriye {t} değerinde miras kaldı. {e}, {c} çocuğu var." + (say(v.c) === 0 ? " {a}, {b}, {k} kardeşi var." : "") },
  infaz: { soru: "infaz süresi", ana: "y", sec: { t: { sureli: "Süreli hapis", muebbet: "Müebbet hapis", agir: "Ağırlaştırılmış müebbet" }, s: { a: "genel suçlar, 1/2", b: "2/3 öngörülen suçlar", c: "3/4 öngörülen suçlar" } }, tog: { m: ["Tekerrür uygulanıyor", "Tekerrür uygulanmıyor"] }, t: v => v.t === "sureli" ? "{t} cezası {y} yıl {a} ay {g} gün. Suç grubu {s}. {m}. Gözaltı ve tutukluluk {h} gün." : "{t} cezası var. {m}." },
  zaman: { soru: "dava zamanaşımı", t: () => "Suç {a} tarihinde işlendi. Kanundaki cezanın üst sınırı {c}." },
};
const st: Record<string, Vals> = Object.fromEntries(TOOLS.map(t => [t.id, defaults(t)])); let cur = "kidem", son = 0, sablon = "";
const fmt = (n: Val) => { const x = say(n); return x ? new Intl.NumberFormat("tr-TR", { maximumFractionDigits: 0 }).format(x) : ""; };
const el = (h: string) => { const d = document.createElement("template"); d.innerHTML = h.trim(); return d.content.firstElementChild as HTMLElement; };
function alan(t: Tool, f: Field, z: Soz): HTMLElement {
  const v = st[t.id];
  if (f.t === "check") { const [a, b] = z.tog?.[f.k] ?? [f.l, "değil: " + f.l]; const x = el(`<button type="button" class="tog" aria-pressed="${!!v[f.k]}"></button>`); x.textContent = v[f.k] ? a : b; x.title = "Değiştirmek için dokunun"; x.onclick = () => { v[f.k] = !v[f.k]; x.textContent = v[f.k] ? a : b; x.setAttribute("aria-pressed", String(!!v[f.k])); sonuc(); }; return x; }
  if (f.t === "select") { const x = el(`<select aria-label="${f.l}">${f.o!.map(([k, l]) => `<option value="${k}">${z.sec?.[f.k]?.[k] ?? l}</option>`).join("")}</select>`) as HTMLSelectElement; x.value = String(v[f.k]); const gen = () => { const o = el(`<span class="olc"></span>`); o.textContent = x.selectedOptions[0].text; $(".cumle").append(o); x.style.width = `min(100%, ${Math.ceil(o.offsetWidth) + 34}px)`; o.remove(); }; setTimeout(gen); x.onchange = () => { v[f.k] = x.value; gen(); sonuc(); }; return x; }
  if (f.t === "date") { const x = el(`<input type="date" aria-label="${f.l}">`) as HTMLInputElement; x.value = String(v[f.k]); x.onchange = () => { v[f.k] = x.value; sonuc(); }; return x; }
  const para = f.t === "money"; const x = el(`<span class="say"><input id="i-${f.k}" aria-label="${f.l}" inputmode="${f.step && !para ? "decimal" : "numeric"}">${para ? "<i> TL</i>" : ""}</span>`); const i = $<HTMLInputElement>("input", x);
  const yaz = () => { i.value = para ? fmt(v[f.k]) : String(v[f.k]).replace(".", ","); en(); }; const en = () => { i.style.width = Math.max(1, i.value.length) * .56 + .3 + "em"; };
  i.oninput = () => { if (para) { v[f.k] = Number(i.value.replace(/\D/g, "").slice(0, 12)); const u = i.value.length - (i.selectionStart ?? 0); i.value = fmt(v[f.k]); const p = Math.max(0, i.value.length - u); i.setSelectionRange(p, p); } else v[f.k] = Math.min(f.max ?? 1e9, Number(i.value.replace(",", ".")) || 0); en(); surgu(); sonuc(); };
  i.onblur = yaz; i.addEventListener("yaz", yaz); yaz(); return x;
}
function surgu() { const t = TOOLS.find(x => x.id === cur)!, f = t.fields.find(x => x.k === V[cur].ana); const s = $<HTMLInputElement>("#surgu"), k = $(".surgu"); if (!f || (f.show && !f.show(st[cur]))) { k.hidden = true; return; } k.hidden = false; const mn = f.min ?? 0, mx = f.max ?? 100; s.min = String(mn); s.max = String(mx); s.step = String(f.step ?? 1); s.value = String(st[cur][f.k]); s.setAttribute("aria-label", f.l); s.style.setProperty("--p", ((Number(s.value) - mn) / (mx - mn)) * 100 + "%"); }
function cumle() { const t = TOOLS.find(x => x.id === cur)!, z = V[cur], c = $(".cumle"); sablon = z.t(st[cur]); c.replaceChildren(); sablon.split(/(\{\w+\})/).forEach(p => { const m = p.match(/^\{(\w+)\}$/); if (!m) c.append(p); else c.append(alan(t, t.fields.find(f => f.k === m[1])!, z)); }); surgu(); }
const REN = ["#A81E2B", "#0F5B41", "#14120F", "#8C938C", "#D06A72", "#5E9C84", "#5A5650", "#C3C8C2"];
function sonuc(yeni = false) {
  const t = TOOLS.find(x => x.id === cur)!; if (!yeni && V[cur].t(st[cur]) !== sablon) cumle(); else surgu();
  const o = t.run(st[cur]); const m = $(".makbuz"); $(".m-ad", m).textContent = t.name; $(".m-l", m).textContent = o.label;
  const n = $(".m-n", m); n.classList.toggle("yazi", !!o.text);
  if (o.text) { n.textContent = o.text; son = 0; } else { const hedef = o.n ?? 0; if (calm) n.textContent = tl(hedef); else { const x = { v: son }; gsap.killTweensOf(yaka2); gsap.to(Object.assign(yaka2, x), { v: hedef, duration: .45, ease: "power2.out", onUpdate: () => { n.textContent = tl(yaka2.v); }, onComplete: () => { n.textContent = tl(hedef); } }); } son = hedef; }
  const top = (o.bars ?? []).reduce((s, b) => s + b.v, 0);
  $(".m-b", m).innerHTML = top > 0 ? `<div class="cubuk">${o.bars!.map((b, i) => `<i style="flex-grow:${b.v / top};background:${REN[i % 8]}"></i>`).join("")}</div>` + o.bars!.map((b, i) => `<div class="s"><span><u style="background:${REN[i % 8]}"></u>${b.l}</span><b>${b.t}</b></div>`).join("") : "";
  $(".m-r", m).innerHTML = o.rows.map(r => `<div class="s${r.s ? " k" : ""}"><span>${r.l}</span><b>${r.v}</b></div>`).join("");
  const w = $(".m-w", m); w.textContent = o.warn ?? ""; w.hidden = !o.warn; $(".m-f", m).textContent = t.note;
  ($("#sor") as HTMLAnchorElement).href = WA(`Merhaba, örnek hukuk sitesindeki "${t.name}" hesabını denedim. ${o.label}: ${o.text ?? tl(o.n ?? 0)}. Büromuz için bilgi almak istiyorum.`);
}
const yaka2: any = { v: 0 };
function sec(id: string) { cur = id; document.querySelectorAll<HTMLButtonElement>(".sorular button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.id === id))); cumle(); son = 0; sonuc(true); if (!calm) { gsap.fromTo(".makbuz", { yPercent: -101 }, { yPercent: 0, duration: .9, ease: "steps(14)" }); gsap.fromTo(".cumle", { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .45 }); } }

function kur() {
  kumas($<HTMLCanvasElement>("#kumas")); yakaCiz(); new ResizeObserver(yakaCiz).observe($(".cubbe"));
  const s = $(".sorular"); TOOLS.forEach((t, i) => { const b = el(`<button type="button" data-id="${t.id}">${V[t.id].soru}</button>`); b.onclick = () => sec(t.id); const k = el(`<span class="bir"></span>`); k.append(b, i < TOOLS.length - 2 ? "," : i === TOOLS.length - 1 ? "?" : ""); s.append(k, i === TOOLS.length - 2 ? " veya " : " "); });
  $<HTMLInputElement>("#surgu").oninput = e => { const k = V[cur].ana!; st[cur][k] = Number((e.target as HTMLInputElement).value); $("#i-" + k)?.dispatchEvent(new Event("yaz")); sonuc(); };
  sec("kidem");
  const a = $(".liste"); AREAS.forEach((x, i) => { const d = el(`<div class="alan"><button type="button" aria-expanded="false" aria-controls="a${i}"><span>${x.name}</span></button><div class="ic" id="a${i}" inert><div><p>${x.line}</p><dl>${x.subs.map(q => `<div><dt>${q.t}</dt><dd>${q.d}</dd></div>`).join("")}</dl></div></div></div>`); const b = $("button", d), ic = $(".ic", d); b.onclick = () => { const ac = !d.classList.contains("on"); a.querySelectorAll(".alan.on").forEach(q => { q.classList.remove("on"); $("button", q).setAttribute("aria-expanded", "false"); $(".ic", q).setAttribute("inert", ""); }); if (ac) { d.classList.add("on"); b.setAttribute("aria-expanded", "true"); ic.removeAttribute("inert"); } }; a.append(d); });
  /* ekip: parmakla, fareyle ya da oklarla kayar */
  const r = $(".ray"); let bas = 0, sx = 0, tut = false; const adim = () => ($(".kart", r) as HTMLElement).offsetWidth + 28;
  $("#geri").onclick = () => r.scrollBy({ left: -adim(), behavior: "smooth" }); $("#ileri").onclick = () => r.scrollBy({ left: adim(), behavior: "smooth" });
  r.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse") return; tut = true; bas = e.clientX; sx = r.scrollLeft; r.classList.add("tut"); });
  addEventListener("pointermove", e => { if (tut) r.scrollLeft = sx - (e.clientX - bas); }); addEventListener("pointerup", () => { if (tut) { tut = false; r.classList.remove("tut"); } });
  const say2 = $("#kacinci"); let lx = 0; const q = calm ? null : gsap.quickTo(".kart", "rotation", { duration: .5, ease: "power3" }); let tmr = 0;
  r.addEventListener("scroll", () => { say2.textContent = `${Math.min(5, Math.round(r.scrollLeft / adim()) + 1)} / 5`; if (q) { q(Math.max(-2.5, Math.min(2.5, (r.scrollLeft - lx) * .06))); clearTimeout(tmr); tmr = window.setTimeout(() => q(0), 90); } lx = r.scrollLeft; }, { passive: true });
  if (calm) return;
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.to(yaka, { o: 1, duration: 1.7, ease: "power3.inOut", onUpdate: yakaCiz });
  gsap.from(".gomlek a", { opacity: 0, y: -12, stagger: .07, delay: 1.2, duration: .5 });
  document.fonts.ready.then(() => { const sp = new SplitText(".cubbe h1", { type: "lines", mask: "lines" }); gsap.from(sp.lines, { yPercent: 110, duration: 1, stagger: .12, delay: .5, ease: "power4.out", onComplete: () => sp.revert() }); gsap.from(".cubbe .alt", { opacity: 0, y: 18, duration: .8, delay: 1.1 }); gsap.from(".etiket", { rotation: -9, opacity: 0, duration: .9, delay: 1.5, ease: "back.out(2)" }); ScrollTrigger.refresh(); });
  ScrollTrigger.create({ trigger: ".cubbe", start: "top top", end: "bottom top", onUpdate: (e: any) => { if (e.progress > 0.01) { gsap.killTweensOf(yaka); yaka.o = 1 + e.progress * .55; yakaCiz(); } } });
  gsap.from(".kart", { x: 160, duration: 1.1, stagger: .09, ease: "power3.out", scrollTrigger: { trigger: ".ekip", start: "top 70%" } });
}
kur();
