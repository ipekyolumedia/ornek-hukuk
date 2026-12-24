export type Sub = { t: string; d: string };
export type Area = { name: string; line: string; subs: Sub[] };

export const AREAS: Area[] = [
  {
    name: "Ceza Hukuku",
    line: "Soruşturmadan temyize kadar müdafilik",
    subs: [
      { t: "Soruşturma aşaması", d: "İfade ve sorgu süreçlerinde yanınızda bulunur, delillerin toplanmasını ve dosyayı ilk günden takip ederiz." },
      { t: "Kovuşturma ve duruşmalar", d: "Duruşmalara hazırlık, savunma stratejisi ve tanık süreçleri planlı bir şekilde yürütülür." },
      { t: "Tutukluluğa itiraz", d: "Tutuklama ve adli kontrol kararlarına karşı süresi içinde gerekçeli itiraz hazırlanır." },
      { t: "İstinaf ve temyiz", d: "Karar sonrası kanun yollarına başvuru ve dosyanın üst mahkemede takibi sağlanır." },
    ],
  },
  {
    name: "Aile Hukuku",
    line: "Boşanma, velayet, nafaka ve mal paylaşımı",
    subs: [
      { t: "Anlaşmalı boşanma", d: "Protokolün eksiksiz hazırlanması ile sürecin tek celsede ve hızlı tamamlanması hedeflenir." },
      { t: "Çekişmeli boşanma", d: "Delil düzeni, tazminat ve kusur değerlendirmesi ile dava stratejisi birlikte belirlenir." },
      { t: "Velayet ve nafaka", d: "Çocuğun üstün yararı esas alınarak velayet, kişisel ilişki ve nafaka talepleri takip edilir." },
      { t: "Mal rejimi tasfiyesi", d: "Evlilik süresince edinilen malların paylaşımı ve katkı payı alacakları için dava açılır." },
    ],
  },
  {
    name: "Bilişim Hukuku ve KVKK",
    line: "Dijital dünyadaki haklarınız ve veri uyumu",
    subs: [
      { t: "KVKK uyum danışmanlığı", d: "İşletmeler için aydınlatma metinleri, açık rıza ve veri envanteri süreçleri hazırlanır." },
      { t: "İçerik kaldırma ve erişim engeli", d: "Kişilik haklarını ihlal eden paylaşımlar için kaldırma ve erişim engeli başvuruları yapılır." },
      { t: "Siber dolandırıcılık", d: "İnternet ve banka kanalıyla yaşanan dolandırıcılıklarda şikayet ve iade süreçleri takip edilir." },
      { t: "E-ticaret sözleşmeleri", d: "Mesafeli satış, kullanıcı sözleşmesi ve gizlilik politikaları hukuka uygun hazırlanır." },
    ],
  },
  {
    name: "İş Hukuku",
    line: "İşçi ve işveren uyuşmazlıkları",
    subs: [
      { t: "Kıdem ve ihbar tazminatı", d: "Hesaplama, arabuluculuk başvurusu ve dava süreci bütün olarak yürütülür." },
      { t: "İşe iade", d: "Geçerli nedene dayanmayan fesihlerde hak düşürücü süreler gözetilerek işe iade talep edilir." },
      { t: "Fazla mesai ve alacaklar", d: "Fazla çalışma, yıllık izin ve ücret alacakları belgelerle ortaya konur." },
      { t: "İş kazası tazminatı", d: "İş kazası ve meslek hastalığı kaynaklı maddi ve manevi tazminat talepleri takip edilir." },
    ],
  },
  {
    name: "Gayrimenkul ve Kira",
    line: "Tapu, kira ve ortaklık uyuşmazlıkları",
    subs: [
      { t: "Kira tespiti ve uyarlama", d: "Güncel piyasa koşullarına göre kira bedelinin belirlenmesi için dava açılır." },
      { t: "Tahliye davaları", d: "İhtiyaç, temerrüt ve taahhüt nedenli tahliye süreçleri usulüne uygun yürütülür." },
      { t: "Tapu iptal ve tescil", d: "Hukuka aykırı tescillerin düzeltilmesi ve mülkiyetin korunması için dava açılır." },
      { t: "Ortaklığın giderilmesi", d: "Paylı mülkiyetteki taşınmazların aynen ya da satış yoluyla paylaştırılması sağlanır." },
    ],
  },
  {
    name: "Miras Hukuku",
    line: "Mirasçılık, paylaşım ve saklı paylar",
    subs: [
      { t: "Mirasçılık belgesi", d: "Veraset ilamının alınması ve terekenin tespiti işlemleri yürütülür." },
      { t: "Mirasın reddi", d: "Borca batık terekelerde yasal süre içinde reddi miras başvurusu yapılır." },
      { t: "Tenkis ve muris muvazaası", d: "Saklı payı zedelenen mirasçılar için tenkis ve muvazaa davaları açılır." },
      { t: "Vasiyetname", d: "Vasiyetnamenin hazırlanması, açılması ve iptali süreçlerinde destek verilir." },
    ],
  },
  {
    name: "İcra ve İflas Hukuku",
    line: "Alacak tahsili ve borçlu savunması",
    subs: [
      { t: "İcra takibi", d: "İlamlı ve ilamsız takipler başlatılarak alacağın tahsili adım adım izlenir." },
      { t: "İtirazın iptali", d: "Takibe yapılan haksız itirazların kaldırılması için dava açılır." },
      { t: "Menfi tespit", d: "Borçlu olmadığınız bir takibe karşı borcun bulunmadığının tespiti istenir." },
      { t: "Haciz işlemleri", d: "Haciz, satış ve istihkak süreçleri alacaklı ya da borçlu tarafında takip edilir." },
    ],
  },
  {
    name: "Tazminat ve Tüketici",
    line: "Trafik kazası, değer kaybı ve tüketici hakları",
    subs: [
      { t: "Trafik kazası tazminatı", d: "Yaralanma ve ölümlü kazalarda sigorta başvurusu ve tazminat davası yürütülür." },
      { t: "Araç değer kaybı", d: "Kaza sonrası aracınızın uğradığı değer kaybı sigorta şirketinden talep edilir." },
      { t: "Tüketici uyuşmazlıkları", d: "Ayıplı mal ve hizmet için hakem heyeti ve tüketici mahkemesi süreçleri takip edilir." },
      { t: "Manevi tazminat", d: "Kişilik haklarına yapılan saldırılar nedeniyle manevi tazminat talep edilir." },
    ],
  },
];
