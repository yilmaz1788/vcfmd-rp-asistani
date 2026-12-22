// Hazır vakalar: "## Aşama | Rol", "/me", "/do", "! not" biçiminde.
window.SENARYOLAR = [
{ad:"Göğüste 2 kurşun + iç kanama", k:"göğüs gogus kurşun vurul gsw iç kanama pnömotoraks hemotoraks akciğer", m:`
## 1. Olay yeri güvenliği | Paramedik
! Silahlı olayda VCPD "alan güvenli" demeden girme.
/do Olay yeri güvenli mi? Silahlı şahıs hâlâ bölgede mi?
/me nitril eldivenlerini ve maskesini takar, jump bag ile monitörü alıp yaralıya yaklaşır.
/me yaralının omzuna dokunup "Beni duyuyor musun? Ben paramediğim." diye seslenir.
/do Yaralının bilinci açık mı? Konuşabiliyor mu?
## 2. İlk değerlendirme | Paramedik
/me travma makasıyla üst kıyafetleri boydan keserek göğsü tamamen açar.
/me göğsü, koltuk altlarını ve sırtı tarayarak giriş ve çıkış deliklerini sayar.
/do Kaç kurşun deliği var? Çıkış yarası var mı, nerede?
/me baş ve boynu sabit tutarak çene itme manevrasıyla hava yolunu açar, ağız içini kontrol eder.
/do Ağızda kan veya yabancı cisim var mı?
/me her giriş ve çıkış deliğinin üzerine valfli göğüs bandı (Vented Chest Seal) yapıştırır.
/me pulse oksimetreyi işaret parmağına takar, EKG elektrotlarını göğse yerleştirir.
/me tansiyon manşonunu sarar, stetoskopla iki akciğeri ayrı ayrı dinler.
/do Nabız, tansiyon ve SpO2 kaç? İki tarafta solunum sesi eşit mi?
/me oksijeni 15 litreye açar, NRB maskenin torbasını şişirip hastanın yüzüne oturtur.
## 3. Tansiyon pnömotoraks (belirti varsa) | Paramedik
! Sadece boyun venleri dolgun, trakea kaymış, tek tarafta ses yok ve tansiyon düşükse uygula.
/do Boyun damarları şişmiş mi? Soluk borusu bir tarafa kaymış mı?
/me yaralı tarafta köprücük kemiği orta hattından inip 2. interkostal aralığı parmağıyla bulur.
/me bölgeyi alkollü swapla siler, 14G dekompresyon iğnesini 3. kaburganın üst kenarından 90 derece açıyla saplar.
/do İğneden basınçlı hava çıkış sesi duyuldu mu?
/me metal iğneyi çıkarıp atar, teflon kanülü yerinde bırakıp sabitler.
## 4. Taşıma ve ambulans | Paramedik
/me boyunluk takar, log-roll ile yan çevirip sırtı son kez kontrol eder ve omurga tahtasını altına sürer.
/me örümcek kemerlerle bağlar, sedyeye alıp 5 noktalı kemerleri kilitler.
/me sedyeyi ambulansın zemin kilidine oturtur ve "Load and go, travma merkezine!" diye seslenir.
/me iki koluna turnike bağlayıp 14G-16G intraketlerle iki ayrı damar yolu açar, flasterle sabitler.
/me damar yolundan 1 gram Traneksamik Asit'i 10 dakikalık infüzyonla başlatır.
/me tansiyonu 80-90 sistolik tutacak kadar ısıtılmış sıvı verir, fazla serum yüklemez.
/me ağrı için damar yolundan Fentanil uygular, tansiyon ve solunumu izler.
/me hastayı termal battaniyeye sarar.
/me telsizden hastaneye "Göğüste 2 ateşli silah yarası, iç kanama şüphesi, travma ekibi ve O negatif hazır olsun" bildirir.
## 5. Acil servis | Doktor
/me hastayı travma yatağına aldırır, monitöre bağlar ve ABC değerlendirmesini tekrarlar.
/me kan grubu ve çapraz karşılaştırma için kan örneği alır.
/me ultrason probuna jel sıkarak FAST taraması yapar, kalp zarı ve göğüs boşluklarına bakar.
/do Göğüs boşluğunda veya kalp zarında serbest kan görülüyor mu?
/me portatif röntgenle akciğer grafisi çektirir.
/do Kurşunlar nerede? Organ veya büyük damara yakın mı? Akciğer sönmüş mü?
/me "Masif Transfüzyon Protokolü başlatın!" der, O negatif kan ve TDP'yi ısıtıcıdan, trombositi ise ısıtmadan ayrı setten verir.
## 6. Göğüs tüpü | Doktor
/me IV yoldan Fentanil ve Midazolam uygular, yaralı taraftaki kolu başın üzerine sabitler.
/me güvenli üçgende 5. interkostal aralığı belirler, Batikonla üç kez siler ve delikli örtüyü serer.
/me Lidokain ile cilt altı, kas ve kaburga zarına lokal anestezi yapar.
/me 10 numara bistüriyle kaburganın üst kenarından 3-4 cm kesi atar.
/me Kelly pensiyle küt diseksiyon yaparak kasları ayırır, plevrayı delip açıklığı genişletir.
/me parmağını içeri sokup akciğeri ve diyaframı kontrol eder.
/me 32 French göğüs tüpünü yukarı-arkaya yönlendirir, Pleur-evac sistemine bağlar.
/do Drenaja ne kadar kan geldi? SpO2 yükseliyor mu?
/me ipek sütürle tüpü sabitler, Xeroform ve steril bantla kapatır.
/me "Ameliyathaneyi açın, acil torakotomiye alıyoruz!" diye seslenir.
## 7. Anestezi ve açılış | Cerrah
/me ellerini yıkayıp steril kıyafetini giyer, ekiple hasta ve bölgeyi sesli teyit eder.
/me anesteziye damar yolundan Ketamin ve Roküronyum uygulatır, entübe edip ventilatöre bağlatır.
/me 2 gram Sefazolin yaptırır, göğsü Batikonla boyar ve steril örtüleri serer.
/me 10 numara bistüriyle yaralı tarafta kaburga arası boyunca geniş kesi atar, kanamaları koterle durdurur.
/me Mayo makasıyla kasları ve plevrayı keser, Finochietto ekartörünü yerleştirip kaburgaları açar.
/me Yankauer aspiratörle biriken kanı çeker, lap-pad ile tamponlar.
/do Kanama kaynağı neresi: akciğer, büyük damar, kalp?
## 8. Onarım | Cerrah
/me kanayan damara Satinsky klempi koyar, pıhtıları Fogarty kateteriyle temizler ve Prolene ile onarır.
/me akciğerin ezilmiş dokusunu GIA stapler ile wedge rezeksiyon yaparak çıkarır.
/me küçük akciğer defektlerini 3-0 Vicryl ile diker.
/me Rus forsepsiyle erişilebilen kurşunu çıkarır, delil poşetine koyup tarih ve saat yazar.
! Büyük damar yakınında erişilemeyen kurşun zorlanmaz.
/me göğüs boşluğunu ılık serumla doldurup anesteziden akciğeri şişirmesini ister, kabarcık arar.
/do Dikiş hattından hava kaçağı var mı?
## 9. Kapatma ve takip | Cerrah
/me hemşireyle sünger, iğne ve alet sayımını yapar.
/do Sayım tam mı?
/me göğüs tüpünü yerleştirip 1 numara ipekle sabitler.
/me approximator ile kaburgaları yaklaştırır, kasları ve cilt altını Vicryl ile kat kat kapatır.
/me cildi stapler ile kapatır, steril pansuman yapar.
/me hastayı yoğun bakıma devreder; drenaj, vital bulgu ve kan değeri takibi ister.
## 10. Adli işlem | Doktor
! Kurşun yarasına merhem sürülmez. Polise bildirimi en üst rütbeli yapar.
/me departman telsizinden VCPD'ye ateşli silah yaralanmasını bildirir.
/me kıyafetleri ve çıkan kurşunu delil olarak VCPD memuruna imza karşılığı teslim eder.
`},
{ad:"Karından kurşun / iç kanama", k:"karın batın mide bağırsak karaciğer kurşun vurul iç kanama laparotomi", m:`
## 1. Saha | Paramedik
/do Olay yeri güvenli mi?
/me eldivenlerini takar, travma makasıyla kıyafetleri kesip karnı ve sırtı açar.
/do Giriş ve çıkış delikleri nerede? Organ dışarı sarkmış mı?
/me yaranın üzerine steril sargı kapatır, organ sarkmışsa içeri itmeden ılık serumla ıslatılmış bezle örter.
/me monitöre bağlar, nabız, tansiyon ve SpO2 ölçer.
/do Değerler kaç? Karın sert mi?
/me NRB maskeyle 15 litre oksijen verir.
/me sedyeye alıp dizlerini hafifçe büker, termal battaniyeyle örter.
## 2. Ambulans | Paramedik
/me iki geniş damar yolu açar, 1 gram Traneksamik Asit infüzyonu başlatır.
/me sistolik 80-90 hedefiyle kontrollü ısıtılmış sıvı verir.
/me Fentanil uygular.
/me hastaneye "Karında ateşli silah yarası, cerrahi ve kan hazır olsun" anonsu geçer.
## 3. Acil servis | Doktor
/me FAST ultrasonla karnın 4 bölgesini tarar.
/do Karında serbest kan var mı?
/me kan örneği alır, Masif Transfüzyon Protokolü başlatır, Sefazolin ve tetanos aşısı yaptırır.
/do Hasta BT'ye gidecek kadar stabil mi?
/me "Stabil değil, doğrudan ameliyathaneye!" der.
## 4. Ameliyat | Cerrah
/me anestezi sonrası karnı Batikonla boyar, steril örtüleri serer.
/me 10 numara bistüriyle orta hat laparotomi kesisi atar, fasyayı dişli pensetle kaldırıp Metzenbaum ile açar.
/me Balfour ekartörünü ıslak kompres üzerine yerleştirir.
/me Poole aspiratörle kanı çeker, dört kadrana lap-pad tamponlar.
/me tamponları sırayla kaldırıp organları tek tek kontrol eder.
/do Hangi organlar hasarlı: karaciğer, dalak, bağırsak, mide, damar?
/me karaciğer yarığını künt iğneli kalın sütürle, gerekirse Surgicel ve omentum yamasıyla onarır.
/me bağırsak deliğini çift kat Lembert dikişiyle kapatır, kopan segmenti bowel stapler ile anastomoz eder.
/me karnı litrelerce ılık serumla yıkar, kaçak kontrolü yapar.
/me Jackson-Pratt dren yerleştirip ipekle sabitler.
## 5. Kapatma | Cerrah
/me sayımı hemşireyle teyit eder.
/me fasyayı loop PDS ile kilitli sürekli dikişle, cilt altını Vicryl ile kapatır, cildi zımbalar.
/me yoğun bakıma devreder, VCPD'ye bildirim ve delil teslimi yapar.
`},
{ad:"Kol/bacakta kurşun, fışkıran kanama", k:"bacak bacag ayak kolu kolundan kol uyluk ekstremite turnike arter kanama kurşun vurul", m:`
## 1. Saha | EMT / Paramedik
/do Olay yeri güvenli mi?
/me eldivenlerini takar, travma makasıyla kıyafeti keserek yarayı açar.
/do Kan fışkırıyor mu? Çıkış yarası var mı?
/me yaranın 5-7 cm üstüne, eklemden uzağa CAT turnikeyi yerleştirir.
/me çubuğu kanama durana kadar çevirir, kilitler ve turnikeye saati yazar.
/me turnike yetmeyen bölgede yaraya hemostatik gazlı bez tıkıp 3 dakika aralıksız bastırır.
/me uzvun ucunda nabız, motor ve his (CMS) kontrolü yapar.
/do Kırık veya deformite var mı?
/me kırık varsa SAM atelle bir alt ve bir üst eklemi içine alarak sabitler.
## 2. Ambulans | Paramedik
/me damar yolu açar, tansiyona göre sıvı ve 1 gram Traneksamik Asit başlatır.
/me Fentanil uygular, hastayı sıcak tutar.
## 3. Acil servis | Doktor
/me röntgen çektirir, nabzı Doppler ile kontrol eder.
/do Kurşun nerede? Damar veya kemik hasarı var mı?
/me Sefazolin ve tetanos aşısı uygulatır.
/do Damar yaralanması ameliyat gerektiriyor mu?
## 4. Ameliyat | Cerrah
/me alanı boyayıp örter, damarın üst ve altını vessel loop ile kontrol altına alır.
/me turnikeyi gevşetir, pıhtıları Fogarty kateteriyle temizleyip heparinli serumla yıkar.
/me damarı 6-0 Prolene ile onarır, kayıp varsa PTFE greft koyar.
/me turnikesiz nabzı kontrol eder, şiş ve sert kompartman varsa fasiyotomi açar.
/me sayım sonrası kat kat kapatır, VCPD'ye bildirim yapar.
`},
{ad:"Kalp durması (CPR + ACLS)", k:"kalp kalbi durdu durması arrest nabız yok cpr asistoli vfib pea", m:`
## 1. Tanıma | Paramedik
/do Olay yeri güvenli mi? DNR belgesi var mı?
/me hastaya seslenip omzuna vurur, karotid nabız ve solunumu 10 saniye kontrol eder.
/do Nabız ve solunum var mı?
## 2. Temel yaşam desteği | EMT
/me hastayı sert zemine sırtüstü alır, göğsünü açar.
/me sternumun alt yarısına 5 cm derinlik ve dakikada 100-120 hızla kalp masajına başlar.
/me baş geri-çene yukarı manevrasıyla hava yolunu açar, OPA yerleştirir.
/me BVM'i 15 litre oksijene bağlar, 30 basıya 2 soluk verir.
/me AED/monitör pedlerini göğse yapıştırır.
/do Ritim nedir? Şok öneriliyor mu?
/me "Herkes çekilsin!" diye bağırır, şoku verir ve hemen 2 dakika CPR'a döner.
## 3. İleri yaşam desteği | Paramedik
/me damar yolu veya EZ-IO ile kemik içi yol açar.
/me Epinefrin 1:10.000'i IV push yapar, flush eder; 3-5 dakikada bir tekrarlar.
/me VF/nabızsız VT sürüyorsa Amiodaron'u hızlı push yapar.
/me laringoskopla endotrakeal tüpü yerleştirir, kafı şişirip kapnografi bağlar.
/me stetoskopla iki akciğeri dinleyip tüp yerini doğrular.
/do 2 dakika sonunda nabız döndü mü?
## 4. Sonrası | Paramedik / Doktor
/me nabız döndüyse 12 derivasyonlu EKG çeker, tansiyon ve SpO2 izleyerek nakleder.
/me yanıt yoksa uzman doktor kararıyla CPR'ı sonlandırır ve ölüm saatini kaydeder.
`},
{ad:"Trafik kazası, araçta sıkışma", k:"trafik kazası araç sıkışma ezilme crush extrication ked kesme", m:`
## 1. Varış | İtfaiye
/me aracı 15-20 metre geride diyagonal park eder, konileri dizer.
/me LEL cihazıyla tarama yapar, yakıt sızıntısını kontrol eder.
/do Yakıt sızıyor mu? Duman veya alev var mı?
/me takozlarla aracı sabitler.
/me kaputu açıp önce negatif, sonra pozitif akü kablosunu keser.
## 2. Hasta erişimi | İtfaiye + Paramedik
/me kazazedeye en uzak camı center punch ile patlatır.
/me içeriden baş ve boynu elle sabitler, boyunluk takar.
/do Kazazedenin bilinci açık mı? Hangi uzvu nerede sıkışmış? Ne kadar süredir?
/me kazazedenin üzerine koruyucu branda serer.
## 3. Crush hazırlığı (uzun süreli sıkışma) | Paramedik
! Baskı kaldırılmadan ÖNCE yapılır.
/me serbest koldan damar yolu açar.
/me 1,5 litre serum fizyolojik infüze eder.
/me sodyum bikarbonat ve kalsiyum glukonat uygular, manitol infüzyonu başlatır.
/me EKG elektrotlarını bağlayıp ritmi izler.
## 4. Kurtarma | İtfaiye
/me hidrolik ayırıcıyla kapıyı açar, gerekirse kesiciyle menteşeleri ayırır.
/me konsol sıkışmasında ram ile ön paneli kademeli iter.
/me omurga riski varsa A, B ve C sütunlarını kesip tavanı geriye katlar.
/do Sıkışan uzuv serbest kaldı mı? Kanama başladı mı?
## 5. Çıkarma ve nakil | Paramedik
/me KED yeleğini giydirir, göğüs ve bacak kemerlerini sıkar.
/me "Bir, iki, üç!" komutuyla omurga tahtasına alır, baş bloklarıyla sabitler.
/me ambulansta tam travma muayenesi, vital takip ve oksijen desteği uygular.
/do Başka yaralanma var mı: göğüs, karın, pelvis, kafa?
`},
{ad:"Opioid doz aşımı", k:"opioid eroin fentanil morfin doz aşımı overdose uyuşturucu nalokson narcan", m:`
## 1. Değerlendirme | EMT / Paramedik
/do Olay yeri güvenli mi? Etrafta iğne veya madde var mı?
/me eldiven takar, hastaya seslenip göğüs kemiğine ağrılı uyaran verir.
/me kalem fenerle göz bebeklerini, nabzı ve solunum sayısını kontrol eder.
/do Göz bebekleri iğne ucu gibi mi? Solunum sayısı kaç?
## 2. Müdahale | EMT / Paramedik
/me baş geri-çene yukarı ile hava yolunu açar, NPA yerleştirir.
/me BVM'i oksijene bağlayıp 5-6 saniyede bir soluk verir.
/me burun deliğine 4 mg Narcan spreyi sıkar.
/me Paramedik olarak damar yolu açar, gerekirse IV Nalokson uygular.
/do 2-3 dakika sonra solunum düzeldi mi?
/me yanıt yoksa dozu tekrarlar.
! Hasta saldırgan uyanabilir, mesafeni koru.
## 3. Nakil | Paramedik
/me kendi solunumu dönen hastayı sol yan pozisyonda sedyeye alır.
/me SpO2 ve solunumu izleyerek hastaneye nakleder, Narcan etkisinin bitebileceğini bildirir.
`},
{ad:"Kafa travması", k:"kafa baş travma beyin kanaması darp düşme pupil", m:`
## 1. Saha | Paramedik
/me başı iki eliyle nötr pozisyonda sabitler, boyunluk takar.
/me çene itme manevrasıyla hava yolunu açar.
/me kalem fenerle iki göz bebeğine bakar.
/do Göz bebekleri eşit mi? Kulak veya burundan kan/sıvı geliyor mu? Kusma var mı?
! Kafa tabanı kırığı şüphesinde NPA takılmaz.
/me oksijen verir, nabız, tansiyon, SpO2 ve kan şekeri ölçer.
/me saçlı derideki kanamaya hafif basıyla sargı yapar.
## 2. Taşıma | Paramedik
/me log-roll ile omurga tahtasına alıp sabitler.
/me damar yolu açar, sadece açık kalacak hızda serum takar.
! Kafa travmasında sıvı bolusu verilmez.
## 3. Acil servis | Doktor
/me yatak başını 30 derece kaldırır, kontrastsız beyin BT ister.
/do BT'de kanama veya kırık var mı?
/me bilinç kötüleşiyorsa entübe eder, Mannitol veya %3 salin uygular.
/me Beyin Cerrahisi'ni çağırır, yoğun bakıma veya ameliyata devreder.
`},
{ad:"Ev yangını + içeride yaralı", k:"yangın ev bina duman yanık itfaiye söndürme kurtarma", m:`
## 1. Varış | Olay Komutanı
/me binanın dört cephesini dolaşıp duman rengini ve giriş noktalarını tespit eder.
/do Duman ne renk? İçeride mahsur kalan var mı?
! Siyah dumanda içeri girilmez; kahverengi-sarı duman backdraft habercisidir.
/me telsizden görev dağıtır: saldırı, destek, kurtarma, EMS.
## 2. Su temini | Destek
/me B tipi hortumu hidrantın 4.5 inç çıkışına kilitler, diğer ucu Engine intake'ine bağlar.
/me hidrantı yavaşça açar, manometreyi kontrol eder.
/me C tipi saldırı hattını turbo lansla hazırlar.
## 3. KKD | Saldırı ve Kurtarma
/me pantolon, bot, ceket, SCBA, eldiven ve baretini sırayla giyer.
/me maskenin sızdırmazlığını test eder, PASS cihazını açar.
## 4. Giriş | Kurtarma + Saldırı
/me el sırtıyla kapı yüzeyi ve kolunu test eder.
/do Kapı sıcak mı?
/me IC onayıyla alçak sürünerek girer, sağ duvarı takip eder.
/me "İTFAİYE! Sesimi duyan var mı?" diye seslenir, TIC ile tarar.
/me lansı sis modunda tavana sürerek gaz katmanını soğutur.
/do Mahsur kişi bulundu mu? Bilinci açık mı?
/me kişiyi koltuk altından kavrayıp en yakın çıkışa sürükler.
## 5. Yaralı bakımı | EMS
/me kişiyi teslim alır, bilinç, solunum ve nabzı değerlendirir.
/me NRB maskeyle 15 litre oksijen verir.
/do Burun kılları yanmış mı, ses kısık mı, isli balgam var mı?
/me yapışmamış kıyafetleri keser, yanıkları steril kuru örtüyle kapatır.
/me damar yolu açıp Ringer Laktat başlatır, Fentanil uygular.
## 6. Söndürme sonrası | İtfaiye
/me karşı pencereyi açıp PPV fanıyla dumanı tahliye eder.
/me ikincil arama yapar, PAR sayımını telsizden bildirir.
`}
];

