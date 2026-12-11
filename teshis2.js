// Teşhis rehberi eki: ek yöntemler, hastalık teşhisleri ve değer yorumlama (Teşhis sekmesi açılınca yüklenir)
(function(){
const S=window.TESHIS;if(!S||S.V)return;
const T=`
hba1c|HbA1c|Son 3 aylık şeker ortalaması|Anemi ve yeni kan nakli yanıltır|/me kan örneğini HbA1c tüpüne alıp laboratuvara yollar.;;/do HbA1c yüzde kaç?
tsh|TSH ve tiroid testleri|Tiroid fazla veya az çalışıyor mu|Ağır hastalıkta geçici bozulur|/me tiroid paneli için kan alır.;;/do TSH, serbest T4 ve T3 nasıl?
ddimer|D-dimer|Pıhtı ihtimalini dışlamak|Yüksekliği tek başına pıhtıyı kanıtlamaz; travma, gebelik, kanserde yüksektir|/me D-dimer için mavi kapaklı tüpe kan alır.;;/do D-dimer yüksek mi?
bnp|BNP / NT-proBNP|Kalp yetmezliği|Böbrek yetmezliğinde yüksek çıkar|/me BNP için kan alıp laboratuvara yollar.;;/do BNP değeri kaç?
laktat|Laktat|Doku oksijensizliği, şok, sepsis|Turnike altındaki koldan alınmaz|/me arter veya ven kanından laktat çalıştırır.;;/do Laktat kaç?
crp|CRP ve prokalsitonin|İltihap, bakteriyel enfeksiyon|Erken saatte düşük çıkabilir, tekrar edilir|/me CRP ve prokalsitonin için kan alır.;;/do CRP ve prokalsitonin yüksek mi?
kultur|Kan kültürü|Kanda mikrop ve hangi antibiyotiğin işe yaradığı|Antibiyotikten önce, iki ayrı damardan alınır|/me deriyi antiseptikle silip iki ayrı yerden kültür şişelerine kan alır.;;/do Şişeler etiketlenip laboratuvara gitti mi?
lipaz|Amilaz / lipaz|Pankreatit|Lipaz amilazdan daha özgüldür|/me amilaz ve lipaz için kan alır.;;/do Lipaz normalin 3 katından fazla mı?
karaciger|Karaciğer testleri (ALT, AST, bilirubin, albümin)|Karaciğer hasarı, safra tıkanıklığı, hepatit|Kas yıkımında AST de yükselir|/me karaciğer paneli için kan alır.;;/do ALT, AST, bilirubin ve albümin nasıl?
bobrek|Kreatinin ve üre|Böbrek fonksiyonu, dehidratasyon|Kreatinin böbrek hasarını geç gösterir|/me kan alıp kreatinin ve üre çalıştırır.;;/do Kreatinin ve üre kaç?
elektrolit|Elektrolitler (sodyum, potasyum, kalsiyum, magnezyum)|Ritim, nöbet, kas güçsüzlüğü nedeni|Hemolizli örnekte potasyum yalancı yüksektir|/me elektrolit paneli için kan alıp hemolize dikkat eder.;;/do Sodyum, potasyum, kalsiyum ve magnezyum kaç?
ck|CK ve miyoglobin|Kas yıkımı (rabdomiyoliz)|İlk saatlerde düşük olabilir, tekrar edilir|/me CK ve miyoglobin için kan, idrar örneği alır.;;/do CK 5000 üstünde mi, idrar koyu mu?
yayma|Periferik yayma|Kan hücrelerinin şekli, lösemi, parazit|Kan sayımıyla birlikte yorumlanır|/me kandan lam hazırlayıp mikroskopta inceletir.;;/do Hücrelerde olgunlaşmamış veya bozuk şekil var mı?
anemi|Demir, ferritin, B12, folat|Kansızlığın nedeni|Kan nakli sonrası yanıltıcı olur, nakilden önce alınır|/me anemi paneli için nakilden önce kan alır.;;/do Ferritin, B12 ve folat düşük mü?
hcg|Beta-hCG (gebelik testi)|Gebelik, dış gebelik|Gebe olması mümkün her kadında ilaç ve röntgenden önce bakılır|/me idrar veya kandan gebelik testi bakar.;;/do Gebelik testi pozitif mi?
hiv|HIV testi, viral yük, CD4|HIV enfeksiyonu ve bağışıklık düzeyi|İlk haftalarda negatif olabilir, 4-6 haftada tekrarlanır|/me hastanın onayını alıp HIV testi için kan örneği alır.;;/do 4. kuşak test pozitif mi? CD4 ve viral yük kaç?
hepatit|Hepatit paneli (A, B, C)|Viral hepatit|Pozitifte karaciğer testi ve ultrason eklenir|/me hepatit paneli için kan alır.;;/do HBsAg, anti-HCV ve anti-HAV nasıl?
virus|Grip / COVID hızlı test ve PCR|Grip, COVID, RSV|Hızlı test negatif olsa da şüphe sürerse PCR yapılır|/me burun-yutak sürüntüsü alıp hızlı teste sürer.;;/do Grip veya COVID pozitif mi?
balgam|Balgam kültürü ve ARB|Zatürre mikrobu, tüberküloz|Sabah ilk balgam, üç gün üst üste alınır|/me hastaya derin öksürtüp balgamı steril kaba alır.;;/do Balgam renkli veya kanlı mı? ARB sonucu ne?
tb|Tüberkülin (PPD) / Quantiferon|Gizli veya aktif tüberküloz teması|Bağışıklığı baskılı hastada yalancı negatif olur|/me kola tüberkülin enjekte eder, 48-72 saat sonra bakılacağını söyler.;;/do Kızarıklık ve sertlik kaç milimetre?
dishki|Dışkı tahlili, kültürü, C. difficile toksini|İshalin bakteriyel, paraziter veya C. difficile nedeni|Antibiyotik sonrası ishalde toksin mutlaka istenir|/me dışkı örneğini steril kaba alıp laboratuvara yollar.;;/do Dışkıda kan, parazit veya toksin var mı?
eko|Ekokardiyografi|Kalp pompa gücü (EF), kapak, kalp zarı sıvısı|Görüntü kalitesi akciğer ve obezite ile düşer|/me göğse jel sürüp probu kalp üzerinde gezdirir.;;/do EF yüzde kaç? Kalp çevresinde sıvı var mı?
spiro|Spirometri|Astım, KOAH, akciğer kapasitesi|Ağır krizde yapılmaz|/me ağızlığı verip derin nefes sonrası hızlı üflemesini ister.;;/do FEV1 ve FEV1/FVC oranı kaç?
mamo|Mamografi / meme ultrasonu|Meme kitlesi, kanser taraması|Genç kadında ultrason önce tercih edilir|/me memeyi iki plaka arasına alıp grafi çeker.;;/do Kitle, kireçlenme veya şüpheli alan var mı?
tumor|Tümör belirteçleri (PSA, CA-125, CEA, AFP)|Kanser takibi ve şüphesi|Tek başına kanser tanısı koydurmaz|/me belirteçler için kan alır.;;/do Belirteç değerleri yüksek mi?
biyopsi|Biyopsi ve patoloji|Kanser ve doku hastalıklarının kesin tanısı|Kanama bozukluğunda önce düzeltilir|/me bölgeyi uyuşturup iğne veya kesiyle doku parçası alır.;;/do Örnek formole konup patolojiye gönderildi mi?
petbt|PET-BT|Kanserin yayılımı, tedavi yanıtı|Kan şekeri yüksekliği görüntüyü bozar|/me aç hastaya işaretli şeker verip bir saat dinlendirir, taramayı başlatır.;;/do Vücutta tutulum gösteren odak var mı?
`.trim().split('\n').map(l=>{const[id,ad,gosterir,dikkat,m]=l.split('|');return{id,ad,gosterir,dikkat,m:m.split(';;')}});
for(const t of T)S.T[t.id]=t;
const D=`
Enfeksiyon|Grip / gribal enfeksiyon|grip gribal influenza ates oksuruk kas agrisi|vital:ateş ve oksijen;virus:grip testi;rontgen:zatürre eşlik ediyor mu;crp:bakteriyel ek enfeksiyon;kangazi:oksijen düşükse|Nefes darlığı, SpO2 94 altı, morarma, 48 saatten uzun yüksek ateş
Enfeksiyon|Zatürre|zaturre pnomoni oksuruk balgam ates nefes|vital:ateş, solunum sayısı, SpO2;rontgen:gölge;hemogram:lökosit;crp:enfeksiyon şiddeti;balgam:mikrop;kultur:ağır hastada|Solunum 30 üstü, konfüzyon, düşük tansiyon
Enfeksiyon|Sepsis / septik şok|sepsis septik sok enfeksiyon ates tansiyon dusuk|vital:ateş, tansiyon, nabız;laktat:doku oksijeni;kultur:antibiyotikten önce;hemogram:lökosit ve trombosit;crp:iltihap;bobrek:organ hasarı|Laktat 2 üstü, tansiyon 90 altı, bilinç bozukluğu
Enfeksiyon|İdrar yolu enfeksiyonu / piyelonefrit|idrar yolu yanma ates yan agrisi piyelonefrit|idrar:nitrit ve lökosit;hemogram:lökosit;kultur:ateşliyse;usg:tıkanıklık|Yüksek ateş, titreme, yan ağrısı, düşük tansiyon
Enfeksiyon|Gastroenterit / ishal|ishal kusma gastroenterit zehirlenme|vital:dehidratasyon;elektrolit:potasyum ve sodyum;bobrek:böbrek etkilenmesi;dishki:kanlıysa veya uzunsa;seker:düşüklük|Kanlı ishal, ateş, 3 günden uzun süre, çok az idrar
Enfeksiyon|Menenjit / ensefalit|menenjit ensefalit ense sertligi bas agrisi ates|vital:ateş;fizik:ense sertliği;kultur:hemen;bt:LP öncesi;lp:kesin tanı;virus:viral neden|Döküntü, nöbet, bilinç bulanıklığı
Enfeksiyon|HIV / AIDS|hiv aids bagisiklik firsatci cd4|hiv:test, CD4, viral yük;hemogram:kan sayımı;hepatit:eşlik eden hepatit;rontgen:PJP zatürresi;tb:tüberküloz taraması|Kuru öksürük + oksijen düşüklüğü, baş ağrısı + ateş, kilo kaybı
Enfeksiyon|Tüberküloz şüphesi|tuberkuloz verem oksuruk kanli balgam gece terlemesi kilo kaybi|rontgen:üst lob kavite;balgam:ARB;tb:Quantiferon veya PPD;hiv:eşlik eden HIV|Kan tükürme, 3 haftadan uzun öksürük, gece terlemesi
Enfeksiyon|Hepatit / sarılık|hepatit sarilik karaciger sarilik koyu idrar|karaciger:ALT, AST, bilirubin;hepatit:tür belirleme;usg:safra yolu tıkanıklığı;koagulasyon:karaciğer sentezi|Bilinç bulanıklığı, kanama, sarılıkla birlikte ateş
Enfeksiyon|Cinsel yolla bulaşan enfeksiyon|cinsel zuhrevi bel soguklugu klamidya sifiliz akinti|idrar:akıntı ve lökosit;hiv:eşlik tarama;hepatit:eşlik tarama;hcg:gebelik|Karın ağrısı + ateş, testis şişliği
Kanser|Kanser şüphesi (kitle, kilo kaybı)|kanser tumor kitle kilo kaybi gece terlemesi|fizik:kitle ve lenf bezleri;hemogram:anemi, lökosit;yayma:hücre şekli;bt:kitlenin yeri ve yayılımı;biyopsi:kesin tanı;tumor:destekleyici;petbt:yayılım|Açıklanamayan kilo kaybı, kanama, kemik ağrısı, boyunda büyüyen bez
Kanser|Meme kitlesi|meme kitle memede sertlik kanser|fizik:kitle, koltuk altı bezleri;usg:kistik veya katı;mamo:görüntü;biyopsi:tanı|Sert sabit kitle, meme başı akıntısı, deri çekilmesi
Kanser|Kemoterapi sonrası ateş (nötropenik)|kemoterapi notropeni kanser ates|vital:ateş ve tansiyon;hemogram:nötrofil sayısı;kultur:antibiyotikten önce;laktat:sepsis;rontgen:zatürre|Ateş 38,3 üstü ve nötrofil 500 altı: acil, antibiyotik 1 saat içinde
Kanser|Kanserde ağrı / kemik metastazı|kanser kemik metastaz agri bel agrisi|fizik:nörolojik muayene;rontgen:kemik yıkımı;mr:omurilik basısı;elektrolit:kalsiyum yüksekliği|Bacaklarda güçsüzlük, idrar tutamama, kalsiyum yüksekliği
Kalp ve damar|Kalp yetmezliği|kalp yetmezligi ayak sisligi nefes darligi yatinca|vital:oksijen, tansiyon;rontgen:akciğer suyu;bnp:kalp yetmezliği;eko:pompa gücü;ekg:ritim;bobrek:ilaç ve böbrek;elektrolit:potasyum|Yatamayacak kadar nefes darlığı, köpüklü balgam, düşen tansiyon
Kalp ve damar|Atriyal fibrilasyon / çarpıntı|carpinti atriyal fibrilasyon duzensiz nabiz|ekg:ritim doğrulama;tsh:tiroid;elektrolit:potasyum ve magnezyum;eko:kapak ve EF;troponin:kalp hasarı|Göğüs ağrısı, bayılma, düşük tansiyon, felç belirtisi
Kalp ve damar|Aort diseksiyonu|aort diseksiyon yirtilma sirta vuran agri|vital:iki koldan tansiyon;ekg:kalp krizinden ayırma;anjiobt:kesin tanı;eko:kalp zarı sıvısı|Yırtılır gibi göğüs-sırt ağrısı, kollar arası tansiyon farkı
Kalp ve damar|Derin ven trombozu|bacak sisligi tek bacak agri pihti dvt|fizik:şişlik ve hassasiyet;ddimer:dışlamak için;doppler:pıhtı gösterimi;koagulasyon:tedavi öncesi|Aynı anda nefes darlığı veya göğüs ağrısı
Kalp ve damar|Hipertansif kriz|yuksek tansiyon hipertansif kriz bas agrisi|vital:iki koldan tansiyon;ekg:kalp etkisi;bobrek:böbrek hasarı;idrar:protein ve kan;gks:nörolojik;bt:inme şüphesinde|Bilinç değişikliği, göğüs ağrısı, görme bozukluğu
Metabolik|Diyabetik ketoasidoz|diyabet ketoasidoz seker yuksek keton derin solunum|seker:çok yüksek;idrar:keton;kangazi:pH ve bikarbonat;elektrolit:potasyum;bobrek:dehidratasyon;ekg:potasyum etkisi|Meyve kokulu nefes, derin solunum, bilinç bulanıklığı
Metabolik|Hiponatremi / hipernatremi|sodyum dusuk yuksek hiponatremi hipernatremi|elektrolit:sodyum;bobrek:hidrasyon;seker:şeker bozukluğu;gks:bilinç;idrar:idrar yoğunluğu|Nöbet, bilinç kaybı, çok hızlı sodyum değişimi
Metabolik|Hiperkalemi / hipokalemi|potasyum yuksek dusuk hiperkalemi hipokalemi|elektrolit:potasyum;ekg:sivri T, geniş QRS veya U dalgası;bobrek:böbrek;kangazi:asit;ck:kas yıkımı|EKG değişikliği, kas felci, yavaş ritim
Metabolik|Tiroid krizi / miksödem|tiroid kriz hipotiroidi hipertiroidi ates carpinti|tsh:tiroid paneli;ekg:ritim;vital:ateş ve nabız;seker:şeker;elektrolit:sodyum|Çok yüksek ateş ve nabız, bilinç bozukluğu, çok düşük ısı ve nabız
Metabolik|Rabdomiyoliz / kas yıkımı|rabdomiyoliz kas yikimi ezilme koyu idrar|ck:tanı;idrar:kan görünümlü, hücre yok;bobrek:böbrek hasarı;elektrolit:potasyum ve kalsiyum;ekg:potasyum etkisi|Potasyum yüksekliği, idrar az veya çok koyu
Metabolik|Anemi / kansızlık|anemi kansizlik halsizlik solukluk|hemogram:Hb ve MCV;yayma:hücre şekli;anemi:demir, B12, folat;dishki:gizli kanama|Hb 7 altı, göğüs ağrısı, bayılma, aktif kanama
Karın|Pankreatit|pankreatit lipaz karin agrisi sirta vuran|lipaz:tanı;hemogram:lökosit ve hematokrit;usg:safra taşı;bt:ağır olgu;elektrolit:kalsiyum|Şok, nefes darlığı, sürekli kusma
Karın|Safra kesesi / safra yolu|safra kesesi tas koledok sagi ust karin agrisi|usg:taş ve duvar kalınlığı;karaciger:tıkanma;lipaz:eşlik eden pankreatit;crp:iltihap|Ateş, titreme, sarılık (kolanjit)
Karın|Bağırsak tıkanması|baginsak tikanma kabizlik kusma karin sisligi|fizik:şişkinlik, bağırsak sesi;rontgen:hava-sıvı seviyesi;bt:tıkanma yeri;laktat:bağırsak iskemisi;elektrolit:potasyum|Sert karın, ateş, kanlı dışkı
Karın|Karaciğer yetmezliği / siroz|siroz karaciger yetmezligi asit sarilik|karaciger:ALT, AST, albümin;koagulasyon:INR;usg:siroz ve asit;seker:düşüklük;endoskopi:varis|Kan kusma, bilinç bulanıklığı, ateşli asit
Böbrek|Böbrek yetmezliği|bobrek yetmezligi kreatinin idrar az|bobrek:kreatinin ve üre;idrar:protein, kan, silendir;elektrolit:potasyum;usg:tıkanıklık;kangazi:asit|Potasyum 6 üstü, akciğer ödemi, hiç idrar çıkmaması
Madde ve toksik|Alkol yoksunluğu / deliryum|alkol yoksunlugu deliryum titreme halusinasyon|vital:nabız ve ateş;seker:düşüklük;elektrolit:magnezyum, potasyum;karaciger:karaciğer hasarı;ekg:ritim|Halüsinasyon, nöbet, ateş, ajitasyon
Madde ve toksik|Serotonin / nöroleptik malign sendrom|serotonin sendromu ates kas sertligi ilac|vital:ateş;fizik:klonus, kas sertliği;ck:kas yıkımı;toks:ilaç ve madde;bobrek:böbrek|Ateş 40 üstü, çok sert kaslar, bilinç bozukluğu
Madde ve toksik|Parasetamol / ilaç zehirlenmesi|parasetamol asetaminofen hap zehirlenme intihar|toks:düzey ve alım saati;karaciger:ALT ve INR;bobrek:böbrek;ekg:ritim ilaçlarında;seker:düşüklük|4. saat düzeyi, sarılık, bilinç bulanıklığı
Nöroloji|Migren / baş ağrısı ayrımı|migren bas agrisi aura kusma isik|gks:nörolojik muayene;vital:tansiyon ve ateş;bt:kırmızı bayrak varsa;lp:ani şiddetli ağrıda;goz:göz dibi|Ani ve çok şiddetli ağrı, ateş + ense sertliği, nörolojik kayıp
Nöroloji|Vertigo / baş dönmesi|vertigo bas donmesi denge kulak|gks:nörolojik muayene;fizik:göz titremesi ve denge;seker:düşüklük;bt:inme şüphesinde;mr:beyin sapı|Çift görme, konuşma bozukluğu, yürüyememe (inme)
`.trim().split('\n').map(l=>{const[g,ad,k,t,uyari]=l.split('|');return{g,ad,k,uyari,t:t.split(';').map(x=>x.split(':'))}});
S.D.push(...D);
// grup|ad|anahtar|normal|DÜŞÜKSE: nedenler → ek tetkik|YÜKSEKSE
const V=`
Kan|Hemoglobin (Hb)|hb hemoglobin anemi kansizlik|E 13-17, K 12-15 g/dL|Kanama, demir/B12/folat eksikliği, kronik hastalık, böbrek yetmezliği, hemoliz → ferritin, B12, retikülosit, yayma, dışkıda gizli kan, gerekirse endoskopi|Dehidratasyon, sigara, KOAH, polisitemi → oksijen, kan gazı, hidrasyon
Kan|Lökosit (beyaz küre)|lokosit beyaz kure notrofil|4-11 bin|Viral enfeksiyon, HIV, kemoterapi, ilaç, ağır sepsis → nötrofil sayısı, HIV, yayma, ilaç öyküsü|Bakteriyel enfeksiyon, stres, steroid, lösemi → CRP, kültür, yayma
Kan|Trombosit|trombosit pihtilasma kanama|150-400 bin|Kemoterapi, ITP, HELLP, DIC, karaciğer hastalığı, alkol, heparin → yayma, pıhtılaşma testi, karaciğer testi|Enfeksiyon, kanama sonrası, demir eksikliği, kanser → CRP, ferritin
Kan|Nötrofil|notrofil notropeni|1,5-7 bin|500 altında ağır enfeksiyon riski; kemoterapi, ilaç, viral → kültür, yayma, hemen antibiyotik|Bakteriyel enfeksiyon, steroid, stres
Kan|MCV (hücre boyu)|mcv mikrositer makrositer|80-100 fL|Demir eksikliği, talasemi → ferritin, demir bağlama|Alkol, B12/folat eksikliği, karaciğer, tiroid → B12, folat, TSH, karaciğer testi
Kan|INR / PT|inr pt kan sulandirici varfarin|0,9-1,2|Genelde klinik anlamı yok|Varfarin, karaciğer yetmezliği, K vitamini eksikliği, DIC → aPTT, fibrinojen, karaciğer testi, K vitamini veya PCC
Kan|aPTT|aptt heparin pihtilasma|25-35 sn|Genelde klinik anlamı yok|Heparin, hemofili, DIC, lupus antikoagülanı → fibrinojen, karıştırma testi, heparin dozu
Kan|Fibrinojen|fibrinojen dic kriyo|200-400 mg/dL|DIC, masif kanama, doğum sonrası kanama, karaciğer → INR, trombosit, kriyopresipitat|İltihap, gebelik
Elektrolit|Sodyum (Na)|sodyum hiponatremi hipernatremi|135-145 mEq/L|Aşırı su, kalp yetmezliği, siroz, diüretik, kusma-ishal, böbrek üstü yetmezliği → idrar sodyumu, ozmolalite, volüm durumu, TSH|Dehidratasyon, diyabet insipidus, aşırı tuz → su açığı, idrar yoğunluğu, şeker
Elektrolit|Potasyum (K)|potasyum hipokalemi hiperkalemi|3,5-5,0 mEq/L|Kusma, ishal, diüretik, insülin, alkalozis → magnezyum, EKG (U dalgası), kan gazı|Böbrek yetmezliği, ezilme, asidoz, hemoliz, ilaç (ACE, spironolakton) → EKG hemen, kan gazı, kreatinin, CK
Elektrolit|Kalsiyum (Ca)|kalsiyum hipokalsemi hiperkalsemi|8,5-10,5 mg/dL|Albümin düşüklüğü, masif transfüzyon, pankreatit, vitamin D eksikliği, böbrek → iyonize kalsiyum, magnezyum, PTH, EKG (uzamış QT)|Kanser (kemik), paratiroid, aşırı vitamin D → PTH, kreatinin, EKG, kanser taraması
Elektrolit|Magnezyum (Mg)|magnezyum hipomagnezemi|1,7-2,2 mg/dL|Alkol, ishal, diüretik, PPI → potasyum, kalsiyum, EKG (torsades)|Böbrek yetmezliği, aşırı magnezyum replasmanı → refleks, EKG, kreatinin
Metabolik|Kan şekeri (glukoz)|seker glukoz hipoglisemi hiperglisemi|70-140 mg/dL (aç 70-100)|İnsülin, alkol, sepsis, karaciğer yetmezliği, böbrek üstü yetmezliği → insülin/C-peptit, laktat, kortizol|Diyabet, stres, steroid, enfeksiyon → keton, kan gazı, HbA1c
Metabolik|HbA1c|hba1c diyabet|5,7 altı|Anemi, yeni kan nakli, hemoliz → ferritin, hemogram|6,5 üstü diyabet, 5,7-6,4 prediyabet → açlık şekeri, böbrek, göz, lipid
Metabolik|Kreatinin|kreatinin bobrek yetmezligi|0,6-1,2 mg/dL|Düşük kas kütlesi, gebelik|Dehidratasyon, böbrek yetmezliği, ezilme, ilaç → üre, idrar tahlili, ultrason, potasyum, kan gazı
Metabolik|Üre (BUN)|ure bun|7-20 mg/dL|Karaciğer yetmezliği, yetersiz protein|Dehidratasyon, üst GİS kanaması, böbrek yetmezliği → kreatinin, hemoglobin, endoskopi
Metabolik|Laktat|laktat sok sepsis|0,5-2 mmol/L|Klinik anlamı yok|2 üstü doku oksijensizliği: şok, sepsis, kanama, nöbet, metformin → kan gazı, kültür, kanamayı ara, 2 saatte tekrar
Metabolik|TSH|tsh tiroid hipotiroidi hipertiroidi|0,4-4,0 mIU/L|Tiroid fazla çalışıyor (hipertiroidi), ağır hastalık → serbest T4, T3|Tiroid az çalışıyor (hipotiroidi), Hashimoto → serbest T4, anti-TPO
Metabolik|Albümin|albumin siroz beslenme|3,5-5 g/dL|Siroz, nefrotik sendrom, yetersiz beslenme, ağır enfeksiyon → karaciğer testi, idrarda protein, USG|Dehidratasyon
Karaciğer|ALT / AST|alt ast karaciger enzim hepatit|ALT 7-55, AST 8-48 U/L|Klinik anlamı yok|Hepatit, alkol, ilaç (parasetamol), yağlı karaciğer, kas yıkımı (AST), kalp krizi → bilirubin, INR, hepatit paneli, CK, ultrason
Karaciğer|Bilirubin|bilirubin sarilik|toplam 0,3-1,2 mg/dL|Klinik anlamı yok|Hemoliz, hepatit, safra tıkanıklığı, Gilbert → direkt bilirubin, ALP, GGT, ultrason, hemogram
Karaciğer|Amilaz / lipaz|amilaz lipaz pankreatit|lipaz 0-160 U/L|Klinik anlamı yok|Pankreatit (3 kat üstü), böbrek yetmezliği, safra yolu taşı → ultrason, BT, kalsiyum, trigliserid
Kalp|Troponin|troponin kalp krizi miyokard|0,04 ng/mL altı (yüksek duyarlıklı için laboratuvar eşiği)|Klinik anlamı yok|Kalp krizi, miyokardit, akciğer embolisi, sepsis, böbrek yetmezliği, kokain → seri troponin, EKG, eko, anjiyo
Kalp|BNP / NT-proBNP|bnp kalp yetmezligi|BNP 100 altı|Kalp yetmezliği düşük ihtimal (obezitede de düşük)|Kalp yetmezliği, böbrek yetmezliği, akciğer embolisi, AF → eko, rontgen, EKG, kreatinin
Kalp|D-dimer|ddimer pihti emboli|500 ng/mL altı|Pıhtı olasılığı düşük (düşük risk grubunda dışlar)|Pıhtı, ama travma, gebelik, kanser, enfeksiyon, ameliyatta da yüksek → doppler, BT anjiyo
Kalp|CK / CK-MB|ck kas yikimi|CK 30-200 U/L|Klinik anlamı yok|Kas yıkımı, kalp krizi, nöbet, ezilme, statin → miyoglobin, idrar, kreatinin, potasyum
Enfeksiyon|CRP|crp iltihap enfeksiyon|5 mg/L altı|Klinik anlamı yok|Bakteriyel enfeksiyon, iltihap, doku hasarı, kanser → prokalsitonin, kültür, görüntüleme
Enfeksiyon|Prokalsitonin|prokalsitonin bakteriyel sepsis|0,1 ng/mL altı|Bakteriyel enfeksiyon düşük ihtimal|0,5-2 üstü bakteriyel enfeksiyon veya sepsis → kültür, laktat, kaynağı ara
Enfeksiyon|CD4 sayısı (HIV)|cd4 hiv aids|500-1500 hücre/mm3|200 altı AIDS, fırsatçı enfeksiyon riski; 50 altı çok yüksek risk → viral yük, PJP önleme, tüberküloz ve CMV taraması|Normal veya yüksek: bağışıklık iyi
Kan gazı|pH|ph asidoz alkaloz kan gazi|7,35-7,45|Asidoz: ketoasidoz, laktat, böbrek, zehirlenme, solunum yetmezliği → anyon açığı, laktat, keton, kan şekeri, toksikoloji|Alkaloz: kusma, hiperventilasyon, diüretik → klor, potasyum, anksiyete veya ağrı
Kan gazı|Bikarbonat (HCO3)|bikarbonat hco3 metabolik|22-26 mEq/L|Metabolik asidoz: ishal, ketoasidoz, laktat, böbrek → anyon açığı, keton, laktat|Metabolik alkaloz: kusma, diüretik, steroid → klor, potasyum
Kan gazı|pCO2|pco2 karbondioksit solunum|35-45 mmHg|Hiperventilasyon, panik, ağrı, emboli, asidoz telafisi → SpO2, EKG, D-dimer|Solunum yetersizliği, KOAH, opioid, astım ağır → BVM, solunum desteği, Nalokson düşün
Kan gazı|pO2 / SpO2|po2 spo2 oksijen hipoksi|pO2 80-100, SpO2 94-98|Zatürre, astım, KOAH, emboli, pnömotoraks, kalp yetmezliği, CO zehirlenmesi → röntgen, EKG, COHb, D-dimer|Aşırı oksijen desteği: ayarla
Yaşam bulgusu|Nabız|nabiz taşikardi bradikardi|60-100/dk|Bradikardi: kalp bloğu, ilaç, opioid, kafa içi basınç, hipotermi → EKG, potasyum, ilaç öyküsü, GKS|Taşikardi: şok, ateş, ağrı, kanama, emboli, madde, tiroid → EKG, hemoglobin, ısı, TSH, kan gazı
Yaşam bulgusu|Tansiyon|tansiyon hipotansiyon hipertansiyon|110-130 / 70-85 mmHg|Şok: kanama, sepsis, kalp, alerji, omurga → sıvı, kan, fast, laktat, EKG|Ağrı, kriz, madde, inme, diseksiyon → EKG, bt, idrar, iki kol tansiyonu
Yaşam bulgusu|Vücut ısısı|ates hipotermi isi|36,5-37,5 derece|Hipotermi (35 altı): soğuk, şok, sepsis, alkol → EKG, seker, TSH, ısıtma|Enfeksiyon, sıcak çarpması, madde, tiroid, ilaç → kültür, CK, TSH, toksikoloji
Yaşam bulgusu|Solunum sayısı|solunum sayisi takipne|12-20/dk|12 altı opioid, kafa travması, koma → Nalokson, kan gazı, BT|20 üstü ağrı, asidoz, emboli, zatürre, panik → kan gazı, röntgen, D-dimer, şeker
Yaşam bulgusu|Glasgow (GKS)|gks glasgow bilinc|15|8 altı hava yolu korunamaz → entübasyon; seker, toksikoloji, BT, kan gazı|Klinik anlamı yok
İdrar|İdrar miktarı|idrar miktari oliguri anuri|0,5-1 mL/kg/saat|Oligüri: dehidratasyon, şok, böbrek yetmezliği, tıkanıklık → sonda, mesane USG, kreatinin|Çok idrar: diyabet, diüretik, diyabet insipidus → şeker, sodyum
`.trim().split('\n').map(l=>{const[g,ad,k,n,d,y]=l.split('|');return{g,ad,k,n,d,y}});
S.V=V;
})();
