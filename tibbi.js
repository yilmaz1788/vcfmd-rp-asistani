// Tıbbi acil eki: tansiyon, şeker, kalp yetmezliği, koroner darlık ve ritim vakaları
(function(){
const S=window.SENARYOLAR,L=window.TEMBEL||((s,f)=>(s.m=f(),s));
const H=`## Olay yeri ve ilk değerlendirme | Paramedik
/do Olay yeri güvenli mi? Başka yaralı veya tehlike var mı?
/me nitril eldivenlerini takar, jump bag, monitör ve oksijen tüpünü alıp hastaya diz çöker.
/do Bilinci açık mı? Soruları yanıtlıyor mu?
/me hava yolunu, solunumu ve karotis nabzını kontrol eder.
/me pulse oksimetreyi parmağa takar, tansiyon manşonunu sarar, EKG elektrotlarını yapıştırır.
/me ateş ve parmak ucu kan şekerini ölçer.
/do Nabız, tansiyon, SpO2, solunum, ateş ve şeker kaç?
/do Alerjisi, kullandığı ilaç, bilinen hastalığı ve son yemek saati nedir?`;
const D=`## Damar yolu | Paramedik
/me kola turnike bağlar, veni bulup antiseptikle siler ve 18G intraketi 15-30 derece açıyla yerleştirir.
/me kan gelince kanülü ilerletir, turnikeyi çözüp serum setini bağlar ve sabitler.`;
const N=`## Nakil | Paramedik
/me hastayı sedyeye alıp ambulansa yükler, yolda vital bulguları ve EKG'yi tekrarlar.
/me hastaneye yaş, şikâyet, vital bulgu ve ilaç saatlerini anons edip acile devreder.`;
{const h=S.find(x=>x.ad==='Şeker düşmesi (hipoglisemi)');if(h)h.k+=' düştü düştü düşük şekeri düştü'}
const ekle=(ad,k,f)=>S.push(L({g:"Tıbbi acil",ad,k},()=>f().trim()));

ekle("Tansiyon düşmesi (hipotansiyon / şok)","tansiyon düştü düşüyor tansiyon düşmesi düşük tansiyon hipotansiyon şok bayılma sistolik 90 kanama sepsis kardiyojenik",()=>`
${H}
## Şok tipini ayır | Paramedik
/do Sistolik 90 altı, nabız 100 üstü, soğuk ve nemli cilt var mı? Bilinç bulanık mı?
/me bacakları 30 derece yukarı kaldırır (akciğerde ral yoksa), oksijeni 94 üstüne ayarlar.
/me kanama, travma ve kusma-ishal öyküsünü arar; karın, göğüs ve pelvisi kontrol eder.
/do Ateş, enfeksiyon, alerji, ilaç (tansiyon, diüretik) veya kalp hastalığı var mı?
/me 12 derivasyonlu EKG çeker, akciğerleri dinler, boyun venlerine bakar.
${D}
## Sıvı ve ilaç | Paramedik
/me kanama veya dehidratasyonda 500 ml Ringer Laktat bolusu verip tansiyonu 5 dakikada tekrarlar. (akciğer ödemi bulgusunda sıvı yok)
/me anafilaksi bulgusu varsa Adrenalin 0,5 mg kas içine verir.
/me sepsis düşünüyorsa kan kültürü alıp ilk saatte antibiyotik ve sıvıyı başlatır.
/me hedefi ortalama arter basıncı 65 üstü, sistolik 90 üstü olarak koyar.
${N}
## Hastanede | Doktor
/me kan gazı, laktat, hemogram, kreatinin, troponin ve kültür ister; FAST ile karın ve kalp çevresini tarar.
/me sıvıya yanıtsızsa Noradrenalin (serumdan, infüzyon pompası) başlatır, hedef MAP 65 üstü.
/me kanamada kan ürünü ve kaynak kontrolü, kardiyojenik şokta Dobutamin ve kardiyolog çağırır.
/me böbrek üstü yetmezliği düşünürse Hidrokortizon 100 mg (damar yolundan) verir.
/do Laktat düşüyor mu? İdrar saatte 0,5 ml/kg üstünde mi?`);

ekle("Tansiyon yüksekliği (hipertansif acil)","tansiyon yüksekliği yüksek tansiyon hipertansif kriz acil 180 120 baş ağrısı organ hasarı nikardipin labetalol",()=>`
${H}
## Organ hasarı var mı | Paramedik
/do Tansiyon 180/120 üstü mü? Baş ağrısı, görme bulanıklığı, göğüs ağrısı, nefes darlığı, felç belirtisi, konfüzyon var mı?
/me iki koldan tansiyon ölçer, ağrı ve ışık etkisini azaltmak için hastayı sakin bir ortamda yarı oturtur.
/me EKG çeker, nörolojik muayene (yüz, kol, konuşma) ve Glasgow'a bakar.
/do Organ hasarı bulgusu var mı? (yoksa asemptomatik yüksek tansiyon, varsa hipertansif acil)
## Organ hasarı yok | Doktor
/me hastayı dinlendirip oral ilaçlarını (Amlodipin, Kaptopril) verir; 24-48 saatte yavaş düşürmeyi planlar.
! Hızlı düşürmek beyinde ve böbrekte iskemiye yol açabilir; ilk saatte en fazla %25 azalt.
## Organ hasarı var | Doktor
${D}
/me kan sayımı, kreatinin, elektrolit, troponin, idrar tahlili ve gerekirse beyin BT ister.
/me hedefe göre ilaç seçer: ensefalopatide Nikardipin 5 mg/saat veya Labetalol 20 mg yavaş IV.
/me akciğer ödeminde Nitrogliserin ve Furosemid, kalp krizinde Nitrogliserin ve Beta bloker verir.
/me aort diseksiyonunda Esmolol/Labetalol ile sistolik 120 altı ve nabız 60 civarına çeker.
/me iskemik inmede trombolitik adayı değilse 220/120'ye kadar tolere eder; trombolizde 185/110 altına çeker.
/me gebede (eklampsi) Magnezyum sülfat ve Hidralazin veya Labetalol yazar; kokain/metamfetamin etkisinde Diazepam verir, beta bloker vermez.
/do Tansiyon saatte %25'ten fazla düşmeden hedefe yaklaşıyor mu?
${N}`);

ekle("Şeker yüksekliği (diyabetik ketoasidoz / HHS)","şekeri şeker yüksek yükseldi 300 400 500 600 yüksekliği hiperglisemi diyabetik ketoasidoz dka hhs keton insülin diyabet koma",()=>`
${H}
## Değerlendirme | Paramedik
/do Şeker 250-600 üstü mü? Derin hızlı solunum, meyve kokusu, kusma, karın ağrısı, susuzluk, çok idrar var mı?
/me dehidratasyonu dil nemi, cilt turgoru ve kapiller dolumla değerlendirir.
/me insülin pompasını veya son insülin dozunu ve enfeksiyon öyküsünü sorar.
${D}
/me oksijen verir, 1 litre %0,9 SF'i ilk saatte vermek üzere başlatır.
${N}
## Hastanede teşhis | Doktor
/me kan gazı, serum keton (beta-hidroksibütirat), potasyum, sodyum, bikarbonat, kreatinin, ozmolalite ve idrar ketonu ister.
/do DKA: pH 7,3 altı, bikarbonat 18 altı, keton pozitif. HHS: şeker 600 üstü, ozmolalite 320 üstü, keton yok veya az.
/me EKG ile potasyum etkisini, enfeksiyon için kültür ve akciğer filmini kontrol eder.
## Tedavi | Doktor
/me ilk 1-2 saatte 1-1,5 litre SF'i hızlı verir, sonra 250-500 ml/saat devam eder.
/do Potasyum kaç? (3,3 altıysa insülin başlama, önce potasyum ver)
/me potasyum 3,3-5,3 ise her litre sıvıya 20-30 mEq KCl ekler, insülini Regüler İnsülin 0,1 ünite/kg/saat infüzyonla başlatır.
/me şeker 200-250'ye inince %5 Dekstroz'u sıvıya ekleyip insülini düşürerek keton kapanana kadar sürdürür.
/me saatlik şeker ve her 2 saatte potasyum, kan gazı ve elektrolit izler.
/me bikarbonatı yalnız pH 6,9 altında düşünür; HHS'de insülini daha düşük dozda başlatır, sıvıyı daha uzun sürdürür.
/me tetikleyiciyi (enfeksiyon, ilaç bırakma, kalp krizi) bulup tedavi eder.
/do Keton kapandı mı? Hasta yemek yiyebiliyor mu? (kapandıysa subkütan insüline geç)`);

ekle("Kalp yetmezliği / akciğer ödemi","kalp yetmezliği akciğer ödemi nefes darlığı ayak şişliği ef furosemid bnp köpüklü balgam yatamama",()=>`
${H}
## Değerlendirme | Paramedik
/do Nefes darlığı yatınca artıyor mu? Ayakta şişlik, kilo artışı, köpüklü pembe balgam var mı?
/me hastayı oturur pozisyonda, bacakları aşağı sarkıtarak tutar.
/me akciğerleri dinler, boyun venlerine ve bacak ödemine bakar.
/do Akciğerde yaygın ral var mı? SpO2 kaç? Tansiyon yüksek mi düşük mü?
/me oksijeni 15 litre NRB maskeyle verir; yetmezse CPAP başlatır.
${D}
## İlaç | Paramedik
/me sistolik 100 üstündeyse dil altı Nitrogliserin 0,4 mg verir, 5 dakikada bir tekrarlar.
/me Furosemid 40 mg'ı damar yolundan yavaş verir.
/me tansiyon düşükse (kardiyojenik şok) Nitrogliserin vermeyip Dobutamin veya Noradrenalin için hastaneye hazırlar.
! Akciğer ödeminde sıvı bolusu verilmez.
${N}
## Hastanede | Doktor / Kardiyolog
/me EKG, troponin, BNP, kreatinin, elektrolit, kan gazı ve akciğer filmi ister; eko ile EF ve kapakları değerlendirir.
/do EF kaç? Nedeni iskemik kalp hastalığı, kapak, ritim, hipertansiyon veya ilaç bırakma mı?
/me gerekirse BiPAP, tekrar Furosemide, sıvı kısıtlaması ve idrar sondası planlar.
/me taburcu planına kalıcı tedaviyi ekler: ACE inhibitörü/ARB, beta bloker, spironolakton ve SGLT2 inhibitörü, günlük tartı ve tuz kısıtlaması.`);

ekle("Koroner damar tıkanıklığı (%90 darlık, kararsız angina / NSTEMI)","koroner tıkanıklık yüzde 90 darlık angina kararsız angina nstemi anjiyo stent bypass troponin kalp damar tıkanıklığı",()=>`
${H}
## Şikâyet | Paramedik
/do Göğüs ağrısı eforla veya istirahatte başlıyor mu? Süre ve şiddet nasıl? Son günlerde sıklaşıyor mu?
/me hastayı rahat pozisyonda dinlendirir, 300 mg Aspirini çiğnetir (alerji yoksa).
/me 12 derivasyonlu EKG'yi 10 dakika içinde çeker.
/do ST yükselmesi (STEMI) mi, yoksa ST çökmesi / T negatifliği mi var?
${D}
/me SpO2 94 altındaysa oksijen verir; sistolik 100 üstündeyse dil altı Nitrogliserin 0,4 mg verir.
${N}
## Hastanede teşhis | Kardiyolog
/me seri troponin (0, 3, 6 saat), hemogram, kreatinin, lipid, şeker ve pıhtılaşma ister; eko çeker.
/do Troponin yükseliyor mu? (yükseliyorsa NSTEMI, normalse kararsız angina)
/me kararsız veya yüksek riskli hastada koroner anjiyo planlar; BT anjiyo stabil olgularda ön tanıdır.
/do Anjiyoda hangi damar, kaç yüzde darlık? (%70 üstü anlamlı, %90 kritik; sol ana koroner veya 3 damar hastalığı)
## Tıbbi tedavi | Kardiyolog
/me Aspirin'e ikinci antiplatelet olarak Tikagrelor 180 mg veya Klopidogrel 300-600 mg yükler.
/me antikoagülan olarak Heparin (60 ünite/kg, en çok 4000, sonra infüzyon) veya Enoksaparin 1 mg/kg başlatır.
/me Beta bloker, Atorvastatin 80 mg ve gerekirse Nitrogliserin infüzyonu ekler; ağrıyı Morfin/Fentanil ile titre eder.
## Revaskülarizasyon | Kardiyolog
/me ağrı sürüyor, hemodinami bozuk veya ritim bozukluğu varsa hemen (2 saat içinde), diğerlerinde 24 saat içinde anjiyo yapar.
/me tek veya iki damarda perkütan girişimle stent (balon + stent) yerleştirir.
/me sol ana koroner veya yaygın 3 damar hastalığında koroner bypass (CABG) için kalp cerrahına yönlendirir.
/me işlem sonrası çift antiplatelet (Aspirin + Tikagrelor/Klopidogrel) 12 ay, statin ve beta bloker ile taburcu eder.
! Ağrı + ST yükselmesi (STEMI) ise hemen kateter laboratuvarı: hedef kapı-balon süresi 90 dakika; olmazsa trombolitik (Tenekteplaz).`);

ekle("Çarpıntı: atriyal fibrilasyon / SVT / VT","çarpıntı atriyal fibrilasyon af svt ventriküler taşikardi kardiyoversiyon adenozin amiodaron hızlı nabız düzensiz",()=>`
${H}
## Ritim tanısı | Paramedik
/do Nabız 100-150 üstü mü? Ritim düzenli mi düzensiz mi? Göğüs ağrısı, bayılma, nefes darlığı, tansiyon düşüklüğü var mı?
/me 12 derivasyonlu EKG çeker, QRS genişliğine (0,12 sn) bakar.
/do Dar QRS düzensiz: AF · Dar QRS düzenli 150-220: SVT · Geniş QRS: VT (veya aberan SVT)
${D}
## Kararsız (tansiyon düşük, bilinç bozuk, göğüs ağrısı, akciğer ödemi) | Paramedik / Doktor
/me hastayı sedatize eder (Midazolam veya Etomidat) ve senkronize moda alır.
/me SVT/AF'de 50-100 J, VT'de 100 J ile senkronize kardiyoversiyonu uygular; gerekirse enerjiyi artırır.
## Kararlı dar kompleks düzenli (SVT) | Doktor
/me vagal manevra (Valsalva, karotis masajı kontrendike değilse) dener.
/me yetmezse Adenozin 6 mg hızlı IV bolus + 20 ml SF flush verir, 2 dk sonra 12 mg tekrarlar.
/me gerekirse Diltiazem veya Beta bloker ekler. (astımda adenozin verme)
## Atriyal fibrilasyon | Doktor
/me hız kontrolü için Metoprolol 5 mg IV veya Diltiazem 15-20 mg IV yavaş verir; EF düşükse Amiodaron.
/me pıhtı riski için CHA2DS2-VASc skoru hesaplar; 48 saatten uzun veya bilinmiyorsa kardiyoversiyondan önce eko veya antikoagülasyon ister.
/me başlangıç 48 saat içindeyse ilaçla (Amiodaron) veya elektriksel kardiyoversiyon düşünür.
/me uzun vadede Apiksaban/Rivaroksaban veya Warfarin ile antikoagülasyon yazar; TSH, elektrolit ve eko ister.
## Kararlı geniş kompleks (VT) | Doktor
/me Amiodaron 150 mg'ı 10 dakikada (serumdan) verir; yanıt yoksa senkronize kardiyoversiyon yapar.
/me potasyum ve magnezyumu düzeltir, kalp hastalığını araştırır.
${N}`);

ekle("Yavaş nabız: bradikardi / AV blok","yavaş nabız bradikardi av blok kalp bloğu atropin pacing pil sinüs",()=>`
${H}
## Değerlendirme | Paramedik
/do Nabız 50-60 altı mı? Baş dönmesi, bayılma, göğüs ağrısı, tansiyon düşüklüğü, nefes darlığı var mı?
/me 12 derivasyonlu EKG çeker.
/do Sinüs bradikardisi mi, 1. derece, 2. derece (Mobitz I/II) yoksa tam (3. derece) blok mu?
/do Beta bloker, Digoksin veya kalsiyum kanal blokeri kullanıyor mu?
${D}
## Kararsız (tansiyon düşük, bilinç bozuk) | Paramedik / Doktor
/me Atropin 1 mg'ı hızlı IV verir, 3-5 dakikada bir tekrarlar (en çok 3 mg).
/me Atropin işe yaramazsa transkütan pacing (TCP) pedlerini yapıştırıp 70/dk, çıkış akımını yakalamaya kadar artırır.
/me sedatize eder; Dopamin 5-20 mcg/kg/dk veya Adrenalin 2-10 mcg/dk infüzyonunu (serumdan) hazırlar.
/do Pacing yakalıyor mu? Palpe nabız var mı?
## Kararlı | Doktor
/me kararlı ve belirtisizse izler, ilaçlarını gözden geçirir, elektrolit, troponin ve TSH ister.
/me Mobitz II veya tam blokta kalıcı pil (pacemaker) için kardiyoloğa yönlendirir.
${N}`);

ekle("Bayılma (senkop)","bayıldı bayıldı bayılma yere yığıldı senkop kalp ritim bozukluğu ortostatik vazovagal efor bayılma bilinç kaybı",()=>`
${H}
## Değerlendirme | Paramedik
/do Bayılma ne zaman oldu? Öncesinde baş dönmesi, çarpıntı, göğüs ağrısı, efor, ayağa kalkma veya ağrı var mıydı?
/do Kaç saniye sürdü? Nöbet, dil ısırma, idrar kaçırma var mı? Düşerken başını çarptı mı?
/me yatan pozisyonda tansiyon ve nabzı ölçer, 1-3 dakika sonra ayakta tekrarlar.
/me 12 derivasyonlu EKG çeker, şekeri ve SpO2'yi kontrol eder.
/do Ayakta sistolik 20 mmHg düşüyor mu? (ortostatik hipotansiyon)
## Yüksek riskli bulgular | Doktor
/do Efor sırasında, çarpıntıyla, ailede ani ölüm, bilinen kalp hastalığı, uzun QT veya EKG'de blok var mı?
/me EKG, troponin, hemogram, elektrolit, şeker, gebelik testi ve gerekirse D-dimer ister.
/me kalp kaynaklı şüphede eko, Holter/telemetri ve kardiyoloji yatışı planlar.
## Tedavi | Doktor
/me vazovagal veya ortostatik ise sıvı, yavaş pozisyon değişikliği, tuz ve ilaç ayarını önerir.
/me aritmide ilgili tedaviyi (pil, ablasyon, ilaç) kardiyolojiyle planlar.
${D}
${N}`);

ekle("Kalp çevresinde sıvı (tamponad) / perikardit","kalp tamponadı perikardit perikardiyal efüzyon göğüs ağrısı beck üçlüsü perikardiyosentez pulsus",()=>`
${H}
## Değerlendirme | Doktor
/do Göğüs ağrısı öne eğilince azalıyor, yatınca artıyor mu? Ateş, enfeksiyon, travma veya kanser öyküsü var mı?
/me boyun venlerine, kalp seslerini ve nabzın nefesle düşmesine (pulsus paradoksus) bakar.
/do Beck üçlüsü: düşük tansiyon + boyun ven dolgunluğu + kısık kalp sesi var mı?
/me EKG'de yaygın ST yükselmesi ve PR çökmesine bakar; E-FAST/eko ile kalp çevresindeki sıvıyı arar.
## Perikardit | Doktor
/me İbuprofen 600-800 mg 3 kez ve Kolşisin yazar, ağır egzersizi kısıtlar.
## Tamponad | Doktor
${D}
/me sıvı bolusu ile tansiyonu geçici destekler (500 ml SF), Noradrenalin ve acil perikardiyosentez hazırlar.
/me eko eşliğinde subksifoid iğne ile sıvıyı çekip dren bırakır.
/do Tansiyon düzeldi mi? Çekilen sıvı kanlı mı?
/me travmada veya kanamada kalp cerrahına acil perikardiyal pencere/torakotomi için haber verir.`);

ekle("Aort diseksiyonu (yırtılır gibi göğüs-sırt ağrısı)","aort diseksiyonu yırtılır gibi göğüs sırt ağrısı esmolol labetalol bt anjiyo iki kol tansiyon farkı",()=>`
${H}
## Şüphe | Paramedik
/do Ani, yırtılır gibi göğüs veya sırt ağrısı başladı mı? Bayılma, kollarda güçsüzlük, tansiyon farkı var mı?
/me iki koldan ayrı tansiyon ve nabız ölçer, nörolojik muayene yapar.
/me monitöre bağlayıp hastayı kıpırdatmadan sakin tutar, ağrıyı kontrol eder.
${D}
## Hastanede teşhis | Doktor
/me EKG (kalp krizi taklit edebilir), troponin, D-dimer, hemogram, çapraz kan ve laktat ister.
/me acil BT anjiyo ile aort yırtığını ve tipini (A: çıkan aort, B: inen aort) belirler.
/do Tip A mı tip B mi? Perikardiyal sıvı veya organ iskemisi var mı?
## Tedavi | Doktor
/me Esmolol veya Labetalol ile nabzı 60 civarına ve sistolik tansiyonu 100-120'ye indirir.
/me tansiyon düşmeden sonra gerekirse Nikardipin ekler; beta bloker olmadan vazodilatör vermez.
/me ağrıyı Fentanil ile keser; antikoagülan ve antiplatelet vermez.
/me tip A'da acil kalp cerrahisi, tip B'de çoğunlukla ilaç ve endovasküler stent (TEVAR) planlar.
${N}`);

ekle("Akciğer embolisi (ani nefes darlığı + göğüs ağrısı)","akciğer embolisi pulmoner emboli pıhtı nefes darlığı d-dimer bt anjiyo heparin trombolitik dvt",()=>`
${H}
## Şüphe | Paramedik
/do Ani nefes darlığı, nefes alınca artan göğüs ağrısı, kanlı öksürük, tek bacakta şişlik veya uzun uçuş / hareketsizlik / kanser öyküsü var mı?
/me oksijeni 15 litreye açar, hastayı yarı oturtur, monitörde nabzı ve SpO2'yi izler.
${D}
## Hastanede teşhis | Doktor
/me Wells skoruna göre D-dimer ister; yüksek şüphede doğrudan BT pulmoner anjiyoya gönderir.
/me EKG (S1Q3T3, sağ kalp yüklenmesi), troponin, BNP, kan gazı ve bacak Doppler'i ister.
/do BT'de pıhtı var mı? Sağ kalp zorlanması (eko) var mı? Tansiyon düşük mü?
## Tedavi | Doktor
/me kararlı hastada Heparin (80 ünite/kg bolus, sonra infüzyon) veya Enoksaparin 1 mg/kg başlatır, sonra Apiksaban/Rivaroksaban'a geçer.
/me tansiyon düşük (masif emboli) ise Alteplaz 100 mg'ı 2 saatte infüzyonla verir (kanama yoksa).
/me trombolitik uygun değilse kateterle pıhtı çıkarma veya cerrahi embolektomi planlar.
/me tansiyon düşükse sıvıyı küçük tutup Noradrenalin başlatır.
${N}`);
})();