// Ek senaryolar
window.SENARYOLAR.push(...[
{
"g": "Travma",
"ad": "Bıçak saplanması",
"k": "bıçak saplı saplanma kesici cisim makas",
"m": "## Saha | Paramedik\n/do Olay yeri güvenli mi? Saldırgan uzaklaştırıldı mı?\n/me eldivenlerini takar, travma makasıyla kıyafeti keserek yaranın çevresini açar.\n/do Bıçak nereye saplı? Hâlâ vücutta mı?\n! Saplı cisim ASLA çıkarılmaz.\n/me bıçağın iki yanına kalın gazlı bez ruloları yerleştirir ve bandajla cisimle birlikte sabitler.\n/me monitöre bağlar, ABC değerlendirmesi yapar, oksijen verir.\n/me iki geniş damar yolu açar, Fentanil uygular.\n/me hastayı cismi oynatmadan sedyeye alıp hastaneye anons geçer.\n## Acil servis | Doktor\n/me kan grubu ve çapraz karşılaştırma için örnek alır.\n/me FAST ultrasonla iç kanamaya bakar.\n/do Hasta röntgen ve BT'ye gidecek kadar stabil mi?\n/me Sefazolin ve tetanos aşısı uygulatır.\n! MR çekilmez.\n/me \"Ameliyathane ve kan hazır olsun, cisim içeride çıkarılacak!\" der.\n## Ameliyat | Cerrah\n/me anestezi sonrası alanı cismi oynatmadan boyar ve örter.\n/me kesiyi genişletip damarları üstten ve alttan kontrol altına alır.\n/me bıçağı girdiği yönden yavaşça çıkarıp delil poşetine koyar.\n/me hasarlı dokuyu onarır, yarayı yıkar, dren bırakıp kat kat kapatır.\n/me yoğun bakıma devreder, VCPD'ye bildirim yapar."
},
{
"g": "Travma",
"ad": "Kafadan kurşun",
"k": "kafa baş kurşun vurul beyin silah",
"m": "## Saha | Paramedik\n/do Olay yeri güvenli mi?\n/me eldivenlerini takar, başı elle sabitleyip boyunluk uygular.\n/me nabız, solunum ve göz bebeklerini kontrol eder.\n/do Nabız var mı? Göz bebekleri eşit mi? Beyin dokusu görünüyor mu?\n/me çene itme manevrasıyla hava yolunu açar, ağızdaki kanı aspire eder.\n/me açık yaraya bastırmadan steril, serumla nemli pansuman kapatır.\n/me BVM ile oksijen destekli soluk verir, gerekirse entübe eder.\n/me damar yolu açar, serumu yalnızca açık kalacak hızda tutar.\n/me omurga tahtasıyla load and go yapar.\n## Acil servis | Doktor\n/me entübasyonu doğrular, yatak başını 30 derece kaldırır.\n/me kontrastsız beyin BT çektirir.\n/do Kurşun ve kanama nerede?\n/me Mannitol veya %3 salin, Levetirasetam ve Sefazolin uygulatır.\n/me Beyin Cerrahisi'ni çağırır, ameliyata veya yoğun bakıma devreder.\n/me VCPD'ye bildirim yapar."
},
{
"g": "Travma",
"ad": "Kurşun sıyrığı",
"k": "sıyrık sıyırma kurşun hafif yüzeysel",
"m": "## Tedavi | Doktor\n/me eldiven giyer, yarayı açıp derinliğini kontrol eder.\n/do Sadece sıyrık mı, içeride kurşun var mı?\n/me yaranın çevresini Lidokain ile uyuşturur.\n/me 1-2 litre serum fizyolojiği enjektöre çekip yarayı basınçla yıkar.\n/me fırçayla barut artıklarını temizler.\n/me dişli pensetle ölü dokuyu kaldırıp 15 numara bistüriyle debride eder.\n/me yarayı tekrar yıkayıp Batikonla temizler.\n! Kurşun sıyrığı dikilmez.\n/me Furacin sürer, Bactigras ve gazlı bezle kapatır.\n/me tetanos aşısı yapar, antibiyotik reçete eder ve VCPD'ye bildirir."
},
{
"g": "Travma",
"ad": "Kesik / dikiş atma",
"k": "kesik dikiş sütur cam yarılma",
"m": "## Dikiş | Doktor\n/me eldiven giyer, yarayı serum fizyolojikle yıkar.\n/do Yara ne kadar derin? Tendon veya damar görünüyor mu?\n! Büyük veya derin yara ameliyathaneye gider.\n/me çevresini Batikonla temizleyip steril örtü serer.\n/me Lidokain ile lokal anestezi yapar, uyuşmayı kontrol eder.\n/me yüz için 5-0/6-0, gövde ve uzuv için 3-0/4-0 Prolene seçer.\n/me portegüyle iğneyi 90 derece batırıp basit ayrık dikiş atar, üç düğümle bağlar.\n/me aralıkları eşit tutarak yarayı kapatır, ipleri keser.\n/me pansuman yapar, tetanos aşısını sorgular ve dikiş alma gününü söyler."
},
{
"g": "Travma",
"ad": "Açık kırık",
"k": "açık kırık kemik dışarıda bacak kol",
"m": "## Saha | Paramedik\n/me eldiven giyer, kıyafeti keserek bölgeyi açar.\n/me çıkan kemiği içeri itmeden kanamaya çevresinden bası yapar.\n/me serumla ıslatılmış steril gazlı bezle yarayı örter.\n/me uzvun ucunda nabız, motor ve his kontrolü yapar.\n/me SAM ateli bir üst ve bir alt eklemi içine alacak şekilde sarar.\n/me CMS kontrolünü tekrarlar, damar yolu açıp Fentanil uygular.\n## Hastane | Ortopedi\n/me röntgen çektirir, Sefazolin ve tetanos aşısı uygulatır.\n/do Kırık parçalı mı? Damar hasarı var mı?\n/me ameliyatta yarayı bol serumla yıkar ve debride eder.\n/me kırığın üst ve altına Schanz vidaları yerleştirip eksternal fiksatörü kurar.\n/me skopiyle dizilimi kontrol eder, dolaşımı değerlendirir.\n/me pansumanı yapıp servise devreder."
},
{
"g": "Travma",
"ad": "Kapalı kırık / çıkık",
"k": "kırık çıkık düşme burkulma bilek ayak omuz alçı atel",
"m": "## Değerlendirme | Paramedik / Doktor\n/me bölgeyi açıp şişlik ve şekil bozukluğunu inceler.\n/do Elleyince ağrı artıyor mu? Parmaklar hissediyor ve oynuyor mu?\n/me nabzı ve kılcal dolumu kontrol eder.\n/me uzvu bulunduğu pozisyonda atelle sabitler, buz uygular.\n/me ağrı kesici yapar.\n## Hastane | Doktor\n/me iki yönlü röntgen çektirir.\n/do Kırık veya çıkık görülüyor mu? Kayma var mı?\n/me sedoanaljezi altında traksiyon uygulayarak redüksiyon yapar.\n/me pamuk sargıyı sarar, alçıyı ılık suda ıslatıp yarım alçıyı şekillendirir.\n/me kontrol röntgeni ve nabız kontrolü yapar, taburculuk önerilerini anlatır."
},
{
"g": "Travma",
"ad": "Yüksekten düşme / omurga",
"k": "yüksekten düşme omurga bel boyun felç pelvis",
"m": "## Saha | Paramedik\n/do Kaç metreden düştü? Bilinç kaybı oldu mu?\n/me başı iki eliyle sabitler, kıpırdamamasını söyler ve boyunluk takar.\n/me ayak ve ellerde his ve hareketi kontrol eder.\n/do Bacaklarını hissediyor ve oynatabiliyor mu?\n/me kalçaya hafifçe bakar, instabilite şüphesinde pelvik binder sarar.\n! Pelvis tekrar tekrar bastırılarak muayene edilmez.\n/me üç kişiyle log-roll yaparak omurga tahtasına alır.\n/me baş blokları ve örümcek kemerlerle sabitler.\n/me damar yolu açar, vital takibiyle travma merkezine nakleder.\n## Hastane | Doktor\n/me FAST yapar, tüm vücut BT ister.\n/do Omurga, pelvis veya iç organ hasarı var mı?\n/me bulguya göre Beyin Cerrahisi ve Ortopedi'ye danışır."
},
{
"g": "Travma",
"ad": "Darp / dayak: kraniyotomi + yüz onarımı + torakotomi (ameliyatlı)",
"k": "darp dayak yumruk tekme kavga kaburga ameliyatlı ağır kafa yüz göğüs kraniyotomi torakotomi",
"m": "## Değerlendirme | Paramedik\n/do Olay yeri güvenli mi? Kavga bitti mi?\n/me eldiven takar, baştan ayağa travma muayenesi yapar.\n/do Bilinç açık mı? Neresi ağrıyor? Burun veya kulaktan kan geliyor mu?\n/me kanayan yerlere bası yapıp pansuman uygular.\n/me göğsü dinler, karnı dört bölgede elle kontrol eder.\n/me kafa darbesi varsa boyunluk takar.\n/me nakleder.\n## Hastane | Doktor\n/me gerekli röntgen ve BT'leri ister, FAST yapar.\n/me kesikleri temizleyip diker.\n/me bulguları darp raporuna ayrıntılı yazar, VCPD'ye bildirir."
},
{
"g": "Travma",
"ad": "Parmak / uzuv kopması",
"k": "kopma kopmuş amputasyon parmak testere uzuv",
"m": "## Saha | Paramedik\n/me eldiven takar, güdüğe steril bezle direkt bası yapar.\n/me kanama büyükse güdüğün 5-7 cm üstüne turnike takıp saati yazar.\n/me damar yolu açar, Fentanil uygular.\n/me kopan parçayı serumla ıslatılmış steril beze sarıp ağzı kapalı torbaya koyar.\n/me torbayı buzlu su dolu ikinci torbaya yerleştirir.\n! Parça buza doğrudan değdirilmez.\n## Hastane | Cerrah\n/me güdük ve parçanın röntgenini çektirir, Sefazolin ve tetanos uygulatır.\n/do Kesik temiz mi? Replantasyona uygun mu?\n/me kemiği sabitler, tendon, arter, ven ve sinirleri mikroskop altında diker.\n/me uygun değilse güdüğü düzeltip kapatır.\n/me dolaşımı sık kontrol ettirir."
},
{
"g": "Travma",
"ad": "Organ dışarı çıkması",
"k": "eviserasyon bağırsak organ dışarı karın kesik",
"m": "## Saha | Paramedik\n/me eldiven takar, kıyafeti kesip karnı açar.\n! Organlar içeri itilmez.\n/me ılık serumla ıslatılmış steril kompresle organları örter, üzerine nemi koruyan örtü serer.\n/me dizlerini büktürerek sırtüstü yatırır.\n/me oksijen verir, iki damar yolu açar, ağrı kesici uygular.\n/me aç kalmasını sağlayıp acil nakleder.\n## Hastane | Cerrah\n/me Sefazolin başlatır, kan hazırlatır.\n/me ameliyatta organları yıkayıp canlılığını kontrol eder.\n/do Delinme veya morarmış bağırsak var mı?\n/me hasarlı kısmı onarır, karnı yıkayıp kat kat kapatır."
},
{
"g": "Travma",
"ad": "Tansiyon pnömotoraks",
"k": "pnömotoraks akciğer sönmesi nefes alamıyor iğne dekompresyon",
"m": "## Müdahale | Paramedik\n/me iki akciğeri stetoskopla dinler.\n/do Tek tarafta solunum sesi yok mu? Boyun venleri dolgun mu? Trakea kaymış mı?\n/me oksijen verir, 2. interkostal aralığı orta klavikuler hatta bulur.\n/me 14G iğneyi alt kaburganın üst kenarından 90 derece saplar.\n/do Basınçlı hava çıkış sesi geldi mi?\n/me iğneyi çekip kanülü sabitler, solunumu tekrar dinler.\n## Hastane | Doktor\n/me 5. interkostal aralıktan göğüs tüpü takıp su altı drenajına bağlar.\n/me kontrol grafisi çektirir."
},
{
"g": "Travma",
"ad": "Elektrik çarpması",
"k": "elektrik çarpması akım kablo yıldırım",
"m": "## Güvenlik | İtfaiye\n/do Elektrik hâlâ akıyor mu?\n! Akım kesilmeden hastaya dokunulmaz.\n/me ana şalteri kapattırır veya elektrik ekibini çağırır, alanı şeritle kapatır.\n## Bakım | Paramedik\n/me bilinç, nabız ve solunumu kontrol eder; yoksa CPR ve AED başlatır.\n/me monitöre bağlayıp ritmi izler.\n/me giriş ve çıkış yanıklarını arar, steril örtüyle kapatır.\n/me düşme ihtimaline karşı boyunluk takar.\n/me damar yolu açıp sıvı başlatır, nakleder.\n## Hastane | Doktor\n/me EKG takibi, CK ve böbrek testleri ister, idrar çıkışını izlettirir."
},
{
"g": "Tıbbi acil",
"ad": "Serum takma / damar yolu",
"k": "serum takma damar yolu açma intraket branül iv",
"m": "## Damar yolu | Doktor / Paramedik / Hemşire\n/me ellerini dezenfekte edip eldiven giyer, kimliği ve alerjiyi teyit eder.\n/me kola turnike bağlar, iki parmağıyla uygun veni bulur.\n/me antiseptikli pamukla bölgeyi içten dışa temizler.\n/me uygun branülü seçip 15-30 derece açıyla damara girer.\n/me kan gelince açıyı düşürür, kateteri damara iter.\n/me turnikeyi çözer, iğneyi çekip kesici atık kutusuna atar.\n## Serum | Doktor / Paramedik / Hemşire\n/me serumun adını, son kullanma tarihini ve berraklığını kontrol eder.\n/me setin klempini kapatıp sivri ucu torbaya saplar.\n/me damlalığı yarıya kadar doldurur, hortumdaki havayı boşaltır.\n/me seti branüle vidalar, şeffaf bant ve flasterle sabitler.\n/me klempi açıp damla hızını ayarlar, askıya asar.\n/do Giriş yerinde şişlik, ağrı veya kızarıklık var mı?"
},
{
"g": "Tıbbi acil",
"ad": "Kalp krizi",
"k": "kalp krizi göğüs ağrısı mi enfarktüs stemi",
"m": "## Saha | Paramedik\n/do Ağrı ne zaman başladı? Kola veya çeneye yayılıyor mu? Alerjisi var mı?\n/me hastayı yarı oturur pozisyonda dinlendirir.\n/me 12 derivasyonlu EKG çeker, tansiyon ve SpO2 ölçer.\n/do ST yükselmesi var mı?\n/me 300 mg Aspirini çiğnetir.\n/me SpO2 düşükse oksijen verir.\n/me damar yolu açar.\n/me tansiyon uygunsa dil altı Nitrogliserin verir.\n! Tansiyon düşükse veya sertleşme ilacı kullandıysa nitrat verilmez.\n/me ağrı sürerse Fentanil uygular, pedleri hazır tutarak nakleder.\n## Hastane | Kardiyoloji\n/me troponin ister, hastayı anjiyo laboratuvarına aldırır.\n/me kasık veya bilekten kılıf yerleştirip koroner anjiyografi yapar.\n/me tıkalı damarı balonla açıp stent yerleştirir.\n/me koroner yoğun bakıma devreder."
},
{
"g": "Tıbbi acil",
"ad": "Anafilaksi (alerji şoku)",
"k": "alerji anafilaksi arı sokması fıstık şişme kurdeşen",
"m": "## Müdahale | Paramedik / Doktor\n/do Yüz ve dil şişmiş mi? Hırıltılı mı soluyor?\n/me tetikleyiciyi uzaklaştırır, bacakları kaldırır.\n/me uyluk dış kasına 90 derece Adrenalin (IM) yapar.\n/me NRB maskeyle yüksek akım oksijen verir.\n/me damar yolu açıp izotonik bolus başlatır.\n/me antihistaminik ve kortizon uygular, hırıltıda Salbutamol nebül verir.\n/do 5 dakika sonra düzeldi mi?\n/me düzelmediyse adrenalini tekrarlar, hava yolu kapanıyorsa entübasyona hazırlanır.\n/me geri tepme riskine karşı gözleme alır."
},
{
"g": "Tıbbi acil",
"ad": "Şeker düşmesi (hipoglisemi)",
"k": "şeker düşmesi hipoglisemi diyabet titreme bayılma",
"m": "## Müdahale | EMT / Paramedik\n/me parmak ucundan kan şekeri ölçer.\n/do Şeker kaç? Bilinci açık mı, yutabiliyor mu?\n/me bilinci açıksa glukoz jeli veya şekerli içecek verir.\n/me bilinci kapalıysa damar yolu açıp Dekstroz uygular.\n/me damar yolu açılamazsa IM Glukagon yapar.\n/me 10-15 dakika sonra şekeri tekrar ölçer.\n/me hastaya yemek yedirir ve takibe alır."
},
{
"g": "Tıbbi acil",
"ad": "Nöbet / sara",
"k": "nöbet sara epilepsi kasılma köpük",
"m": "## Müdahale | Paramedik\n/me çevredeki sert cisimleri uzaklaştırır, başının altına yumuşak destek koyar.\n! Ağzına hiçbir şey sokulmaz, hasta zorla tutulmaz.\n/me nöbet süresini saatinden takip eder, sıkı giysileri gevşetir.\n/me kasılma bitince yan yatış pozisyonuna çevirir, oksijen verir.\n/me kan şekeri ölçer.\n/do Nöbet 5 dakikayı geçti mi?\n/me geçtiyse Midazolam veya Diazepam uygular.\n/me nakleder.\n## Hastane | Doktor\n/me gerekirse Levetirasetam yükler, beyin BT ve kan tetkiki ister."
},
{
"g": "Tıbbi acil",
"ad": "İnme / felç",
"k": "inme felç yüz kayması peltek konuşma",
"m": "## Saha | Paramedik\n/me gülümsemesini, iki kolunu kaldırmasını ve bir cümle söylemesini ister.\n/do Yüzde sarkma, kolda düşme veya peltek konuşma var mı?\n/do En son ne zaman sağlıklı görüldü?\n/me kan şekeri ve tansiyon ölçer, damar yolu açar.\n/me \"İnme uyarısı, BT hazır olsun\" anonsu ile nakleder.\n## Hastane | Nöroloji\n/me kontrastsız beyin BT çektirir.\n/do BT'de kanama var mı?\n/me kanama yoksa ve süre 4,5 saati geçmediyse tPA uygular.\n/me kanama varsa tPA vermez, tansiyonu düşürür ve Beyin Cerrahisi'ni çağırır.\n/me inme ünitesine devreder."
},
{
"g": "Tıbbi acil",
"ad": "Boğulma (yabancı cisim)",
"k": "boğaza kaçtı tıkanma heimlich lokma boğuluyor",
"m": "## Müdahale | EMT\n/do Konuşabiliyor veya öksürebiliyor mu?\n/me öksürebiliyorsa öksürmeye teşvik eder.\n/me nefes alamıyorsa arkasına geçip kollarını karnının üstünden dolar.\n/me yumruğunu göbek üstüne koyup içeri ve yukarı sertçe bastırır.\n/do Cisim çıktı mı?\n/me bilinç kaybolursa yere yatırıp CPR başlatır, her turda ağız içine bakar.\n## İleri | Paramedik\n/me laringoskopla bakıp cismi Magill forsepsiyle alır.\n/me hava yolu açılamazsa krikotirotomi uygular.\n/me oksijen verip nakleder."
},
{
"g": "Tıbbi acil",
"ad": "Suda boğulma / hipotermi",
"k": "suda boğulma deniz hipotermi donma soğuk",
"m": "## Kurtarma | İtfaiye\n/me can simidi veya ip uzatır, gerekmedikçe suya girmez.\n/me yaralıyı yatay pozisyonda sudan çıkarır.\n## Bakım | Paramedik\n/do Solunum ve nabız var mı?\n/me solunum yoksa 5 kurtarıcı nefes verip CPR başlatır.\n/me ıslak kıyafetleri keser, kurulayıp battaniyeye sarar.\n/me hastayı sarsmadan taşır.\n/me damar yolu açıp ısıtılmış serum verir.\n## Hastane | Doktor\n/me ısıtıcı örtü ve nemli ısıtılmış oksijen uygulatır, ısıyı izler.\n! Hasta ısınmadan ölüm kararı verilmez."
},
{
"g": "Tıbbi acil",
"ad": "Sıcak çarpması",
"k": "sıcak çarpması güneş ateş bayılma",
"m": "## Müdahale | Paramedik\n/me hastayı gölgeye veya klimalı ambulansa alır, fazla giysileri çıkarır.\n/me vücut ısısını, nabzı ve tansiyonu ölçer.\n/do Bilinci bulanık mı? Terliyor mu?\n/me soğuk su ve fanla hızlı soğutma yapar, boyun, koltuk altı ve kasığa buz koyar.\n/me damar yolu açıp serum başlatır.\n/me nöbet takibiyle hastaneye nakleder."
},
{
"g": "Tıbbi acil",
"ad": "Ağır yanık",
"k": "yanık haşlanma alev kimyasal",
"m": "## Saha | İtfaiye / Paramedik\n/me hastayı ateş kaynağından uzaklaştırır, yapışmamış giysi ve takıları çıkarır.\n! Yapışan kumaş çekilmez, buz konmaz.\n/me yanığı oda sıcaklığında suyla soğutur.\n/do Yüzde yanık, is veya ses kısıklığı var mı?\n/me oksijen verir.\n/me steril kuru örtüyle kapatır, battaniyeyle sıcak tutar.\n/me iki damar yolu açıp Ringer Laktat ve Fentanil verir.\n## Hastane | Doktor\n/me dokuz kuralıyla yanık yüzdesini hesaplar, Parkland formülüyle sıvı planlar.\n/me hava yolu tehdit altındaysa erken entübe eder.\n/me idrar sondasıyla çıkışı izler, yanık ünitesine devreder."
},
{
"g": "Tıbbi acil",
"ad": "Acil doğum",
"k": "doğum hamile sancı suyu geldi bebek",
"m": "## Doğum | Paramedik / Doktor\n/do Sancılar kaç dakikada bir? Bebeğin başı görünüyor mu?\n/me steril eldiven giyer, altına steril örtü serer.\n/me çıkan başı bir eliyle nazikçe destekler.\n/me boyunda kordon varsa baş üzerinden aşırır.\n/me başı aşağı yönlendirip üst omzu, yukarı kaldırıp alt omzu doğurtur.\n/me bebeği kurulayıp annenin göğsüne yatırır.\n/do Bebek ağlıyor mu?\n/me ağlamıyorsa sırtını ovar, gerekirse BVM ile soluk verir.\n/me kordonu iki klemp arasından steril makasla keser.\n/me plasentayı bekler, Oksitosin uygular ve rahim masajı yapar.\n/me anne ve bebeği Kadın Doğum'a devreder."
},
{
"g": "Tıbbi acil",
"ad": "Apandisit",
"k": "apandisit karın ağrısı sağ alt ateş",
"m": "## Muayene | Doktor\n/do Ağrı ne zaman başladı, nerede? Bulantı var mı?\n/me sağ alt kadrana bastırıp aniden elini çeker.\n/do Ağrı bırakınca artıyor mu?\n/me ateş ölçer, kan tahlili ve ultrason ister.\n/me hastayı aç bırakır, serum, ağrı kesici ve antibiyotik başlatır.\n## Ameliyat | Cerrah\n/me anestezi sonrası trokarları yerleştirip karnı gazla şişirir.\n/me kamerayla apandisi bulur, damarını klipsler.\n/me kökünü bağlayıp keser ve torbayla dışarı alır.\n/me patlama varsa karnı yıkayıp dren bırakır.\n/me trokar deliklerini kapatır, servise devreder."
},
{
"g": "Tıbbi acil",
"ad": "Panik atak / psikoz",
"k": "panik atak psikoz sinir krizi saldırgan ajitasyon",
"m": "## Yaklaşım | Paramedik / Doktor\n/do Silah veya kesici alet var mı?\n/me güvenli mesafede durup sakin bir sesle kendini tanıtır.\n/me hastayı sessiz bir ortama alır, yavaş nefes almaya yönlendirir.\n/me EKG, SpO2 ve şeker ölçerek bedensel nedenleri dışlar.\n/do Sakinleşiyor mu?\n/me saldırganlık sürerse güvenlik veya VCPD desteği ister.\n/me doktor kararıyla sakinleştirici uygular, solunumu izler.\n/me psikiyatriye devreder."
},
{
"g": "Tıbbi acil",
"ad": "Alkol / uyarıcı madde krizi",
"k": "alkol sarhoş zehirlenme kokain uyarıcı hap madde",
"m": "## Müdahale | Paramedik\n/do Ne aldı, ne kadar, ne zaman?\n/me bilinç, göz bebeği, nabız, tansiyon, ısı ve şekeri kontrol eder.\n/me kusma riskine karşı yan yatırır, aspiratörü hazır tutar.\n/me damar yolu açıp serum başlatır.\n/me uyarıcı krizinde ajitasyon ve nöbet için Midazolam uygular.\n/me monitör takibiyle nakleder.\n## Hastane | Doktor\n/me kan ve idrar toksikolojisi ister, bulguya göre tedavi eder."
},
{
"g": "Tıbbi acil",
"ad": "Ölüm tespiti",
"k": "ölüm ceset ex otopsi ceset torbası",
"m": "## Tespit | Uzman Doktor\n/me nabız, solunum ve kalp seslerini kontrol eder, kalem ışığıyla göz bebeklerine bakar.\n/do Yaşam belirtisi var mı? Ölü morluğu veya sertliği başlamış mı?\n/me ölüm saatini söyleyip kaydeder.\n! Şüpheli, silahlı veya darp vakasında VCPD beklenir, ceset kurcalanmaz.\n/me VCPD'ye bildirir.\n/me inceleme izni sonrası kimlik etiketi takıp ceset torbasına alır.\n/me morga teslim eder, ölüm raporunu düzenler."
},
{
"g": "İtfaiye",
"ad": "Araç yangını",
"k": "araç araba yangını motor yanıyor",
"m": "## Müdahale | İtfaiye\n/me aracı rüzgârı arkasına alacak şekilde güvenli mesafeye park eder, konileri dizer.\n/me tam KKD ve SCBA kuşanır.\n/do İçeride kimse var mı? Yakıt akıyor mu? Araç elektrikli mi?\n/me C tipi hattı açıp köpük veya sis suyla uzaktan soğutmaya başlar.\n/me kaputa önden değil yandan yaklaşır, aralıktan su verir.\n/me kaputu açıp motoru söndürür.\n/me akü kutup başlarını keser.\n/me TIC ile sıcak nokta tarar, söndürme sonrası alanı VCPD'ye devreder."
},
{
"g": "İtfaiye",
"ad": "Yakıt sızıntısı",
"k": "yakıt benzin sızıntı tanker döküntü gaz",
"m": "## Müdahale | İtfaiye\n/me rüzgâr üstünde park eder, bölgeyi boşaltıp şeritle kapatır.\n! Ateşleme kaynağı, telsiz dışı cihaz ve sigara yasak.\n/me LEL cihazıyla ortamı ölçer.\n/do Sızıntı nereden, ne kadar yayılmış? Kanalizasyona akıyor mu?\n/me emici bariyerle yayılmayı ve rögarları kapatır.\n/me sızıntıyı tapa veya vana ile durdurur.\n/me köpük örtüsü serer.\n/me emici malzemeyle toplayıp tehlikeli atık kabına alır.\n/me tekrar ölçüm yapıp alanı teslim eder."
},
{
"g": "İtfaiye",
"ad": "Hidrant bağlantısı",
"k": "hidrant su bağlantısı hortum engine",
"m": "## Bağlantı | İtfaiye\n/me hidrant çevresindeki engelleri temizler.\n/me B tipi hortumu 4.5 inç çıkışa kilitleyip anahtarla sıkar.\n/me diğer ucu Engine intake'ine bağlar.\n/me hidrant anahtarını somuna oturtup vanayı yavaşça açar.\n! Ani açmak su darbesi yapar.\n/me manometreden basıncı kontrol eder.\n/do Hortumda kaçak veya kıvrılma var mı?"
},
{
"g": "İtfaiye",
"ad": "KKD ve SCBA kuşanma",
"k": "kkd scba maske tüp giyinme ekipman",
"m": "## Kuşanma | İtfaiye\n/me yangın pantolonunu ve botlarını giyer.\n/me ceketini giyip yakayı kapatır.\n/me tüp basıncını kontrol eder, SCBA'yı sırtlayıp kayışları sıkar.\n/me maskeyi takıp sızdırmazlığı test eder.\n/me eldiven ve baretini takar.\n/me PASS cihazını açar, hava seviyesini telsizden bildirir."
}
]);

