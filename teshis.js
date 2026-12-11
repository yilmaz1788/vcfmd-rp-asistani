// Teşhis rehberi: yöntemler (T) ve durumlar (D)
(function(){
// id|ad|ne gösterir|ne zaman kullanılmaz / dikkat|/me ve /do satırları (;; ile)
const T=`
vital|Vital bulgular|Nabız, tansiyon, solunum, satürasyon, ısı|Tek ölçüme güvenilmez, tekrarlanır|/me tansiyon manşonu, pulse oksimetre ve ateş ölçeri bağlayıp değerleri ölçer.;;/do Nabız, tansiyon, SpO2, solunum ve ateş kaç?
gks|Glasgow ve pupil muayenesi|Bilinç düzeyi, beyin basısı belirtisi|Sedasyon ve alkol skoru yanıltır|/me göz, sözel ve motor yanıtı sınayıp Glasgow skorunu hesaplar.;;/me kalem fenerle iki göz bebeğine ışık tutar.;;/do Glasgow kaç? Göz bebekleri eşit ve tepkili mi?
fizik|Fizik muayene|Hassasiyet, şişlik, şekil bozukluğu, solunum sesi|Instabil pelvise tekrar tekrar bastırılmaz|/me baştan ayağa inceler, elle yoklar ve stetoskopla dinler.;;/do Hassasiyet, şişlik, morarma veya ses azalması var mı?
seker|Parmak ucu kan şekeri|Hipoglisemi ve hiperglisemi|Bilinç değişikliğinde atlanmaz|/me parmak ucunu silip lansetle damla alır, glukometreye okutur.;;/do Kan şekeri kaç?
ekg|12 derivasyonlu EKG|Ritim, kalp krizi, elektrolit bozukluğu|Normal tek EKG krizi dışlamaz, tekrarlanır|/me göğse ve uzuvlara elektrotları yerleştirip EKG çeker.;;/do EKG'de ST değişikliği veya ritim bozukluğu var mı?
fast|E-FAST ultrason|Karın, kalp zarı ve göğüste serbest kan, hava|Negatif sonuç iç organ yaralanmasını dışlamaz|/me probu sağ üst, sol üst, pelvis, kalp ve iki akciğer üzerinde gezdirir.;;/do Serbest sıvı veya akciğer kaymasında kayıp var mı?
usg|Ultrason|Karın organları, gebelik, apandis, safra kesesi|Gaz ve obezite görüntüyü kısıtlar|/me bölgeye jel sürüp ultrason probunu gezdirir.;;/do Görüntüde sıvı, taş veya iltihap bulgusu var mı?
rontgen|Röntgen|Kemik kırığı, akciğer, yabancı metal cisim|Gebelikte kurşun önlük ve gerçek gereklilik|/me hastayı kaset üzerine konumlandırıp iki yönlü grafi çeker.;;/do Grafide kırık, mermi veya hava görülüyor mu?
bt|Bilgisayarlı tomografi (BT)|Beyin kanaması, iç organ ve omurga yaralanması|Stabil olmayan hasta BT'ye götürülmez|/me hastayı monitörle BT masasına alır, taramayı başlatır.;;/do BT'de kanama, yırtık veya kırık var mı?
anjiobt|BT anjiyografi|Damar kesisi, sızıntı, pıhtı|Böbrek hastalığı ve kontrast alerjisi sorgulanır|/me geniş damar yolundan kontrast verip damar fazında tarama yapar.;;/do Kontrast dışarı sızıyor mu, damar kesiliyor mu?
mr|MR|Omurilik, beyin dokusu, bağ ve disk|Metal mermi parçası, kalp pili veya saplı cisimde çekilmez|/me üzerindeki tüm metalleri kontrol edip hastayı MR cihazına alır.;;/do MR'da bası, ödem veya yırtık var mı?
doppler|Doppler ve ayak bileği-kol indeksi|Uzuvda kan akımı|Turnike varken akım ölçülemez|/me Doppler probunu nabız noktasına tutup iki tarafı karşılaştırır.;;/do Akım sesi alınıyor mu? İndeks kaç?
anjio|Koroner / tanısal anjiyografi|Tıkalı veya yırtık damar; aynı seansta tedavi|Kanama bozukluğu sorgulanır|/me kasık veya bilekten kılıf yerleştirip kateterle kontrast verir.;;/do Hangi damarda darlık veya sızıntı var?
hemogram|Kan tahlili|Kan kaybı, enfeksiyon, elektrolit, böbrek, karaciğer|Akut kanamada ilk değer normal çıkabilir|/me damardan kan alıp tüpleri etiketler ve laboratuvara gönderir.;;/do Hemoglobin, lökosit, CRP ve elektrolitler nasıl?
kangazi|Arter kan gazı|Oksijenlenme, asit-baz, laktat, karbonmonoksit|Turnikeli koldan alınmaz|/me radial arterden heparinli enjektöre kan çeker.;;/do pH, oksijen, karbondioksit ve laktat kaç?
troponin|Troponin|Kalp kası hasarı|Erken saatte negatif olabilir, tekrarlanır|/me troponin için kan örneği alır, tekrar saatini not eder.;;/do Troponin yükselmiş mi?
koagulasyon|Pıhtılaşma testleri|PT, aPTT, fibrinojen|Kan sulandırıcı kullanımı sorgulanır|/me mavi kapaklı tüpe kan alıp pıhtılaşma testi ister.;;/do Pıhtılaşma değerleri bozuk mu?
idrar|İdrar tahlili|Kanama, enfeksiyon, keton, gebelik|İdrar yolundan kan geliyorsa sonda takılmaz|/me idrar örneği alıp strip testine daldırır.;;/do Kan, keton, nitrit veya gebelik pozitif mi?
toks|Toksikoloji|Madde ve ilaç tespiti|Her madde taramada çıkmaz|/me kan ve idrar örneğini toksikolojiye gönderir.;;/do Hangi madde pozitif?
lp|Lomber ponksiyon|Menenjit, beyin zarı kanaması|Kafa içi basınç şüphesinde BT'den önce yapılmaz|/me hastayı yan yatırıp bel aralığını steril hazırlar, ince iğneyle sıvı alır.;;/do Sıvı bulanık veya kanlı mı?
eeg|EEG|Beyin elektrik aktivitesi, nöbet|Normal EEG epilepsiyi dışlamaz|/me saçlı deriye elektrotları yerleştirip kaydı başlatır.;;/do Nöbet dalgası var mı?
endoskopi|Endoskopi|Yemek borusu ve mide kanaması, ülser, yabancı cisim|Delinme şüphesinde ve şokta yapılmaz|/me sedasyon sonrası ağızlık takıp endoskopu ilerletir.;;/do Kanayan odak veya yabancı cisim görülüyor mu?
kolonoskopi|Kolonoskopi|Kalın bağırsak kanaması, polip, tümör|Bağırsak delinmesinde yapılmaz|/me sol yan pozisyonda kolonoskopu kontrollü ilerletir.;;/do Kanama, polip veya kitle var mı?
bronkoskopi|Bronkoskopi|Hava yolu yanığı, yırtık, kanama|Ağır oksijen düşüklüğünde dikkat|/me tüp içinden bronkoskopu ilerletip hava yollarını inceler.;;/do İs, ödem veya kanama var mı?
solunum|Solunum fonksiyonu / PEF|Astım ve KOAH şiddeti|Ağır krizde tedavi geciktirilmez|/me ağızlığı verip derin nefes sonrası güçlü üflemesini ister.;;/do PEF değeri kaç?
goz|Göz muayenesi|Görme, kornea, göz dibi|Delici yaralanmada göze basılmaz|/me görmeyi sınar, biyomikroskop ve oftalmoskopla inceler.;;/do Görme kaybı, çizik veya göz dibi bulgusu var mı?
kkad|Karboksihemoglobin ölçümü|Karbonmonoksit zehirlenmesi|Normal pulse oksimetre yanıltır|/me CO-oksimetre veya kan gazıyla karboksihemoglobini ölçer.;;/do COHb yüzdesi kaç?
`.trim().split('\n').map(l=>{const[id,ad,gosterir,dikkat,m]=l.split('|');return{id,ad,gosterir,dikkat,m:m.split(';;')}});
// grup|ad|anahtar kelimeler|sırayla teşhisler (id:neden)|uyarı bulguları
const D=`
Travma|Kafa travması / kafaya kurşun|kafa bas beyin kursun darbe dusme|gks:bilinç ve beyin basısı;vital:tansiyon ve solunum düzeni;bt:kanama ve kemik parçası;koagulasyon:ameliyat güvenliği|Eşit olmayan göz bebeği, kusma, düşen bilinç
Travma|Boyun yaralanması|boyun kursun bicak sah damari|fizik:büyüyen şişlik, hava kaçağı;anjiobt:damar yaralanması;bronkoskopi:nefes borusu;endoskopi:yemek borusu|Ses kısıklığı, hırıltı, hızla büyüyen şişlik
Travma|Göğüs yaralanması|gogus akciger kursun bicak kaburga|vital:şok ve oksijen;fast:hızlı kan ve hava taraması;rontgen:hemotoraks, mermi;ekg:kalp hasarı;bt:stabil hastada ayrıntı|Tek tarafta ses yok, dolgun boyun veni, düşen tansiyon
Travma|Karın yaralanması|karin batin mide kursun bicak kaza|fast:serbest kan;bt:stabil hastada organ hasarı;idrar:böbrek ve mesane;hemogram:tekrarlayan kan sayımı|Sert karın, şok, organ taşması
Travma|Pelvis kırığı / yaralanması|pelvis kalca kasik|rontgen:halka bozulması;fast:karında eşlik eden kan;anjiobt:arter sızıntısı;anjio:embolizasyon|Şok, idrar yolundan kan
Travma|Omurga yaralanması|sirt omurga bel boyun felc his kaybi dusme|fizik:his ve hareket seviyesi;bt:kemik kırığı;mr:omurilik, metal yoksa|His kaybı, idrar kaçırma, düşük nabız ve tansiyon
Travma|Uzuvda kurşun / damar yaralanması|bacak kol uyluk el ayak kursun bicak|fizik:nabız, renk, his;doppler:akım;rontgen:kırık ve mermi;anjiobt:damar kesisi|Nabızsız soğuk uzuv, fışkıran kanama, gergin kompartman
Travma|Kırık / çıkık|kirik cikik burkulma dusme|fizik:şekil bozukluğu ve nabız;rontgen:kırık hattı;bt:eklem içi kırık|Açık yara, nabız kaybı
Travma|Yanık ve duman|yanik alev duman is yangin|fizik:yanık yüzdesi;kangazi:oksijen ve asit;kkad:karbonmonoksit;bronkoskopi:hava yolu yanığı|Ses kısıklığı, isli balgam, yüz yanığı
Travma|Suda boğulma / hipotermi|bogulma deniz soguk hipotermi donma|vital:merkez ısı;ekg:ritim;kangazi:asit ve oksijen;rontgen:akciğere su|Isı 30 altı, yavaş ritim
Travma|Elektrik çarpması|elektrik yildirim akim|ekg:ritim bozukluğu;hemogram:kas enzimi ve böbrek;idrar:koyu idrar;fizik:giriş çıkış yanığı|Ritim bozukluğu, koyu idrar
Kalp ve akciğer|Göğüs ağrısı / kalp krizi|kalp krizi gogus agrisi carpinti|ekg:ilk 10 dakikada;troponin:kalp hasarı;vital:tansiyon;anjio:tıkalı damar|Baskı tarzı ağrı, soğuk terleme, bayılma
Kalp ve akciğer|Kalp durması|arrest nabiz yok cpr|ekg:şoklanabilir ritim;seker:geri döndürülebilir neden;kangazi:potasyum ve asit;fast:tamponad|Nabız ve solunum yok
Kalp ve akciğer|Nefes darlığı / astım / KOAH|nefes darligi astim koah hirilti|vital:satürasyon;fizik:hırıltı;solunum:kriz şiddeti;kangazi:karbondioksit;rontgen:enfeksiyon, pnömotoraks|Konuşamama, morarma, sessiz göğüs
Kalp ve akciğer|Akciğer embolisi|emboli ani nefes darligi bacak sisligi|vital:hızlı nabız;ekg:sağ kalp yüklenmesi;anjiobt:pıhtı;doppler:bacak veni|Ani nefes darlığı, bayılma, kanlı balgam
Sinir sistemi|İnme / felç|inme felc yuz sarkmasi peltek konusma|seker:inmeyi taklit eder;gks:bilinç;bt:kanama ayrımı;anjiobt:tıkalı damar;mr:erken iskemi|Başlangıç saati, ani güç kaybı
Sinir sistemi|Nöbet|nobet sara epilepsi kasilma|seker:düşüklük;vital:ateş ve oksijen;hemogram:elektrolit;bt:yapısal neden;eeg:nöbet aktivitesi|5 dakikayı geçen nöbet
Sinir sistemi|Şiddetli baş ağrısı / menenjit|bas agrisi menenjit ense sertligi ates|vital:ateş;fizik:ense sertliği;bt:kanama ve basınç;lp:enfeksiyon veya kan|Hayatın en şiddetli ağrısı, döküntü
Sinir sistemi|Bilinç kaybı / bayılma|bayilma bilinc kaybi senkop koma|seker:ilk bakılır;vital:tansiyon;ekg:ritim;gks:derinlik;toks:madde;bt:kafa içi neden|Efor sırasında bayılma, uzayan bilinç kaybı
Karın|Karın ağrısı / apandisit|karin agrisi apandisit bulanti|fizik:rebound;hemogram:lökosit ve CRP;usg:apandis ve safra;bt:kesin değilse;idrar:taş, enfeksiyon, gebelik|Tahta gibi karın, yüksek ateş
Karın|Mide / bağırsak kanaması|kan kusma siyah diski rektal kanama|vital:şok;hemogram:kan kaybı;koagulasyon:ilaç etkisi;endoskopi:üst kanama;kolonoskopi:alt kanama|Kan kusma, bayılma
Karın|Böbrek taşı / idrar yolu|bobrek tas yan agrisi idrarda kan|idrar:kan ve enfeksiyon;hemogram:böbrek;usg:genişleme;bt:taş yeri|Ateşle birlikte tıkanma
Metabolik ve toksik|Şeker düşmesi / yükselmesi|seker diyabet hipoglisemi ketoasidoz|seker:hemen;idrar:keton;kangazi:asit;hemogram:potasyum|Bilinç bulanıklığı, derin hızlı solunum
Metabolik ve toksik|Zehirlenme / doz aşımı|zehirlenme doz asimi hap uyusturucu alkol opioid|vital:solunum sayısı;seker:düşüklük;ekg:ilaç etkisi;toks:madde;kangazi:asit|İğne ucu göz bebeği, solunum yavaşlaması
Metabolik ve toksik|Karbonmonoksit|soba duman karbonmonoksit bas agrisi|kkad:kesin ölçüm;kangazi:asit;ekg:kalp etkisi;gks:nörolojik durum|Aynı evde birden çok kişide belirti
Metabolik ve toksik|Alerji / anafilaksi|alerji anafilaksi ari fistik sisme|vital:tansiyon;fizik:ödem ve hırıltı|Test beklenmez, tedavi hemen başlar
Metabolik ve toksik|Sıcak çarpması|sicak carpmasi gunes ates|vital:merkez ısı;seker:düşüklük;hemogram:böbrek ve kas;gks:bilinç|40 derece üstü, bilinç bozukluğu
Kadın doğum|Gebelik acilleri|hamile gebe kanama sanci dogum preeklampsi|vital:tansiyon;idrar:protein;usg:bebek ve plasenta;hemogram:kanama ve trombosit|Vajinal kanama, şiddetli baş ağrısı, nöbet
Diğer|Göz yaralanması|goz batma kimyasal gorme kaybi|goz:görme ve kornea;bt:göz içi metal|Ani görme kaybı, delici yaralanma
Diğer|Boğaza yabancı cisim|yabanci cisim tikanma yutma bogaza|fizik:konuşabiliyor mu;rontgen:metal cisim;bronkoskopi:hava yolunda;endoskopi:yemek borusunda|Ses çıkaramama, morarma
Diğer|Psikiyatrik kriz|panik atak psikoz ajitasyon|seker:bedensel neden;vital:ateş ve oksijen;toks:madde;ekg:göğüs ağrısı eşlik ediyorsa|Kendine veya başkasına zarar riski
`.trim().split('\n').map(l=>{const[g,ad,k,t,uyari]=l.split('|');return{g,ad,k,uyari,t:t.split(';').map(x=>x.split(':'))}});
const norm=s=>s.toLocaleLowerCase('tr').replace(/[çğıöşü]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u'}[c]));
const YOK=new Set(["var","bir","iki","ile","icin","hasta","oldu","ama","cok","kursun","bicak","kaybi","yarasi","yaralanmasi"]);
const BOLGEAD={kafa:"Kafa travması / kafaya kurşun",boyun:"Boyun yaralanması",gogus:"Göğüs yaralanması",karin:"Karın yaralanması",pelvis:"Pelvis kırığı / yaralanması",sirt:"Omurga yaralanması",kol:"Uzuvda kurşun / damar yaralanması",bacak:"Uzuvda kurşun / damar yaralanması",yuz:"Kafa travması / kafaya kurşun"};
// Vaka metnine uyan durumlar (en fazla 5)
function bul(metin){
  const out=[];
  if(window.COKLU){const c=window.COKLU.coz(metin);for(const y of c.yar){const d=D.find(d=>d.ad===BOLGEAD[y.b]);if(d&&!out.includes(d))out.push(d)}}
  if(out.length)return out;
  const w=norm(metin).split(/\W+/).filter(x=>x.length>2&&!YOK.has(x));
  return D.map(d=>{const h=norm(d.ad+" "+d.k).split(/\W+/).filter(y=>y.length>2&&!YOK.has(y));
    const p=w.reduce((s,x)=>s+(h.includes(x)?3:h.some(y=>y.slice(0,5)===x.slice(0,5)&&y.length>3)?2:0),0);return{d,p}})
    .filter(o=>o.p>1).sort((a,b)=>b.p-a.p).slice(0,3).map(o=>o.d);
}
const T_=Object.fromEntries(T.map(t=>[t.id,t]));
function akis(d){return d.t.map(([id,neden])=>"## "+T_[id].ad+" | "+neden+"\n"+T_[id].m.join('\n')).join('\n')}
window.TESHIS={T:T_,D,bul,akis};
})();
