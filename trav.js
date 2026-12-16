// Travma: iç kanama ve atardamar kanaması senaryoları
module.exports=function(olustur,M,ac){
const P=(t,r,...l)=>["## "+t+" | "+r,...l.map(x=>x[0]==='?'?"/do "+x.slice(1):"/me "+x)];
// başlığı verilen aşamadan önce blok ekler
function ekle(akis,bas,blok){const s=akis.split('\n'),i=s.findIndex(l=>l.startsWith('## '+bas));if(i<0)throw new Error('aşama yok '+bas);s.splice(i,0,...blok);return s.join('\n')}
const SOK=P("İç kanama: sahada tanıma ve şok yönetimi","Paramedik",
 "cildin solukluğunu, soğukluğunu, terlemesini ve kılcal dolum süresini kontrol eder.",
 "radial nabzı yoklayıp nabzın hızını ve doluluğunu değerlendirir.",
 "?Nabız hızlı ve zayıf mı? Tansiyon düşüyor mu? Huzursuzluk veya uykuya eğilim var mı?",
 "yaralı bölge çevresinde artan şişlik, sertlik ve morarmayı kalemle işaretler.",
 "bacaklarını kaldırmadan düz yatırır, ağızdan hiçbir şey vermez.",
 "olay yerinde oyalanmadan, damar yollarını gerekirse yolda açmak üzere yükler.",
 "radial nabız alınacak kadar küçük sıvı bolusları verir, her bolustan sonra yeniden ölçer.");
const TESH=P("İç kanama: teşhis ve kan verme","Uzman Doktor",
 "E-FAST ile karın boşluğunu, kalp zarını ve iki akciğeri tarar.",
 "?Serbest sıvı veya kan görülüyor mu?",
 "hemoglobin, laktat, baz açığı, fibrinojen ve kalsiyumu kan gazıyla takip eder.",
 "stabil hastayı BT anjiyografiye götürür, stabil olmayanı doğrudan ameliyathaneye alır.",
 "bir ünite kan, bir ünite plazma, bir ünite trombosit sırasıyla verir; kan ve plazmayı ısıtır, trombositi ısıtmaz.",
 "her ünitenin torba numarasını ikinci bir kişiyle doğrulayıp kaydeder.",
 "?Transfüzyona rağmen tansiyon düşmeye devam ediyor mu?");
const UZUV=u=>P("Ameliyat: "+u+" içi kanama odağı","Damar cerrahı / Cerrah",
 "biriken hematomu boşaltıp kanayan damarı tek tek arar.",
 "ana damarı korurken kopan yan dalları 3-0 ipekle bağlar veya klipsler.",
 "kemik ve kas yüzeyindeki sızıntıyı koter, hemostatik ajan ve basınçla durdurur.",
 "yarayı ılık serumla yıkayıp üç dakika bekleyerek yeni kanama arar.",
 "?Kanama tamamen durdu mu? Kompartman gergin mi?",
 "gergin kompartmanı fasiyotomiyle açar, aspiratif dren yerleştirir.");
const HASAR=P("Ameliyat: hasar kontrolü ve ikinci bakış","Cerrah / Anestezi",
 "ısı, pH ve pıhtılaşma bozulduysa uzun onarımı erteleyeceğini ekibe bildirir.",
 "kanayan alanlara dört taraftan kompres paketler, sayıyı kayda yazdırır.",
 "boşluğu negatif basınçlı örtüyle geçici kapatır.",
 "hastayı ısıtma, kan ve pıhtılaşma düzeltmesi için yoğun bakıma çıkarır.",
 "24-48 saat sonra tekrar ameliyata alıp paketleri sayarak çıkarır, kalıcı onarımı tamamlar.");
const kur=(l,t='kursun',agir=true)=>{const y=l.map(b=>({b,t}));y.agir=agir;return olustur(y)};
const kanama=(akis,uzuvlar,govde)=>{
  let a=ekle(akis,'Nakil',SOK);a=ekle(a,'Ameliyat kararı',TESH);
  for(const u of uzuvlar)a=ekle(a,'Ameliyat sonu',UZUV(u));
  if(govde)a=ekle(a,'Ameliyat sonu',HASAR);
  return a;
};
const darbe=a=>a.replace('kurşun veya bıçak kanalını GIA stapler ile açıp','parçalanmış akciğer dokusunu GIA stapler ile ayırıp').split('\n').filter(l=>!/mermi|giriş ve çıkış|çıkış deliğ|silah|barut/i.test(l)).join('\n');
const L=[];const koy=(ad,k,m)=>L.push({g:"Travma",ad,k,m});
koy("Bacaktan kurşun + iç kanama","bacak uyluk kursun ic kanama sok",kanama(kur(['bacak']),['Bacak']));
koy("Koldan kurşun + iç kanama","kol kursun ic kanama sok",kanama(kur(['kol']),['Kol']));
koy("İki bacaktan kurşun + iç kanama","iki bacak kursun ic kanama",kanama(ekle(kur(['bacak']),'Dolaşım',P("Saha: ikinci bacak","Paramedik / EMT","diğer pantolon paçasını da kesip ikinci yarayı açığa çıkarır.","ikinci bacağa ayrı turnike takar, her turnikenin saatini ayrı yazar.","iki ayakta nabız, renk ve hareketi karşılaştırır.","?Hangi bacak daha çok kanıyor? Kemikte şekil bozukluğu var mı?")),['İki bacak']));
koy("Kasık / kalçadan kurşun + iç kanama","kasik kalca pelvis kursun ic kanama",kanama(kur(['pelvis']),[],true));
koy("Göğüsten kurşun + iç kanama","gogus kursun ic kanama hemotoraks",kanama(kur(['gogus']),[],true));
koy("Karından kurşun + iç kanama","karin kursun ic kanama",kanama(kur(['karin']),[],true));
koy("Göğüs + karından kurşun + iç kanama","gogus karin kursun ic kanama",kanama(kur(['gogus','karin']),[],true));
koy("Göğüs + bacaktan kurşun + iç kanama","gogus bacak kursun ic kanama",kanama(kur(['gogus','bacak']),['Bacak'],true));
koy("Karın + bacaktan kurşun + iç kanama","karin bacak kursun ic kanama",kanama(kur(['karin','bacak']),['Bacak'],true));
koy("Göğüs + karın + bacaktan kurşun + iç kanama","gogus karin bacak kursun ic kanama coklu",kanama(kur(['gogus','karin','bacak']),['Bacak'],true));
koy("Göğüs iç kanaması (darbe, kurşunsuz)","gogus ic kanama darbe kunt hemotoraks",darbe(kanama(kur(['gogus'],'darbe'),[],true)));
koy("Karın iç kanaması (darbe, kurşunsuz)","karin ic kanama darbe kunt dalak karaciger",darbe(kanama(kur(['karin'],'darbe'),[],true)));
koy("Göğüs + karın iç kanaması (darbe)","gogus karin ic kanama darbe kunt",darbe(kanama(kur(['gogus','karin'],'darbe'),[],true)));
koy("Bacakta iç kanama (darbe, ezilme)","bacak uyluk ic kanama darbe ezilme hematom",darbe(kanama(kur(['bacak'],'darbe'),['Bacak'])));

// atardamar kanaması: yalnızca fışkıran kanama
for(const u of[
 {ad:"kol",U:"Kol",kok:"koltuk altı",ana:"brakiyal arteri koltuk altının iç yüzünde kemiğe doğru bastırır.",nabiz:"radial nabzı",kesi:"üst kolun iç yüzünde biseps oluğu boyunca kesi açar.",koru:"median ve ulnar sinirleri bulup lastik bantla korur.",ven:"sağlam bacaktan safen ven parçası alıp ters çevirerek greft yapar.",fas:"ön kol gerginse volar ve dorsal fasiyotomi açar."},
 {ad:"bacak",U:"Bacak",kok:"kasık",ana:"femoral arteri kasık ortasında iki eliyle ve vücut ağırlığıyla bastırır.",nabiz:"ayak sırtı ve iç bilek nabzını",kesi:"uyluğun iç yüzünde damar trasesi boyunca kesi açar.",koru:"femoral ven ve safen siniri ayırıp korur.",ven:"sağlam bacaktan safen veni alıp ters çevirerek greft yapar.",fas:"baldırda iki kesiyle dört kompartman fasiyotomisi açar."}]){
 const m=[...P("İlk saniyeler: doğrudan bası","İlk ulaşan / EMT",
   "?Kan fışkırıyor mu, açık kırmızı ve nabızla atıyor mu?","eldivenini takıp avucunun tamamıyla yaranın üstüne sertçe bastırır.",u.ana,"yanındakine turnikeyi hazırlamasını ve ambulansa kod bildirmesini söyler.",u.ad+" üzerindeki kıyafeti basıyı bırakmadan makasla keser."),
  ...P("Turnike","EMT / Paramedik",
   "CAT turnikeyi yaranın 5-7 cm üstüne, eklem üzerine gelmeyecek şekilde geçirir.","yara yeri belli değilse turnikeyi "+u.kok+" hizasına, uzvun en yukarısına takar.","kayışı boşluk kalmayacak şekilde çeker.","çubuğu fışkırma durana kadar çevirip klipsine kilitler.","turnike saatini yüksek sesle söyleyip bandın ve alnın üzerine yazar.",u.nabiz+" kontrol ederek akımın kesildiğini doğrular.","?Kanama durdu mu?","durmadıysa birincinin hemen üstüne ikinci turnikeyi takar.","turnikeyi sahada gevşetmez, üzerini örtmez."),
  ...P("Turnike takılamayan yer: "+u.kok,"Paramedik",
   "yara "+u.kok+" çukurundaysa parmağıyla yara içinde kanayan damarı bulup bastırır.","hemostatik gazlı bezi parmağının yerine, damarın tam üstüne iterek tıkamaya başlar.","boşluk dolana kadar gazlı bezi katman katman sıkıca yerleştirir.","en az üç dakika kesintisiz bastırıp basınçlı bandajla sabitler.","?Bandajdan kan sızıyor mu?"),
  M.VITAL,M.IV,
  ...P("Kan kaybı yönetimi","Paramedik","1 gram Traneksamik Asit'i 10 dakikada gidecek şekilde başlatır.","sistolik 80-90 hedefiyle ısıtılmış, küçük bolus sıvı verir.","Fentanil ile ağrıyı azaltır, turnike ağrısı için dozu titre eder.","battaniyeyle ısı kaybını önler."),
  M.NAKIL,M.ACIL,
  ...TESH,
  ...P("Acil damar değerlendirmesi","Damar cerrahı","turnike süresini hesaplayıp ekibe bildirir.","ameliyathane hazır olmadan turnikeyi açmaz.","kesin bulguda tetkikle zaman kaybetmeden ameliyata alır.","Sefazolin ve tetanos aşısı uygulatır."),
  M.AMHAZIR,
  ...P("Ameliyat: yukarıdan ve aşağıdan kontrol","Damar cerrahı","turnikeyi steril alana dahil edecek şekilde uzvu boydan boyar.",u.kesi,u.koru,"yaralanmanın üstünde sağlam arteri bulup vessel loop ve klemp koyar.","alt uçtaki arteri de bulup klempler, ardından turnikeyi yavaşça açtırır.","?Sahada başka kanama kaldı mı?"),
  ...P("Ameliyat: arter onarımı","Damar cerrahı","ezilmiş damar uçlarını sağlam iç duvara kadar keser.","Fogarty kateteriyle iki yöndeki pıhtıyı çeker, heparinli serumla yıkar.","hasta stabil değilse geçici şant takıp onarımı erteler.","küçük yan yırtığı 6-0 Prolene ile diker.","kısa kayıpta uçları serbestleştirip uç uca anastomoz yapar.",u.ven,"eşlik eden büyük ven yaralanmasını onarır veya bağlar.","klempleri önce alttan sonra üstten açar, anastomozda kaçak arar.","Doppler ile akımı dinleyip "+u.nabiz+" kontrol eder.","?Uzak nabız geri geldi mi? Renk ve ısı düzeldi mi?",u.fas),
  ...P("Kapatma","Damar cerrahı","onarılan damarı sağlıklı kasla örter.","fasya ve cilt altını emilebilir dikişle yaklaştırır, cildi zımbalar.","fasiyotomi açıklığını negatif basınçlı pansumanla kapatır."),
  M.KAPAT,
  ...P("Takip","Doktor / Hemşire","saatlik nabız, Doppler, renk, ısı, his ve hareket kontrolü order eder.","idrar rengi, potasyum ve CK'yı reperfüzyon hasarı için izletir.","nabız kaybı veya artan ağrıda cerrahı derhal çağırtır.")];
 koy("Atardamar kanaması (fışkıran): "+u.ad,u.ad+" atardamar arter fiskiran kanama turnike",ac(m.join('\n')));
}
const T=(ad,k,m)=>L.push({g:"Tekli kurşun",ad,k,m});
T("Tek kurşun: el","el avuc parmak elden kursun tendon",ac([
 ...P("Olay yeri ve kanama kontrolü","EMT / Paramedik","?Olay yeri güvenli mi? Silah hâlâ ortada mı?","eldivenini takıp elin hem avuç hem sırt yüzüne steril gazlı bezle bası yapar.","eli kalp seviyesinin üstüne kaldırır.","yüzük, saat ve bileklikleri şişme başlamadan çıkarır.","fışkırma sürerse bilekte radial ve ulnar artere birlikte bastırır.","?Bası ile kanama duruyor mu?","durmazsa üst kola turnike takıp saatini yazar."),
 ...P("El muayenesi ve atel","Paramedik","her parmağı tek tek büktürüp açtırarak hareketi kontrol eder.","parmak uçlarında his ve kılcal dolumu karşılaştırır.","?Hareket etmeyen, hissiz veya soluk parmak var mı?","giriş ve çıkış deliklerini nemli steril bezle kapatır, içini kurcalamaz.","avuca rulo koyup eli fonksiyon pozisyonunda atelle sabitler."),
 M.VITAL,M.IV,"/me Fentanil titre eder, ilk saat içinde Sefazolin uygular.",M.NAKIL,M.ACIL,
 ...P("Teşhis","El cerrahı","elin ön-arka, oblik ve yan grafilerini ister.","Allen testiyle ve Doppler ile iki arterin akımını kontrol eder.","yüzeyel ve derin fleksör tendonları parmak parmak ayrı sınar.","iki nokta ayrımı testiyle sinirleri değerlendirir.","?Kırık, mermi parçası, tendon veya sinir kesisi var mı?","tetanos aşısı uygulatır."),
 M.AMHAZIR,
 ...P("Ameliyat: turnike, açılış ve debridman","El cerrahı","aksiller blok ekletip üst kol turnikesini şişirir, saati söyletir.","eli el masasına alıp parmakları kurşun el ile sabitler.","yarayı cilt çizgilerini dik kesmeyen zikzak kesiyle genişletir.","sinir ve damarları bulup lastik bantla korur.","ölü doku, kıyafet parçası ve serbest kirli kemik parçalarını temizler.","yarayı en az 3 litre serumla yıkar.","kolay ulaşılan mermi parçasını çıkarıp delil kabına koyar."),
 ...P("Ameliyat: kemik","El cerrahı","metakarp veya falanksın boyunu ve rotasyonunu parmakları büktürerek ayarlar.","tek parçalı kırığı K teli veya mini plakla sabitler.","çok parçalı veya kayıplı kırığa mini eksternal fiksatör kurar.","skopiyle dizilimi iki planda doğrular."),
 ...P("Ameliyat: tendon, damar ve sinir","El cerrahı","ekstansör tendonu emilmeyen 4-0 dikişle onarır.","fleksör tendon uçlarını bulup Kessler merkez dikişi ve 6-0 çevre dikişi atar.","mikroskop altında parmak arterini 9-0 naylonla diker.","sinir uçlarını 8-0/9-0 ile gerginliksiz birleştirir.","turnikeyi açıp parmakların pembeleşmesini izler.","?Her parmakta kılcal dolum geri geldi mi?"),
 ...P("Ameliyat: örtme ve atel","El cerrahı","cildi gerginliksiz 4-0/5-0 Prolene ile kapatır.","açık kalan alana deri grefti veya flep planlar.","parmak aralarına gazlı bez koyup kabarık pansuman yapar.","eli bilek hafif geride, parmaklar korumalı pozisyonda atele alır."),
 M.KAPAT,
 ...P("Takip, rehabilitasyon ve rapor","Doktor / Hemşire","eli yüksekte tutup saatlik renk, ısı ve dolum kontrolü ister.","el terapisine korumalı erken hareket programıyla yönlendirir.","10-14. günde dikiş, 4-6. haftada kontrol grafisi planlar.","mermi parçalarını ve yara bulgularını VCPD'ye tutanakla bildirir.")].join('\n')));
T("Tek kurşun: kol","kol tek kursun",kur(['kol'],'kursun',false));
T("Tek kurşun: omuz","omuz tek kursun",kur(['omuz'],'kursun',false));
T("Omuzdan kurşun + iç kanama","omuz kursun ic kanama",kanama(kur(['omuz']),['Omuz']));
koy("Omuz + gövdeden (göğüs + karın) kurşun + iç kanama","omuz govde gogus karin kursun ic kanama",kanama(kur(['gogus','karin','omuz']),['Omuz'],true));
koy("Omuz + karından kurşun + iç kanama","omuz karin kursun ic kanama",kanama(kur(['karin','omuz']),['Omuz'],true));
// el: bölgeye özel iç kanama aşamaları
const el=L.find(s=>s.ad==="Tek kurşun: el").m;
const ELSAHA=P("Elde iç kanama: biriken kanın takibi","Paramedik",
 "avuç içi ve el sırtındaki şişlik ile morarmanın sınırını kalemle çizip saatini yazar.",
 "iki elin rengini, ısısını ve parmak ucu dolum süresini karşılaştırır.",
 "?Şişlik büyüyor mu? Parmak oynatınca ağrı artıyor mu? Uyuşma var mı?",
 "sargıyı parmak uçları görünecek şekilde, dolaşımı kesmeden gevşekçe sarar.",
 "eli kalp seviyesinde atelde tutup kompres üzerinden buz uygular.");
const ELTESH=P("Elde iç kanama: teşhis","El cerrahı",
 "avuç ve el sırtını palpe ederek gerginliği değerlendirir.",
 "Doppler ile radial, ulnar ve parmak arterlerinin akımını dinler.",
 "ultrasonla hematomun yerini ve genişliğini işaretler.",
 "gergin elde kompartman basıncını iğneli manometreyle ölçer.",
 "hemoglobin, pıhtılaşma testi ve kan sulandırıcı kullanımını sorgular.",
 "?Basınç yüksek mi? Arterden aktif kaçak var mı?");
const ELAM=P("Ameliyat: hematom boşaltma ve kanama odağı","El cerrahı",
 "avuç ve el sırtı kompartmanlarını ayrı kesilerle açıp pıhtıyı boşaltır.",
 "karpal tüneli serbestleyip median siniri rahatlatır.",
 "turnikeyi kısa süre açıp kanayan damarı gözle bulur.",
 "küçük dalları bipolar koterle yakar veya 4-0 Vicryl ile bağlar.",
 "ana parmak veya avuç arteri yaralıysa mikroskopla 8-0/9-0 naylonla onarır.",
 "?Kanama durdu mu? Parmaklar pembeleşti mi?",
 "gergin kalan kesiyi açık bırakıp 48 saat sonra kapatmayı planlar.");
koy("Elden kurşun + iç kanama","el elde avuc parmak kursun ic kanama hematom",ekle(ekle(ekle(el,'Nakil',ELSAHA),'Ameliyat: kemik',ELAM),'Teşhis',ELTESH));
koy("Elde iç kanama (darbe, kurşunsuz)","el elde avuc ic kanama darbe ezilme hematom",ac([
 ...P("Olay yeri ve ilk değerlendirme","EMT / Paramedik","?Olay yeri güvenli mi? El neye sıkıştı veya ne çarptı?","eldivenini takıp yüzük, saat ve bilekliği hemen çıkarır.","açık yara varsa steril gazlı bezle bası yapar.","parmakları tek tek oynattırıp his ve kılcal dolumu kontrol eder.","?Hangi parmakta ağrı, uyuşma veya şekil bozukluğu var?"),
 ...ELSAHA,M.VITAL,M.IV,"/me Parasetamol, yetmezse Fentanil ile ağrısını titre eder.",M.NAKIL,M.ACIL,
 ...P("Röntgen","El cerrahı","elin ön-arka, oblik ve yan grafilerini ister.","?Metakarp, falanks veya bilek kemiğinde kırık var mı?"),
 ...ELTESH,
 ...P("Karar ve yakın izlem","El cerrahı","basınç normal ve akım iyiyse atel, buz ve yükseltmeyle gözleme alır.","saatlik ağrı, renk, his ve parmak hareketi kontrolü order eder.","artan ağrı, gerginlik, dolaşım bozukluğu veya aktif kaçakta ameliyata alır.","?Ameliyat için onay veriyor musunuz?"),
 M.AMHAZIR,
 ...P("Ameliyat: açılış","El cerrahı","aksiller blok ekletip üst kol turnikesini şişirir, saati söyletir.","eli boyayıp örter, el masasına sabitler."),
 ...ELAM,
 ...P("Ameliyat: kırık ve kapatma","El cerrahı","eşlik eden kırığı K teli veya mini plakla sabitler.","cildi gerginliksiz 4-0/5-0 Prolene ile kapatır.","kabarık pansuman ve koruyucu pozisyonda atel uygular."),
 M.KAPAT,
 ...P("Takip","Doktor / Hemşire","eli yüksekte tutup saatlik dolaşım kontrolü ister.","el terapisi ve 10-14. günde dikiş alma planlar.")
].join('\n')));
for(const s of L)if(["Bacaktan kurşun + iç kanama","Karından kurşun + iç kanama"].includes(s.ad))s.g2="Travma";
for(const s of L)if(["Bacaktan kurşun + iç kanama","Koldan kurşun + iç kanama","Kasık / kalçadan kurşun + iç kanama","Göğüsten kurşun + iç kanama","Karından kurşun + iç kanama"].includes(s.ad))s.g="Tekli kurşun";
return L;
};
