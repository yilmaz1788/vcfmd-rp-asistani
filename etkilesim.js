// İlaç etkileşimi ve vaka uyarıları: vakada geçen ilaçları tarar, çakışmaları listeler (lazy yüklenir)
(function(){
const N=s=>s.toLocaleLowerCase('tr').replace(/[çğıöşü]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u'}[c]));
// ilaç grupları: kök -> grup adı
const G={
 propofol:"Propofol",ketamin:"Ketamin",rokuronyum:"Roküronyum",sukinilkolin:"Süksinilkolin",fentanil:"Fentanil",fentanyl:"Fentanil",morfin:"Morfin",midazolam:"Midazolam",diazepam:"Diazepam",lorazepam:"Lorazepam",
 tramadol:"Tramadol",oxycodone:"Oksikodon",hydrocodone:"Hidrokodon",ibuprofen:"NSAİİ",ketorolac:"NSAİİ",diclofenac:"NSAİİ",naproxen:"NSAİİ",meloxicam:"NSAİİ",celecoxib:"NSAİİ",aspirin:"Aspirin",
 heparin:"Heparin",enoksaparin:"Enoksaparin",enoxaparin:"Enoksaparin",varfarin:"Varfarin",warfarin:"Varfarin",traneksamik:"TXA",tranexamic:"TXA",
 noradrenalin:"Noradrenalin",norepinefrin:"Noradrenalin",dopamin:"Dopamin",dobutamin:"Dobutamin",adrenalin:"Adrenalin",epinefrin:"Adrenalin",vazopressin:"Vazopressin",
 nitrogliserin:"Nitrogliserin",nitrat:"Nitrogliserin",metoprolol:"Beta bloker",propranolol:"Beta bloker",esmolol:"Beta bloker",labetalol:"Beta bloker",
 amiodaron:"Amiodaron",adenozin:"Adenozin",digoksin:"Digoksin",verapamil:"Verapamil",diltiazem:"Diltiazem",
 kalsiyum:"Kalsiyum",bikarbonat:"Bikarbonat",potasyum:"Potasyum",magnezyum:"Magnezyum",insulin:"İnsülin",
 sefazolin:"Sefazolin",ceftriakson:"Ceftriakson",rocephin:"Ceftriakson",penisilin:"Penisilin",amoksisilin:"Penisilin",vankomisin:"Vankomisin",metronidazol:"Metronidazol",siprofloksasin:"Florokinolon",ciprofloxacin:"Florokinolon",
 naloksan:"Naloksan",naloxone:"Naloksan",flumazenil:"Flumazenil",atropin:"Atropin",furosemid:"Furosemid",metformin:"Metformin",ondansetron:"Ondansetron",haloperidol:"Haloperidol",sertralin:"SSRI",fluoksetin:"SSRI",escitalopram:"SSRI"
};
// çift kural: [grupA, grupB, uyarı]
const C=[
["Propofol","Fentanil","Propofol + opioid: tansiyon ve solunum birlikte düşer; damar yolu açıkken yavaş ver, tansiyonu izle."],
["Fentanil","Midazolam","Opioid + benzodiazepin: solunum depresyonu riski çok artar; ventilatör veya solunum izlemi hazır olsun."],
["Morfin","Midazolam","Opioid + benzodiazepin: solunum depresyonu; dozları azalt, SpO2 ve EtCO2 izle."],
["Morfin","Diazepam","Opioid + benzodiazepin: aşırı sedasyon ve solunum durması riski."],
["Oksikodon","Diazepam","Opioid + benzodiazepin: ölümcül solunum depresyonu olabilir; birlikte reçete edilmez."],
["Hidrokodon","Diazepam","Opioid + benzodiazepin: ölümcül solunum depresyonu olabilir; birlikte reçete edilmez."],
["Tramadol","SSRI","Tramadol + SSRI: serotonin sendromu ve nöbet riski; ateş, titreme, ajitasyon bulgularını izle."],
["Heparin","NSAİİ","Heparin + NSAİİ: kanama riski artar; travma ve ameliyat hastasında kaçın."],
["Heparin","Aspirin","Heparin + aspirin: kanama riski; aktif kanamada verilmez."],
["Varfarin","NSAİİ","Varfarin + NSAİİ: ciddi kanama (özellikle mide); parasetamol tercih et."],
["Varfarin","Metronidazol","Varfarin + Metronidazol: INR yükselir, kanama; INR ile izle."],
["Varfarin","Florokinolon","Varfarin + florokinolon: INR yükselir; sık INR kontrolü."],
["Heparin","TXA","Heparin ve TXA zıt etkilidir; kanayan hastada heparin verilmez, damar cerrahisinde heparin ameliyat içi kısa süreli kullanılır."],
["Beta bloker","Adrenalin","Beta bloker kullanan hastada Adrenalin etkisiz kalabilir veya tansiyonu fazla yükseltebilir; anafilakside Glukagon düşün."],
["Beta bloker","Verapamil","Beta bloker + Verapamil: ağır bradikardi ve AV blok; birlikte kullanma."],
["Beta bloker","Diltiazem","Beta bloker + Diltiazem: ağır bradikardi ve AV blok; birlikte kullanma."],
["Amiodaron","Digoksin","Amiodaron digoksin düzeyini yükseltir; digoksin dozunu yarıya indir, düzey izle."],
["Amiodaron","Beta bloker","Amiodaron + beta bloker: bradikardi ve AV blok; monitör ile izle."],
["Digoksin","Kalsiyum","Digoksin kullanan hastaya hızlı IV Kalsiyum aritmi yapabilir; yavaş ver, EKG izle."],
["Kalsiyum","Bikarbonat","Kalsiyum ve Bikarbonat aynı hattan verilmez (çöker); arada serum ile yıka veya ayrı hat kullan."],
["Kalsiyum","Ceftriakson","Kalsiyum ve Ceftriakson aynı hattan verilmez (çökelti)."],
["Potasyum","Furosemid","Furosemid potasyumu düşürür; hızlı Potasyum bolusu yasaktır, saatte 10-20 mEq sınırı."],
["İnsülin","Potasyum","İnsülin potasyumu hücre içine iter; K 3,3 altındayken insülin başlama, önce potasyum ver."],
["Nitrogliserin","Propofol","Nitrat + Propofol: tansiyon ani düşer; tansiyonu sürekli izle."],
["Noradrenalin","Dopamin","İki vazopressör birlikte: periferik damar yolu extravazasyonu doku nekrozu yapar; santral hat tercih et."],
["Atropin","Haloperidol","Antikolinerjik yük artar; yaşlıda deliryum ve idrar tutulumu."],
["Haloperidol","Ondansetron","İkisi de QT uzatır; EKG izle, Torsades riski."],
["Amiodaron","Haloperidol","İkisi de QT uzatır; EKG izle, Torsades riski."],
["Amiodaron","Ondansetron","İkisi de QT uzatır; EKG izle, Torsades riski."],
["Naloksan","Fentanil","Naloksan opioid etkisini geri çevirir; ağrı kontrolü kaybolur, ani yoksunluk ve ajitasyon yapabilir."],
["Flumazenil","Diazepam","Benzodiazepin bağımlısında Flumazenil nöbet tetikler; nöbet öyküsü varsa verme."],
["Metformin","Metformin","Kontrastlı BT veya anjiyo öncesi Metformin 48 saat kesilir."]
];
// tek ilaç + bağlam: [grup, bağlam regex (normalize vaka metni), uyarı]
const T=[
["Propofol",/kanama|sok|hipotansif|tansiyon dus|kursun|bicak|iç kanama|ic kanama/,"Kanaması olan veya şokta hastada Propofol tansiyonu çökertir; bunun yerine Ketamin düşün."],
["Ketamin",/kafa|beyin|kraniyotomi|hipertansif|yuksek tansiyon|preeklampsi/,"Kafa travmasında veya yüksek tansiyonda Ketamin tansiyonu daha da yükseltebilir; dozu kontrollü ver."],
["Roküronyum",/zor hava yolu|ventilator yok|entubasyon yapilamaz|krikotirotomi/,"Zor hava yolunda Roküronyum solunumu durdurur; hava yolu garanti değilse (BVM, videolaringoskop, cerrahi hava yolu hazır değilse) verme."],
["Süksinilkolin",/yanik|ezilme|omurilik|hiperkalemi|potasyum yuksek|bobrek yetmez/,"Yanık, ezilme, omurilik hasarı veya hiperkalemide Süksinilkolin potasyumu tehlikeli yükseltir; Roküronyum seç."],
["NSAİİ",/kanama|travma|kursun|bicak|ameliyat|bobrek|ulser|mide kanama|gebe/,"Kanama, ameliyat, böbrek yetmezliği, mide ülseri ve gebelikte NSAİİ'den kaçın; parasetamol veya opioid düşün."],
["Aspirin",/kanama|kursun|bicak|travma|ameliyat|kafa|inme/,"Aktif kanama, travma ve kanamalı inme şüphesinde Aspirin verme; kalp krizinde bile kanama sorgulanır."],
["Heparin",/kanama|kafa|beyin|kursun|bicak|trombositopeni/,"Aktif kanama, kafa travması veya trombositopenide Heparin verilmez."],
["Nitrogliserin",/alt duvar|sag ventrikul|sildenafil|viagra|tansiyon dusuk|hipotansiyon|aort darl/,"Alt duvar/sağ ventrikül infarktında, düşük tansiyonda, aort darlığında ve Sildenafil sonrası 24-48 saatte Nitrogliserin verme."],
["Morfin",/solunum|kafa|astim|kopd|solunum depresyon/,"Solunum depresyonu, kafa travması ve ağır astımda opioidlere dikkat; solunum sayısı ve SpO2 izle."],
["Adenozin",/astim|dipiridamol|teofilin|kafein/,"Astımda Adenozin bronkospazm yapabilir; Dipiridamol kullananda doz azaltılır."],
["Penisilin",/penisilin alerj|alerji/,"Penisilin alerjisi öyküsü varsa Penisilin ve çapraz reaksiyon riski olan Sefazolin/Ceftriakson için önce alerjiyi sorgula."],
["Sefazolin",/penisilin alerj|anafilaksi/,"Penisilin anafilaksisi öyküsünde Sefazolin yerine Klindamisin veya Vankomisin düşün."],
["Vankomisin",/hizli|bolus|hizla/,"Vankomisin yavaş verilir (en az 60 dakika); hızlı infüzyonda kızarıklık ve tansiyon düşmesi (red man) olur."],
["Metronidazol",/alkol/,"Metronidazol ile alkol bulantı, kusma ve çarpıntı yapar; hasta alkol aldıysa uyar."],
["Florokinolon",/antasit|kalsiyum|demir|cocuk|gebe/,"Florokinolon antasit, kalsiyum ve demirle birlikte emilmez (2 saat ara); çocuk ve gebede kullanma."],
["Metformin",/kontrast|bobrek yetmez|sepsis|laktat/,"Kontrast, böbrek yetmezliği ve sepsiste Metformin laktik asidoz yapar; kes."],
["Furosemid",/hipovolemi|kanama|sok|susuz|dehidrat/,"Hipovolemi ve şokta Furosemid verme; tansiyon daha da düşer."],
["Atropin",/glokom|tasikardi|prostat/,"Glokom, taşikardi ve prostat büyümesinde Atropin dikkatle kullanılır."],
["Magnezyum",/bobrek yetmez|bradikardi|miyastenya/,"Böbrek yetmezliğinde Magnezyum birikir; refleks, solunum ve idrar çıkışını izle."],
["Potasyum",/bobrek yetmez|hiperkalemi/,"Böbrek yetmezliğinde Potasyum dikkatle verilir; hiperkalemide verilmez."],
["Diazepam",/alkol|solunum depresyon|yasli/,"Alkol, solunum depresyonu ve yaşlıda Diazepam sedasyonu aşırı olur; düşük doz."],
["Tramadol",/nobet|epilepsi|ssri|sertralin|fluoksetin/,"Nöbet öyküsü veya SSRI kullanımında Tramadol kaçınılmalı."],
["Digoksin",/hipokalemi|potasyum dusuk|bobrek yetmez|amiodaron/,"Hipokalemi ve böbrek yetmezliğinde Digoksin zehirlenmesi kolaylaşır; düzey ve EKG izle."],
["Adrenalin",/hipertansif|yuksek tansiyon|feokromositoma|beta bloker/,"Yüksek tansiyonda ve beta bloker kullananda Adrenalin beklenmedik tansiyon yanıtı verir; dozu dikkatle titre et."],
["TXA",/nobet|tromboz|emboli|bobrek yetmez|3 saat/,"TXA ilk 3 saat içinde verilir; tromboz/emboli öyküsünde ve böbrek yetmezliğinde dikkat; hızlı verilirse nöbet yapabilir."]
];
function tara(metin,ctx){
  const ç=N(ctx||metin),t=N(metin.split('\n').filter(l=>!/kullanmaz|vermez|verilmez|yasak|kaçın|yerine|verme\b/i.test(l)).join('\n'));
  const bul=new Set();
  for(const k in G)if(t.includes(k))bul.add(G[k]);
  const out=[];
  for(const [a,b,u] of C){if(a===b){if(bul.has(a)&&/metformin|kontrast/.test(ç))out.push({i:[a],u});continue}if(bul.has(a)&&bul.has(b))out.push({i:[a,b],u})}
  for(const [g,r,u] of T)if(bul.has(g)&&r.test(ç)&&!out.some(x=>x.u===u))out.push({i:[g],u});
  return out;
}
window.ETK={tara,G};
})();
