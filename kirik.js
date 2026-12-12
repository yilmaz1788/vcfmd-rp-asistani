// Çeşitli kırıklar: çoklu kırık birleşimleri (tek / çok parçalı) ve omurga kırıkları
(function(){
const S=window.SENARYOLAR,L=window.TEMBEL||((s,f)=>(s.m=f(),s));
const G="Çeşitli kırıklar";
const ON=`## Olay yeri ve birincil bakı | EMT / Paramedik
/do Olay yeri güvenli mi? Başka yaralı veya tehlike var mı?
/me nitril eldivenlerini takar, jump bag, monitör ve oksijen tüpünü alıp hastaya diz çöker, kendini tanıtır.
/do Bilinci açık mı? Soruları yanıtlıyor mu?
/me hava yolunu, solunumu ve karotis nabzını kontrol eder, cildin renk ve ısısına bakar.
/me aktif kanamayı doğrudan bası veya turnike ile durdurur.`;
const VIT=`## Vital bulgular ve damar yolu | Paramedik
/me pulse oksimetreyi takar, tansiyon manşonunu sarar, monitör elektrotlarını yapıştırır.
/do Nabız, tansiyon, SpO2, solunum ve şeker kaç? Alerji, ilaç ve son yemek saati nedir?
/me iki kola 18G damar yolu açıp Ringer Laktat başlatır.`;
const NAK=`## Nakil | Paramedik
/me hastayı vakum sedyeye alıp kemerleriyle sabitler, battaniyeyle örter ve ambulansa yükler.
/me yolda vital bulgu, nabız, his ve renk kontrolünü tekrarlar, hastaneye ön bilgi verir.`;
const AC=`## Acil servis | Doktor
/me ATLS'ye göre hava yolu, solunum, dolaşım ve bilinci değerlendirir, E-FAST yapar.
/me hemogram, kan grubu ve çapraz, pıhtılaşma, laktat, kreatinin ve kan gazı ister.
/me her kırık bölge için iki yönlü grafi ve üstteki-alttaki eklem grafisini çektirir; gerekirse BT ister.`;
// uzuv: [ad, saha atel, acil servis, tek parçalı tedavi, çok parçalı tedavi, kan kaybı]
const P={
bacak:["Bacak (tibia + fibula)","diz üstü uzun bacak ateli hazırlayıp yumuşak pedle destekler, bir kişi bacağı sabit tutarken uygular","kompartman, nabız ve his kontrolü; diz ve ayak bileği dahil grafi","kapalı redüksiyon ve uzun bacak alçı veya intramedüller çivi","intramedüller çivi veya plak-vida; eklem içine uzanım varsa BT","0,5-1 L"],
uyluk:["Uyluk (femur)","traksiyon atelini (Thomas/Sager) hazırlayıp bacağı çekerek ateli uygular","yağ embolisi, kompartman ve kan kaybı takibi; pelvis grafisi","intramedüller çivi (24 saat içinde)","intramedüller çivi veya plak; kararsızsa önce eksternal fiksatör","1-1,5 L"],
kalca:["Kalça (femur boynu)","hastayı yatırıp bacağı kısalmış ve dışa dönük bulur, destekleyerek pozisyonlar ve sedyeye alır","pelvis ve kalça grafisi, gerekirse BT/MR; sinir bloğu","vida ile tespit (genç) veya hemiartroplasti","total kalça protezi veya hemiartroplasti (yaşlı), plak-vida (genç)","1 L"],
omuz:["Omuz / üst kol başı (humerus başı)","kolu gövdeye yakın askıya alır, koltuk altına pet koyup Velpeau sargı yapar","omuz üç yönlü grafi veya BT; aksiller sinir muayenesi","kol askısı ve erken hareket","plak-vida, çivi veya hemiartroplasti","0,3-0,5 L"],
ustkol:["Üst kol (humerus şaftı)","koaptasyon (U) ateli ve askı uygulayıp gövdeye sarar","radial sinir (bilek ekstansiyonu) ve nabız kontrolü","fonksiyonel breys veya koaptasyon atel","plak-vida veya intramedüller çivi","0,3-0,5 L"],
onkol:["Ön kol (radius + ulna)","dirsek 90 derece bükülü uzun kol ateli ve askı uygular","kompartman, nabız ve his kontrolü; dirsek ve bilek grafisi","kapalı redüksiyon ve uzun kol alçı","plak-vida (ORIF)","0,2-0,3 L"],
bilek:["El bileği (distal radius)","volar/sugar-tong atel uygular, parmak uçlarını açık bırakıp askıya alır","karpal tünel (median sinir) kontrolü; bilek grafisi","redüksiyon ve atel/alçı","K teli veya volar kilitli plak","0,1-0,2 L"],
el:["El ve parmak","alüminyum parmak ateli veya komşu parmakla bantlama (buddy) uygular, elin fonksiyon pozisyonunu korur","parmak ucu kan akımı; el grafisi","komşu parmakla bantlama ve atel","K teli veya mini plak-vida","0,1 L"],
kopru:["Köprücük kemiği","kolu askıya alıp kolun gövdeye yaslanmasını sağlar, sekiz sargı yapmaz","köprücük grafisi; akciğer ve damar-sinir kontrolü","kol askısı, 4-6 hafta","plak-vida (kısalma, deri tehdidi, çok parçalıda)","0,1-0,3 L"],
kaburga:["Kaburga","atel koymaz, yarı oturtup oksijen verir, ağrı kontrolü sağlar","akciğer filmi, pnömotoraks ve hemotoraks, flail segment ara","ağrı kontrolü, solunum egzersizi, spirometri","cerrahi fiksasyon (plak) veya flail segmentte ventilasyon desteği","0,2-1 L"],
diz:["Diz kapağı (patella)","diz immobilizer veya uzun bacak ateli takıp bacağı ekstansiyonda tutar","patella grafisi (yan ve sunrise), ekstansör mekanizma muayenesi","diz immobilizer ve silindir alçı","gergi teli (tension band) veya plak","0,2 L"],
ayak:["Ayak bileği","kısa bacak arka atel veya U ateli uygular, topuğu pedler","nabız, tırnak yatağı ve eklem stabilitesi; ayak bileği grafisi","kısa bacak alçı veya bot","plak-vida (ORIF) veya eksternal fiksatör","0,3 L"],
};
const parca=(k,t)=>{const p=P[k];return `## ${p[0]}: saha değerlendirmesi ve sabitleme | Paramedik
/me kıyafeti keserek ${p[0].toLowerCase()} bölgesini açar, şişlik, morarma, şekil bozukluğu ve kısalığı sağlam tarafla karşılaştırır.
/me kırığın altındaki nabzı, kılcal dolumu, hissi ve hareketi kontrol eder.
/do Kemik dışarıda mı? Nabız, his ve hareket var mı?
/me ${p[1]}.
/me sargı sonrası nabız, renk ve hissi tekrar kontrol eder, yüzük ve saati çıkarır.`};
const teshis=(ks,t)=>`## Ortopedi değerlendirmesi | Ortopedist
${ks.map(k=>`/me ${P[k][0].toLowerCase()}: ${P[k][2]}.`).join('\n')}
/do Kaç kırık ve kaç parça var? Eklem yüzü etkilenmiş mi? Açık kırık veya sinir-damar hasarı var mı?
/me kompartman sendromu, yağ embolisi ve pelvis/omurga yaralanmasını dışlar.
## Tedavi planı | Ortopedist
${ks.map(k=>`/me ${P[k][0].toLowerCase()} için ${t?P[k][4]:P[k][3]} planlar.`).join('\n')}
/me hasta kararsızsa önce eksternal fiksatörle geçici tespit (hasar kontrol ortopedisi), durum düzelince kesin tespiti 5-10 gün içinde yapar.
/me tromboz önlemi için Enoksaparin, enfeksiyon için antibiyotik ve ağrı için çok yönlü analjezi yazar.
/me erken hareket ve fizik tedavi planını anlatır; atel veya alçı altındaki uyuşma, morarma ve artan ağrıda hemen başvurmasını söyler.`;
const kan=ks=>`## Kan kaybı | Doktor
/me birden fazla kırıkta tahmini kan kaybını toplar (${ks.map(k=>P[k][0].toLowerCase()+" "+P[k][5]).join(", ")}).
/do Tansiyon ve nabız şokla uyumlu mu? Laktat ve hemoglobin düşüyor mu?
/me gerekirse eritrosit ve taze donmuş plazma hazırlatıp Traneksamik Asit verir.`;
const coklu=(ad,k,ks,t)=>S.push(L({g:G,ad:`${ad}: ${t?"çok":"tek"} parçalı kırık`,k:"çoklu kırık birden fazla kırık "+k+(t?" çok parçalı":" tek parçalı")},()=>`
${ON}
## Öncelik sırası | Paramedik
/me en tehlikeli yaralanmayı (uyluk, pelvis, açık kırık) önce tespit eder, sonra diğer uzuvları ayrı ayrı atelleyip nabız ve hissi her birinde kontrol eder.
${ks.map(x=>parca(x,t)).join('\n')}
${VIT}
/me ağrı için Fentanil 1 mcg/kg'yi damar yolundan yavaş titre eder.
${NAK}
${AC}
${kan(ks)}
${teshis(ks,t)}`.trim()));
const C=[
["Çift bacak (iki tibia + fibula)","iki bacak",["bacak","bacak"]],
["Bacak + ön kol","bacak kol ön kol",["bacak","onkol"]],
["Uyluk + ön kol","uyluk femur kol ön kol",["uyluk","onkol"]],
["Kalça + el bileği (yaşlı düşme)","kalça el bileği düşme yaşlı",["kalca","bilek"]],
["Omuz + köprücük + kaburga (motosiklet)","omuz köprücük kaburga motosiklet",["omuz","kopru","kaburga"]],
["Çift ön kol","iki kol çift ön kol",["onkol","onkol"]],
["Diz kapağı + bacak + ayak bileği (torpido yaralanması)","diz kapağı bacak ayak bileği araç içi",["diz","bacak","ayak"]],
["Üst kol + köprücük + kaburga","üst kol köprücük kaburga",["ustkol","kopru","kaburga"]],
["Uyluk + bacak (yüzer diz)","uyluk bacak yüzer diz femur tibia",["uyluk","bacak"]],
["El + el bileği + ön kol","el bilek ön kol",["el","bilek","onkol"]],
["Dört uzuv kırığı (iki bacak + iki kol)","dört uzuv ağır travma iki bacak iki kol",["bacak","bacak","onkol","onkol"]],
];
for(const[ad,k,ks]of C)for(const t of[0,1])coklu(ad,k,ks,t);

// Omurga kırıkları
const SP=`## Omurga koruması | Paramedik
/me boynu iki elle nötr pozisyonda sabit tutup yardımcı çağırır, sert boyun tasması takar.
/me hastayı log roll ile birlikte vakum sedyeye alıp başı ve gövdeyi sabitler.
/do Ayaklarda ve ellerde hareket, his, karıncalanma, idrar-dışkı kaçırma veya ereksiyon (priapizm) var mı?
/me parmaklarına dokunup bacaklarını hareket ettirmesini isteyerek motor ve duyu muayenesi yapar.`;
const nor=`## Nörolojik muayene | Doktor
/me dermatom ve miyotomlarla his ve motor gücü ölçer, refleks, rektal tonus ve bulbokavernöz refleksi kontrol eder.
/do Hangi seviyenin altında his ve güç kaybı var? ASIA derecesi ne? (A tam, B-C-D kısmi, E normal)`;
const omur=(ad,k,bulgu,tani,ted,ek)=>S.push(L({g:G,ad,k:"omurga kırığı vertebra "+k},()=>`
${ON}
${SP}
## Ağrı ve hasta bilgisi | Paramedik
/do ${bulgu}
${VIT}
/me ağrı için Fentanil titre eder, hastayı kıpırdatmadan monitörle izler.
${NAK}
${AC}
## Teşhis | Ortopedist / Nöroşirürji
/me ${tani}.
${nor}
/me omurganın dizilimini, kırık tipini ve instabiliteyi (ön-orta-arka kolon) sınıflar.
## Tedavi | Ortopedist / Nöroşirürji
${ted}
${ek||""}
/me tromboz önlemi, mesane kateteri, basınç yarası önlemi ve erken rehabilitasyonu planlar.`.trim()));
omur("Servikal omurga kırığı: stabil (sinir hasarı yok)","boyun servikal c3 c4 c5 c6 c7 stabil tasma","Boyun ağrısı, hassasiyet var; kollarda ve bacaklarda his ve güç normal mi?","boyun grafisi (ön-arka, yan, ağız açık) ve BT ile kırık tipini belirler, MR ile bağ ve disk yaralanmasını arar","/me stabil kırıkta sert boyun tasması veya Philadelphia/Miami tasmayı 6-12 hafta takar.\n/me instabil olanı posterior fiksasyon (vida-çubuk) ile tespit eder.");
omur("Servikal kırık + omurilik hasarı (spinal / nörojenik şok)","boyun servikal omurilik hasarı spinal şok nörojenik şok kuadripleji c5 c6","Kollar ve bacaklar hareket etmiyor, göğüsten aşağısını hissetmiyor, nabız yavaş ve tansiyon düşük (nörojenik şok).","kemik ve omurilik için BT ve MR çeker; ASIA ve nörolojik seviyeyi belirler","/me nörojenik şokta sıvıyı sınırlı tutup Noradrenalin başlatır, tansiyon (MAP 85-90) hedefler; bradikardide Atropin verir.\n/me hava yolunda düşük seviyeli (C5 üstü) hasarda ventilasyon desteği için entübasyon planlar.\n/me kırığı ön servikal diskektomi ve füzyon veya arka füzyonla acil/erken (24-72 saat) tespit eder.\n/me yüksek doz steroidi rutin vermez; omurilik perfüzyonunu ve rehabilitasyonu planlar.","/me mesane kateteri, bağırsak programı, basınç yarası ve derin ven trombozu önlemini birlikte yürütür.");
omur("C1 (Jefferson) / C2 (odontoid, Hangman) kırığı","c1 c2 jefferson odontoid hangman atlas axis halo","Baş çevirmeye ağrı, boyun başı tutmakta zorlanma; yüksek enerjili düşme veya dalma.","BT ve gerekirse MR ile atlas, dens ve C2 pediküllerini ve transvers ligamanı değerlendirir","/me stabil Jefferson ve tip I-II odontoidde sert tasma veya halo-vest uygular.\n/me kararsız veya tip III odontoid kırığında posterior C1-C2 füzyon veya odontoid vidası yapar.\n/me Hangman kırığında (C2 pars) tasma veya halo, instabilitede ön-arka füzyon planlar.","");
omur("Torakal kompresyon kırığı (stabil, korse)","torakal sırt göğüs omurgası kompresyon korse t12","Sırtta keskin ağrı, hareketle artıyor, bacaklarda his ve güç normal.","torakal omurga grafisi ve BT ile ön kolon çökmesini ve açılanmayı ölçer","/me stabil kompresyon kırığında torakolomber korse (TLSO) takıp 6-12 hafta kontrol eder.\n/me ağrı için Parasetamol ve NSAİİ, Tizanidin gibi kas gevşetici yazar.","/me osteoporoz şüphesinde kemik yoğunluğu ölçer, D vitamini, Kalsiyum ve Alendronat başlatır.");
omur("Lomber burst (patlama) kırığı + nörolojik hasar","lomber bel burst patlama kırığı nörolojik hasar ayak düşüklüğü kauda","Bel ağrısı, bacakta güçsüzlük veya uyuşma, idrar tutamama veya eyer tarzı his kaybı (kauda ekina).","BT ile kemik parçasının kanala girişini, MR ile omurilik ve sinir köklerini değerlendirir","/me kanal daralması ve nörolojik bulguda acil posterior dekompresyon ve vida-çubuk tespiti yapar.\n/me kauda ekina bulgusunda (idrar-dışkı tutamama) ilk 24-48 saatte dekompresyonu yapar.\n/me stabil ve nörolojik bulgusuz burst'te korse veya perkütan tespit düşünür.","");
omur("Chance (emniyet kemeri) kırığı","chance emniyet kemeri araç torakolomber fleksiyon distraksiyon karın iç organ","Araç kazası, karnında kemer izi, bel ağrısı; kemer yarası karın içi yaralanmayı düşündürür.","BT ve MR ile horizontal kırığı ve bağ yırtığını belirler; karın BT'si ile bağırsak, mezenter ve pankreas yaralanmasını arar","/me karın içi organ yaralanmasını önce yönetir (laparotomi gerekirse), sonra omurgayı posterior vida-çubukla tespit eder.\n/me bağ yaralanması baskınsa korse yetmez, cerrahi fiksasyon yapar.","");
omur("Osteoporotik vertebra kırığı (yaşlı)","osteoporoz yaşlı kompresyon vertebroplasti kifoplasti bel ağrısı düşme","Yaşlı hasta, hafif düşme veya öksürükle ani bel ağrısı; bacak gücü normal.","grafi ve MR ile akut kırığı, DEXA ile osteoporozu, kalsiyum, D vitamini ve PTH ile nedeni araştırır","/me ağrıyı Parasetamol ve kısa süreli Kalsitonin burun spreyi ile kontrol eder, kısa korse önerir.\n/me ağrı sürerse vertebroplasti veya kifoplasti (kemik çimentosu) planlar.","/me kemik tedavisi için Alendronat, Zoledronik asit, Denosumab veya Teriparatid; Kalsiyum ve D vitamini yazar.");
omur("Transvers / spinöz proses kırığı (stabil, ağrı tedavisi)","transvers proses spinöz proses bel yan ağrı stabil","Bel yanında ağrı ve hassasiyet, bacak gücü ve hissi normal.","BT ile kırığı ve eşlik eden böbrek veya kaburga yaralanmasını arar","/me stabil kırıkta korse gerektirmez, ağrı kesici ve erken hareket önerir.\n/me idrarda kan ve karın yaralanması için böbrek ve karın muayenesini tamamlar.","");
omur("Sakrum / koksiks (kuyruk sokumu) kırığı","sakrum koksiks kuyruk sokumu düşme oturma ağrısı pelvis","Oturunca ağrı, kuyruk sokumunda hassasiyet; idrar-dışkı kaçırma ve bacak his kaybı var mı?","pelvis ve sakrum grafisi, BT ile pelvik halka yaralanmasını ve sinir köklerini değerlendirir","/me sakrum kırığında stabilitesine göre yatak istirahati ve ağrı tedavisi veya vida tespiti planlar.\n/me koksiks için halka yastık, ağrı kesici ve gevşetici ilaç verir.","");
S.forEach(s=>{if(/^Ön kol \(radius-ulna\)/.test(s.ad))s.k+=' onkol onkol'});
})();
