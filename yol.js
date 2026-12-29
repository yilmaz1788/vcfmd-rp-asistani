// İlaç adının yanına veriliş yolunu ve senaryoya sıvı kararını ekrana basarken ekler (dosyalar değişmez)
(function(){
const kucuk=s=>s.replace(/İ/g,'i').replace(/I/g,'ı').toLowerCase();
const DY="damar yolundan",SR="serumdan",KAS="kas içine",NEB="nebülle";
const L=[["adrenalin|epinefrin",DY],["fentanil|fentanyl",DY],["morfin(?:den)?(?: sülfat)?",DY],["ketamin",DY],["midazolam",DY],["diazepam",DY],["lorazepam",DY],["propofol",DY],["etomidat",DY],["roküronyum|rocuronium",DY],["süksinilkolin",DY],["sugammadex",DY],["neostigmin",DY],["atropin(?: sülfat)?",DY],["amiodaron|cordarone",DY],["lidokain|lidocaine",DY],["adenozin",DY],["nalokson|naloxone",DY],["flumazenil",DY],["ondansetron",DY],["metoklopramid",DY],["heparin",DY],["protamin",DY],["labetalol",DY],["furosemid",DY],["ketorolak",DY],["famotidin",DY],["pantoprazol",DY],["difenhidramin",DY],["metilprednizolon|prednol",DY],["deksametazon",DY],["dekstroz|dextroz",SR],["tiamin",DY],["kalsiyum (?:glukonat|klorür)",DY],["(?:sodyum )?bikarbonat",DY],
["traneksamik asit|txa",SR],["sefazolin",SR],["seftriakson",SR],["metronidazol",SR],["gentamisin",SR],["vankomisin",SR],["parasetamol",SR],["dopamin",SR],["noradrenalin|norepinefrin|levophed",SR],["magnezyum sülfat",SR],["mannitol",SR],["levetirasetam",SR],["fenitoin",SR],["alteplaz",SR],["insülin infüzyon|regüler insülin",SR],["oksitosin","kas içine veya serumla"],
["haloperidol",KAS],["tetanos aşı",KAS],["glukagon",KAS],["salbutamol",NEB],["ipratropium|i̇pratropium",NEB],["nitrogliserin","dil altı"],["aspirin","ağızdan, çiğneterek"]];
const lidoMu=a=>/lidoka/.test(a);
const RE=new RegExp("(^|[^a-zçğıöşü])("+L.map(x=>"("+x[0]+")").join("|")+")([a-zçğıöşü'’]*)","g");
// "IM"/"IV" küçük harfe "ım"/"ıv" olarak döner
const IM=/(^|[^a-zçğıöşü])[ıi]m($|[^a-zçğıöşü])/,IV=/(^|[^a-zçğıöşü])[ıi]v($|[^a-zçğıöşü])/;
const ROTA=/damar|serum|kas içi|dil ?altı|ağızdan|nebül|lokal|burun|nazal|yüzeye|(^|[^a-zçğıöşü])[ıi][vm]($|[^a-zçğıöşü])/;
function satir(l){
  const k=kucuk(l);
  if(k.length!==l.length||/^\s*\/do [^:]*\?/.test(k)||k.startsWith('## ')||/—\s*([ıi][vm]|po\b|nebul)/.test(k))return l;
  let out="",son=0,gorulen=new Set();RE.lastIndex=0;let m;
  while((m=RE.exec(k))){
    const bas=m.index+m[1].length,i=m.slice(3,3+L.length).findIndex(x=>x!==undefined),ek=m[3+L.length],ad=m[2];
    let bit=bas+ad.length+ek.length;
    if(gorulen.has(i)||/^(li|lı|siz|sız)/.test(ek))continue;
    // cümle parçası: bağlam yalnızca ilacın geçtiği bölümden okunur
    let a=bas,b=bit;while(a>0&&!/[.;·!?]/.test(k[a-1]))a--;while(b<k.length&&!/^([;·!?]|\.(\s|$))/.test(k.slice(b,b+2)))b++;
    // bağlam okunurken daha önce eklenen etiketler sayılmaz
    const c=k.slice(a,b).replace(/ \((damar yolundan( veya (kas|burun) içine)?|serumdan|kas içine( veya (serumla|burun içine))?|nebülle|dil altı|burun içine)\)/g,''),once=k.slice(Math.max(a,bas-28),bas),sonra=k.slice(bit,b);
    if(/vermez|verilmez|geçirmez|yapmaz|kullanmaz|vermeden|alerji|düzeyi|saatlerini/.test(sonra))continue;
    if(/^\s*serum/.test(sonra)||!lidoMu(ad)&&/^\s*jel/.test(sonra))continue;
    // addan sonraki parantezler (marka vb.) atlanır; içinde yol yazıyorsa dokunulmaz
    let p,var2=false;while((p=/^\s*\(([^()]*(\([^()]*\))?[^()]*)\)/.exec(k.slice(bit)))){if(ROTA.test(p[1]))var2=true;bit+=p[0].length}
    if(var2){gorulen.add(i);continue}
    let y=L[i][1];
    const lido=L[i][0].startsWith("lidokain"),adr=L[i][0].startsWith("adrenalin");
    if(lido){if(!(/damar|serum|vt|vf|amiodaron|cordarone|ritim/.test(c)||IV.test(c)||/ritim|amiodaron|cordarone|taşikardi/.test(k)&&!/lokal|enjektör ile|infiltre/.test(k)))y=/jel|sprey/.test(c)?"yüzeye, sprey/jel":"lokal, doku içine"}
    else if(adr){
      if(/lidokain|gazlı|kompres|damla|miyokard|yıka(yarak)? sıkar/.test(c))continue;
      const bir=/1:1[.,]000/.test(k),on=/1:10[.,]000/.test(k);
      if(bir&&on||/kalp (durması|durursa)|arrest/.test(c)&&/anafila/.test(c))y="arrestte damar yolundan, anafilakside kas içine";
      else if(on)y=DY;
      else if(bir||IM.test(c)||/kas|uyluk|anafila|oto-?enjektör|epipen|damardan değil/.test(c))y=KAS;
      else if(/infüzyon/.test(sonra))y=SR;
    }else if(/serum(a|dan|una| içerisine)\s*$|sıvıya\s*$/.test(once))y=SR;
    else if(y===DY&&/^[^,+]{0,14}infüzyon/.test(sonra))y=SR;
    else if(/(kas içine|[ıi]m\)?) veya damar|damar[^.]{0,14}veya[^.]{0,6}kas|damar[^.]{0,20}burun/.test(c)&&(y===DY||y===KAS)){y=/burun/.test(c)?"damar yolundan veya burun içine":"damar yolundan veya kas içine"}
    else if((IM.test(c)||/kas içi/.test(c))&&y!==NEB&&y!=="dil altı"&&!/aspirin/.test(ad)&&!(i===0)){
      if(/haloperidol|tetanos|glukagon/.test(ad))y=KAS;
      else y=/burun/.test(c)?"kas içine veya burun içine":IV.test(c)?"damar yolundan veya kas içine":KAS}
    else if(/burun|nazal/.test(c)&&/nalokson|naloxone|midazolam/.test(ad))y="burun içine";
    else if(/damar(dan| yolundan)[^,+]{0,18}$/.test(once))y=DY;
    else if(/dil ?altı/.test(c)&&ad==="nitrogliserin")y="dil altı";
    else if(ad==="parasetamol"&&/tablet|ağızdan|şurup|reçete/.test(c))y="ağızdan";
    // satır yolu zaten ilacın hemen yanında yazıyorsa tekrarlama
    const var_={[DY]:/(damardan|damar yolundan|[ıi]v( yoldan)?)\s+([^\s,+]+\s+){0,2}$/,"dil altı":/dil ?altı\s+$/,[SR]:/(seruma|serumdan)\s+$/}[y];
    gorulen.add(i);
    if(var_&&var_.test(once)||y===DY&&/^\s*(damardan|damar yolundan)/.test(sonra))continue;
    if((y===KAS||/^kas içine veya/.test(y))&&/^[^,]{0,8}(^|\s)[ıi]m($|\s)/.test(sonra))continue;
    if(y===KAS&&/(kas içine|[ıi]m)\s+$/.test(once))continue;
out+=l.slice(son,bit)+" ("+y+")";son=bit;
  }
  return out+l.slice(son);
}
const norm=s=>kucuk(s).replace(/[çğıöşü]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u'}[c]));
// [koşul, /me satırları] — ilk uyan kural
const S=[
 [/yanik/,["geniş damar yolundan Ringer Laktat takar.","yanık yüzdesine göre hesaplar: 4 ml x kilo x yüzde, yarısı ilk 8 saatte."]],
 [/tansiyon pnomotoraks/,["serum fizyolojik takar ama önce iğne dekompresyonunu yapar.","tansiyon düzelmezse 250 ml bolus verir."]],
 [/anafila|alerji/,["geniş damar yolundan 1000 ml serum fizyolojiği hızlı bolus açar.","tansiyon düşük kalırsa bolusu tekrarlar."]],
 [/ketoasidoz|hiperglisemi|seker yuksek/,["serum fizyolojik 1000 ml'yi bir saatte gidecek şekilde takar.","potasyumu görmeden insülin başlatmaz."]],
 [/hipoglisemi|seker (dus|koma)/,["%10 Dekstroz serumu takar ve kan şekerini 10 dakikada bir ölçer."]],
 [/kalp krizi|gogus agrisi|akciger odemi|kalp yetmez/,["serum fizyolojiği yalnızca damar yolunu açık tutacak yavaşlıkta takar.","bolus ve sıvı yüklemesi yapmaz."]],
 [/kalp durmasi|arrest|cpr/,["serum fizyolojik takar, her ilaçtan sonra 20 ml bolusla yıkar."]],
 [/sikis|^(?!.*kanama).*ezi[lk]/,["sıkışan uzuv kurtarılmadan önce serum fizyolojiği saatte 1000 ml hızla açar.","potasyum riski nedeniyle ilk sıvıda Ringer Laktat kullanmaz."]],
 [/elektrik/,["Ringer Laktat serum takar, idrar rengine göre hızını artırır."]],
 [/sicak carpmasi|hipertermi/,["soğutulmuş serum fizyolojiği 500 ml bolus olarak açar."]],
 [/hipotermi|donma|bogulma/,["ısıtılmış serum fizyolojik takar, gerekirse 250 ml bolus verir."]],
 [/kafa|beyin|inme/,["yalnız serum fizyolojik takar; şekerli serum vermez.","tansiyon düşerse 250 ml bolus verir, sistoliği 100'ün altına düşürmez."]],
 [/catlak/,["serum takmaya gerek yoksa takmaz; damardan ilaç gerekirse yalnız damar yolu açar."]],
 [/kursun|bicak|demir|sarapnel|bomba|patlama|saplan|kanama|kanal|atardamar|kop(an|ma|tu)|ampu|kesilen|organ|delici|darp|dusme|trafik|travma|kaza|vurul/,["iki geniş damar yoluna izotonik bolus ve Ringer Laktat bağlar.","250 ml'lik boluslarla verir; radial nabız ve sistolik 80-90 yeterlidir.","kanama sürerse sıvıyı abartmadan kan ürününe geçer."]],
 [/kirik|kirig/,["Ringer Laktat serum takar; uyluk, pelvis ve açık kırıkta gerekirse 500 ml bolus verir."]],
 [/opioid|eroin/,["serum fizyolojik takar; bolusu yalnız tansiyon düşükse verir."]],
 [/alkol/,["serum fizyolojik takar; şekerli serumdan önce Tiamin uygular."]],
 [/kokain|metamfetamin|uyarici|ekstazi|ecstasy|bonzai|esrar|madde|zehir|ilac/,["serum fizyolojik takar, ateş veya susuzlukta 500 ml bolus verir."]],
 [/sepsis|enfeksiyon|ates|ishal|kusma|susuz/,["Ringer Laktat veya serum fizyolojiği bolus açar (kiloya 30 ml'ye kadar), her 500 ml'de yeniden ölçer."]],
 [/panik/,["serum takmaz; gerek olursa damar yolu açıp bekletir."]],
 [/nobet|epilepsi|astim|koah|psikoz|migren|bayilma/,["serum fizyolojiği damar yolunu açık tutacak yavaşlıkta takar; bolus gerekmez."]],
 [/dogum|eklampsi|gebe/,["Ringer Laktat takar, kanama veya düşük tansiyonda 500 ml bolus verir."]]];
// kan nakli: "## Aşama | Rol" ve /me - /do satırları (yetişkin)
const KAN=`
=İstem ve kan örneği | Doktor / Hemşire
transfüzyon endikasyonunu ve istenen ürünleri order formuna yazar, onam alır.
hasta bilekliğini okuyup kan grubu ve çapraz karşılaştırma örneğini hastanın başında etiketler.
kan bankasını arar; beklenemeyecekse 0 Rh negatif eritrosit ve AB plazma ister.
?Daha önce kan aldınız mı, reaksiyon yaşadınız mı?
=Çift kişi doğrulaması | Hemşire + ikinci sağlıkçı
hasta adını, doğum tarihini ve bilekliği torba etiketiyle sesli karşılaştırır.
torba numarasını, kan grubunu, Rh'ı ve son kullanma tarihini ikinci kişiye okutur.
torbada sızıntı, pıhtı, renk değişimi ve bulanıklık arar.
nabız, tansiyon, ateş, SpO2 ve solunumu başlangıç değeri olarak kaydeder.
=Hat ve set hazırlığı | Hemşire
16-18 numara geniş damar yolunu 10 ml serum fizyolojikle yıkayıp çalıştığını görür.
filtreli kan setinin klemplerini kapatıp serum fizyolojik torbasına bağlar.
filtreyi tamamen ıslatacak şekilde seti doldurur, havasını çıkarır.
kan hattından Ringer Laktat, dekstroz ve ilaç geçirmez.
=Eritrosit süspansiyonu verme | Hemşire / Doktor
torbayı nazikçe birkaç kez çevirip karıştırır, portu açıp setin sivri ucunu saplar.
hattı kan ısıtıcısından geçirip branüle vidalar.
stabil hastada ilk 15 dakika yavaş verip başında bekler.
masif kanamada basınçlı torbayı 300 mmHg'ye şişirip hızlı verir.
15. dakikada vital bulguları tekrarlar, sorun yoksa hızı artırır.
torbanın en geç 4 saat içinde bitmesini sağlar.
=Taze donmuş plazma (TDP) verme | Hemşire / Doktor
donmuş torbayı 37 derecelik plazma çözücüde 20-30 dakikada çözdürür.
çözülen torbada sızıntı arar, grubunu ve numarasını yeniden doğrulatır.
yeni filtreli sete takıp havasını çıkarır, çözülür çözülmez başlatır.
10-15 ml/kg hesabıyla verir; stabil hastada üniteyi 30-60 dakikada bitirir.
masif kanamada ısıtıcıdan ve basınçlı torbayla eritrositle 1:1 gönderir.
?Dudakta şişme, döküntü veya nefes darlığı var mı?
=Trombosit verme | Hemşire / Doktor
oda sıcaklığında çalkalayıcıdan gelen torbayı alır, buzdolabına koymaz.
torbayı ışığa tutup girdaplanmayı ve topaklanma olmadığını kontrol eder.
grubunu ve numarasını ikinci kişiyle doğrular, yeni filtreli set takar.
kan ısıtıcısından ve basınçlı torbadan geçirmeden bağlar.
1 aferez ünitesini 30-60 dakikada, masif kanamada daha hızlı verir.
=İzlem ve reaksiyon | Hemşire / Doktor
15. dakikada, saat başında ve her ünite sonunda vital bulguları yazar.
?Üşüme, titreme, ateş, kaşıntı, bel veya göğüs ağrısı var mı?
reaksiyonda transfüzyonu hemen durdurur, seti ayırıp yeni setle serum fizyolojik açar.
doktoru ve kan bankasını arar, torbayı setiyle birlikte geri gönderir.
anafilakside kas içine Adrenalin uygular, nefes darlığında oksijen verir.
=Bitiş ve takip | Hemşire / Doktor
hattı serum fizyolojikle yıkar, boş torbayı ve seti tıbbi atık prosedürüne göre ayırır.
masif transfüzyonda iyonize kalsiyumu ölçüp Kalsiyum glukonat ile yerine koyar.
hemoglobin, trombosit, INR, fibrinojen, potasyum ve ısıyı kontrol eder.
verilen her ünitenin numarasını, başlama ve bitiş saatini dosyaya yazar.
`.trim().split('\n').map(x=>x[0]==='='?"## Kan nakli: "+x.slice(1):x[0]==='?'?"/do "+x.slice(1):"/me "+x);
// kan ürünü verilen senaryolarda, o aşamadan hemen sonraya ayrıntılı nakil eklenir
// gelişmiş ameliyathane cihazları: senaryoya göre blok seçilir, cihaz.txt'den ilk kullanımda yüklenir
let CB;const cihazMetni=()=>{if(!CB){CB={};let t="";try{if(typeof XMLHttpRequest!=="undefined"){const x=new XMLHttpRequest();x.open("GET","cihaz.txt",false);x.send();t=x.responseText}else t=require("fs").readFileSync("/home/claude/rp/cihaz.txt","utf8")}catch(e){}t.split(/\n(?=@)/).forEach(b=>{const i=b.indexOf("\n");if(i>0)CB[b.slice(1,i).trim()]=b.slice(i+1).trim()})}return CB};
function cihazlar(ad,m,t){
  const n=norm(ad),r=[],ek=x=>{if(!r.includes(x))r.push(x)};
  const ameliyat=/## [^\n|]*(ameliyat|torakotomi|laparotomi|kraniyotomi|fiksasyon|civileme|onar|replantasyon|nakli|girisim|bypass|ablasyon|kapama)/i.test(norm(m).replace(/\n/g,"\n"));
  if(/dikis|matress|zimba|kapama|lokal anestezi|yara hazirligi|tendon onarimi|damar dikisi|katli|yapistirici|sacli deri|subkutikuler|derin kat|kose \(|yuz ve dudak|dikis rehber|ameliyat hazirligi|uyandirma|sezaryen|kalp durmasi|rosc|goguste ag|ayirici tani|yetmezligi \/ akciger|ritim|carpinti|bradikardi|stabil angina|miyokardit|hipertrofik|uzun qt|vt firtinasi|kalp krizi$|pulmon|embolisi|boyun burkul|burkulma|incinme/.test(n)||(/darp/.test(n)&&!/ameliyatli/.test(n)))return[];
  if(/apandisit/.test(n))return["APENDIS"];
  if(/kornea/.test(n))return["KORNEA"];
  if(/kalp|kapak|aort|mitral|cabg|bypass|lvad|asd|tavi|stemi|angina|koroner|av blok|dilate|ablasyon|fibrilasyon|icd|tamponad|kardiyojenik|rosc/.test(n)){
    if(/cabg|bypass/.test(n)){ek("KALP");ek("KALPROBOT")}
    else if(/mitral/.test(n)){ek("KALP");ek("KALPROBOT")}
    else if(/tip a|diseksiyon|lvad|kalp nakli|kalp yaralan/.test(n)){ek("KALP");if(/kalp yaralan/.test(n))ek("HASAR")}
    else if(/asd|tavi|aort darl|stemi|nstemi|koroner damar|kardiyojenik/.test(n))ek("KORONER");
    else if(/icd|pil|av blok|dilate|ablasyon|fibrilasyon/.test(n))ek("PIL");
    else if(/tamponad/.test(n))ek("KALP");
    return r;
  }
  if(/bagis|beyin olumu/.test(n))return["BAGIS"];
  if(/nakli|nakil|rejeksiyon|kok hucre/.test(n)){if(/rejeksiyon|kok hucre|acilde/.test(n))return[];ek("NAKIL");if(/karaciger|kalp|akciger/.test(n)&&/kalp nakli/.test(n))ek("KALP");return r}
  if(!ameliyat&&!/kursun|bicak|demir|sarapnel|bomba|kopma|kopan|kesilen|sikisan|kirik|cikik|kafatasi|karin|goguste|omurga|dusme|ameliyatli|ameliyat/.test(n))return[];
  if(t==="A"&&!/kopan|kopma|kesilen/.test(n))ek("HASAR");
  const kopan=/kopan|kopma|kesilen|ampute/.test(n);
  if(kopan){ek("MIKRO");if(/patlama|sikisan|bacak/.test(n)||t==="A")ek("HASAR")}
  if(/kafa|beyin|kraniyotomi|kafatasi|temporal/.test(n)){ek("NEURO")}
  if(/sirt|omurga|servikal|torakal|lomber|chance|sakrum|vertebra|c1|odontoid|spinal/.test(n)){ek("OMURGA")}
  if(/\byuz\b|\bcene\b|le fort|zigoma|mandibula|yuz onarimi/.test(n)){ek("YUZ")}
  if(/boyun/.test(n)){ek("BOYUN")}
  if(/gogus/.test(n)&&t!=="A")ek("VATS");
  if(/karin/.test(n)&&t!=="A")ek("LAPARO");
  if(/femur|uyluk|bacak|kalca|pelvis|tibia|humerus|\bkol\b|on kol|el bilegi|ayak bilegi|\bdiz\b|civileme|omuz|kopruck|uzuv/.test(n)&&!kopan&&!/damar|atardamar/.test(n))ek("ORTO");
  if(/damar ameliyat|atardamar/.test(n)){ek("DAMAR")}
  if(/kraniyotomi/.test(n))ek("NEURO");
  if(/kol|bacak|omuz|el\b|elden/.test(n)&&/kursun|bicak|demir|sarapnel|bomba/.test(n)&&t!=="A")ek("LOKAL");
  if(!r.length&&ameliyat&&t!=="C")ek("LOKAL");
  return r.slice(0,4);
}
function cihazEkle(ad,m,t){
  const ids=cihazlar(ad,m,t);if(!ids.length)return m;
  const B=cihazMetni(),blok=ids.map(i=>B[i]).filter(Boolean);if(!blok.length)return m;
  const L=m.split('\n');
  const bas=l=>l.startsWith('## ')&&/^## (Steril saha|Ameliyathane ve anestezi|Anestezi)\b/.test(l);
  let k=-1;for(let i=L.length-1;i>=0;i--)if(bas(L[i])){k=i;break}
  if(k>=0){k++;while(k<L.length&&!L[k].startsWith('## '))k++}
  else k=L.findIndex(l=>l.startsWith('## ')&&/ameliyat|torakotomi|laparotomi|kraniyotomi|fiksasyon|çivileme|onarım|replantasyon|nakli|girişim|bypass|ablasyon|kapama|ICD|pil|anjiyo|kateter|stent|implant|kardiyoversiyon|işlem/i.test(l)&&!/hazırlığı|kararı|nakil\b|sonu|sonrası|devir|taburcu|rehabilitasyon/i.test(l.split(' | ')[0]));
  if(k<0)return m;
  L.splice(k,0,...blok.join('\n').split('\n'));
  return L.join('\n');
}
// vaka ağırlığı: A = masif kanama (eritrosit+TDP+trombosit dengeli), B = yalnızca eritrosit (gerekirse TDP/trombosit), C = kan ürünü yok
function agirlik(ad,m){
  const n=norm(ad),ic=/ic kanama/.test(n);
  if(/darp|dayak|kafa travmasi|yuksekten dusme|omurga/.test(n)&&!ic)return"C";
  if(/rejeksiyon/.test(n))return"C";
  if(/karaciger nakli|kalp nakli|akciger nakli|kok hucre|kemik iligi|canli vericiden karaciger/.test(n))return"B";
  if(/nakli|bagis/.test(n))return"C";
  if(/kalp yaralan|tamponad/.test(n)&&/yaralan/.test(n))return"A";
  if(/fiskir|atardamar|kopan|politravma|taranma|bomba: (gogus|karin)/.test(n))return"A";
  const bol=(n.match(/gogus|karin|pelvis|kasik|bacak|kol\b|omuz|boyun|kafa|yuz|sirt/g)||[]).length;
  if(/ameliyatli/.test(n+" "+((window.SENARYOLAR.find(x=>x.ad===ad)||{}).g||"").toLowerCase()))return/gogus|karin|pelvis/.test(n)?"A":"B";
  if(ic&&/gogus|karin|pelvis|kasik/.test(n))return"A";
  if(ic&&bol>=3)return"A";
  if(ic)return"B";
  if(/(gogus|karin|pelvis).*\+.*(gogus|karin|pelvis|bacak)|taran/.test(n)&&/kursun|bicak/.test(n))return"A";
  if(/tek kursun: (gogus|karin|boyun|sirt)/.test(n))return"B";
  if(/kursun|bicak|kaza/.test(n)&&bol>=2&&!/yuz \+ kafa/.test(n))return"B";
  if(/cok parcali/.test(n)&&/uyluk|kalca|pelvis|dort uzuv|cift bacak|femur/.test(n))return"B";
  return"C";
}
const KS=(()=>{const o={};let c;for(const x of KAN){if(x.startsWith('## Kan nakli: ')){c=x.slice(14).split(' | ')[0];o[c]=[x]}else if(c)o[c].push(x)}return o})();
// bir senaryoda eritrosit + en fazla bir ek ürün: masif kanamada plazma (1:1), trombosit yalnızca trombosit sorunu varsa
function urunPlan(ad,m,t){
  const n=norm(ad+" "+m);
  const trom=/trombositopeni|antiagregan|losemi|kok hucre|kemik iligi/.test(n);
  const tdp=!trom&&(t==="A"||/varfarin|antikoag|koagulopati|dic|karaciger nakli|karaciger yetmez/.test(n));
  return{tdp,trom};
}
function urunDuzelt(m,t,pl){
  const e=pl.trom?"eritrositi ısıtıcıdan, trombositi ısıtmadan ayrı setten verir":pl.tdp?"eritrosit ve plazmayı ısıtıcıdan 1:1 oranında verir":"yalnızca ısıtılmış eritrosit süspansiyonunu verir";
  return m.split('\n').map(l=>{
    if(/Masif Transfüzyon Protokolü başlatır, ısıtılmış kan ve plazma ile oda sıcaklığındaki trombositi verir/.test(l))return pl.trom?"/me şok bulgusunda Masif Transfüzyon Protokolü başlatır, ısıtılmış eritrosit verir; trombosit sorunu olduğu için trombositi ısıtmadan ayrı setten verir.":"/me şok bulgusunda Masif Transfüzyon Protokolü başlatır, ısıtılmış eritrosit ve taze donmuş plazmayı 1:1 verir; trombosit endikasyonu TEG sonucuna göre ayrıca değerlendirilir.";
    if(/kan, plazma ve trombositi eşit oranda verir; trombositi ısıtmaz/.test(l))return"/me "+e+".";
    if(/bir ünite kan, bir ünite plazma, bir ünite trombosit sırasıyla verir/.test(l))return pl.trom?"/me bir ünite eritrosit verir, ardından trombositi ısıtmadan ayrı setten verir; plazma endikasyonu yoktur.":"/me bir ünite eritrosit, bir ünite plazma sırasıyla verir; ikisini de ısıtır, trombosit endikasyonu yoktur.";
    if(/"Masif Transfüzyon Protokolü başlatın!" der, O negatif kan ve TDP/.test(l))return pl.trom?'/me "Masif Transfüzyon Protokolü başlatın!" der, O negatif kanı ısıtıcıdan, trombositi ısıtmadan ayrı setten verdirir.':'/me "Masif Transfüzyon Protokolü başlatın!" der, O negatif kan ve TDP\'yi ısıtıcıdan verdirir; trombosit gerekirse TEG sonucuna göre ayrıca istenir.';
    if(/plazma ve trombosit endikasyonu yoktur/.test(l)&&(pl.tdp||pl.trom))return"/me tansiyon düşerse önce ısıtılmış eritrosit süspansiyonunu verir; "+(pl.trom?"trombosit sorunu için trombositi ayrı setten verir.":"pıhtılaşma bozukluğu için plazmayı ayrı setten verir.");
    return l;
  }).join('\n');
}
function kanSec(ad,m,t){
  const n=norm(ad+" "+m),adn=norm(ad);
  const pl=urunPlan(ad,m,t),tdp=pl.tdp,trom=pl.trom;
  const adlar=["İstem ve kan örneği","Çift kişi doğrulaması","Hat ve set hazırlığı","Eritrosit süspansiyonu verme"];
  if(tdp)adlar.push("Taze donmuş plazma (TDP) verme");
  if(trom)adlar.push("Trombosit verme");
  adlar.push("İzlem ve reaksiyon","Bitiş ve takip");
  const r=[];
  for(const a of adlar){
    for(let x of KS[a]){
      if(t!=="A"){
        if(/masif kanamada|masif transfüzyonda/.test(x))continue;
        x=x.replace("0 Rh negatif eritrosit ve AB plazma ister","0 Rh negatif eritrosit ister");
        if(!tdp&&!trom)x=x.replace("plazma ve trombosit","eritrosit");
      }
      if(t!=="A"&&/stabil hastada ilk 15 dakika yavaş/.test(x)){r.push(x);r.push("/me infüzyon pompasında hızı saatte 100 mL'ye ayarlar; ünitenin yaklaşık 2 saatte bitmesini bekler.");continue}
      if(pl.tdp&&!pl.trom&&/oda sıcaklığında çalkalayıcıdan/.test(x)){}
      r.push(x);
    }
  }
  return r;
}
function duzelt(m,t){
  if(t==="A")return m;
  const o=[];
  for(const l of m.split('\n')){
    if(/Masif Transfüzyon Protokolü başlat/.test(l)){if(t==="B")o.push("/me Hb ve laktata göre kanama sürerse veya Hb 7 g/dL altına inerse eritrosit süspansiyonu verilmek üzere 2 ünite hazır tutturur.");continue}
    if(/kan, plazma ve trombositi eşit|bir ünite kan, bir ünite plazma/.test(l)){if(t==="B")o.push("/me tansiyon düşerse önce ısıtılmış eritrosit süspansiyonunu verir; plazma ve trombosit endikasyonu yoktur.");continue}
    if(/eritrosit ve taze donmuş plazma hazırlatıp/.test(l)){if(t==="B")o.push("/me gerekirse eritrosit hazırlatır, kanama sürüyorsa Traneksamik Asit verir.");continue}
    if(/Transfüzyona rağmen tansiyon/.test(l)){if(t==="B")o.push("/do Eritrosit sonrası tansiyon ve hemoglobin yükseliyor mu?");continue}
    if(/otolog transfüzyon cihazına/.test(l))continue;
    if(t==="C"&&/kan ürünlerini ayırtır, çapraz karşılaştırma/.test(l)){o.push("/me kan grubu tayinini bankada kayıtlı tutturur, transfüzyon beklenmediği için ürün ayırtmaz; takıları, protezi ve lensleri çıkarttırır.");continue}
    o.push(l);
  }
  return o.join('\n');
}
function kan0(ad,m){
  if(m.includes('## Kan nakli: '))return m;
  const t=agirlik(ad,m);m=duzelt(m,t);
  if(t==="C")return m;
  m=urunDuzelt(m,t,urunPlan(ad,m,t));
  const s=m.split('\n');let i=s.findIndex(x=>/plazma|trombosit|eritrosit|Transfüzyon Protokolü|\bTDP\b/.test(x));
  if(i<0&&/kopan (kol|bacak|el|ayak)|kesilen bacak|ampütasyon|sıkışan (bacak|kol)/i.test(ad))i=s.findIndex(x=>/kan ürünlerini ayırtır/.test(x));
  if(i<0&&/kalp yaralan/i.test(ad))i=s.findIndex(x=>/^## Acil servis/.test(x));
  if(i<0)return m;
  let j=s.findIndex((x,k)=>k>i&&x.startsWith('## '));if(j<0)j=s.length;
  s.splice(j,0,...kanSec(ad,m,t));return s.join('\n');
}

// ameliyathane cerrahi rehberi (genel cerrahi kitapçığından): alet sırası, RSI, kanama kontrolü, onarım, kapatma
let CR;const cerrahiMetni=()=>{if(!CR){CR={};let t="";try{if(typeof XMLHttpRequest!=="undefined"){const x=new XMLHttpRequest();x.open("GET","cerrahi.txt",false);x.send();t=x.responseText}else t=require("fs").readFileSync("/home/claude/rp/cerrahi.txt","utf8")}catch(e){}t.split(/\n(?=@)/).forEach(b=>{const i=b.indexOf("\n");if(i>0)CR[b.slice(1,i).trim()]=b.slice(i+1).trim()})}return CR};
function cerrahiler(ad,m,t){
  const n=norm(ad),ids=cihazlar(ad,m,t);
  if(!ids.length)return null;
  const ozel=ids.some(x=>/^(APENDIS|KORNEA|BAGIS|NAKIL|KALP|KALPROBOT|KORONER|PIL)$/.test(x));
  const kalpYar=/kalp yaralan|tamponad/.test(n);
  if(ozel&&!kalpYar)return null;
  const pen=/kursun|bicak|demir|sarapnel|bomba|ic kanama|torakotomi|laparotomi|ameliyat|kalp yaralan/.test(n);
  const gogus=(/gogus|torakotomi|kalp yaralan/.test(n))&&pen&&!/kafatasi/.test(n);
  const karin=(/karin|laparotomi/.test(n))&&pen&&!/kafatasi|sikisan/.test(n)&&!kalpYar;
  const uzuv=/\bkol\b|bacak|omuz|\bel\b|\belden|uyluk|diz|ayak|kasik|kalca|pelvis|uzuv|femur|tibia|humerus|civileme/.test(n)&&!/sikisan|ampute/.test(n);
  const boyun=/boyun/.test(n),yuz=/\byuz\b|\bcene\b/.test(n);
  const kemik=/kafa|kraniyotomi|omurga|sirt/.test(n)&&/kursun|kraniyotomi|ameliyat/.test(n);
  const damar=(/fiskir|atardamar|damar|kasik|ic kanama/.test(n)&&(uzuv||boyun))&&!/kopan|kesilen/.test(n);
  const cisim=/kursun|sarapnel|demir|bomba|bicak/.test(n)&&!/kafa|omurga|sirt|kopan|kesilen/.test(n);
  const pre=[],mid=[],son=[];
  if(gogus)pre.push("ACILIS_GOGUS");
  if(karin)pre.push("ACILIS_KARIN");
  if(uzuv&&!gogus&&!karin)pre.push("ACILIS_UZUV");
  if(boyun||yuz)pre.push("ACILIS_ZARIF");
  if(kemik)pre.push("ACILIS_KEMIK");
  if(gogus||karin||damar||(uzuv&&/ic kanama|fiskir|atardamar|kasik|pelvis/.test(n)))pre.push("KANAMA");
  if(cisim)mid.push("CISIM");
  if(damar)mid.push("DAMAR_ONARIM");
  if(gogus&&!kalpYar)mid.push("AKCIGER");
  if(kalpYar||(gogus&&t==="A"&&/kursun|bicak/.test(n)))mid.push("KALPACIL");
  if(karin){mid.push("KATI");mid.push("GIS")}
  if(kalpYar||(gogus&&t==="A"))mid.push("ARREST");
  if(gogus)son.push("KAPAT_GOGUS");else if(karin)son.push("KAPAT_KARIN");else if(uzuv||boyun||yuz)son.push("KAPAT_UZUV");
  if(!pre.length&&!mid.length&&!son.length)return null;
  const yat=[];
  if(t==="A")yat.push("YATIS_A");
  if(gogus)yat.push("YATIS_GOGUS");
  if(karin)yat.push("YATIS_KARIN");
  if(uzuv&&!gogus&&!karin)yat.push("YATIS_UZUV");
  if(boyun||yuz)yat.push("YATIS_BOYUNYUZ");
  if(kemik&&/kafa|kraniyotomi/.test(n))yat.push("YATIS_KAFA");
  if(kemik&&/omurga|sirt/.test(n)&&!/kafa/.test(n))yat.push("YATIS_OMURGA");
  return{pre,mid,son,yat:yat.slice(0,3),rsi:t==="A"?"RSI_A":"RSI_S"};
}
function cerrahiEkle(ad,m,t){
  const c=cerrahiler(ad,m,t);if(!c)return m;
  const B=cerrahiMetni(),G=a=>a.map(i=>B[i]).filter(Boolean).join('\n').split('\n').filter(Boolean);
  const L=m.split('\n'),ad0=l=>l.split(' | ')[0],H=(i)=>L[i].startsWith('## ');
  const sonra=i=>{i++;while(i<L.length&&!H(i))i++;return i};
  const ek=[];
  // orta/son anchor için cerrahi aşamayı bul
  const ilk=L.findIndex(l=>l.startsWith('## ')&&/ameliyat|torakotomi|laparotomi|kraniyotomi|fiksasyon|çivileme|onarım|replantasyon|girişim/i.test(ad0(l))&&!/hazırlığı|kararı|sonu|sonrası|devir|taburcu|rehabilitasyon|cihaz|monitör|alet/i.test(ad0(l)));
  // son: ameliyat sonu / sayım / uyandırma / devir aşamasından önce (kan nakli aşamaları sayılmaz)
  let k=L.findIndex((l,i)=>i>ilk&&ilk>=0&&l.startsWith('## ')&&!/^## Kan nakli/.test(l)&&/ameliyat sonu|sayım|uyandırma|devir|yoğun bakım|taburcu|rehabilitasyon|takip/i.test(ad0(l)));
  if(k>=0)ek.push([k,G(c.son)]);
  // orta: kapatma aşamasından önce
  let km=-1;
  if(ilk>=0)km=L.findIndex((l,i)=>i>ilk&&l.startsWith('## ')&&!/^## Kan nakli/.test(l)&&/kapat|kapanış|sayım|uyandırma|devir/i.test(ad0(l)));
  if(km<0&&k>=0)km=k;
  if(km>=0)ek.push([km,G(c.mid)]);
  // anestezi aşamasından sonra izlem ve RSI; steril saha sonrası alet açılışı
  let z=L.findIndex(l=>/^## (Ameliyat hazırlığı ve anestezi|Anestezi)\b/.test(l));
  let a=-1;for(let i=L.length-1;i>=0;i--)if(/^## (Steril saha|Ameliyathane ve anestezi)\b/.test(L[i])){a=sonra(i);break}
  if(a<0&&z>=0)a=sonra(z);
  if(a>=0)ek.push([a,G(c.pre)]);
  if(z>=0)ek.push([sonra(z),G([c.rsi,"MON"])]);
  if(t==="A"){const s=L.findIndex(l=>/^## Nakil/.test(l));if(s>0&&L.slice(0,s).some(l=>/Paramedik/.test(l)))ek.push([s,G(["SAHA_KAN"])])}
  if(c.yat.length){let ya=L.findIndex(l=>/^## (Adli işlem|Taburcu)/.test(l));if(ya<0)ya=L.length;ek.push([ya,G(c.yat)])}
  ek.sort((p,q)=>q[0]-p[0]);
  for(const [x,s] of ek)if(s.length)L.splice(x,0,...s);
  return L.join('\n');
}

// kırık: kaymamış / kaymış aşama aşama (kayma.txt, ilk kullanımda yüklenir)
let KB;const kaymaMetni=()=>{if(!KB){KB={};let t="";try{if(typeof XMLHttpRequest!=="undefined"){const x=new XMLHttpRequest();x.open("GET","kayma.txt",false);x.send();t=x.responseText}else t=require("fs").readFileSync("/home/claude/rp/kayma.txt","utf8")}catch(e){}t.split(/\n(?=@)/).forEach(b=>{const L=b.split("\n"),h=L.shift().slice(1).split("|"),o={ad:h[1],ops:h[2]==="A",D:[],N:[],K:[],A:[]};let c=null;L.forEach(l=>{if(/^#[DNKA]$/.test(l))c=l[1];else if(c&&l.trim())o[c].push(l)});KB[h[0]]=o})}return KB};
const KAYMA_BOLGE=[["onkol",/on kol|radius|ulna|dirsek/],["bilek",/el bilegi|skafoid|distal radius/],["el",/el ve parmak|el parmagi|^el \+|\+ el\b/],["humerus",/ust kol|humerus saf/],["omuz",/omuz/],["kopruck",/kopruc/],["kaburga",/kaburga/],["pelvis",/pelvis|sakrum/],["kalca",/kalca|femur boynu/],["femur",/uyluk|femur saf/],["patella",/diz kapag|patella|\+ diz\b/],["tibia",/bacak|tibia|kaval/],["ayakbilek",/ayak bilegi/],["ayak",/ayak tarak|topuk|metatars|ayak parmak/]];
function kaymaEkle(ad,m){
  const n=norm(ad);
  if(!/kirik|catlak|kirig/.test(n)||/kafa|omurga|servikal|torakal|lomber|\bc1\b|\byuz\b|le fort|temporal|mandibula/.test(n)||m.includes('## Kayma değerlendirmesi'))return m;
  const kaynak=/saplanma|bicak:|demir:|sarapnel:|bomba:/.test(n)&&/ic kanama/.test(n)?n.slice(n.indexOf("ic kanama")+9):n;
  const bol=[];KAYMA_BOLGE.forEach(([k,r])=>{const x=kaynak.search(r);if(x>=0)bol.push([x,k])});
  bol.sort((a,b)=>a[0]-b[0]);const anahtar=bol.length?bol.slice(0,3).map(x=>x[1]):["genel"];
  const L=m.split('\n');
  const basla=re=>L.findIndex(l=>re.test(l));
  let i=basla(/^## (Teşhis|Ortopedi değerlendirmesi|Muayene ve grafi)/);if(i<0)i=basla(/^## Acil servis/);if(i<0)return m;
  i++;while(i<L.length&&!L[i].startsWith('## '))i++;
  const B=kaymaMetni(),ek=[];
  const not=/acik/.test(n)?"/do Açık kırıkta kayma olmasa da acil yara temizliği, antibiyotik ve tetanoz şarttır; kayma durumu yalnızca tespit yöntemini belirler.":/cok parcali/.test(n)?"/do Çok parçalı kırıkta parçalar çoğunlukla kaymıştır; kaymamış görünse bile kararsızlık riski yüksektir, aşağıda iki durum da gösterilir.":/catlak|sac teli|hairline|stres/.test(n)?"/do Çatlakta kemik uçları ayrılmamıştır; kontrol grafisinde kayma çıkarsa kaymış kırık akışına geçilir.":"";
  anahtar.forEach((k,j)=>{
    const o=B[k]||B.genel;if(!o)return;
    const e=anahtar.length>1||k!=="genel"?": "+o.ad:"";
    const D=(j===0&&not?[not]:[]).concat(o.D);
    ek.push("## Kayma değerlendirmesi"+e+", kaymış mı kaymamış mı? | Ortopedist / Radyolog",...D);
    const acik=/acik/.test(n),cokp=/cok parcali/.test(n),cat=/catlak|sac teli|hairline|stres/.test(n);
    if(!acik&&!cokp)ek.push("## Kaymamış kırık"+e+": aşama aşama | Ortopedist / Hemşire",...o.N);
    if(!acik&&!cokp&&!o.ops&&o.K.length)ek.push("## Kaymış kırık"+e+": ameliyatsız tedavi (redüksiyon, alçı veya askı) | Ortopedist / Anestezi doktoru",...o.K);
    if(!cat)ek.push("## Kaymış kırık"+e+": ameliyat gerekiyorsa | Ortopedist / Anestezi doktoru",...o.A);
  });
  if(!ek.length)return m;
  L.splice(i,0,...ek);return L.join('\n');
}
function kan(ad,m){const t=agirlik(ad,m);return kaymaEkle(ad,cihazEkle(ad,cerrahiEkle(ad,kan0(ad,m),t),t))}
function sivi(ad,m,g,anahtar){
  if(g==="Dikiş rehberi"||g==="Ameliyat"||m.includes('## Sıvı: '))return m;
  const n=norm(ad+" "+(anahtar||"")),r=S.find(x=>x[0].test(norm(ad)))||S.find(x=>x[0].test(n));
  if(!r||g==="İtfaiye"&&!/yarali|yanik|duman|trafik/.test(n))return m;
  const s=m.split('\n'),i=s.findIndex(x=>x.startsWith('## Nakil'));
  const j=i>=0?i:s.findIndex((x,k)=>k>3&&x.startsWith('## '));
  if(j<0)return m;
  s.splice(j,0,"## Sıvı: serum / bolus / Ringer | Paramedik",...r[1].map(x=>"/me "+x));
  return s.join('\n');
}
// aynı uzun /me satırı bir senaryoda ikinci kez yazılmaz; boş kalan aşama başlığı atılır
function temiz(m){
  const g=new Set(),o=[];
  for(const l of m.split('\n')){
    if(l.startsWith('/me ')&&l.length>45){if(g.has(l))continue;g.add(l)}
    if(l.startsWith('## ')&&o.length&&o[o.length-1].startsWith('## '))o.pop();
    o.push(l);
  }
  while(o.length&&o[o.length-1].startsWith('## '))o.pop();
  return o.join('\n');
}
window.YOL={agirlik,temiz,satir,metin:t=>t.split('\n').map(satir).join('\n'),KAN,sivi:(ad,m,g,k)=>kan(ad,sivi(ad,m,g,k)),akis:(ad,m)=>{const s=window.SENARYOLAR.find(x=>x.ad===ad);return temiz(YOL.metin(YOL.sivi(ad,m,s&&s.g,s&&s.k)))}};
})();
