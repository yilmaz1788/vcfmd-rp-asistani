// Saplanmalar: cisim × bölge × (sade / iç kanama / iç kanama + kırık)
module.exports=function(B,M){
const P=(t,r,...l)=>["## "+t+" | "+r,...l.map(x=>x[0]==='?'?"/do "+x.slice(1):"/me "+x)];
const CISIM={
 bicak:{ad:"Bıçak",k:"bicak kesici saplanma",saha:()=>[...P("Güvenlik: kesici alet","Paramedik","?Saldırgan hâlâ bölgede mi? Başka kesici alet var mı?","VCPD güvenliği sağlamadan yaralıya yaklaşmaz."),
   ...P("Cismin sabitlenmesi","Paramedik","bıçağa dokunmadan çevresindeki kıyafeti makasla keser.","bıçağı çıkarmaz, oynatmaz, kırmaz.","iki yanına kalın gazlı bez ruloları dizip halka oluşturur.","ruloları ve sapın tabanını flasterle birlikte sabitler.","?Sap nabızla veya solunumla hareket ediyor mu?","vücudun ön ve arka yüzünde ikinci bir yara arar.")],
   cikar:"bıçağı girdiği açıyı bozmadan, döndürmeden tek hareketle geri çeker."},
 demir:{ad:"Demir",k:"demir insaat cubugu saplanma kazik",saha:()=>[...P("Güvenlik ve sabitleme","İtfaiye","?Yapıda çökme riski var mı? Kişi demirle zemine bağlı mı?","çevredeki sarkan ve devrilebilecek malzemeyi destekler.","iki itfaiyeci demiri yaraya yakın yerden eliyle sabit tutar.","yaralıyı demirden kaldırarak ayırmaya çalışmaz."),
   ...P("Demirin kesilmesi","İtfaiye","yaralının yüzünü ve gövdesini yanmaz örtüyle korur.","titreşimi az hidrolik kesiciyi demirin vücuda 10-15 cm uzağına yerleştirir.","kıvılcım çıkaran kesimde demiri sürekli suyla soğutur.","demiri çekmeden keser, kopan parçanın düşmesini engeller.","?Yaralı demirden serbest kaldı mı? Kanama arttı mı?"),
   ...P("Kalan parçanın sabitlenmesi","Paramedik","vücutta kalan demirin çevresine kalın pedler yerleştirir.","giriş ve çıkış yerlerini ayrı ayrı destekleyip sabitler.","demirin değmeyeceği pozisyonda sedyeye vakum yatakla yerleştirir.")],
   cikar:"demiri çıkış ve giriş yarası açıldıktan sonra girdiği yönde, yavaşça geri alır."},
 sarapnel:{ad:"Şarapnel",k:"sarapnel parca metal saplanma",saha:()=>[...P("Güvenlik ve tam tarama","Paramedik","?Patlama veya ateş tehlikesi sürüyor mu?","tüm kıyafeti keserek baş, koltuk altı, kasık ve sırtı tek tek tarar.","?Kaç giriş yarası var? Dışarıda duran büyük parça var mı?","her yarayı numaralayıp vücut şemasına işaretler."),
   ...P("Parçaların yönetimi","Paramedik","derine girmiş parçaları cımbızla veya parmakla aramaz.","dışarı taşan büyük parçayı gazlı bez halkasıyla sabitler.","kanayan yaralara bası ve hemostatik gazlı bez uygular.","küçük yaraları steril örtüyle kapatır.")],
   cikar:"skopi altında ulaşılabilen şarapneli klempiyle tutup yolunu genişleterek çıkarır."},
 bomba:{ad:"Bomba",k:"bomba patlama blast saplanma",saha:()=>[...P("Patlama yeri güvenliği","İtfaiye / Paramedik","?İkinci bir patlayıcı şüphesi var mı? Bomba ekibi alanı temizledi mi?","temiz bölge onayı olmadan içeri girmez, toplanma noktasını uzakta kurar.","START triyajıyla yaralıları renk kartlarıyla ayırır.","yaralıyı güvenli bölgeye hızla sürükler."),
   ...P("Patlama yaralanması taraması","Paramedik","kulaklarda kanama ve işitme kaybını kontrol eder.","göğsü dinleyip patlama akciğeri bulgusu arar.","yanık, savrulmaya bağlı travma ve saplı parçaları tarar.","?Öksürükle kan, nefes darlığı veya karın ağrısı var mı?","saplı parçaları çıkarmadan halka pansumanla sabitler.","patlama akciğeri şüphesinde ventilasyonu düşük basınçla yapar.")],
   cikar:"saplı parçayı çevre damarlar kontrol altındayken girdiği hat boyunca çıkarır."}};
const BOLGE={
 gogus:{ad:"göğüs",kirik:"kaburga kırığı",k:"gogus kaburga",
  saha:["iki akciğeri dinler, göğsün iki yanının solunuma katılımını izler.","?Tek tarafta solunum sesi azalmış mı? Boyun venleri dolgun mu?","açık göğüs yarasına valfli göğüs bandı yapıştırır.","tansiyon pnömotoraks bulgusunda 14G iğneyle dekompresyon yapar."],
  tani:["E-FAST ile kalp zarı ve akciğer boşluklarını tarar.","akciğer grafisi, stabil hastada toraks BT anjiyografi ister.","hemotoraksta 32 Fr göğüs tüpü takıp gelen kanı ölçer."],
  ac:["göğüste cisme göre torakotomi kesisini planlayıp kaburga aralığından girer.","akciğeri söndürtüp cismin kalp ve damarlarla ilişkisini görerek inceler."],
  onar:["akciğer yırtığını GIA stapler veya 3-0 Prolene ile kapatır.","interkostal damarı bağlar, serum altında hava kaçağı arar.","göğüs tüpü yerleştirip kaburgaları ve kasları kat kat kapatır."],
  kSaha:["kaburgalarda basamaklanma, çıtırtı ve ters hareket arar.","yelken segment varsa elle destekleyip oksijen ve ağrı kontrolü sağlar."],
  kAm:["kırık kaburga uçlarını açığa çıkarıp redükte eder.","kaburga plaklarını vidalarla sabitleyip göğüs duvarının stabilitesini kontrol eder.","interkostal sinir bloğu uygulayıp solunum fizyoterapisi order eder."]},
 karin:{ad:"karın",kirik:"pelvis kırığı",k:"karin pelvis",
  saha:["karında sertlik, şişlik ve dışarı çıkan organ arar.","dışarı çıkan organı içeri itmeden ılık nemli steril örtüyle kapatır.","dizlerinin altına rulo koyar, ağızdan bir şey vermez.","?Karın sert mi? Ağrı omuza veya sırta vuruyor mu?"],
  tani:["FAST ile karın boşluğunda serbest sıvı arar.","stabil hastada kontrastlı karın ve pelvis BT'si ister.","idrar sondası öncesi dış idrar yolunda kan olup olmadığına bakar."],
  ac:["ksifoidden pubise orta hat laparotomi kesisi açar.","dört kadranı kompreslerle paketleyip cismin yolunu takip eder."],
  onar:["delinmiş bağırsağı onarır veya segmenti stapler ile çıkarıp anastomoz yapar.","karaciğer ve dalak kanamasını paket, koter veya splenektomiyle durdurur.","karnı ılık serumla yıkar, dren koyup fasyayı loop PDS ile kapatır."],
  kSaha:["pelvise yalnızca bir kez nazikçe stabilite bakar.","trokanter hizasından pelvik kemer bağlayıp saatini yazar."],
  kAm:["pelvis için iliak kanatlara Schanz vidası gönderip eksternal fiksatör kurar.","kanama sürerse preperitoneal paketleme veya anjiyoembolizasyon uygular.","stabilleşince simfiz plağı ve iliosakral vidayla kalıcı tespit yapar."]},
 bacak:{ad:"bacak",kirik:"uyluk kırığı",k:"bacak uyluk",
  saha:["fışkıran kanamada cismin 5-7 cm üstüne turnike takıp saatini yazar.","ayak nabzı, his ve parmak hareketini kontrol eder.","?Ayak soğuk veya soluk mu? Cisim damar hattında mı?"],
  tani:["bacağın iki yönlü grafisiyle cismin derinliğini görür.","ayak bileği-kol indeksi ve BT anjiyografiyle damarları değerlendirir."],
  ac:["cismin giriş yerinden geçen boyuna kesiyle fasyayı açar.","damarın üstüne ve altına vessel loop geçirip siniri korur."],
  onar:["arter yaralanmasını uç uca veya safen ven greftiyle onarır.","gergin baldırda dört kompartman fasiyotomisi açar.","ölü kası debride edip dren koyar ve katları kapatır."],
  kSaha:["uyluktaki kısalık ve dönmeyi not eder.","saplı cismi oynatmadan traksiyon yerine vakum atelle sabitler."],
  kAm:["kirli yarada uyluğa eksternal fiksatör kurup dizilimi skopiyle sağlar.","kemik uçlarını bol serumla yıkayıp serbest kirli parçaları çıkarır.","yara temizlenince intramedüller çiviyle kalıcı tespit planlar."]},
 kol:{ad:"kol",kirik:"kol kırığı",k:"kol on kol omuz",
  saha:["fışkıran kanamada üst kola turnike takıp saatini yazar.","radial nabzı, parmak hareketini ve hissi kontrol eder.","yüzük ve saati şişmeden çıkarır."],
  tani:["kolun iki yönlü grafisiyle cismin yerini belirler.","Doppler ve gerekirse BT anjiyografiyle damarı, muayeneyle sinirleri değerlendirir."],
  ac:["turnikeyi şişirip damar hattı boyunca kesi açar.","median, ulnar ve radial sinirleri bulup lastik bantla korur."],
  onar:["brakiyal veya ön kol arterini 6-0 Prolene veya ven greftiyle onarır.","kesik sinirleri 8-0 ile, tendonları Kessler dikişiyle birleştirir.","yarayı yıkayıp kapatır, kolu fonksiyon pozisyonunda atele alır."],
  kSaha:["şekil bozukluğunu düzeltmeye çalışmadan cismi ve kolu birlikte atele alır.","kolu gövdeye askıyla destekler."],
  kAm:["kemik uçlarını yıkayıp redükte eder.","temiz yarada kompresyon plağı, kirli yarada eksternal fiksatör uygular.","skopiyle dizilimi doğrulayıp ön kol rotasyonunu kontrol eder."]}};
const SOK=P("İç kanama: sahada şok yönetimi","Paramedik","cilt rengi, terleme, kılcal dolum ve nabız doluluğunu değerlendirir.","?Nabız hızlanıp tansiyon düşüyor mu? Bilinç bulanıyor mu?","1 gram Traneksamik Asit'i 10 dakikada gidecek şekilde başlatır.","sistolik 80-90 hedefiyle ısıtılmış küçük sıvı bolusları verir.","olay yerinde oyalanmadan yola çıkar, travma merkezine kan hazırlığı anons eder.");
const KAN=P("İç kanama: kan ve pıhtılaşma","Uzman Doktor","Masif Transfüzyon Protokolü başlatır.","kan, plazma ve trombositi eşit oranda verir; trombositi ısıtmaz.","Kalsiyum glukonat uygular, ikinci Traneksamik Asit dozunu planlar.","?Hemoglobin, laktat ve tansiyon nasıl seyrediyor?");
const temizAm=(l)=>l.map(x=>x.replace('kurşun veya bıçak kanalını','yara kanalını')).filter(x=>!/mermi|kurşun|barut/i.test(x));
function akis(c,bolgeler,kan,kiriklar){
  const o=[...c.saha(),...P("Birincil bakı","Paramedik","hava yolunu, solunumu, nabzı ve bilinci hızla değerlendirir.","NRB maskeyle 15 litre oksijen verir.")];
  for(const r of bolgeler){const b=BOLGE[r];o.push(...P("Saha: "+b.ad,"Paramedik",...b.saha));if(kiriklar.includes(r))o.push(...P("Saha: "+b.kirik,"Paramedik",...b.kSaha))}
  o.push(M.VITAL,M.IV,"/me Fentanil titre eder, Sefazolin uygular.");
  if(kan)o.push(...SOK);
  o.push(M.NAKIL,M.ACIL);
  for(const r of bolgeler){const b=BOLGE[r];o.push(...P("Teşhis: "+b.ad,"Uzman Doktor",...b.tani,...(kiriklar.includes(r)?["kırık hattını ve parça sayısını grafi ve BT ile belirler.","?"+b.kirik[0].toLocaleUpperCase('tr')+b.kirik.slice(1)+" tek parçalı mı, çok parçalı mı?"]:[]),"?Cisim hangi organ, damar veya kemiğe komşu?"))}
  o.push("/me tetanos aşısı uygulatır, cismin görüntülemesini cerrahi ekiple değerlendirir.");
  if(kan)o.push(...KAN);
  o.push(M.AMHAZIR);
  for(const r of bolgeler){const b=BOLGE[r];
    o.push(...P("Ameliyat "+b.ad+": açılış","Cerrah","cismi oynatmadan çevresini boyayıp steril örtülerle ayırır.",...b.ac),
      ...P("Ameliyat "+b.ad+": cismin çıkarılması","Cerrah","kan, aspiratör ve klemplerin hazır olduğunu ekipten teyit eder.",c.cikar,"açığa çıkan kanamaya parmağıyla basıp klemp uygular.","?Cismin tamamı çıktı mı? Geride parça veya kıyafet var mı?"),
      ...P("Ameliyat "+b.ad+": onarım","Cerrah",...b.onar));
    if(kan)for(const a of B[r].am){if((r==='bacak'||r==='kol')&&/kemik/i.test(a.t))continue;const l=temizAm(a.l);if(l.length)o.push("## İç kanama ameliyatı: "+a.t+" | "+a.r,...l)}
    if(kiriklar.includes(r))o.push(...P("Ameliyat "+b.ad+": "+b.kirik,"Ortopedist / Cerrah",...b.kAm));
  }
  if(kan)o.push(...P("Hasar kontrolü kararı","Cerrah / Anestezi","ısı, pH ve pıhtılaşma bozulursa kompres paketleyip ameliyatı kısa keser.","24-48 saat içinde ikinci bakış planlar."));
  o.push(M.KAPAT,...P("Delil ve rapor","Doktor","çıkarılan cisim ve parçaları numaralı delil torbalarına koyar.","VCPD memuruna imza karşılığı teslim edip raporu yazar."));
  return o.join('\n');
}
const L=[],koy=(c,id,ad,k,r,v,m)=>L.push({g:"Saplanmalar",ad,k:c.k+" "+k,m,sap:[id,r,v]});
for(const[id,c]of Object.entries(CISIM))for(const[r,b]of Object.entries(BOLGE)){
  koy(c,id,c.ad+": "+b.ad,b.k,r,0,akis(c,[r],false,[]));
  koy(c,id,c.ad+": "+b.ad+" + iç kanama",b.k+" ic kanama",r,1,akis(c,[r],true,[]));
  koy(c,id,c.ad+": "+b.ad+" + iç kanama + "+b.kirik,b.k+" ic kanama kirik",r,2,akis(c,[r],true,[r]));
}
for(const id of['demir','sarapnel','bomba']){const c=CISIM[id];
  koy(c,id,c.ad+": göğüs + iç kanama + kaburga ve bacak kırığı","coklu",'coklu',2,akis(c,['gogus','bacak'],true,['gogus','bacak']));
  koy(c,id,c.ad+": göğüs + karın + bacak, iç kanama ve kırıklar","coklu agir",'agir',2,akis(c,['gogus','karin','bacak'],true,['gogus','karin','bacak']));
}
return L;
};