// Ameliyat ve ek travma senaryoları
window.SENARYOLAR.push(...[
{
"g": "Travma",
"ad": "Göğüste kurşun (tek)",
"k": "göğüs gogus tek bir kurşun vurul akciğer",
"m": "## Olay yeri | Paramedik\n/do Olay yeri güvenli mi? Silahlı şahıs bölgede mi?\n/me eldiven ve maskesini takar, jump bag ile yaralıya yaklaşır.\n/me omzuna dokunup seslenerek bilincini kontrol eder.\n/me travma makasıyla kıyafetleri kesip göğsü, koltuk altını ve sırtı tarar.\n/do Giriş ve çıkış deliği nerede? Yaradan hava sesi geliyor mu?\n/me her deliğe valfli göğüs bandı yapıştırır.\n/me pulse oksimetre, tansiyon manşonu ve EKG elektrotlarını bağlar.\n/me stetoskopla iki akciğeri dinler.\n/do Nabız, tansiyon, SpO2 kaç? Solunum sesi iki tarafta eşit mi?\n/me NRB maskeyle 15 litre oksijen verir.\n! Tansiyon pnömotoraks belirtisi çıkarsa 2. interkostal aralıktan 14G iğne dekompresyonu yap.\n## Ambulans | Paramedik\n/me hastayı log-roll ile tahtaya alıp sedyeye sabitler.\n/me iki geniş damar yolu açar, 1 g Traneksamik Asit infüzyonu başlatır.\n/me sistolik 80-90 hedefiyle kontrollü sıvı verir, battaniyeyle sıcak tutar.\n/me Fentanil uygulayıp solunumu izler.\n/me \"Göğüste ateşli silah yarası, travma ekibi ve kan hazır olsun\" anonsunu geçer.\n## Acil servis | Doktor\n/me ABC değerlendirmesini tekrarlar, kan örneği alır.\n/me FAST ve akciğer grafisi ile kan ve hava arar.\n/do Hemotoraks veya pnömotoraks var mı? Kurşun nerede?\n/me güvenli üçgenden Lidokain sonrası göğüs tüpü takıp su altı drenajına bağlar.\n/do Drenajdan ne kadar kan geldi?\n! İlk anda yaklaşık 1500 ml üzeri veya süren yoğun kanama torakotomi gerektirir.\n/me Sefazolin ve tetanos aşısı uygulatır, VCPD'ye bildirir.\n/me kanama sürüyorsa \"Ameliyathane hazırlansın\" der, durmuşsa yoğun bakıma yatırır."
},
{
"g": "Travma",
"ad": "Bacaktan kurşun",
"k": "bacak bacag bacaktan uyluk baldır diz kurşun vurul",
"m": "## Olay yeri | EMT / Paramedik\n/do Olay yeri güvenli mi?\n/me eldiven takar, travma makasıyla pantolonu boydan keser.\n/me bacağın ön ve arka yüzünü tarayıp giriş ve çıkış deliklerini arar.\n/do Kan fışkırıyor mu, sızıyor mu? Çıkış deliği var mı?\n/me fışkıran kanamada yaranın 5-7 cm üstüne CAT turnike takar.\n/me çubuğu kanama durana kadar çevirip kilitler, saati yazar.\n/me sızıntı tipinde yaraya gazlı bez tıkar, basınçlı bandaj sarar.\n/me ayak sırtı nabzını, parmak hareketini ve hissi kontrol eder.\n/do Ayak soğuk veya soluk mu? Bacakta şekil bozukluğu var mı?\n/me kırık şüphesinde atel veya traksiyon ateliyle sabitler.\n## Ambulans | Paramedik\n/me damar yolu açar, tansiyona göre sıvı ve Traneksamik Asit verir.\n/me Fentanil uygular, hastayı sıcak tutar.\n/me turnike saatini hastaneye bildirir.\n## Acil servis | Doktor\n/me iki yönlü röntgen çektirir, Doppler ile nabız arar.\n/do Kemik kırığı veya damar hasarı var mı? Kurşun nerede?\n/me kan akımı şüpheliyse BT anjiyografi ister.\n/me Sefazolin ve tetanos aşısı uygulatır.\n! Kurşun yarası dikilerek kapatılmaz; derinde zararsız duran kurşun zorlanmaz.\n/me damar veya kemik hasarında ameliyata alır, yoksa yarayı yıkayıp açık pansuman yapar.\n/me VCPD'ye bildirir."
},
{
"g": "Travma",
"ad": "Boyundan kurşun / kesik",
"k": "boyun boğaz kurşun kesik şah damarı",
"m": "## Saha | Paramedik\n/do Olay yeri güvenli mi?\n/me yaraya eldivenli eliyle doğrudan bası yapar.\n! Boyna turnike veya çepeçevre sargı uygulanmaz.\n/me yaraya hava geçirmeyen örtü kapatır, basıyı bırakmaz.\n/me ağzı aspire eder, oksijen verir.\n/do Ses kısıklığı, şişlik veya hırıltı var mı?\n/me hava yolu kapanıyorsa erken entübe eder, olmazsa krikotirotomi yapar.\n/me boyunluk yerine elle sabitleyip yarayı görünür tutar, load and go yapar.\n## Hastane | Doktor\n/me kan hazırlatır, stabilse BT anjiyografi ister.\n/me aktif kanamada basıyı sürdürerek ameliyata alır."
},
{
"g": "Travma",
"ad": "Sırttan kurşun",
"k": "sırt sirt omurga kurşun vurul arkadan",
"m": "## Saha | Paramedik\n/me başı sabitleyip boyunluk takar.\n/me log-roll ile yan çevirip sırtı açar.\n/do Delik omurgaya mı yakın? Bacaklarını hissediyor mu?\n/me göğüs hizasındaki deliğe valfli göğüs bandı yapıştırır.\n/me omurga tahtasına alır, oksijen verir, damar yolu açar.\n## Hastane | Doktor\n/me FAST ve BT ile akciğer, böbrek ve omuriliği değerlendirir.\n/do Kurşun omurga kanalında mı?\n/me bulguya göre Beyin Cerrahisi veya Genel Cerrahi'yi çağırır."
},
{
"g": "Tıbbi acil",
"ad": "Astım krizi",
"k": "astım nefes darlığı hırıltı koah",
"m": "## Müdahale | Paramedik\n/me hastayı dik oturtur, SpO2 ölçer ve akciğerleri dinler.\n/do Cümle kurabiliyor mu? Hırıltı var mı?\n/me Salbutamol ve İpratropium nebülü oksijenle verir.\n/me damar yolu açıp kortizon uygular.\n/do Düzeliyor mu?\n/me düzelmiyorsa nebülü tekrarlar ve nakleder."
},
{
"g": "Tıbbi acil",
"ad": "Karbonmonoksit / duman zehirlenmesi",
"k": "duman karbonmonoksit soba zehirlenme baş ağrısı",
"m": "## Müdahale | İtfaiye / Paramedik\n/me SCBA ile girip hastayı temiz havaya çıkarır.\n/me NRB maskeyle 15 litre oksijen verir.\n! Normal pulse oksimetre CO zehirlenmesinde yanıltıcı yüksek gösterir.\n/do İsli balgam veya ses kısıklığı var mı?\n/me EKG takibiyle nakleder.\n## Hastane | Doktor\n/me kan gazında karboksihemoglobin ister, gerekirse hiperbarik oksijen planlar."
},
{
"g": "Ameliyat",
"ad": "Ameliyat hazırlığı ve anestezi",
"k": "ameliyat hazırlık anestezi steril uyutma",
"m": "## Ön hazırlık | Doktor / Hemşire\n/me kimliği, alerjiyi, son yemek saatini ve onam formunu kontrol eder.\n/me kan grubunu doğrulayıp kan ürünlerini ayırtır.\n/me hastayı masaya alır, basınç noktalarına silikon ped koyar.\n/me EKG, tansiyon, SpO2 ve kapnografiyi bağlar.\n/me iki damar yolunun çalıştığını kontrol eder.\n## Anestezi | Anestezi doktoru\n/me maskeyle 3 dakika %100 oksijen verir.\n/me Fentanil, ardından Propofol uygular.\n! Kanamalı veya tansiyonu düşük hastada Propofol yerine Ketamin kullanılır.\n/me Roküronyum verip kasların gevşemesini bekler.\n/me laringoskopla endotrakeal tüpü yerleştirir, kafı şişirir.\n/me iki akciğeri dinleyip kapnografiyle yerini doğrular, tüpü sabitler.\n/me ventilatörü ayarlar, anestezi gazını açar.\n/me idrar sondası ve ısıtıcı örtü hazırlatır.\n## Steril saha | Cerrah / Hemşire\n/me cerrahi yıkanma yapıp steril önlük ve çift eldiven giyer.\n/me bölgeyi Povidon-iyotla merkezden dışa üç kez boyar.\n/me steril örtüleri serer, koter plağını ve aspiratörü kontrol eder.\n/me 2 g Sefazolin yapıldığını teyit eder.\n/me \"Time out\" diyerek hasta, bölge ve işlemi ekiple sesli doğrular.\n/me hemşireyle başlangıç sayımını yapar."
},
{
"g": "Ameliyat",
"ad": "Göğüs ameliyatı (torakotomi)",
"k": "ameliyat torakotomi göğüs akciğer",
"m": "## Açılış | Cerrah\n! Önce \"Ameliyat hazırlığı ve anestezi\" akışını uygula.\n/me hastayı yaralı taraf üstte yan pozisyona alıp destekler.\n/me 10 numara bistüriyle 5. interkostal aralık boyunca cildi keser.\n/me koterle cilt altını geçip latissimus ve serratus kaslarını ayırır.\n/me interkostal kası kaburganın üst kenarından açar.\n/me anesteziden akciğeri söndürmesini isteyip plevraya girer.\n/me ıslak kompresleri koyup Finochietto ekartörünü yavaşça açar.\n## Kanama kontrolü | Cerrah\n/me Yankauer aspiratörle kanı çeker, pıhtıları eliyle boşaltır.\n/me lap-pad ile dört bölgeye tampon yapar.\n/do Kanama akciğerden mi, göğüs duvarından mı, büyük damardan mı?\n/me tamponları sırayla kaldırıp kaynağı bulur.\n/me akciğer hilusunda yoğun kanamada hilusu eliyle veya klemple sıkar.\n/me göğüs duvarı damarını ipek bağla veya klipsle kapatır.\n/me büyük damara Satinsky klempi koyup 5-0 Prolene ile onarır.\n## Akciğer onarımı | Cerrah\n/me kurşun yolunu parmağıyla ve ekartörle inceler.\n/me derin kanal varsa GIA stapler ile kanalı açıp dipteki damarları bağlar.\n/me ezilmiş dokuyu wedge rezeksiyonla çıkarır.\n/me küçük yırtıkları 3-0 Vicryl ile sürekli dikişle kapatır.\n/me ulaşılabilen kurşunu pensetle alıp delil kabına koyar.\n## Kontrol | Cerrah / Anestezi\n/me göğsü ılık serumla doldurur, anesteziden akciğeri şişirmesini ister.\n/do Hava kabarcığı çıkıyor mu?\n/me kaçak noktasını tekrar diker.\n/me kalp zarını, diyaframı ve yemek borusu çevresini gözle kontrol eder.\n## Kapatma | Cerrah\n/me biri tepeye biri tabana iki göğüs tüpü ayrı kesilerden yerleştirir.\n/me tüpleri 1 numara ipekle sabitleyip Pleur-evac'a bağlar.\n/me hemşireyle sünger, iğne ve alet sayımını doğrular.\n/me approximator ile kaburgaları yaklaştırıp kalın Vicryl ile bağlar.\n/me kasları kat kat, cilt altını 2-0 Vicryl ile kapatır, cildi zımbalar.\n/me pansumanı yapıp drenaj miktarını kaydeder, yoğun bakıma devreder."
},
{
"g": "Ameliyat",
"ad": "Karın ameliyatı (laparotomi)",
"k": "ameliyat laparotomi karın bağırsak karaciğer dalak",
"m": "## Açılış | Cerrah\n! Önce \"Ameliyat hazırlığı ve anestezi\" akışını uygula.\n/me göğüs altından kasığa kadar alanı açık bırakacak şekilde örter.\n/me 10 numara bistüriyle orta hat kesisi yapar, koterle linea albaya iner.\n/me peritonu iki pensetle kaldırıp Metzenbaum ile açar.\n/me kesiyi parmak korumasıyla yukarı ve aşağı uzatır.\n## Hasar kontrolü | Cerrah\n/me kanı ve pıhtıları boşaltır, dört kadrana lap-pad doldurur.\n/me anestezinin tansiyonu toparlaması için kısa süre bekler.\n/me tamponları kanama beklenmeyen bölgeden başlayarak kaldırır.\n/do Hangi organdan kanıyor?\n## Organ onarımı | Cerrah\n/me karaciğer yarığında Pringle manevrasıyla akımı kısıtlar, derin sütür ve Surgicel uygular.\n/me parçalanmış dalağın damarlarını klempleyip bağlar, dalağı çıkarır.\n/me ince bağırsağı baştan sona elinde yürüterek delik arar.\n/me küçük deliği çift kat dikişle kapatır.\n/me hasarlı segmenti stapler ile çıkarıp uç uca anastomoz yapar.\n/me kolon kirlenmesi ağırsa kolostomi açar.\n/me mideyi ve mesaneyi kontrol edip delik varsa iki kat diker.\n## Kapatma | Cerrah\n/me karnı litrelerce ılık serumla berraklaşana kadar yıkar.\n/me kanama ve kaçak kontrolü yapar.\n/me JP drenleri yerleştirip ipekle sabitler.\n/me hemşireyle sayımı doğrular.\n/me fasyayı loop PDS ile kapatır, cildi zımbalar.\n! Hasta soğuk, asidik veya pıhtılaşmıyorsa karın geçici kapatılıp yoğun bakımda toparlanır.\n/me yoğun bakıma devreder."
},
{
"g": "Ameliyat",
"ad": "Bacak damar ameliyatı",
"k": "ameliyat bacak damar arter greft fasiyotomi",
"m": "## Açılış | Damar cerrahı\n! Önce \"Ameliyat hazırlığı ve anestezi\" akışını uygula.\n/me iki bacağı da boyar; sağlam bacağı ven grefti için açık bırakır.\n/me turnikeyi steril alan dışında tutup yara üzerinden damar boyunca kesi açar.\n/me kasları künt diseksiyonla ayırıp damar-sinir paketini bulur.\n/me yaralanmanın üstüne ve altına vessel loop geçirir.\n/me Heparin uygulatıp damar klemplerini kapatır, turnikeyi gevşetir.\n## Onarım | Damar cerrahı\n/do Damarda delik mi, kopma mı, parça kaybı mı var?\n/me ezilmiş damar uçlarını sağlam duvara kadar keser.\n/me Fogarty kateteriyle iki yöndeki pıhtıyı çeker, heparinli serumla yıkar.\n/me kısa kayıpta uçları 6-0 Prolene ile uç uca diker.\n/me uzun kayıpta sağlam bacaktan safen veni çıkarıp ters çevirerek greft yapar.\n/me klempleri önce alttan sonra üstten açar.\n/me dikiş hattındaki sızıntıyı ek dikişle kapatır.\n/me Doppler ile ayak nabzını dinler.\n/do Nabız alınıyor mu? Ayak ısınıyor mu?\n## Kapatma | Damar cerrahı\n/me baldır gerginse dört kompartman fasiyotomisi açar.\n/me ölü dokuyu debride edip yarayı yıkar.\n/me onarılan damarı kasla örter, dren koyar.\n/me sayım sonrası cilt altını ve cildi kapatır, fasiyotomiyi açık pansuman yapar.\n/me saatlik nabız ve renk takibiyle yoğun bakıma devreder."
},
{
"g": "Ameliyat",
"ad": "Beyin ameliyatı (kraniyotomi)",
"k": "ameliyat beyin kraniyotomi kafa kanaması",
"m": "## Hazırlık | Beyin cerrahı\n! Önce \"Ameliyat hazırlığı ve anestezi\" akışını uygula.\n/me BT görüntüsünden kanamanın tarafını ve yerini ekiple doğrular.\n/me başı çivili başlığa sabitler, saçı yalnızca kesi hattında tıraşlar.\n/me Mannitol ve Levetirasetam uygulatır.\n## Açılış | Beyin cerrahı\n/me soru işareti biçiminde cilt kesisi yapar, kenarlara Raney klipsi takar.\n/me cilt-kas flebini kaldırıp ekartörle tutar.\n/me perforatörle birkaç delik açar.\n/me kraniyotomla delikleri birleştirip kemik flebini çıkarır.\n/do Kanama zarın üstünde mi altında mı?\n## Boşaltma | Beyin cerrahı\n/me epidural pıhtıyı aspiratör ve irrigasyonla temizler.\n/me subdural kanamada duramateri haç şeklinde açar.\n/me pıhtıyı ılık serumla yıkayarak alır.\n/me kanayan damarı bipolar koterle yakar, Surgicel serer.\n/do Beyin gevşek ve nabız veriyor mu, şiş mi?\n## Kapatma | Beyin cerrahı\n/me duramateri 4-0 ipekle su sızdırmaz kapatır.\n/me beyin şişse kemiği yerine koymaz, saklamaya gönderir.\n/me uygunsa kemik flebini mini plak ve vidalarla sabitler.\n/me dren koyar, galeayı Vicryl ile, cildi zımbayla kapatır.\n/me göz bebeği takibiyle yoğun bakıma devreder."
},
{
"g": "Ameliyat",
"ad": "Uyluk kemiği çivileme",
"k": "ameliyat femur uyluk kırık çivi ortopedi",
"m": "## Hazırlık | Ortopedist\n! Önce \"Ameliyat hazırlığı ve anestezi\" akışını uygula.\n/me hastayı traksiyon masasına alır, skopiyle kırığı hizalar.\n## Çivileme | Ortopedist\n/me kalça üstünden küçük kesi açıp büyük trokanter ucunu bulur.\n/me awl ile giriş deliği açar.\n/me kılavuz teli kırık hattının ötesine skopi altında ilerletir.\n/me kanalı kademeli reamerlarla genişletir.\n/me ölçülen intramedüller çiviyi tel üzerinden çakar.\n/do Skopide dizilim düzgün mü?\n/me proksimal ve distal kilit vidalarını yerleştirir.\n## Kapatma | Ortopedist\n/me yarayı yıkar, fasya, cilt altı ve cildi kapatır.\n/me bacak boyu, rotasyon ve nabzı kontrol eder.\n/me kan sulandırıcı planıyla servise devreder."
},
{
"g": "Ameliyat",
"ad": "Sezaryen",
"k": "ameliyat sezaryen doğum bebek hamile",
"m": "## Hazırlık | Kadın doğum\n/me spinal anestezi sonrası sondayı takıp sol yana hafif eğer.\n/me karnı boyar, örtüleri serer, antibiyotiği teyit eder.\n## Doğum | Kadın doğum\n/me kasık üstünden Pfannenstiel kesisi yapar.\n/me fasyayı açar, kasları orta hattan ayırıp peritona girer.\n/me rahmin alt kısmına yatay küçük kesi açıp parmaklarıyla genişletir.\n/me elini bebeğin başının altına koyup asistanın fundus basısıyla çıkarır.\n/me kordonu klempleyip keser, bebeği ebeye verir.\n/do Bebek ağlıyor mu?\n## Kapatma | Kadın doğum\n/me Oksitosin uygulatır, plasentayı kordondan nazikçe çeker.\n/me rahim içini kompresle temizler.\n/me rahim kesisini iki kat Vicryl ile kapatır.\n/me kanamayı ve yumurtalıkları kontrol eder.\n/me sayım sonrası fasyayı ve cildi kapatır.\n/me anne ve bebeği servise devreder."
},
{
"g": "Ameliyat",
"ad": "Uyandırma ve ameliyat sonrası",
"k": "ameliyat sonrası uyandırma ekstübasyon yoğun bakım",
"m": "## Uyandırma | Anestezi\n/me anestezi gazını kapatıp %100 oksijen verir.\n/me Sugammadex veya Neostigmin ile kas gevşeticiyi geri çevirir.\n/do Kendi soluyor mu? Komutla elini sıkıyor mu?\n/me ağzı aspire eder, kafı indirip tüpü çeker.\n/me oksijen maskesi takıp solunumu izler.\n## Devir | Doktor / Hemşire\n/me ameliyat notuna yapılan işlemi, kan kaybını ve drenleri yazar.\n/me monitörle derlenme odasına veya yoğun bakıma taşır.\n/me vital, dren, idrar ve kan sayımı takip aralığını order eder.\n/me ağrı kesici, antibiyotik ve pıhtı önleyici planını yazar."
}
]);
