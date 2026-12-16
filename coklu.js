// Bölge modülleri ve çoklu yaralanma birleştirici
(function(){
const AD={kafa:"Kafa",yuz:"Yüz / çene",boyun:"Boyun",gogus:"Göğüs",karin:"Karın",pelvis:"Pelvis / kalça",sirt:"Sırt / omurga",omuz:"Omuz",kol:"Kol / el",bacak:"Bacak"};
const B={},ALAN=["saha","kursun","bicak","darbe","acil","am"];
let yuklu=false;
function bolgeMetni(){
  if(typeof XMLHttpRequest==='undefined'){const fs=require('fs');for(const p of ['bolge.txt','/home/claude/rp/bolge.txt'])try{return fs.readFileSync(p,'utf8')}catch(e){}return ''}
  const x=new XMLHttpRequest();x.open('GET','bolge.txt',false);x.send();return x.status<300?x.responseText:'';
}
function yukle(){
  if(yuklu)return;yuklu=true;
  const T={};let cur,sec;
  for(const l of bolgeMetni().split('\n')){
    if(!l.trim())continue;
    if(l[0]==='@'){const[id]=l.slice(1).split('|');cur=T[id]={saha:[],kursun:[],bicak:[],darbe:[],acil:[],am:[]};}
    else if(l.startsWith('#am ')){const[t,r,e]=l.slice(4).split('|');sec={t:t.trim(),r:r.trim(),e:(e||'').trim(),l:[]};cur.am.push(sec);sec=sec.l;}
    else if(l[0]==='#')sec=cur[l.slice(1)];
    else sec.push(l);
  }
  for(const id in B)for(const f of ALAN)Object.defineProperty(B[id],f,{value:T[id][f],writable:true,configurable:true,enumerable:true});
}
for(const id in AD){const b=B[id]={ad:AD[id]};for(const f of ALAN)Object.defineProperty(b,f,{configurable:true,enumerable:true,get(){yukle();return b[f]}})}
const TUR={kursun:"Kurşun",bicak:"Bıçak",darbe:"Darbe / kaza"};
// Saha önceliği: büyük kanama, hava yolu, solunum, diğerleri
const SAHA=["bacak","omuz","kol","boyun","yuz","gogus","pelvis","karin","kafa","sirt"];
const CERRAHI=["boyun","omuz","gogus","karin","pelvis","kafa","sirt","yuz","bacak","kol"];
function olustur(yar){
  const var_=id=>yar.find(y=>y.b===id),tur=new Set(yar.map(y=>y.t)),delici=tur.has("kursun")||tur.has("bicak"),o=[];
  // seviye: yalnızca tek uzuv/omuz yaralanması ve iç kanama istenmemişse 'lokal'; diğerleri 'agir'
  const lokal=!yar.agir&&yar.length===1&&["kol","bacak","omuz"].includes(yar[0].b),ser=lokal&&yar[0].t==="kursun"?" (serbest kurşun / yumuşak doku)":"";
  const faz=(t,r,l)=>{if(l.length)o.push("## "+t+" | "+r,...l)};
  faz("Olay yeri güvenliği","Paramedik",[
    delici?"/do Olay yeri güvenli mi? Saldırgan veya silah hâlâ bölgede mi?":"/do Olay yeri güvenli mi? Trafik, yakıt veya çökme riski var mı?",
    "/me nitril eldiven, maske ve gözlüğünü takar, travma çantasıyla yaklaşır.",
    "/me omzuna dokunup kendini tanıtır, bilincini kontrol eder.",
    "/do Bilinci açık mı? Kaç yaralı var?",
    "/me gözüne ilk çarpan fışkıran kanamayı hemen eliyle bastırır."]);
  for(const id of SAHA){const y=var_(id);if(y)faz("Saha: "+B[id].ad,"Paramedik",[...B[id].saha,...B[id][y.t]])}
  faz("Dolaşım ve damar yolu","Paramedik",lokal?[
    "/me pulse oksimetre, tansiyon manşonu ve EKG elektrotlarını bağlar.",
    "/do Nabız, tansiyon, satürasyon ve solunum sayısı kaç? Cilt soluk, soğuk veya nemli mi? Şok bulgusu var mı?",
    "/me tansiyon ve nabız stabil olduğu için yalnızca yaralanmamış kolun dirsek ön venine tek 18G damar yolu açar, ısıtılmış Ringer Laktat'ı yavaş akışla bağlar.",
    "/me sistemik kanama bulgusu olmadığından iki geniş damar yolu, Traneksamik Asit veya sıvı yükleme başlatmaz; durum bozulursa ikinci 16G damar yolunu açmaya hazır bekler.",
    "/me ağrı için Parasetamol 1 gram IV ya da gerekirse Fentanil 1 mcg/kg'yi yavaş uygular, solunumu izler.",
    "/me ıslak kıyafetleri uzaklaştırıp hastayı örter."]:[
    "/me pulse oksimetre, tansiyon manşonu ve EKG elektrotlarını bağlar.",
    "/do Nabız, tansiyon, satürasyon ve solunum sayısı kaç?",
    "/me iki kola turnike bağlayıp 14G-16G ile iki geniş damar yolu açar.",
    "/me damar yolu açılamazsa EZ-IO ile kemik içi yol açar.",
    "/me 1 gram Traneksamik Asit'i 10 dakikada gidecek şekilde başlatır.",
    var_("kafa")?"/me beyin kanlanmasını korumak için sistolik 100-110 hedefiyle ısıtılmış serum verir.":"/me sistolik 80-90 hedefiyle kontrollü, ısıtılmış serum verir.",
    "/me Fentanil uygulayıp solunum ve tansiyonu yakından izler.",
    "/me ıslak kıyafetleri uzaklaştırıp termal battaniyeye sarar."]);
  faz("Nakil ve anons","Paramedik",[
    lokal?"/me yaralı uzvu yastıkla destekleyip askıya alır, hastayı yarı oturur pozisyonda sedyeye alır.":"/me log-roll ile sırtı son kez kontrol edip omurga tahtasına alır.",
    "/me sedyeye sabitler, ambulansın zemin kilidine oturtur.",
    "/me telsizden \""+yar.map(y=>B[y.b].ad+" "+TUR[y.t].toLowerCase()+" yaralanması").join(", ")+(lokal?", hemodinami stabil, ortopedi ve acil ekibi hazır olsun":", travma ekibi ve kan hazır olsun")+"\" anonsunu geçer.",
    "/me yolda üç dakikada bir vital bulguları tekrarlar ve kaydeder.",
    "/me hastanede yaralanma şeklini, yapılanları, ilaç saatlerini sözlü devreder."]);
  faz("Acil servis: birincil bakı","Uzman Doktor",[
    "/me travma ekibini toplar, görevleri sesli dağıtır.",
    "/me hava yolu, solunum, dolaşım, bilinç ve tüm vücut bakısını sırayla tekrarlar.",
    "/me kan grubu, çapraz karşılaştırma, hemogram, pıhtılaşma ve kan gazı için kan alır.",
    ...(lokal?[
    "/do Hasta stabil, şok bulgusu yok; kan ürünü gerekmiyor mu?",
    "/me hemoglobin ve laktatı kontrol edip düşüş olursa kan hazır tutulduğunu ekibe bildirir, tek damar yoluyla izlemeyi sürdürür."]:[
    "/me şok bulgusunda Masif Transfüzyon Protokolü başlatır, ısıtılmış kan ve plazma ile oda sıcaklığındaki trombositi verir.",
    "/me Kalsiyum glukonat uygular, ikinci Traneksamik Asit dozunu planlar."])]);
  for(const id of SAHA){const y=var_(id);if(y)faz("Acil servis ve teşhis: "+B[id].ad,"Uzman Doktor",B[id].acil)}
  const am=CERRAHI.filter(var_);
  faz("Ameliyat kararı","Uzman Doktor",[
    "/me tetkik sonuçlarını cerrahi ekiple değerlendirip öncelik sırasını belirler: "+am.map(i=>B[i].ad).join(", ")+".",
    "/do Bulgular ameliyat gerektiriyor mu? Hasta stabil mi?",
    "/me yakınlarından veya hastadan onam alır, acil durumda iki hekim kaydıyla ilerler."]);
  faz("Ameliyat hazırlığı ve anestezi","Anestezi / Cerrah",lokal?[
    "/me hastayı ameliyat masasına sırtüstü yatırıp yaralı kolu 90 derece abdüksiyonla el masasına alır, basınç noktalarına silikon ped koyar.",
    "/me EKG, noninvaziv tansiyon, SpO2 ve kapnografi bağlar, nazal kanülle oksijen verir.",
    "/me ultrason probunu steril kılıfla örtüp "+(yar[0].b==="bacak"?"femoral ve siyatik sinir bloğu için iğneyi in-plane görüntüyle ilerletir, Bupivakain 0,25% ile blok yapar.":yar[0].b==="omuz"?"interskalen blok için iğneyi brakiyal pleksus kökleri arasına ilerletip Bupivakain 0,25% ile blok yapar.":"aksiller brakiyal pleksus bloğu için iğneyi arter çevresine ilerletip Bupivakain 0,25% ile çevresel dağıtım yapar."),
    "/me blok yayılımını soğuk ve iğne testiyle doğrular; hasta rahatsa Midazolam 1-2 mg ve Propofol infüzyonuyla hafif sedasyon uygular.",
    "/me bloğa rağmen ağrı veya hasta uyumsuzluğu olursa laringeal maske ile genel anesteziye geçeceğini ekibe bildirir.",
    "/me 2 gram Sefazolini kesiden 30 dakika önce IV verir, tetanos aşısını kayda geçirir.",
    "/me cerrahi yıkanma yapıp steril önlük ve çift eldiven giyer.",
    "/me \"Time out\" diyerek hasta, işlem, taraf ve alerji bilgisini sesli doğrular.",
    "/me hemşireyle başlangıç sünger, iğne, bistüri ve alet sayımını yapar."]:[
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
  am.forEach((id,n)=>{for(const a of B[id].am.filter(a=>!a.e||a.e===(lokal?"lokal":"agir")))faz((am.length>1?(n+1)+". ameliyat: ":"Ameliyat: ")+a.t,a.r,a.l)});
  faz("Ameliyat sonu","Cerrah / Anestezi",lokal?[
    "/me hemşireyle sünger, iğne, bistüri ve alet sayımını eksiksiz doğrular.",
    "/me yarayı steril pansumanla örtüp elastik bandajı distalden proksimale sarar, uzvu atelle destekler.",
    "/me sinir bloğunun etkisi sürerken ilk ağrı kesici dozunu planlar.",
    "/me nazal oksijeni kesip hastayı derlenme odasına yarı oturur pozisyonda devreder.",
    "/me nabız, kapiller dolum, parmak hareketi ve his değişimini ilk saat 15 dakikada bir kayda geçirir."]:[
    "/me hemşireyle sünger, iğne ve alet sayımını eksiksiz doğrular.",
    "/me tüm yaralara steril pansuman yapar, dren miktarlarını işaretler.",
    "/me kan gazı, hemogram ve vücut ısısını kontrol eder.",
    "/me stabil hastada kas gevşeticiyi Sugammadex ile geri çevirir; stabil değilse entübe bırakır.",
    "/me monitör ve ventilatörle yoğun bakıma bizzat devreder."]);
  faz(lokal?"Servis ve taburculuk takibi":"Yoğun bakım takibi","Doktor / Hemşire",lokal?[
    "/me hastayı 2-4 saat gözlemler; nörovasküler muayene, ağrı ve yara yeri kanamasını izletir.",
    "/me oral Parasetamol, Ibuprofen ve gerekirse kısa süreli Oksikodon ile ağrı planını yazar.",
    "/me Sefaleksin 500 mg günde 4 doz, 5 gün antibiyotik ve tetanos aşısını order eder.",
    "/me pansumanı 48. saatte, dikişi 10-14. günde alma planını ve kolu yüksekte tutma, parmakları sık oynatma talimatını hastaya anlatır.",
    "/me kolda artan ağrı, uyuşma, soğukluk, şişlik veya ateşte hemen başvurmasını söyler."]:[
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
  const yar=Object.entries(out).filter(([,t])=>t).map(([b,t])=>({b,t}));yar.agir=/ic kanama|sok|fiskir|arter|masif|kan kayb|tansiyon dus|nabiz yok/.test(n);return{yar,bolgeler:Object.keys(out),agir:yar.agir};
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
