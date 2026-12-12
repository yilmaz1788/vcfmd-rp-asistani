// Organ nakli senaryoları (g: "Organ nakli"). Ortak bölümler şablon olarak paylaşılır.
(function(){
const U=`## Uyum testleri | Doktor / Doku tiplendirme laboratuvarı
! Alıcı ve vericiden ayrı ayrı alınır; tüplerin etiketini iki kişi okuyup doğrular.
/me alıcıdan ve vericiden EDTA ve serum tüplerine ayrı ayrı kan alır, her tüpü adı ve protokol numarasıyla etiketler.
/me iki kişinin kan gruplarını ve Rh faktörünü iki ayrı yöntemle çalıştırır.
/do Alıcı ve verici kan grubu kaç? ABO uyumlu mu? (O herkese verir, AB herkesten alır; A-B arası uyumsuz)
/me HLA-A, -B, -C, -DRB1, -DQ ve -DP tiplemesini PCR-SSO veya NGS ile iki kişide de çalıştırır.
/do Kaç HLA uyumsuzluğu var? (6 antijen üzerinden sayılır, az uyumsuzluk daha iyi)
/me alıcının serumunda PRA / cPRA düzeyini ve tek antijen boncuk (Luminex) ile donöre özgü antikorları (DSA) bakar.
/do cPRA yüzde kaç? Donöre özgü antikor var mı, MFI değeri kaç? (yüksek MFI riskli)
/me çapraz eşleştirmeyi yapar: vericinin T ve B lenfositleri + alıcının serumu, hem CDC hem akım sitometrisi (flow) ile.
/do Çapraz eşleştirme negatif mi? (pozitifse nakil yapılmaz)
/me alıcıya ve vericiye CMV, EBV, HBV, HCV, HIV, sifiliz, toksoplazma ve tüberküloz taramasını ister.
/do Viral taramalar negatif mi? (CMV: verici pozitif + alıcı negatif en riskli kombinasyondur)
! Uyum testi sonucu net olmadan ameliyat başlatılmaz.`;
const E=`## Etik kurul ve onam | Doktor / Nakil koordinatörü
/me vericiyi ve alıcıyı ayrı ayrı odaya alır, gönüllü olup olmadığını ve baskı altında kalıp kalmadığını sorar.
/do Verici bu bağışı kendi isteğiyle mi yapıyor? Maddi çıkar veya zorlama var mı?
/me risk, komplikasyon, ölüm ve verici olarak kalıcı etkileri anlatan aydınlatılmış onam formunu okuyup imzalatır.
/me etik komisyon ve bağımsız savunucu görüşme tutanağını dosyaya ekler.
! Verici istediği an ameliyattan vazgeçebilir; bu bilgi alıcıya doğrudan söylenmez.`;
const IND=`## İmmünsüpresyon | Nakil doktoru
/me ameliyat sırasında Metilprednizolon 500 mg'ı serumdan verip indüksiyon için Basiliksimab 20 mg yapar.
/me ağır riskli hastada indüksiyon için ATG (Timoglobulin) 1,5 mg/kg'ı yavaş infüzyonla başlatır.
/me idame tedavi için Takrolimus, Mikofenolat ve Prednizolon yazar, Takrolimus düzeyini ister.
/me enfeksiyon önleme için Valgansiklovir, Trimetoprim-sülfametoksazol ve mide koruyucu ekler.
/do Takrolimus çukur düzeyi kaç? Kreatinin ve kan sayımı nasıl?`;
const BOS=n=>`## ${n} | Doktor
/me hastayı nakil servisine alıp izolasyon odasına yerleştirir, ziyareti ve çiçek girişini kısıtlar.
/me ilaç, enfeksiyon belirtisi ve doktora ne zaman başvuracağını anlatan taburculuk eğitimini verir.`;
const S=window.SENARYOLAR;
const L=window.TEMBEL,ekle=(ad,k,f)=>S.push(L({g:"Organ nakli",ad,k},()=>f().trim()));

ekle("Böbrek nakli: karar, teşhis ve hazırlık","böbrek nakli kronik böbrek yetmezliği diyaliz kreatinin egfr kadavra canlı verici",()=>`
## Olay | Doktor
! Son dönem böbrek yetmezliği: eGFR 15 altı veya diyalize giriyor. Nakil diyalizden daha uzun yaşam ve kalite sağlar.
/do Hasta haftada 3 kez hemodiyalize giriyor, eGFR 8, idrar çok az. Diyabet ve yüksek tansiyon öyküsü var.
/me hastanın hikayesini dinler, idrar miktarını, ödemini ve nefes darlığını sorar.
## Teşhis | Doktor
/me kreatinin, üre, potasyum, fosfor, PTH, hemoglobin ve kan gazı ister.
/me idrar tahlili, 24 saatlik idrar proteini ve böbrek ultrasonu çektirir.
/do Kreatinin 7, üre 140, potasyum 5,8; ultrasonda iki böbrek küçülmüş ve ekojen.
/me kronik böbrek yetmezliğini (evre 5) kesinleştirip nakil adayı olarak değerlendirir.
## Aday değerlendirme | Doktor
/me kalp için EKG, eko ve gerekirse anjiyo, akciğer filmi, karın BT'si ve kanser taraması ister.
/me enfeksiyon taraması (HIV, hepatit, TB, CMV) ve diş, idrar yolu kontrolü yaptırır.
/me psikososyal değerlendirme, ilaç uyumu ve sigara-alkol öyküsünü kayda alır.
/do Aktif kanser, kontrolsüz enfeksiyon veya ağır kalp hastalığı var mı? (varsa nakil ertelenir veya yapılmaz)
/me hastayı ulusal bekleme listesine yazar veya canlı verici arar.
${U}
## Ameliyat | Nakil cerrahı
/me hastayı steril örter, sağ alt karın kesisinden iliyak damarlara ulaşır.
/me verici böbreği soğuk perfüzyonla (UW/HTK) ve buz kabında getirtir, arter-ven sayısını kontrol eder.
/me renal veni dış iliyak vene, renal arteri dış iliyak artere uç-yan dikişle bağlar.
/me klempleri açıp reperfüzyonu başlatır, böbreğin pembeleşmesini ve idrar gelişini izler.
/do Böbrek pembeleşti mi? İdrar damlıyor mu?
/me üreteri mesaneye (üreteroneosistostomi) bağlayıp JJ stent yerleştirir ve dren bırakır.
${IND}
${BOS("Yoğun bakım ve taburculuk")}
/me ilk günlerde saatlik idrar, kreatinin ve Takrolimus düzeyini izler, biyopsi gerekirse planlar.`);

ekle("Karaciğer nakli: karar ve teşhis","karaciğer nakli siroz meld akut karaciğer yetmezliği hepatit hepatoselüler kanser asit ensefalopati kadavra",()=>`
## Olay | Doktor
! Son dönem karaciğer yetmezliği veya erken karaciğer kanserinde tek tedavi nakildir. Sıra MELD skoruna göre belirlenir.
/do Alkol ve hepatit B'ye bağlı sirozu olan hasta: karnında su, sarılık ve konfüzyon var.
/me hastayı sedyeye alıp hava yolunu ve bilincini kontrol eder, tansiyon ve şekeri ölçer.
## Teşhis | Doktor
/me karaciğer testleri, INR, bilirubin, albümin, kreatinin, sodyum, amonyak ve AFP ister.
/me karın ultrasonu ve üç fazlı BT veya MR ile karaciğer, portal ven ve tümörü değerlendirir.
/me gastroskopi ile yemek borusu varisini kontrol eder.
/do MELD kaç? (çok yüksekse bekleme listesinde önceliği artar) Tümör var mı, Milan kriterlerine uyuyor mu?
/me MELD ve Child-Pugh skorunu hesaplayıp hastayı nakil adayı olarak kaydeder.
## Hazırlık ve bekleme | Doktor
/me asit için Spironolakton + Furosemid, ensefalopati için Laktüloz ve Rifaksimin başlatır.
/me varis kanamasına karşı Propranolol, enfeksiyon için profilaksi ve albümin desteği verir.
/me akciğer, kalp, böbrek ve kanser taramasını tamamlar; alkol kullanımı bırakılmış mı sorar.
/do Alkolden en az kaç ay uzak? Hasta tedaviyi ve kontrolleri düzenli sürdürüyor mu?
${U}
## Kadavra nakli | Nakil cerrahı
/me beyin ölümü gelişen vericiden karaciğeri çıkarıp soğuk perfüzyon (UW) ile buz kabında nakil merkezine taşıtır.
/me alıcının karaciğerini çıkarır (hepatektomi), vena kava, portal ven, hepatik arter ve safra yolunu hazırlar.
/me yeni karaciğeri yerleştirip vena kava, portal ven ve hepatik arteri sırayla anastomoz eder.
/me klempleri açıp reperfüzyonu başlatır, safrayı (koledok uç-uca) bağlar.
/do Karaciğer pembeleşti mi? Safra geliyor mu? Pıhtılaşma düzeliyor mu?
${IND}
${BOS("Yoğun bakım ve takip")}
/me ilk 24 saatte laktat, INR, ALT ve Doppler ile hepatik arter akımını izler.`);

ekle("Kalp nakli: karar ve teşhis","kalp nakli kalp yetmezliği ef lvad kardiyomiyopati kadavra donör beyin ölümü",()=>`
## Olay | Kardiyolog / Doktor
! Tıbbi tedaviye dirençli ileri kalp yetmezliği (EF %20 altı) veya geri dönüşsüz kardiyomiyopatide tek çözüm nakildir.
/do Genç hasta: istirahatte nefes darlığı, ayak şişliği, sık yoğun bakım yatışları, EF %15.
/me hastayı yarı oturur pozisyona alır, oksijen verir, monitöre bağlar.
## Teşhis | Kardiyolog
/me ekokardiyografi ile EF, kapak ve ventrikül çapını ölçer; kalp MR ve BNP ister.
/me sağ kalp kateterizasyonuyla pulmoner basınç ve pulmoner vasküler direnci ölçer.
/do EF %15, BNP çok yüksek, pulmoner vasküler direnç 3 Wood altı mı? (yüksekse akciğer hastalığı veya kalp-akciğer nakli)
/me koroner anjiyo, kardiyopulmoner egzersiz testi (pik VO2) ve kanser, enfeksiyon, böbrek taramasını tamamlar.
## Köprü | Kardiyolog
/me inotrop (Dobutamin) ve diüretikleri ayarlar, gerekirse LVAD veya IABP ile köprü tedavisi planlar.
/me hastayı ulusal kalp bekleme listesine acillik düzeyiyle kaydeder.
${U}
! Kalpte iskemi süresi 4 saatten kısa tutulmalı; boy-kilo ve kan grubu uyumu şart.
## Donör kalp çıkarımı | Nakil cerrahı
/me beyin ölümü vericide kalbi kardiyopleji ile durdurup soğuk buzla donör kutusuna alır.
/do Kalp iskemi saati kaçta başladı? Tahmini süre kaç?
## Alıcı ameliyatı | Nakil cerrahı
/me hastayı kalp-akciğer makinesine bağlayıp hasta kalbi çıkarır.
/me yeni kalbi sol atriyum, vena kava, aort ve pulmoner arterle sırayla anastomoz eder.
/me klempi açıp kalbi ısıtır, gerekirse şok verir ve geçici pacing telleri bırakır.
/do Kalp kendi ritmine döndü mü? Ejeksiyon fraksiyonu ve tansiyon yeterli mi?
${IND}
${BOS("Yoğun bakım ve takip")}
/me nakil sonrası düzenli endomiyokardiyal biyopsi ile rejeksiyonu izler.`);

ekle("Akciğer nakli: karar ve teşhis","akciğer nakli kistik fibrozis koah pulmoner fibrozis oksijen ecmo las skor",()=>`
## Olay | Doktor
! KOAH, kistik fibrozis ve pulmoner fibrozis gibi hastalıklarda ilaç yetmezse akciğer nakli düşünülür.
/do Hasta 24 saat oksijen bağımlı, sık enfeksiyon geçiriyor, dinlenirken bile nefes darlığı var.
/me oksijeni ayarlar, SpO2'yi ölçer, akciğer seslerini dinler.
## Teşhis | Doktor
/me solunum fonksiyon testi (FEV1), arter kan gazı, 6 dakika yürüme testi ve akciğer BT'si ister.
/me kalp için eko ve sağ kalp kateterizasyonu ile pulmoner basıncı değerlendirir.
/do FEV1 %20 altı mı? Hızlı kötüleşme var mı? (LAS skoru yüksekse listede öncelik artar)
/me ağır enfeksiyon, kanser ve sigara öyküsünü sorgular; kemik yoğunluğu ve diş kontrolünü yaptırır.
## Hazırlık | Doktor
/me solunum rehabilitasyonu, beslenme desteği ve enfeksiyon kontrolüyle hastayı nakle hazırlar.
/me durumu kötüleşirse ECMO ile köprü planlar ve bekleme listesine acil kaydeder.
${U}
## Ameliyat | Nakil cerrahı
/me donör akciğeri soğuk perfüzyonla çıkarıp buz kabında getirtir; gerekirse ex-vivo perfüzyonla (EVLP) değerlendirir.
/me hastayı çift lümenli tüple entübe edip kalp-akciğer makinesine veya ECMO'ya bağlar.
/me hasta akciğeri çıkarıp bronş, pulmoner arter ve pulmoner venleri sırayla anastomoz eder.
/do Yeni akciğer havalanıyor mu? SpO2 ve kan gazı düzeliyor mu?
${IND}
${BOS("Yoğun bakım ve takip")}
/me ekstübasyon, akciğer filmi ve bronkoskopi ile rejeksiyon ve enfeksiyonu izler.`);

ekle("Böbrek + pankreas nakli (tip 1 diyabet)","pankreas böbrek nakli tip 1 diyabet insülin c-peptit eş zamanlı spk",()=>`
## Olay | Doktor
! Böbrek yetmezliği gelişen tip 1 diyabetlide böbrek ve pankreas aynı ameliyatta (SPK) nakledilebilir.
/do Hasta yıllardır insülin kullanıyor, sık hipoglisemi atakları ve diyaliz öyküsü var.
## Teşhis | Doktor
/me HbA1c, C-peptit, açlık şekeri, kreatinin ve idrar proteinini ister.
/do C-peptit yok mu? Tip 1 diyabet ve evre 5 böbrek yetmezliği doğrulandı mı?
/me kalp ve damar sağlığını (anjiyo, eko), göz dibi ve ayak damarlarını değerlendirir.
${U}
## Ameliyat | Nakil cerrahı
/me tek verici (beyin ölümü) pankreas ve böbreği aynı seansta çıkarıp soğuk perfüzyonla getirtir.
/me önce pankreası sağ iliyak damarlara ve ince bağırsağa (veya mesaneye) bağlayıp salgıyı yönlendirir.
/me böbreği sol iliyak fossaya yerleştirip arter-ven-üreter anastomozlarını yapar.
/do Böbrek idrar yapıyor mu? Kan şekeri insülinsiz normale iniyor mu?
${IND}
/me pankreatit ve pıhtı önlemi için Heparin ve Aspirin planlar, şekeri ve amilazı sık izler.
${BOS("Yoğun bakım ve takip")}`);

ekle("Kornea nakli (keratokonus / kornea hasarı)","kornea nakli göz keratokonus görme kaybı doku bankası keratoplasti",()=>`
## Olay | Göz doktoru
! Kornea bulanıklığı, keratokonus veya kimyasal yanıkta görmeyi geri getirmek için kornea nakli yapılır. Kan grubu ve HLA uyumu aranmaz.
/do Hasta bir gözünde ağır görme kaybı olduğunu, ışıktan rahatsız olduğunu söylüyor.
## Teşhis | Göz doktoru
/me biyomikroskopla korneayı, ön kamarayı ve göz dibini inceler.
/me kornea topografisi ve pakimetri ile korneanın şeklini ve kalınlığını ölçer.
/do Kornea bulanık, ince ve konik mi? Lens veya retinada ek hastalık var mı?
## Doku hazırlığı | Göz doktoru
/me göz bankasından uygun donör kornea dokusunu seçip etiket, süre ve saklama sıvısını kontrol eder.
/do Donör kornea kaç günlük? Endotel hücre sayısı yeterli mi?
## Ameliyat | Göz cerrahı
/me lokal anestezi ve sedasyonla gözü açıp hasta korneayı trepanla keser.
/me donör korneayı yerleştirip 16 adet 10-0 naylon ile sürekli dikiş atar.
/me ön kamarayı kontrol edip gözü kapatır, steroid ve antibiyotik damla başlatır.
/do Ön kamara oturdu mu? Dikişlerden sızıntı var mı?
${BOS("Takip")}
/me hastaya gözünü ovmamasını, damlalarını düzenli kullanmasını ve rejeksiyon belirtilerini (kızarıklık, ağrı) anlatır.`);

ekle("Kök hücre / kemik iliği nakli (lösemi)","kök hücre kemik iliği nakli lösemi lenfoma hla uyumu graft versus host gvhd donör",()=>`
## Olay | Hematolog
! Lösemi, lenfoma ve ağır kemik iliği yetmezliğinde hasta kök hücreler yeni, sağlıklı hücrelerle değiştirilir.
/do Akut lösemi tanılı hasta, kemoterapiyle remisyona girdi; nakil planlanıyor.
## Teşhis | Hematolog
/me kan sayımı, periferik yayma ve kemik iliği biyopsisi ister.
/me akım sitometri, sitogenetik ve moleküler testlerle lösemi tipini belirler.
/do Blast yüzdesi kaç? Remisyonda mı? (nakil için genelde remisyon beklenir)
${U.replace('HLA-A, -B, -C, -DRB1, -DQ ve -DP tiplemesini','HLA-A, -B, -C, -DRB1 ve -DQ tiplemesini yüksek çözünürlüklü')}
/do HLA 10/10 veya 8/8 uyumlu kardeş var mı? Yoksa gönüllü donör kaydından uyumlu verici aranır.
## Donör toplama | Hematolog
/me vericiye 4-5 gün G-CSF yapıp periferik kandan aferezle kök hücre toplar.
## Hazırlık ve nakil | Hematolog
/me hastaya kondisyon rejimi (yoğun kemoterapi ± radyoterapi) verip bağışıklığı baskılar.
/me toplanan kök hücre torbasını çözüp santral kateterden 30-60 dakikada infüze eder.
/do Ateş, titreme veya nefes darlığı gibi infüzyon reaksiyonu var mı?
## Takip | Hematolog
/me nötrofil sayısı 500'ü geçene kadar izolasyon, antibiyotik, antifungal ve kan-trombosit desteği verir.
/me GVHD önlemi için Siklosporin veya Takrolimus ve Metotreksat başlatır; cilt, karaciğer ve bağırsak bulgularını izler.
/do Hücre engraftmanı (yeni kan hücrelerinin çıkışı) başladı mı?`);

ekle("Beyin ölümü ve organ bağışı süreci (kadavra verici)","beyin ölümü organ bağışı kadavra donör apne testi aile onam koordinatör organ dağıtım",()=>`
## Olay | Yoğun bakım doktoru
! Beyin ölümü: beyin sapı dahil tüm beyin fonksiyonlarının geri dönüşsüz kaybı. Kalp durmuş ölümden farklıdır.
/do Ağır kafa travmalı hasta, Glasgow 3, ventilatörde, göz bebekleri sabit.
## Ön koşullar | Yoğun bakım doktoru
/me ilaç etkisi, hipotermi, metabolik bozukluk ve şok gibi geçici nedenleri dışlar.
/do Vücut ısısı 36 üstü mü? Sedatif ve kas gevşetici etkisi geçti mi? Tansiyon yeterli mi?
## Beyin ölümü tespiti | İki doktor / Kurul
/me göz bebeği ışık, kornea, okülosefalik, öksürük ve ağrı yanıtlarını (beyin sapı refleksleri) tek tek sınar.
/do Beyin sapı refleksleri alınıyor mu? Hiçbiri yoksa beyin ölümü bulgusu vardır.
/me ventilatörü ayırıp CO2'yi 60 mmHg üstüne çıkararak apne testi yapar.
/do Apne testinde solunum çabası var mı? (yoksa pozitif)
/me gerekirse EEG, serebral anjiyo veya kan akımı sintigrafisi ile doğrulama yapar.
/me ikinci muayeneyi ve kurul tutanağını belirlenen aralıkla tekrarlayıp imzalar.
## Aile ve onam | Koordinatör
/me aileyi sessiz odaya alıp beyin ölümünü açık ve sade anlatır, bağış konusunu ayrı bir görüşmede açar.
/do Aile organ bağışına onay veriyor mu? Hasta önceden bağış kartı veya sözlü isteğini bildirmiş mi?
/me bağış kararına saygı gösterir; ret halinde destek tedavisini sonlandırma planını anlatır.
## Verici bakımı | Yoğun bakım doktoru
/me hedefi tansiyon ortalama 65 üstü, SpO2 95 üstü, ısı 36 üstü ve idrar 0,5-1 ml/kg/saat olarak koyar.
/me gerekirse Vazopressin, Levotiroksin ve Metilprednizolon verir; elektrolit ve şekeri düzeltir.
/me kan grubu, HLA, viral tarama, organ fonksiyon testleri (kreatinin, ALT, troponin, eko) çalıştırır.
/me verileri ulusal organ koordinasyon sistemine girip uygun alıcı eşleştirmesini başlatır.
${U}
## Eş zamanlı çıkarım ve dağıtım | Nakil ekipleri
/me ameliyathanede çıkarım ekiplerini (kalp, karaciğer, böbrek, akciğer) sırayla toplar.
/me aorta kanül koyup soğuk perfüzyon başlatır, organları sırayla çıkarır ve ayrı buz kaplarına alır.
/do Her organın iskemi saati kaçta başladı? Hangi alıcı merkezine gidecek?
/me organları etiketleyip, ulaşım ve alıcı merkez hazır olacak şekilde eş zamanlı ameliyatları başlatır.`);

ekle("Canlı vericiden böbrek nakli (eş zamanlı verici + alıcı ameliyatı)","canlı verici böbrek nakli akraba eş zamanlı nefrektomi alıcı uyum çapraz eşleştirme eş zamanlı",()=>`
## Olay | Doktor
! Canlı verici böbrek nakli, kadavraya göre daha uzun greft ömrü ve planlı ameliyat sağlar. İki ameliyat eş zamanlı yürür.
/do Kardeşi böbrek vermek istiyor: alıcı diyalizde, verici 35 yaşında sağlıklı.
${E}
## Verici sağlık değerlendirmesi | Doktor
/me vericiyi muayene eder, tansiyon, kilo, böbrek fonksiyonu (GFR), idrar proteini ve şeker taramasını yapar.
/me BT anjiyo ile iki böbreği, damar anatomisini ve toplayıcı sistemi değerlendirir.
/do GFR 90 üstü mü? İki böbrek normal mi? Tansiyon, şeker ve kanser sorunu yok mu?
${U}
## Eş zamanlı ameliyat planı | Nakil koordinatörü
/me iki ameliyathaneyi yan yana hazırlar; verici ve alıcı ekiplerini ayrı ayrı belirler.
/me verici ameliyatını önce, alıcı ameliyatını bir saat sonra başlatacak şekilde zamanlar.
## Verici ameliyatı | Cerrah
/me vericiyi laparoskopik yan pozisyona alıp, böbrek, üreter ve damarları serbestler.
/me renal arter ve veni klemp ve kesip böbreği çıkarır, hemen soğuk UW solüsyonuna alır.
/me böbreği masa üzerinde kanüle edip soğuk perfüzyonla yıkar ve alıcı ameliyathanesine götürür.
/do Soğuk iskemi süresi başladı: saat kaç?
## Alıcı ameliyatı | Nakil cerrahı
/me alıcı iliyak fossa damarlarını hazırlayıp böbreği yerleştirir, ven ve arteri anastomoz eder.
/me klempleri açar, böbreğin pembeleşip idrar yapmasını izler; üreteri mesaneye dikip JJ stent koyar.
/do Böbrek hemen idrar yapıyor mu? (canlı vericide genelde anında)
/me vericiyi yoğun bakımda ağrı kesici ve sıvıyla takip edip kreatinin ve idrarı izler.
${IND}
${BOS("Alıcı ve verici takibi")}
/me vericiye hayatı boyunca yılda bir böbrek kontrolü ve tansiyon, kreatinin takibi yazar.`);

ekle("Canlı vericiden karaciğer nakli (sağ lob, eş zamanlı)","canlı verici karaciğer nakli sağ lob eş zamanlı hepatektomi grwr volümetri safra alıcı",()=>`
## Olay | Doktor
! Karaciğer yenilenebilir: vericinin sağ lobu alıcıya nakledilir, ikisi de zamanla tam boyuta ulaşır. İki ameliyat eş zamanlı yürür.
/do Çocuğunun veya eşinin karaciğerini vermek isteyen verici ve sirozlu alıcı.
${E}
## Verici değerlendirmesi | Doktor
/me karaciğer testleri, kan sayımı, pıhtılaşma ve viral taramalarını yapar.
/me BT volümetri ile karaciğer hacmini, MRCP ile safra yolunu ve damar anatomisini ölçer.
/do Kalan karaciğer verici için en az %30-35 mi? Greft/alıcı ağırlık oranı (GRWR) 0,8 üstü mü?
/me yağlı karaciğer şüphesinde biyopsi yapar; kalp ve akciğer sağlığını değerlendirir.
${U}
## Eş zamanlı ameliyat | Nakil cerrahı
/me iki ameliyathanede aynı anda vericiyi ve alıcıyı anestezi altına alır.
## Verici hepatektomisi | Cerrah
/me karaciğer parankimini ultrasonik disektörle ayırıp sağ hepatik arter, portal ven ve safra kanalını işaretler.
/me damarları ve safra yolunu keserek sağ lobu çıkarır, hemen soğuk UW ile yıkar.
/do Verici kanamasız mı? Kalan karaciğerin kan akımı yeterli mi?
## Alıcı ameliyatı | Nakil cerrahı
/me alıcının karaciğerini çıkarıp sağ lobu yerleştirir; hepatik ven, portal ven ve hepatik arteri bağlar.
/me safra yolunu uç-uca (duktodukt) veya hepatikojejunostomi ile bağlar.
/do Greft pembeleşti mi? Safra geliyor mu?
${IND}
${BOS("Yoğun bakım ve takip")}
/me vericiyi ve alıcıyı ilk günlerde karaciğer testleri, INR ve ultrasonla yakından izler.`);

ekle("Çapraz (swap) böbrek nakli: iki uyumsuz çiftin eş zamanlı ameliyatı","çapraz nakil swap böbrek uyumsuz çift abo hla verici değişimi eş zamanlı dört ameliyat",()=>`
## Olay | Doktor / Nakil koordinatörü
! Verici ile alıcı kan grubu veya HLA yönünden uyumsuzsa, iki çift verici değiştirerek iki uyumlu nakil yapılır. Dört ameliyat eş zamanlı yürür.
/do Çift 1: verici A grubu, alıcı B grubu (uyumsuz). Çift 2: verici B grubu, alıcı A grubu (uyumsuz).
${E}
## Uyum testleri | Doku tiplendirme laboratuvarı
/me her çiftte kendi vericisiyle uyumu test eder ve çapraz uyum sonucunun uyumsuz olduğunu doğrular.
/do Çift 1 vericisi (A) ile Çift 2 alıcısı (A) uyumlu mu? Çift 2 vericisi (B) ile Çift 1 alıcısı (B) uyumlu mu?
${U}
## Planlama | Nakil koordinatörü
/me iki çifti ve dört nakil ekibini aynı güne toplar; dört ameliyathaneyi ve soğuk iskemi süresini planlar.
/me her vericinin kimliğini ve hangi alıcıya gideceğini ekip tahtasında ve dosyada açıkça yazar.
! Böbrekleri çıkarılan vericilerin ikisi de çıkarım bitmeden alıcılara gitmez; biri vazgeçerse zincir iptal edilir.
## Ameliyat | Dört ekip
/me iki vericinin böbreğini eş zamanlı çıkarıp ayrı buz kaplarında etiketler.
/me Çift 1 vericisinin böbreğini Çift 2 alıcısına, Çift 2 vericisinin böbreğini Çift 1 alıcısına götürüp nakleder.
/do Her iki alıcıda da böbrekler pembeleşip idrar yapıyor mu?
${IND}
${BOS("Dört hastanın takibi")}`);

ekle("ABO uyumsuz canlı böbrek nakli (hazırlıklı)","abo uyumsuz böbrek nakli plazmaferez rituximab izoaglutinin titre canlı verici hazırlık",()=>`
## Olay | Nakil doktoru
! Kan grubu uyumsuz olsa da özel hazırlıkla canlı verici böbrek nakli yapılabilir.
/do Alıcı O, verici A grubu: alıcıda anti-A izoaglutinin antikoru var.
${E}
## Uyum ve antikor ölçümü | Doku tiplendirme laboratuvarı
/me alıcının serumunda anti-A izoaglutinin titresini ölçer.
/do Titre kaç? (genellikle 1:8 veya altı hedeflenir)
${U}
## Nakil öncesi hazırlık | Nakil doktoru
/me ameliyattan yaklaşık 4 hafta önce Rituksimab verir.
/me ameliyattan önce Takrolimus, Mikofenolat ve Prednizolon başlatır.
/me plazmaferez veya immünadsorpsiyon ile antikorları süzer, her seanstan sonra titreyi yeniden ölçer.
/do Titre hedefin altına indi mi? Çapraz eşleştirme negatif mi?
## Ameliyat ve takip | Nakil cerrahı
/me normal böbrek nakli teknikle yapılır; ameliyat sonrası ilk günlerde titre ve kreatinin izlenir.
/me titre yükselirse tekrar plazmaferez planlar, rejeksiyon için biyopsi yapar.
${IND}
${BOS("Takip")}`);

ekle("Nakil sonrası akut rejeksiyon (acil)","nakil sonrası rejeksiyon red böbrek kreatinin yükselmesi ateş greft biyopsi steroid atg takrolimus",()=>`
## Olay | Acil doktoru
! Nakil sonrası ateş, greft ağrısı ve kreatinin yükselmesi akut rejeksiyonu düşündürür; hızlı tedavi grefti kurtarır.
/do Böbrek nakli yapılan hasta: ateş, greft bölgesinde ağrı, idrar azalması ve kilo artışı.
/me hastayı monitöre bağlar, damar yolu açar, nakil dosyası ve ilaç listesini ister.
## Teşhis | Nakil doktoru
/me kreatinin, üre, potasyum, Takrolimus düzeyi, idrar tahlili, CRP ve kan sayımı ister.
/me greft ultrasonu ve Doppler ile tıkanma, damar sorunu ve sıvı toplanmasını kontrol eder.
/me DSA ve CMV/BK virüs PCR'ı çalıştırıp enfeksiyonu rejeksiyondan ayırır.
/do Kreatinin ne kadar yükseldi? Takrolimus düzeyi düşük mü?
/me kesin tanı için greft biyopsisi alır ve patolojiye gönderir.
## Tedavi | Nakil doktoru
/me hücresel rejeksiyonda 3 gün Metilprednizolon 500 mg (serumdan) verir.
/me steroid dirençliyse veya ağır rejeksiyonda ATG ekler.
/me antikor aracılı rejeksiyonda plazmaferez ve IVIG planlar; Takrolimus dozunu ayarlar.
/do İdrar, kreatinin ve ateş 48-72 saatte düzeliyor mu?
${BOS("Takip")}`);

ekle("Nakil hastası acilde: ateş ve enfeksiyon","nakil hastası ateş enfeksiyon immünsüpresyon cmv pnömoni sepsis takrolimus",()=>`
## Olay | Acil doktoru
! Nakil hastasında bağışıklık baskılı olduğu için küçük görünen enfeksiyon hızla ağırlaşabilir.
/do Böbrek nakli olan hasta ateş, öksürük ve halsizlikle geliyor.
/me hastayı izole odaya alıp maske takar, vital bulgularını ve SpO2'yi ölçer.
/do Ateş, nabız, tansiyon ve SpO2 kaç?
## Teşhis | Acil doktoru
/me kan sayımı, CRP, prokalsitonin, kreatinin, laktat ve Takrolimus düzeyi ister.
/me iki ayrı yerden kan kültürü, idrar kültürü ve balgam kültürü alır.
/me akciğer filmi veya BT ile zatürre, CMV ve fırsatçı enfeksiyonları arar.
/me CMV PCR, BK virüs ve gerekirse PJP için testleri ekler.
## Tedavi | Acil doktoru
/me kültürlerden hemen sonra geniş spektrumlu antibiyotiği (Piperasilin/Tazobaktam) serumdan başlatır.
/me CMV şüphesinde Gansiklovir (damar yolundan) ekler, PJP şüphesinde TMP-SMX yüksek doz verir.
/me nakil doktoruna haber verip immünsüpresyon dozunu birlikte azaltır, ilaç etkileşimlerini kontrol eder.
${BOS("Yatış")}`);
})();
