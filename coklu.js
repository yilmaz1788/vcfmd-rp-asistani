// Bölge modülleri ve çoklu yaralanma birleştirici
(function(){
const V=`
@kafa|Kafa
#saha
/me başı iki eliyle nötr pozisyonda sabitleyip boyunluk takar.
/me kalem fenerle iki göz bebeğinin boyutunu ve ışık tepkisini kontrol eder.
/me göz açma, sözel ve motor yanıtı değerlendirip Glasgow skorunu kaydeder.
/do Göz bebekleri eşit mi? Glasgow skoru kaç?
/me saçlı deriyi parmaklarıyla tarayıp kırık, çökme ve delik arar.
/do Kulak veya burundan kan ya da berrak sıvı geliyor mu?
/me parmak ucundan kan şekerine bakar.
/me yatağın baş kısmını 30 derece kaldırır, boynu düz tutar.
#kursun
/me giriş ve çıkış deliğine bastırmadan nemli steril pansuman kapatır.
/me dışarı taşan dokuyu içeri itmeden çevresine halka pansuman yerleştirir.
#bicak
/me saplı cismi çıkarmadan iki yanına gazlı bez rulosu koyup sabitler.
#darbe
/me saçlı derideki kanamaya kırık hattına bastırmadan sargı yapar.
/do Bilinç kaybı oldu mu? Kusma var mı? Kaskı veya emniyet kemeri var mıydı?
#acil
/me Glasgow skoru 8 ve altındaysa hızlı ardışık entübasyon uygular.
/me kontrastsız beyin ve boyun BT'sini ister.
/do BT'de kanama, kemik parçası, orta hat kayması var mı?
/me Mannitol veya %3 salin, ardından Levetirasetam yükleme dozu uygulatır.
/me sistolik tansiyonu 100'ün, oksijen satürasyonunu 94'ün üzerinde tutturur.
/me Beyin Cerrahisi'ni acil çağırır.
#am Kraniyotomi: hazırlık ve açılış | Beyin cerrahı
/me BT görüntüsünden tarafı ve kanama yerini ekiple sesli doğrular.
/me başı üç çivili Mayfield başlığa sabitler, gözleri kapatıp korur.
/me yalnızca kesi hattındaki saçı elektrikli tıraşla alır.
/me cildi Povidon-iyotla boyar, kesi hattını steril kalemle çizer.
/me kesi hattına adrenalinli lidokain infiltre eder.
/me soru işareti biçimindeki flebi 10 numara bistüriyle açar.
/me cilt kenarlarına sırayla Raney klipsleri takar.
/me temporal kası koterle ayırıp flebi lastik kancalarla geri çeker.
/me perforatörle üç ya da dört burr hole açar.
/me Penfield disektörüyle duramateri kemikten ayırır.
/me kraniyotomla delikleri birleştirip kemik flebini kaldırır, serumlu beze sarar.
#am Kraniyotomi: kanama ve yabancı cisim | Beyin cerrahı
/me epidural pıhtıyı aspiratör ve ılık serumla temizler.
/me orta meningeal arterden gelen sızıntıyı bipolar koterle durdurur.
/do Duramater gergin veya morarmış mı?
/me duramateri 11 numara bistüriyle delip Metzenbaum ile haç şeklinde açar.
/me subdural pıhtıyı serumla nazikçe yıkayarak serbestleştirir.
/me canlılığını yitirmiş beyin dokusunu düşük güçlü aspiratörle debride eder.
/me yalnızca yüzeyde ve kolay ulaşılan kemik ile mermi parçalarını alır.
/me kanayan kortikal damarları bipolarla yakar, Surgicel ve trombinli sünger serer.
/me alanı serumla doldurup aktif kanama olmadığını gözler.
/do Beyin nabız veriyor ve gevşek mi, dışarı taşıyor mu?
#am Kraniyotomi: kapatma | Beyin cerrahı
/me duramateri 4-0 ipekle sızdırmaz diker, gerekirse dura yaması ekler.
/me beyin ödemliyse kemik flebini yerine koymaz, saklama için gönderir.
/me uygunsa flebi titanyum mini plak ve vidalarla sabitler.
/me subgaleal dren yerleştirip ayrı delikten çıkarır.
/me galeayı 2-0 Vicryl ile, cildi stapler ile kapatır.
/me kafa içi basınç kateteri takıp baş sargısını yapar.

@yuz|Yüz / çene
#saha
/me hasta oturabiliyorsa öne eğik oturtur, ağzındaki kanın dışarı akmasını sağlar.
/me ağız içini aspire eder, kırık dişleri ve parçaları alır.
/do Çene stabil mi? Dil geriye düşüyor mu? Nefes alabiliyor mu?
/me burun kanamasında burun kanatlarını sıkıştırır.
/me yüzdeki yaraları nemli steril gazlı bezle kapatır.
#kursun
/me giriş ve çıkış yerlerini saptar, kopan doku parçalarını nemli bezle korur.
#bicak
/me saplı cismi hava yolunu kapatmıyorsa yerinde sabitler.
#darbe
/me boyun omurgasını elle sabitleyip boyunluk uygular.
#acil
/me hava yolu tehdit altındaysa uyanık entübasyon dener, olmazsa cerrahi hava yolu açar.
/me yüz kemikleri ve boyun damarları için BT ve BT anjiyografi ister.
/do Kırık hatları ve damar yaralanması nerede?
/me göz hareketlerini ve görmeyi kontrol edip Göz ve Plastik Cerrahi'ye danışır.
#am Yüz ve çene onarımı | Plastik / Çene cerrahı
/me nazal entübasyon uygun değilse trakeostomi açtırır.
/me yaraları bol serumla yıkayıp barut ve kir artıklarını temizler.
/me canlılığını yitirmiş dokuyu en az kayıpla debride eder.
/me fasiyal sinir ve parotis kanalını mikroskop altında kontrol eder.
/me alt çene parçalarını diş kapanışına göre hizalar, arch bar bağlar.
/me titanyum mini plakları vidalarla kırık hatlarına sabitler.
/me ağız içi mukozayı emilebilir dikişle su geçirmez kapatır.
/me kasları Vicryl ile, yüz cildini 5-0 ve 6-0 Prolene ile ince dikişlerle kapatır.

@boyun|Boyun
#saha
/me yaraya eldivenli eliyle doğrudan bası yapar ve basıyı bırakmaz.
/me yaranın üzerini hava geçirmeyen örtüyle kapatır.
/do Ses kısıklığı, hava kabarcığı, büyüyen şişlik veya hırıltı var mı?
/me boynu çepeçevre saran sargı kullanmaz, basıyı tek taraftan uygular.
#kursun
/me ense ve sırtın üst kısmında çıkış deliği arar.
#bicak
/me saplı cismi oynatmadan kalın bezlerle destekler.
#darbe
/me boyunluk takıp başı bloklarla sabitler.
/do Kollarda veya bacaklarda uyuşma var mı?
#acil
/me şişlik ilerlemeden en deneyimli kişiyle entübasyon yapar.
/me olmazsa krikotiroid membrandan cerrahi hava yolu açar.
/me stabil hastada BT anjiyografi, yutma borusu ve nefes borusu değerlendirmesi ister.
/do Damar, nefes borusu veya yemek borusu yaralanması var mı?
#am Boyun eksplorasyonu | Damar / Genel cerrah
/me omuz altına rulo koyup başı karşı tarafa çevirir.
/me sternokleidomastoid kasın ön kenarı boyunca kesi yapar.
/me platismayı açıp kası dışa çeker.
/me karotis kılıfını bulup arterin üst ve altına vessel loop geçirir.
/me aktif kanayan noktaya parmağıyla basarak proksimal kontrolü sağlar.
/me Heparin sonrası damar klemplerini koyar.
/me karotis yırtığını 6-0 Prolene ile ya da yama greftle onarır.
/me juguler vendeki yırtığı diker, ağır hasarda veni bağlar.
/me nefes borusu deliğini 3-0 emilebilir dikişle kapatır.
/me yemek borusunu iki kat dikip araya kas flebi koyar.
/me serum altında hava kaçağı kontrolü yapar.
/me dren yerleştirir, platisma ve cildi kapatır.

@gogus|Göğüs
#saha
/me travma makasıyla göğsü tamamen açıp ön, yan ve arka yüzü tarar.
/me stetoskopla iki akciğeri üstten ve alttan dinler.
/do Solunum sesleri eşit mi? Boyun venleri dolgun mu? Trakea kaymış mı?
/me NRB maskeyle 15 litre oksijen verir.
/me tek tarafta ses yoksa ve tansiyon düşükse 14G iğneyle 2. interkostal aralıktan dekompresyon yapar.
#kursun
/me her giriş ve çıkış deliğine valfli göğüs bandı yapıştırır.
#bicak
/me saplı cismi çıkarmadan rulo bezlerle sabitler.
/me bıçak çıkmışsa yaraya valfli göğüs bandı yapıştırır.
#darbe
/me kaburgaları elle kontrol edip yelken göğüs ve krepitasyon arar.
/do Göğsün bir bölümü ters yönde hareket ediyor mu?
#acil
/me monitörde ritmi ve satürasyonu izler, 12 derivasyonlu EKG çeker.
/me E-FAST ile kalp zarını ve iki göğüs boşluğunu tarar.
/me yatak başı akciğer grafisi çektirir.
/do Hemotoraks, pnömotoraks veya tamponad var mı?
/me yaralı tarafın kolunu kaldırıp güvenli üçgeni Batikonla boyar.
/me Lidokain sonrası 5. interkostal aralıktan 3 cm kesi açar.
/me Kelly klempiyle plevraya girip parmağıyla akciğeri kontrol eder.
/me 32 Fr göğüs tüpünü yerleştirip su altı drenajına bağlar, ipekle sabitler.
/do İlk gelen kan miktarı ne kadar? Drenaj sürüyor mu?
#am Torakotomi: açılış | Göğüs cerrahı
/me hastayı yaralı taraf üstte yan pozisyona alır, aksiller destek koyar.
/me anesteziden çift lümenli tüple tek akciğer ventilasyonu ister.
/me 5. interkostal aralık boyunca 10 numara bistüriyle cildi keser.
/me koterle latissimus dorsi ve serratus anterior kaslarını ayırır.
/me interkostal kası kaburganın üst kenarından açar.
/me plevraya girip ıslak kompresleri yerleştirir.
/me Finochietto ekartörünü kademeli açar.
#am Torakotomi: kanama kontrolü | Göğüs cerrahı
/me pıhtıları eliyle boşaltır, Yankauer ile kanı çeker.
/me otolog transfüzyon cihazına kan toplatır.
/me lap-pad ile apeks, taban ve mediasteni tamponlar.
/do Kaynak akciğer, göğüs duvarı damarı, kalp ya da büyük damar mı?
/me göğüs duvarındaki interkostal damarı sütür ligasyonla bağlar.
/me hilus kanamasında inferior pulmoner ligamanı serbestleyip hilus klempi koyar.
/me kalp zarı gerginse frenik sinirin önünden açıp pıhtıyı boşaltır.
/me kalp yarasına parmağıyla basar, pledgetli 3-0 Prolene ile diker.
/me büyük damar yırtığını Satinsky klempiyle yan klempleyip 5-0 Prolene ile onarır.
#am Torakotomi: akciğer onarımı ve kapatma | Göğüs cerrahı
/me kurşun veya bıçak kanalını GIA stapler ile açıp dipteki damar ve bronşları bağlar.
/me parçalanmış akciğer ucunu wedge rezeksiyonla çıkarır.
/me ulaşılabilen mermiyi plastik uçlu aletle alıp delil kabına koyar.
/me göğsü ılık serumla doldurup anesteziden akciğeri şişirmesini ister.
/do Hava kabarcığı çıkıyor mu?
/me kaçak noktasını 3-0 Vicryl ile kapatır.
/me biri apekse biri tabana iki göğüs tüpü yerleştirir.
/me interkostal sinir bloğu yapar.
/me approximator ile kaburgaları yaklaştırıp perikostal dikişleri bağlar.
/me kasları kat kat Vicryl ile kapatır, cildi zımbalar.

@karin|Karın
#saha
/me karnı açıp dört kadranı gözle ve hafif dokunuşla kontrol eder.
/do Karın sert veya şiş mi? Organ dışarı taşmış mı?
/me taşan organları içeri itmeden ılık serumlu kompres ve örtüyle kapatır.
/me dizlerini büktürerek karın gerginliğini azaltır.
/me ağızdan hiçbir şey vermez, kusma ihtimaline karşı aspiratörü hazır tutar.
#kursun
/me giriş ve çıkış deliklerine steril kapama yapar, bel ve kalçayı da tarar.
#bicak
/me saplı cismi çıkarmadan sabitler.
#darbe
/me emniyet kemeri izi ve morarma arar.
#acil
/me FAST ile karaciğer, dalak, pelvis çevresinde serbest sıvı arar.
/me stabil hastada kontrastlı karın ve pelvis BT'si ister.
/do Serbest kan veya serbest hava var mı?
/me nazogastrik sonda ve idrar sondası takar, idrarda kan arar.
/me Sefazolin ve Metronidazol başlatır, Genel Cerrahi'yi çağırır.
#am Laparotomi: açılış ve hasar kontrolü | Genel cerrah
/me göğüs altından uyluk ortasına kadar alanı boyayıp örter.
/me ksifoidden pubise orta hat kesisi yapar.
/me linea albayı koterle açar, peritonu iki penset arasında keser.
/me kanı ve pıhtıyı eliyle boşaltıp dört kadranı lap-pad ile doldurur.
/me tansiyon düşmeye devam ederse aortayı hiatusta eliyle bastırır.
/me anestezinin kan vermesine zaman tanır.
/me tamponları temiz kadrandan başlayarak tek tek kaldırır.
/do Aktif kanama hangi organdan veya damardan?
#am Laparotomi: organ onarımı | Genel cerrah
/me karaciğer yarığında Pringle manevrası yapıp derin sütür ve Surgicel uygular.
/me karaciğer kanaması durmazsa çevresine paket yapar.
/me parçalanmış dalağı mobilize eder, hilus damarlarını bağlayıp çıkarır.
/me ince bağırsağı Treitz'den ileoçekal bölgeye kadar iki kez yürütür.
/me küçük delikleri iki kat dikişle kapatır.
/me ezilmiş segmenti GIA stapler ile çıkarıp yan yana anastomoz yapar.
/me kolonda ağır kirlenme varsa Hartmann kolostomisi açar.
/me mide ön ve arka yüzünü, pankreasın başını ve kuyruğunu inceler.
/me böbrek çevresinde büyüyen hematom varsa damar kontrolü sonrası açar.
/me mesane deliğini iki kat emilebilir dikişle onarır.
#am Laparotomi: yıkama ve kapatma | Genel cerrah
/me karnı en az altı litre ılık serumla berraklaşana kadar yıkar.
/me tüm anastomozlarda kaçak ve kanama kontrolü yapar.
/me subhepatik ve pelvik bölgeye JP dren yerleştirir.
/me hasta soğuk ve pıhtılaşmıyorsa negatif basınçlı geçici kapama uygular.
/me uygunsa fasyayı loop PDS ile sürekli dikişle kapatır.
/me cildi zımbalar, kirli yarada cildi açık bırakır.

@pelvis|Pelvis / kalça
#saha
/me kalçayı bir kez nazikçe gözlemler, tekrar tekrar bastırmaz.
/me büyük trokanter hizasına pelvik binder yerleştirip sıkar.
/me dizleri birbirine yaklaştırıp bantlar.
/do Kasıkta büyüyen şişlik, idrar yolundan kan var mı?
#kursun
/me kasık deliğine hemostatik gazlı bez tıkayıp sert bası uygular.
#bicak
/me kasıktaki saplı cismi sabitleyip çevresine bası yapar.
#darbe
/me bacak boylarını karşılaştırır, dışa dönüklük arar.
#acil
/me pelvis grafisi ve FAST ister.
/me stabil hastada BT anjiyografi çektirir.
/do Aktif arter sızıntısı var mı?
/me arteriyel sızıntıda anjiyo embolizasyon ekibini çağırır.
/me idrar yolu kanaması varsa sonda takmadan Üroloji'ye danışır.
#am Pelvik paketleme ve fiksasyon | Ortopedi / Genel cerrah
/me iliak kanatlara Schanz vidaları gönderip eksternal fiksatörü kurar.
/me göbek altından pubise kısa orta hat kesisi açar.
/me peritona girmeden mesane yanındaki preperitoneal boşluğa ulaşır.
/me her iki yana üçer lap-pad yerleştirir.
/me büyük damar yaralanmasında proksimal kontrol alıp onarır veya greft koyar.
/me rektum ve mesane yaralanmasını kontrol edip onarır, gerekirse stoma açar.
/me fasyayı kapatır, paketleri 24-48 saat sonra çıkarmak üzere not eder.

@sirt|Sırt / omurga
#saha
/me başı sabitleyip hastayı üç kişiyle log-roll yapar.
/me omurga boyunca basamaklanma ve hassasiyet arar.
/me iki ayakta his ve hareketi kontrol eder.
/do Bacaklarını hissediyor mu? İdrar kaçırma var mı?
/me omurga tahtasına alıp baş blokları ve kemerlerle sabitler.
#kursun
/me göğüs hizasındaki deliğe valfli göğüs bandı yapıştırır.
#bicak
/me saplı cismi çıkarmadan yan pozisyonda destekler.
#darbe
/me düşme yüksekliğini ve çarpma yönünü sorar.
#acil
/me tüm omurga BT'si, ardından uygunsa MR ister.
/me metal mermi veya parça şüphesinde MR istemez.
/do Omurilik basısı veya kararsız kırık var mı?
/me ortalama tansiyonu yüksek tutup Beyin Cerrahisi'ne danışır.
#am Omurga dekompresyonu ve stabilizasyonu | Beyin cerrahı
/me hastayı jel yastıklar üzerinde yüzüstü çevirir, gözleri korur.
/me skopiyle seviyeyi işaretler.
/me orta hat kesisiyle paraspinal kasları kemikten sıyırır.
/me kırık seviyede laminektomi yapıp omurilik üzerindeki basıyı kaldırır.
/me dura yırtığını 6-0 dikişle sızdırmaz kapatır.
/me sağlam üst ve alt omurlara pedikül vidaları yerleştirip rodlarla bağlar.
/me dren koyup kas, fasya ve cildi kapatır.

@omuz|Omuz
#saha
/me gömleği keserek omzun önünü, arkasını ve koltuk altını açar.
/me yaraya avucuyla sıkı bası yapar, turnike yeri olmadığı için hemostatik gazlı bezle tıkar.
/me köprücük kemiği üstündeki çukura bastırarak subklavian akımı azaltır.
/me radial nabzı, el sıkma gücünü ve parmak hissini iki tarafta karşılaştırır.
/me yaralı tarafın akciğerini dinler, boyun venlerine bakar.
/do Nefes darlığı, büyüyen şişlik veya kolda güç kaybı var mı?
#kursun
/me sırtta ve koltuk altında çıkış deliği arar, göğse yakın deliği valfli bantla kapatır.
#bicak
/me saplı cismi çıkarmadan ruloyla sabitler.
#darbe
/me çıkık veya kırık şüphesinde kolu askı ve gövde bandajıyla sabitler.
#acil
/me omuz, köprücük ve akciğer grafisi çektirir.
/me BT anjiyografiyle subklavian ve aksiller damarları, muayeneyle brakiyal pleksusu değerlendirir.
/do Kırık, damar yaralanması veya akciğerde hava var mı?
/me Sefazolin ve tetanos aşısı uygulatır.
#am Omuz: damar ve sinir onarımı | Damar cerrahı
/me başı karşıya çevirip omuz altına destek koyar, boyun ve göğsü de boyar.
/me köprücük kemiği altından omuz oluğuna uzanan kesi açar.
/me pektoral kası ayırıp aksiller damar paketini bulur.
/me yaralanmanın yukarısında subklavian arterden kontrol alır.
/me brakiyal pleksus dallarını lastik bantla koruyup klempleri yerleştirir.
/me arteri uç uca veya safen ven greftiyle onarır, veni diker veya bağlar.
/me kesik pleksus dallarını işaretleyip temiz kesiyse 8-0 ile onarır.
/do Radial nabız geri geldi mi?
#am Omuz: kemik, eklem ve kapatma | Ortopedist
/me eklemi bol serumla yıkayıp serbest kemik ve mermi parçalarını çıkarır.
/me kırık humerus başını veya köprücüğü kilitli plakla sabitler; dağınıksa geçici spacer koyar.
/me rotator manşet yırtığını dikişli ankorla onarır.
/me dren koyup deltoid, cilt altı ve cildi kat kat kapatır.
/me kolu omuz askısıyla abduksiyon yastığına alır.

@kol|Kol / el
#saha
/me kolu açıp fışkıran kanama arar.
/me fışkıran kanamada yaranın 5-7 cm üstüne turnike takıp saati yazar.
/me sızıntıda yaraya gazlı bez tıkayıp basınçlı bandaj sarar.
/me radial nabzı, parmak hareketini ve hissi kontrol eder.
/do El soluk veya soğuk mu? Parmaklarını oynatabiliyor mu?
#kursun
/me koltuk altında ikinci bir delik olup olmadığını arar.
#bicak
/me saplı cismi sabitler.
#darbe
/me SAM ateliyle bir üst ve alt eklemi içine alıp sabitler.
#acil
/me iki yönlü röntgen ve damar için Doppler ister.
/do Kırık, damar veya sinir hasarı var mı?
/me Sefazolin ve tetanos aşısı uygulatır.
#am Kol damar, sinir ve kemik onarımı | Ortopedi / Plastik cerrah
/me kolu el masasına alıp steril turnike uygular.
/me yarayı uzunlamasına genişletip brakiyal damar-sinir paketini bulur.
/me kırığı plak ve vidayla veya eksternal fiksatörle sabitler.
/me damar uçlarını temizleyip Fogarty ile pıhtı çeker.
/me arteri 6-0 Prolene ile uç uca diker veya ven grefti koyar.
/me kesik siniri mikroskop altında 8-0 dikişle epinöral onarır.
/me kopan tendonları Kessler tekniğiyle diker.
/me turnikeyi açıp nabız ve parmak rengini kontrol eder.
/me cildi gevşek kapatır, uzun kol ateli yapar.

@bacak|Bacak
#saha
/me pantolonu boydan kesip bacağın ön ve arka yüzünü tarar.
/me fışkıran kanamada yaranın 5-7 cm üstüne CAT turnike takar.
/me çubuğu kanama durana kadar çevirip kilitler, saati yazar.
/me turnike yetmezse hemen üstüne ikinci turnikeyi ekler.
/me ayak sırtı nabzını, hissi ve parmak hareketini kontrol eder.
/do Ayak soğuk mu? Bacakta kısalık veya şekil bozukluğu var mı?
#kursun
/me derin yaraya hemostatik gazlı bez tıkayıp üç dakika bastırır.
#bicak
/me saplı cismi çıkarmadan sabitler.
#darbe
/me uyluk kırığında traksiyon ateli, baldır kırığında uzun bacak ateli uygular.
#acil
/me turnike süresini kaydeder, ayak bileği-kol indeksi ve Doppler bakar.
/me iki yönlü röntgen, damar şüphesinde BT anjiyografi ister.
/do Kırık veya arter kesisi var mı? Baldır gergin mi?
/me Sefazolin ve tetanos aşısı uygulatır.
#am Bacak: kemik sabitleme | Ortopedist
/me iki bacağı boyar, sağlam bacağı ven grefti için hazır bırakır.
/me yarayı serumla yıkayıp ölü dokuyu ve kıyafet parçalarını temizler.
/me kırığın üst ve altına Schanz vidaları gönderir.
/me skopide dizilimi sağlayıp eksternal fiksatörü kilitler.
#am Bacak: damar onarımı ve fasiyotomi | Damar cerrahı
/me damar trasesinden kesi açıp yaralanmanın üstüne ve altına vessel loop geçirir.
/me Heparin sonrası klempleri koyup turnikeyi gevşetir.
/me ezilmiş damar uçlarını sağlam duvara kadar keser.
/me Fogarty kateteriyle iki yöndeki pıhtıyı çeker.
/me kısa kayıpta 6-0 Prolene ile uç uca diker.
/me uzun kayıpta sağlam bacaktan safen veni alıp ters çevirerek greft yapar.
/me klempleri önce alttan sonra üstten açıp Doppler ile akımı dinler.
/do Ayak nabzı geri geldi mi?
/me baldırda dört kompartman fasiyotomisi açar.
/me onarılan damarı kasla örter, fasiyotomiyi negatif basınçlı pansumanla kapatır.
`;
const B={};let cur,sec;
for(const l of V.split('\n')){
  if(!l.trim())continue;
  if(l[0]==='@'){const[id,ad]=l.slice(1).split('|');cur=B[id]={ad,saha:[],kursun:[],bicak:[],darbe:[],acil:[],am:[]};}
  else if(l.startsWith('#am ')){const[t,r]=l.slice(4).split('|');sec={t:t.trim(),r:r.trim(),l:[]};cur.am.push(sec);sec=sec.l;}
  else if(l[0]==='#')sec=cur[l.slice(1)];
  else sec.push(l);
}
const TUR={kursun:"Kurşun",bicak:"Bıçak",darbe:"Darbe / kaza"};
// Saha önceliği: büyük kanama, hava yolu, solunum, diğerleri
const SAHA=["bacak","omuz","kol","boyun","yuz","gogus","pelvis","karin","kafa","sirt"];
const CERRAHI=["boyun","omuz","gogus","karin","pelvis","kafa","sirt","yuz","bacak","kol"];
function olustur(yar){
  const var_=id=>yar.find(y=>y.b===id),tur=new Set(yar.map(y=>y.t)),delici=tur.has("kursun")||tur.has("bicak"),o=[];
  const faz=(t,r,l)=>{if(l.length)o.push("## "+t+" | "+r,...l)};
  faz("Olay yeri güvenliği","Paramedik",[
    delici?"/do Olay yeri güvenli mi? Saldırgan veya silah hâlâ bölgede mi?":"/do Olay yeri güvenli mi? Trafik, yakıt veya çökme riski var mı?",
    "/me nitril eldiven, maske ve gözlüğünü takar, travma çantasıyla yaklaşır.",
    "/me omzuna dokunup kendini tanıtır, bilincini kontrol eder.",
    "/do Bilinci açık mı? Kaç yaralı var?",
    "/me gözüne ilk çarpan fışkıran kanamayı hemen eliyle bastırır."]);
  for(const id of SAHA){const y=var_(id);if(y)faz("Saha: "+B[id].ad,"Paramedik",[...B[id].saha,...B[id][y.t]])}
  faz("Dolaşım ve damar yolu","Paramedik",[
    "/me pulse oksimetre, tansiyon manşonu ve EKG elektrotlarını bağlar.",
    "/do Nabız, tansiyon, satürasyon ve solunum sayısı kaç?",
    "/me iki kola turnike bağlayıp 14G-16G ile iki geniş damar yolu açar.",
    "/me damar yolu açılamazsa EZ-IO ile kemik içi yol açar.",
    "/me 1 gram Traneksamik Asit'i 10 dakikada gidecek şekilde başlatır.",
    var_("kafa")?"/me beyin kanlanmasını korumak için sistolik 100-110 hedefiyle ısıtılmış serum verir.":"/me sistolik 80-90 hedefiyle kontrollü, ısıtılmış serum verir.",
    "/me Fentanil uygulayıp solunum ve tansiyonu yakından izler.",
    "/me ıslak kıyafetleri uzaklaştırıp termal battaniyeye sarar."]);
  faz("Nakil ve anons","Paramedik",[
    "/me log-roll ile sırtı son kez kontrol edip omurga tahtasına alır.",
    "/me sedyeye sabitler, ambulansın zemin kilidine oturtur.",
    "/me telsizden \""+yar.map(y=>B[y.b].ad+" "+TUR[y.t].toLowerCase()+" yaralanması").join(", ")+", travma ekibi ve kan hazır olsun\" anonsunu geçer.",
    "/me yolda üç dakikada bir vital bulguları tekrarlar ve kaydeder.",
    "/me hastanede yaralanma şeklini, yapılanları, ilaç saatlerini sözlü devreder."]);
  faz("Acil servis: birincil bakı","Uzman Doktor",[
    "/me travma ekibini toplar, görevleri sesli dağıtır.",
    "/me hava yolu, solunum, dolaşım, bilinç ve tüm vücut bakısını sırayla tekrarlar.",
    "/me kan grubu, çapraz karşılaştırma, hemogram, pıhtılaşma ve kan gazı için kan alır.",
    "/me şok bulgusunda Masif Transfüzyon Protokolü başlatır, ısıtılmış kan ve plazma ile oda sıcaklığındaki trombositi verir.",
    "/me Kalsiyum glukonat uygular, ikinci Traneksamik Asit dozunu planlar."]);
  for(const id of SAHA){const y=var_(id);if(y)faz("Acil servis ve teşhis: "+B[id].ad,"Uzman Doktor",B[id].acil)}
  const am=CERRAHI.filter(var_);
  faz("Ameliyat kararı","Uzman Doktor",[
    "/me tetkik sonuçlarını cerrahi ekiple değerlendirip öncelik sırasını belirler: "+am.map(i=>B[i].ad).join(", ")+".",
    "/do Bulgular ameliyat gerektiriyor mu? Hasta stabil mi?",
    "/me yakınlarından veya hastadan onam alır, acil durumda iki hekim kaydıyla ilerler."]);
  faz("Ameliyat hazırlığı ve anestezi","Anestezi / Cerrah",[
    "/me hastayı ısıtılmış masaya alır, basınç noktalarına silikon ped koyar.",
    "/me EKG, arter hattı, satürasyon, kapnografi ve ısı probunu bağlar.",
    "/me 3 dakika %100 oksijenle preoksijenasyon yapar.",
    "/me Ketamin ve Roküronyum ile hızlı ardışık indüksiyon uygular.",
    var_("kafa")||var_("sirt")||var_("boyun")?"/me boynu elle sabit tutturup videolaringoskopla entübe eder.":"/me laringoskopla endotrakeal tüpü yerleştirir, kafı şişirir.",
    "/me iki akciğeri dinleyip kapnografiyle tüp yerini doğrular.",
    "/me santral kateter ve idrar sondası yerleştirir, 2 gram Sefazolin verir.",
    "/me cerrahi yıkanma yapıp steril önlük ve çift eldiven giyer.",
    "/me \"Time out\" diyerek hasta, işlem, taraf ve kan hazırlığını sesli doğrular.",
    "/me hemşireyle başlangıç sünger, iğne ve alet sayımını yapar."]);
  am.forEach((id,n)=>{for(const a of B[id].am)faz((am.length>1?(n+1)+". ameliyat: ":"Ameliyat: ")+a.t,a.r,a.l)});
  faz("Ameliyat sonu","Cerrah / Anestezi",[
    "/me hemşireyle sünger, iğne ve alet sayımını eksiksiz doğrular.",
    "/me tüm yaralara steril pansuman yapar, dren miktarlarını işaretler.",
    "/me kan gazı, hemogram ve vücut ısısını kontrol eder.",
    "/me stabil hastada kas gevşeticiyi Sugammadex ile geri çevirir; stabil değilse entübe bırakır.",
    "/me monitör ve ventilatörle yoğun bakıma bizzat devreder."]);
  faz("Yoğun bakım takibi","Doktor / Hemşire",[
    "/me saatlik vital, idrar, dren ve bilinç takibi order eder.",
    "/me ağrı kesici, antibiyotik, mide koruyucu ve pıhtı önleme planını yazar.",
    var_("kafa")?"/me iki saatte bir göz bebeği ve Glasgow kontrolü ister, kontrol BT'si planlar.":"/me altı saat sonra kontrol hemogramı ve görüntüleme planlar.",
    (var_("bacak")||var_("kol")||var_("omuz"))?"/me uzuvda nabız, renk, ısı ve kompartman gerginliğini saatlik kontrol ettirir.":"/me yara yeri ve ateşi enfeksiyon açısından izletir."]);
  faz("Adli işlem ve rapor","Doktor",delici?[
    "/me kıyafet, mermi veya cismi ayrı delil torbalarına koyup etiketler.",
    "/me delilleri VCPD memuruna imza karşılığı teslim eder.",
    "/me yara yerlerini, sayısını ve yapılan işlemleri rapora yazar."]:[
    "/me yaralanma mekanizmasını ve bulguları rapora yazar.",
    "/me olay adli nitelikteyse VCPD'ye bildirir."]);
  return o.join('\n');
}
const norm=s=>s.toLocaleLowerCase('tr').replace(/[çğıöşü]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u'}[c]));
const BOLGE={
 kafa:/\b(kafa\w*|beyin\w*|beyn\w*|bas(i|in|ina|inda|indan|tan|a)?)\b/,
 yuz:/\b(yuz(u|un|une|unde|unden|den)?|cene\w*|yanag\w*)\b/,
 boyun:/\bboy(un|nu)\w*/,
 gogus:/\b(gogus\w*|gogs\w*|akciger\w*|govde\w*)/,
 karin:/\b(karin\w*|karn\w*|batin\w*|mide\w*|bagirsak\w*|karaciger\w*|dalak\w*|govde\w*)/,
 pelvis:/\b(pelvis\w*|kalca\w*|kasik\w*|kasig\w*)/,
 sirt:/\b(sirt\w*|omurga\w*|bel(i|in|inden|ine)\b)/,
 omuz:/\b(omuz\w*|omzu\w*)/,
 kol:/\b(kol(u|un|una|unu|unda|undan|dan|a|lar\w*)?|el(i|in|ine|inde|inden)|dirsek\w*|dirseg\w*|bilek\w*|bileg\w*)\b/,
 bacak:/\b(baca[kg]\w*|uyluk\w*|uylug\w*|baldir\w*|diz(i|in|inden|ine)?\b|ayak\w*|ayag\w*)/};
const TURRE={kursun:/kursun|vurul|silah|mermi|ates edil|tarand/,bicak:/bicak|bicag|kesici|saplan|sislen/,darbe:/kaza|dus(t|me|en|mus|up)|yuksekten|darp|ezil|kiri[kg]|carp|patlama|dayak|travma/};
function coz(metin){
  const n=norm(metin),genel=Object.keys(TURRE).find(t=>TURRE[t].test(n))||null,out={};
  let son=genel;
  for(const parca of n.split(/,|;|\.|\+| ve | ayrica | hem /)){
    const t=Object.keys(TURRE).find(t=>TURRE[t].test(parca))||genel;
    for(const id in BOLGE)if(BOLGE[id].test(parca))out[id]=out[id]||t;
  }
  return{yar:Object.entries(out).filter(([,t])=>t).map(([b,t])=>({b,t})),bolgeler:Object.keys(out)};
}
window.COKLU={B,TUR,olustur,coz};
const S=window.SENARYOLAR,tembel=window.TEMBEL=(s,f)=>Object.defineProperty(s,'m',{configurable:true,enumerable:true,get(){const v=f();Object.defineProperty(this,'m',{value:v,writable:true});return v}}),
 ekle=(g,ad,k,t,...ids)=>S.push(tembel({g,ad,k},()=>olustur(ids.map(b=>({b,t})))));
for(const id in B)ekle("Ameliyatlı kurşun",B[id].ad+" kurşun yaralanması (ameliyatlı)",B[id].ad+" kursun ameliyatli",'kursun',id);
const C="Çoklu yaralanma";
const K=[["Göğüs + bacak",'gogus','bacak'],["Karın + bacak",'karin','bacak'],["Gövde (göğüs + karın) + bacak",'gogus','karin','bacak'],["Göğüs + karın",'gogus','karin'],["Kafa + göğüs",'kafa','gogus'],["Kafa + bacak",'kafa','bacak'],["Göğüs + kol",'gogus','kol'],["Karın + kol",'karin','kol'],["Boyun + göğüs",'boyun','gogus'],["Pelvis + bacak",'pelvis','bacak'],["Sırt + göğüs",'sirt','gogus'],["Kol + bacak",'kol','bacak'],["Kafa + göğüs + bacak",'kafa','gogus','bacak'],["Omuz + göğüs",'omuz','gogus'],["Omuz + karın",'omuz','karin'],["Omuz + bacak",'omuz','bacak'],["Boyun + omuz",'boyun','omuz'],["İki bölge: omuz + kol",'omuz','kol'],["Taranma: göğüs + karın + kol + bacak",'gogus','karin','kol','bacak']];
for(const[ad,...i]of K)ekle(C,ad+" kurşun",ad+" kursun coklu",'kursun',...i);
for(const[ad,...i]of [["Göğüs + karın",'gogus','karin'],["Boyun + kol",'boyun','kol'],["Karın + bacak",'karin','bacak']])ekle(C,ad+" bıçaklanma",ad+" bicak coklu",'bicak',...i);
for(const[ad,...i]of [["Kafa + göğüs + bacak",'kafa','gogus','bacak'],["Pelvis + karın + bacak",'pelvis','karin','bacak'],["Göğüs + kol",'gogus','kol'],["Yüz + kafa",'yuz','kafa'],["Politravma: kafa + göğüs + karın + pelvis",'kafa','gogus','karin','pelvis']])ekle(C,ad+" (kaza)",ad+" kaza coklu",'darbe',...i);
})();
