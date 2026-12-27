// Bölgeye göre dikiş rehberi: vaka açılınca ilgili katmanlar, ip ve teknik otomatik listelenir (kitapçık: Ameliyat sırasında kullanacağınız dikişler)
(function(){
const D={
KARIN:["Karın (laparotomi)",[
["Periton ve fasya (yük taşıyan katman)","1-0 loop PDS veya 0 numara Prolene","kilitli sürekli dikiş; fasya kenarından 1 cm uzakta, 5-8 mm aralıklı, dikiş/yara uzunluğu en az 4:1; her ilmekte iğne önceki ilmekten geçer"],
["Ince bağırsak ve mide","3-0 veya 4-0 Vicryl (çift kat gerekirse ipek)","iç kat sürekli, üstüne seröz Lembert/Connell dikişi; zımba ile anastomoz yapılırsa stapler hattı üstten tek tek pekiştirilir"],
["Karaciğer, dalak, böbrek","0 veya 1 numara Vicryl/PDS (Chromic Catgut), küt uçlu iğne","derin matres dikiş; ip dokuyu kesmesin diye teflon yastıkçık veya omentum yaması; Surgicel ile desteklenir"],
["Cilt altı yağ","2-0 Vicryl","sekiz (8) dikişi veya sürekli; ölü boşluk bırakmaz"],
["Cilt","cilt zımbası veya 3-0/4-0 Monocryl","zaman darsa zımba; zaman varsa subkütiküler dikiş + Dermabond veya Steri-Strip; kirli yarada cilt açık bırakılır"],
["Dren","2-0 veya 3-0 ipek","cilde basit sabitleme dikişi, uzun uçlar dren hortumuna kravat tekniği ile bağlanır"]]],
GOGUS:["Göğüs (torakotomi / sternotomi)",[
["Akciğer yırtığı (stapler yoksa)","3-0 veya 4-0 Prolene, pledget (teflon keçe) destekli","sürekli matres dikiş; düğüm keçenin üstüne oturur"],
["Akciğer hasarlı uç","Endo GIA / lineer GIA stapler","üç sıra titanyum zımba ile keser ve kapatır (wedge); sonra su altı sızıntı testi"],
["Küçük kurşun deliği","3-0 veya 4-0 Vicryl","delik içeriden dışarıya doğru dikilir"],
["Trakea","3-0 PDS","aralıklı dikiş, her dikiş tek tek atılıp bağlanır"],
["Kalp (kurşun/bıçak deliği)","2-0 veya 3-0 Prolene, pledget","dairesel ve matres dikiş; klemp veya pens yerine Foley balonu / parmakla geçici kontrol"],
["Sternum","kalın çelik tel","approximator ile yaklaştırılır, tel sarılıp penseyle sıkılır"],
["Kas ve fasya","Vicryl 1-0 ve 2-0","kat kat sürekli"],
["Göğüs tüpü sabitleme","1-0 veya 0 ipek (Silk)","U (horizontal matres) dikişi düğümsüz bırakılır (purse-string) + Roma sandaleti sarma; hava sızdırmazlığı şart"],
["Cilt","cilt zımbası veya subkütiküler Monocryl","tüpün çevresi hava almayacak şekilde kapatılır"]]],
KALP:["Kalp ve büyük damar",[
["Kalp duvarı deliği","2-0 veya 3-0 Prolene, pledget","dairesel ve matres; atan kalbe metal klemp takılmaz"],
["Aort","3-0 veya 4-0 Prolene","sürekli, paraşüt tekniği"],
["Sternum","çelik tel","8 şeklinde veya tek tek sarılır"]]],
UZUV_DAMAR:["Kol / bacak / kasık damarı",[
["Kasık atardamarı (femoral)","5-0 veya 6-0 Prolene","sürekli dikiş, paraşüt tekniği; asla eriyen ip kullanılmaz"],
["Kol ve bacak atardamarı","6-0 Prolene","sürekli dikiş; dikmeden önce Fogarty ile pıhtı temizlenir, heparinli serumla yıkanır"],
["El ve parmak damarı","7-0 veya 8-0 Prolene","mikroskop altında"],
["5 cm'den uzun damar kaybı","PTFE greft + 5-0/6-0 Prolene","uç uca köprü greft"],
["Parmak kopması (mikrocerrahi)","9-0 veya 10-0 Prolene (damar), 9-0 naylon (sinir)","mikroskop altında tek tek"]]],
UZUV:["Kol / bacak / yumuşak doku",[
["Kas ve fasya","2-0 Vicryl","sekiz (8) dikişi; ölü boşluk bırakılmaz"],
["Tendon","3-0 veya 4-0 Ethibond/Prolene (core) + 5-0/6-0 epitendinöz","modifiye Kessler; ardından sürekli epitendinöz"],
["Sinir (epinöral)","8-0 veya 9-0 naylon","mikroskopla"],
["Cilt altı","3-0 Vicryl","gömülü basit"],
["Cilt","3-0 veya 4-0 naylon / zımba","aralıklı basit veya dikey matres; zımba hızlı kapatma için"],
["Dren","2-0/3-0 ipek","cilde sabitleme + kravat"]]],
BOYUN:["Boyun",[
["Şah damarı (karotis)","4-0 Prolene","sürekli"],
["Trakea","3-0 PDS","aralıklı"],
["Platisma","3-0 Vicryl","gömülü"],
["Cilt","5-0 veya 6-0 Prolene/Monocryl","subkütiküler; kozmetik bölge"]]],
YUZ:["Yüz, çene ve kafa derisi",[
["Kas ve cilt altı","5-0 Vicryl (veya Vicryl Rapid)","gömülü aralıklı"],
["Cilt","6-0 Prolene veya naylon","aralıklı basit; 5-7. günde alınır"],
["Dudak sınırı","6-0 naylon, mukoza 5-0 Vicryl Rapid","ilk dikiş vermilyon sınırına"],
["Kafa derisi","galea 2-0 Vicryl, cilt zımba veya 3-0 naylon","galea mutlaka kapatılır"],
["Kemik tespiti","titanyum mini plak ve vida","kırık uçları plakla sabitlenir"]]],
KAFA:["Kafa (kraniyotomi)",[
["Dura","4-0 veya 5-0 ipek/Nurolon","sızdırmaz, sürekli veya aralıklı; gerekirse greft"],
["Kemik flebi","titanyum plak ve vida (veya kemik mumu ile sızıntı kapatma)","plak vidalar"],
["Galea ve cilt","2-0 Vicryl, cilt zımba","katman katman"]]],
OMURGA:["Omurga",[
["Fasya","0 veya 1 Vicryl","sürekli, su geçirmez"],
["Cilt altı","2-0 Vicryl","gömülü"],
["Cilt","zımba veya 3-0 Monocryl","subkütiküler"],
["Dren","2-0 ipek","kravat"]]],
SEZARYEN:["Sezaryen",[
["Rahim","1 numara Vicryl","iki kat; ilk kat sürekli kilitli, ikinci kat örtücü"],
["Fasya","1 numara Vicryl veya PDS","sürekli"],
["Cilt altı","2-0 Vicryl","yağ 2 cm'den kalınsa"],
["Cilt","4-0 Monocryl (subkütiküler) veya zımba",""]]],
KESIK:["Basit kesik ve yara",[
["Yüz","6-0 naylon","aralıklı basit, 5. günde alınır"],
["Kol, bacak, gövde","3-0 veya 4-0 naylon","basit aralıklı; gergin yerde dikey matres"],
["El","4-0 veya 5-0 naylon","basit aralıklı"],
["Kafa derisi","zımba veya 3-0 naylon",""],
["Derin yara","3-0 Vicryl gömülü + cilt dikişi","önce derin kat"]]]
};
const SEC=(ad,m)=>{
  const n=(ad+" "+m.slice(0,2000)).toLocaleLowerCase('tr').replace(/[çğıöşü]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u'}[c])),a=ad.toLocaleLowerCase('tr').replace(/[çğıöşü]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u'}[c])),r=[];
  const ek=x=>{if(!r.includes(x))r.push(x)};
  if(/sezaryen/.test(a))return["SEZARYEN"];
  if(/dikis rehber|ameliyat hazirligi|uyandirma|madde|ritim|carpinti|kalp krizi|anafilaksi|nobet|inme|astim|ilac/.test(a))return[];
  if(/kesik|dikis atma/.test(a))return["KESIK"];
  const sj=/kursun|bicak|demir|sarapnel|bomba|ameliyat|torakotomi|laparotomi|kraniyotomi|kirik|kopan|kesilen|fiskir|atardamar|ic kanama/.test(a);
  if(!sj)return[];
  if(/kalp yaralan|tamponad/.test(a))ek("KALP");
  if(/gogus|torakotomi/.test(a)&&!/kafatasi/.test(a))ek("GOGUS");
  if(/karin|laparotomi|pelvis/.test(a))ek("KARIN");
  if(/kopan|kesilen|fiskir|atardamar|damar|kasik|ic kanama/.test(a)&&/kol|bacak|el\b|omuz|kasik|uyluk|parmak|ayak|uzuv|kalca|diz/.test(a))ek("UZUV_DAMAR");
  if(/kol|bacak|\bel\b|elden|omuz|uyluk|kirik|diz|ayak|kalca|parmak|uzuv/.test(a)&&!/kafatasi|kaburga|omurga/.test(a))ek("UZUV");
  if(/boyun/.test(a))ek("BOYUN");
  if(/\byuz\b|\bcene\b|le fort|zigoma|mandibula/.test(a))ek("YUZ");
  if(/kafa|kraniyotomi/.test(a)&&!/kafatasi kirigi \+/.test(a))ek("KAFA");
  if(/sirt|omurga|lomber|servikal/.test(a))ek("OMURGA");
  return r.slice(0,5);
};
window.DIKISB={bul:SEC,veri:D};
})();
