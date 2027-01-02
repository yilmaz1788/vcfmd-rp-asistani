// VCFMD menüsü: oyun içi modun web karşılığı. Veriler yalnız bu tarayıcıda tutulur.
(function(){
'use strict';
const ANA=document.getElementById('modmenu');if(!ANA)return;
const ANAHTAR='vcfmd.mod';
let D={hasta:{},rapor:[],mesai:null,mesailer:[],reklam:[],randevu:[],not:{},ayar:{ad:'',rutbe:'',foto:'',webhook:''}};
try{const k=JSON.parse(localStorage.getItem(ANAHTAR));if(k)D=Object.assign(D,k)}catch(e){}
const kaydet=()=>{try{localStorage.setItem(ANAHTAR,JSON.stringify(D));return true}catch(e){return false}};
const $=id=>document.getElementById(id);
const h=(t,o,...c)=>{const e=document.createElement(t);for(const k in o||{}){if(k.startsWith('on'))e[k]=o[k];else if(k==='class')e.className=o[k];else if(k==='value')e.value=o[k];else e.setAttribute(k,o[k])}e.append(...c.filter(x=>x!=null&&x!==false));return e};
const btn=(m,f,c)=>h('button',{type:'button',onclick:f,class:c||''},m);
const alan=(etiket,el)=>h('label',{class:'al'},h('span',null,etiket),el);
const giris=(ph,v,tip)=>h('input',{type:tip||'text',placeholder:ph,value:v||'',autocomplete:'off'});
const kutu=(ph,v,r)=>{const t=h('textarea',{placeholder:ph,rows:r||4});t.value=v||'';return t};
const simdi=()=>new Date().toLocaleString('tr-TR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
const gun=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const sure=ms=>{const d=Math.floor(ms/60000);return Math.floor(d/60)+' sa '+d%60+' dk'};
const anah=s=>String(s||'').toLocaleLowerCase('tr').replace(/_/g,' ').replace(/\s+/g,' ').trim();
let durum;
const bildir=m=>{if(durum)durum.textContent=m};
async function kopyala(m){
  try{await navigator.clipboard.writeText(m);return true}catch(e){}
  const t=kutu('',m);document.body.append(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}t.remove();return ok;
}
const kopyaBtn=al=>btn('Kopyala',async()=>bildir(await kopyala(al())?'Kopyalandı.':'Kopyalanamadı; metni elle seçin.'));

// ---- Discord (webhook adresi yalnız bu tarayıcıda saklanır)
const WH=/^https:\/\/(?:ptb\.|canary\.)?(?:discord|discordapp)\.com\/api\/webhooks\/\d+\/[\w-]+$/;
// Ekip kurulumu: webhook depoya yalnız şifreli girer (PBKDF2 + AES-GCM). Boşsa elle girilir.
const EKIP=window.VCFMD_EKIP||'';
const b64=u=>btoa(String.fromCharCode(...u)),b64c=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
async function turet(parola,tuz){
  const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(parola),'PBKDF2',false,['deriveKey']);
  return crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:tuz,iterations:600000},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
}
async function sifrele(metin,parola){
  const tuz=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
  const c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await turet(parola,tuz),new TextEncoder().encode(metin)));
  return b64(new Uint8Array([...tuz,...iv,...c]));
}
async function coz(kod,parola){
  const v=b64c(kod.trim());
  return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:v.slice(16,28)},await turet(parola,v.slice(0,16)),v.slice(28)));
}
let sonGonderim=0;
async function gonder(metin,dosyalar){
  const u=D.ayar.webhook;
  if(!WH.test(u)){bildir('Önce Ayarlar sekmesine Discord webhook adresini girin.');return false}
  if(Date.now()-sonGonderim<5000){bildir('Art arda gönderim engellendi; birkaç saniye bekleyin.');return false}
  sonGonderim=Date.now();
  const f=new FormData(),ek=[...(dosyalar||[])];
  let icerik=metin;
  if(icerik.length>1900){ek.unshift(new File([metin],'rapor.txt',{type:'text/plain'}));icerik=metin.split('\n')[0].slice(0,200)+' (tamamı ekte)'}
  f.append('payload_json',JSON.stringify({content:icerik,allowed_mentions:{parse:[]}}));
  ek.slice(0,10).forEach((d,i)=>f.append('files['+i+']',d,d.name));
  bildir('Gönderiliyor...');
  try{const y=await fetch(u,{method:'POST',body:f});if(!y.ok)throw new Error(y.status);bildir('Discord\u2019a gönderildi.');return true}
  catch(e){bildir('Gönderilemedi ('+(e.message||'ağ')+'). Claude önizlemesinde ağ kapalıdır; GitHub Pages sayfasında deneyin veya metni kopyalayın.');return false}
}

// ---- çoklu seçim (aranabilir)
function secim(baslik,liste,secili,degisti){
  const ara=giris(baslik+' ara...'),k=h('div',{class:'cips'}),oz=h('span',{class:'say'});
  const ciz=()=>{
    const q=anah(ara.value);k.textContent='';
    liste.filter(x=>!q||anah(x).includes(q)).forEach(x=>{
      const b=btn(x,()=>{secili.has(x)?secili.delete(x):secili.add(x);b.classList.toggle('on');oz.textContent=secili.size?' ('+secili.size+')':'';degisti()},secili.has(x)?'on':'');k.append(b)});
    if(q&&!k.firstChild)k.append(btn('+ "'+ara.value.trim()+'" ekle',()=>{const x=ara.value.trim();liste.push(x);secili.add(x);ara.value='';oz.textContent=' ('+secili.size+')';ciz();degisti()}));
  };
  ara.oninput=ciz;ciz();
  return h('details',{class:'sc'},h('summary',null,baslik,oz),ara,k);
}
const L={
sikayet:['Baş ağrısı','Baş dönmesi','Bilinç kaybı (bayılma)','Bulanık görme','Kulak çınlaması','Boyun ağrısı','Boğazda yanma','Nefes darlığı','Nefes alırken batıcı göğüs ağrısı','Baskı tarzında göğüs ağrısı','Sol kola yayılan ağrı','Çarpıntı','Soğuk terleme','Öksürük','Kanlı öksürük','Karın ağrısı (sağ alt)','Karın ağrısı (yaygın)','Bulantı','Kusma','Kanlı kusma','İshal','Siyah dışkı','İdrarda yanma','İdrarda kan','Yan ağrısı','Sırt ağrısı','Bel ağrısı','Uzuvda ağrı','Uzuvda şişlik','Uzuvda uyuşma','Hareket ettirememe','Dış kanama','Delici yara ağrısı','Yanık ağrısı','Ateş','Titreme','Halsizlik','Nöbet geçirme','Kasılma','Konuşma bozukluğu','Yüzde kayma','Aşırı huzursuzluk / panik','Uyku hali','Kaşıntı ve döküntü','Dudak ve dilde şişme'],
bolge:['Saçlı deri','Alın','Göz','Burun','Çene','Boyun','Sağ omuz','Sol omuz','Sağ köprücük','Sol köprücük','Sağ üst kol','Sol üst kol','Sağ dirsek','Sol dirsek','Sağ ön kol','Sol ön kol','Sağ el bileği','Sol el bileği','Sağ el','Sol el','Göğüs sağ','Göğüs sol','Üst karın','Alt karın','Sırt','Bel','Pelvis','Sağ kalça','Sol kalça','Sağ uyluk','Sol uyluk','Sağ diz','Sol diz','Sağ baldır','Sol baldır','Sağ ayak bileği','Sol ayak bileği','Sağ ayak','Sol ayak'],
yara:['Kurşun yarası','Bıçak / kesici yara','Saplanmış cisim','Ezik / darp','Sıyrık','Yırtık','Açık kırık','Kapalı kırık','Çıkık','Burkulma','Yanık (1. derece)','Yanık (2. derece)','Yanık (3. derece)','Isırık','Uzuv kopması','İç kanama şüphesi'],
bulgu:['Bilinç açık','Bilinç bulanık','Bilinç kapalı','Hava yolu açık','Solunum normal','Solunum hızlı','Solunum yok','Nabız normal','Nabız hızlı','Nabız zayıf','Nabız yok','Tansiyon normal','Tansiyon düşük','Tansiyon yüksek','SpO2 normal','SpO2 düşük','Cilt soluk ve soğuk','Pupiller eşit','Pupiller eşit değil','Şeker düşük','Şeker yüksek','Ateş yüksek','Deformite','Karında sertlik'],
islem:['Olay yeri güvenliği','Boyunluk','Sırt tahtası','Turnike','Basılı pansuman','Oksijen','Balon-maske','Entübasyon','CPR','Defibrilasyon','Damar yolu','Serum','Kan nakli','Ağrı kesici','Antibiyotik','Tetanoz aşısı','Atel','Alçı','Dikiş','Göğüs tüpü','Röntgen','BT','USG (FAST)','EKG','Kan tahlili','Ameliyata alındı','Yoğun bakıma yatırıldı','Taburcu edildi'],
ameliyat:['Laparotomi','Torakotomi','Kraniyotomi','Apendektomi','Splenektomi','Bağırsak onarımı','Karaciğer onarımı','Damar onarımı','Tendon onarımı','Kurşun çıkarma','Saplanan cisim çıkarma','Debridman','Açık redüksiyon ve plak-vida','İntramedüller çivi','Eksternal fiksatör','Fasyotomi','Ampütasyon','Replantasyon','Greft'],
anestezi:['Genel anestezi','Spinal anestezi','Bölgesel blok','Lokal anestezi','Sedasyon'],
sonuc:['Komplikasyonsuz tamamlandı','Kanama kontrol altında','Durumu stabil','Durumu kritik','Servise alındı','Yoğun bakıma alındı','Kontrole çağrıldı','Sevk edildi'],
olum:['Kurşun yaralanması','Delici kesici alet yaralanması','Araç içi trafik kazası','Yüksekten düşme','Yanık','Duman soluma','Boğulma','Aşırı doz','Kalp krizi','Kanama şoku','Kafa travması','Nedeni bilinmiyor'],
otopsi:['Giriş yarası','Çıkış yarası','Mermi çekirdeği çıkarıldı','Kesik / saplama izi','Savunma yarası','Boyunda iz','Kafatası kırığı','Beyin kanaması','Kaburga kırığı','Akciğer yaralanması','Kalp yaralanması','Karın organ yaralanması','İç kanama','Toksikoloji örneği alındı','Ölü morluğu','Ölü sertliği'],
olay:['Trafik kazası','Silahlı yaralama','Bıçaklı kavga','Darp','Yangın','İntihar girişimi','Düşme','İş kazası','Boğulma','Toplu yaralanma','Asılsız ihbar','Polis desteği istendi','İtfaiye desteği istendi','İkinci ambulans istendi']};

// ---- rapor türleri: [ad, [alan listesi]]  alan: ['s',başlık,liste] seçim, ['m',başlık] metin, ['u',başlık] uzun
const TUR={
kabul:['Hasta kabul',[['s','Şikâyet','sikayet'],['s','Yaralanan bölge','bolge'],['s','Yaralanma türü','yara'],['s','Bulgular','bulgu'],['s','Yapılanlar','islem'],['s','Sonuç','sonuc'],['u','Ek not']]],
recete:['E-reçete',[['m','Tanı'],['r'],['u','Öneri / kontrol tarihi']]],
ameliyat:['Ameliyat raporu',[['m','Ameliyatı yapan cerrah'],['m','Ekip'],['s','Bölge','bolge'],['s','Ameliyat','ameliyat'],['s','Anestezi','anestezi'],['s','Sonuç','sonuc'],['u','Ameliyat notu']]],
olum:['Tıbbi ölüm',[['m','Ölüm saati'],['m','Olay yeri'],['s','Olası neden','olum'],['s','Yapılanlar','islem'],['u','Ek not']]],
otopsi:['Otopsi',[['m','Otopsiyi yapan'],['s','Bölge','bolge'],['s','Bulgular','otopsi'],['s','Ölüm nedeni','olum'],['u','Açıklama'],['c']]],
olay:['Olay raporu',[['m','Olay yeri'],['s','Olay türü','olay'],['m','Yaralı sayısı'],['s','Yapılanlar','islem'],['u','Olayın özeti']]],
gorev:['Görev yeri',[['m','Görev yeri'],['m','Ekip / araç'],['m','Süre'],['u','Yapılanlar']]],
devir:['Vaka devri',[['m','Devralan personel'],['s','Bulgular','bulgu'],['s','Yapılanlar','islem'],['u','Bekleyen işler']]],
psk:['Psikiyatri seansı',[['m','Doktor'],['u','Seans özeti'],['u','Plan / sonraki randevu'],['c']]]};
const HASTASIZ={olay:1,gorev:1};

// ---- ilaç listesi (ilk e-reçetede yüklenir)
let IL=null;
async function ilaclar(){
  if(IL)return IL;
  const t=await(await fetch('ilac.txt')).text(),R=[],P=[];let m,ad;
  for(const l of t.split('\n')){if(!l)continue;if(l[0]==='@'){m=l[1];ad=l.slice(3);continue}
    if(m==='R')R.push(l.split('|'));else if(m==='P')P.push([ad,l.split(',')])}
  return IL={R,P};
}
const ilacSatir=x=>x[0]+' · '+[x[2],x[3],x[4]&&x[4].replace('#','adet ')].filter(Boolean).join(' · ');
function receteAlani(secili,degisti){
  const ara=giris('İlaç adı, şikâyet veya vaka ara (örn. kurşun, ağrı)'),sonuc=h('div',{class:'cips'}),liste=h('div');
  const yaz=()=>{liste.textContent='';secili.forEach(s=>liste.append(h('div',{class:'satir'},h('span',null,s),btn('✕',()=>{secili.delete(s);yaz();degisti()}))))};
  const ciz=async()=>{
    let v;try{v=await ilaclar()}catch(e){sonuc.textContent='İlaç listesi yüklenemedi.';return}
    const q=anah(ara.value);sonuc.textContent='';
    v.P.filter(p=>!q||anah(p[0]).includes(q)).slice(0,q?6:4).forEach(p=>sonuc.append(btn('Vaka: '+p[0],()=>{
      p[1].forEach(n=>{const x=v.R.find(r=>r[0]===n)||v.R.find(r=>r[0].startsWith(n));secili.add(x?ilacSatir(x):n)});yaz();degisti()},'vk')));
    if(q.length>1)v.R.filter(r=>anah(r[0]+' '+r[1]).includes(q)).slice(0,14).forEach(r=>sonuc.append(btn(r[0]+' ('+r[1]+')',()=>{secili.add(ilacSatir(r));yaz();degisti()})));
  };
  ara.oninput=ciz;ciz();yaz();
  return h('div',null,alan('İlaçlar',ara),sonuc,liste);
}

// ---- hasta
function hastaKaydet(ad,kimlik,tel,gor){
  if(!anah(ad))return;const k=anah(ad),e=D.hasta[k]||{};
  D.hasta[k]={ad:ad.trim(),kimlik:kimlik||e.kimlik||'',tel:tel||e.tel||'',gor:gor||e.gor||'',son:simdi()};
}
function chatlogAyikla(m){
  const al=re=>{const x=[...m.matchAll(re)].pop();return x?x[1].trim():''};
  return{ad:al(/(?:ad[ıi]?\s*soyad[ıi]?|isim)\s*[:=]\s*([^\n,|]+)/gi),kimlik:al(/kimlik(?:\s*(?:no|numaras[ıi]))?\s*[:=#]\s*([A-Z0-9-]{2,})/gi),tel:al(/(?:telefon|tel)(?:\s*(?:no|numaras[ıi]))?\s*[:=#]\s*([\d -]{3,}\d)/gi)};
}

// ---- sekmeler
let aktifTur='kabul';
function sRapor(s){
  const t=TUR[aktifTur],sec=h('div',{class:'cips tur'});
  Object.keys(TUR).forEach(k=>sec.append(btn(TUR[k][0],()=>{aktifTur=k;ac(0)},k===aktifTur?'on':'')));
  const onizle=kutu('Rapor taslağı',"",10),ek=[],degerler=[];
  let ad,kim,tel,gor;
  const yaz=()=>{
    const r=['**VCFMD · '+t[0].toLocaleUpperCase('tr')+'**','Tarih: '+simdi()];
    if(ad){r.push('Hasta: '+(ad.value||'-'),'Kimlik: '+(kim.value||'-'),'Telefon: '+(tel.value||'-'));if(gor.value)r.push('Görünüm: '+gor.value)}
    degerler.forEach(([b,al])=>{const v=al();if(v)r.push(b+': '+v)});
    r.push('Düzenleyen: '+[D.ayar.rutbe,D.ayar.ad].filter(Boolean).join(' '));
    onizle.value=r.join('\n');
  };
  s.append(sec);
  if(!HASTASIZ[aktifTur]){
    const dl=h('datalist',{id:'hl'},...Object.values(D.hasta).map(x=>h('option',{value:x.ad})));
    ad=giris('Ad Soyad');ad.setAttribute('list','hl');kim=giris('Kimlik no');tel=giris('Telefon');gor=giris('Görünüm');
    const doldur=()=>{const x=D.hasta[anah(ad.value)];if(x){kim.value=kim.value||x.kimlik;tel.value=tel.value||x.tel;gor.value=gor.value||x.gor;bildir('Kayıtlı hasta tanındı.')}};
    ad.onchange=()=>{doldur();yaz()};[kim,tel,gor].forEach(e=>e.oninput=yaz);ad.oninput=yaz;
    const cl=kutu('Sohbetten satırları yapıştırın (Ad Soyad:, Kimlik no:, Telefon:)','',3);
    cl.oninput=()=>{const x=chatlogAyikla(cl.value);if(x.ad&&!ad.value)ad.value=x.ad;if(x.kimlik)kim.value=x.kimlik;if(x.tel)tel.value=x.tel;doldur();yaz()};
    s.append(h('div',{class:'iki'},alan('Hasta',ad),alan('Kimlik',kim),alan('Telefon',tel),alan('Görünüm',gor)),dl,
      h('details',{class:'sc'},h('summary',null,'Sohbetten otomatik doldur'),cl));
  }
  t[1].forEach(f=>{
    if(f[0]==='s'){const set=new Set();degerler.push([f[1],()=>[...set].join(', ')]);s.append(secim(f[1],L[f[2]].slice(),set,yaz))}
    else if(f[0]==='m'||f[0]==='u'){const e=f[0]==='m'?giris(f[1]):kutu(f[1],'',3);e.oninput=yaz;degerler.push([f[1],()=>e.value.trim()]);s.append(alan(f[1],e))}
    else if(f[0]==='r'){const set=new Set();degerler.push(['İlaçlar',()=>set.size?'\n- '+[...set].join('\n- '):'']);s.append(receteAlani(set,yaz))}
    else{const d=h('input',{type:'file',accept:'.txt,.log,image/*',multiple:''});d.onchange=()=>{ek.length=0;ek.push(...d.files)};s.append(alan('Chatlog / görsel ekle (yalnız Discord gönderiminde)',d))}
  });
  const sakla=gonderildi=>{
    if(ad){hastaKaydet(ad.value,kim.value,tel.value,gor.value)}
    D.rapor.unshift({t:Date.now(),tar:simdi(),tur:t[0],ad:ad?ad.value:'',metin:onizle.value,g:!!gonderildi});
    D.rapor.length=Math.min(D.rapor.length,200);
    return kaydet();
  };
  s.append(alan('Taslak (düzenlenebilir)',onizle),h('div',{class:'dgm'},kopyaBtn(()=>onizle.value),
    btn('Kaydet',()=>bildir(sakla(false)?'Kaydedildi.':'Tarayıcı depolamayı engelliyor; kayıt sayfa kapanınca silinir.')),
    btn('Discord\u2019a gönder',async()=>{if(await gonder(onizle.value,ek))sakla(true)},'ana')));
  yaz();
}
function sHasta(s){
  const ara=giris('Ad, kimlik veya telefon ara'),liste=h('div');
  const ciz=()=>{
    const q=anah(ara.value);liste.textContent='';
    const v=Object.entries(D.hasta).filter(([k,x])=>!q||anah(x.ad+' '+x.kimlik+' '+x.tel).includes(q));
    liste.append(h('p',{class:'say'},v.length+' kayıt'));
    v.slice(0,50).forEach(([k,x])=>{
      const n=D.rapor.filter(r=>anah(r.ad)===k).length;
      liste.append(h('div',{class:'satir'},h('span',null,h('b',null,x.ad),' · Kimlik: '+(x.kimlik||'-')+' · Tel: '+(x.tel||'-')+(x.gor?' · '+x.gor:'')+' · '+n+' rapor'),
        btn('✕',()=>{if(confirm(x.ad+' kaydı silinsin mi?')){delete D.hasta[k];kaydet();ciz()}})))});
  };
  ara.oninput=ciz;
  const a=giris('Ad Soyad'),b=giris('Kimlik'),c=giris('Telefon'),toplu=kutu('Her satıra: Ad Soyad; Kimlik; Telefon','',3);
  s.append(alan('Veritabanında ara',ara),liste,
    h('details',{class:'sc'},h('summary',null,'Kayıt ekle'),a,b,c,btn('Ekle',()=>{if(!a.value.trim())return;hastaKaydet(a.value,b.value,c.value);kaydet();a.value=b.value=c.value='';ciz()},'ana')),
    h('details',{class:'sc'},h('summary',null,'Toplu giriş'),toplu,btn('Hepsini ekle',()=>{let n=0;toplu.value.split('\n').forEach(l=>{const p=l.split(';').map(x=>x.trim());if(p[0]){hastaKaydet(p[0],p[1],p[2]);n++}});kaydet();toplu.value='';bildir(n+' kayıt eklendi.');ciz()},'ana')));
  ciz();
}
let sayacBas=0,zaman=null;
function sMesai(s){
  const saat=h('div',{class:'saat'}),psaat=h('div',{class:'saat k'}),ss=h('input',{type:'file',accept:'image/*',multiple:''});
  const bas=h('div',{class:'dgm'});
  const tik=()=>{
    if(!saat.isConnected){clearInterval(zaman);return}
    saat.textContent=D.mesai?'Mesai: '+sure(Date.now()-D.mesai)+(Date.now()-D.mesai>8*3600000?' · Mesaiyi kapatmayı unutmuş olabilirsiniz!':''):'Mesai kapalı';
    psaat.textContent=sayacBas?'Görev yeri: '+sure(Date.now()-sayacBas):'';
  };
  const bildirim=m=>'**VCFMD · '+m+'**\n'+[D.ayar.rutbe,D.ayar.ad].filter(Boolean).join(' ')+' · '+simdi();
  const ozet=()=>{
    const b=D.mesai||0,r=D.rapor.filter(x=>x.t>=b),say={};r.forEach(x=>say[x.tur]=(say[x.tur]||0)+1);
    const rk=D.reklam.filter(t=>t>=b).length;
    return bildirim('MESAİ BİTİŞİ')+'\nSüre: '+(b?sure(Date.now()-b):'-')+'\nRapor: '+r.length+(r.length?' ('+Object.entries(say).map(([k,v])=>k+' '+v).join(', ')+')':'')+'\nReklam: '+rk+' ($'+rk*500+')';
  };
  const ozetKutu=kutu('Mesai sonu özeti','',6);
  bas.append(btn('Mesaiye başla',async()=>{if(D.mesai){bildir('Mesai zaten açık.');return}D.mesai=Date.now();kaydet();tik();const m=bildirim('MESAİ BAŞLANGICI');ozetKutu.value=m;if(D.ayar.webhook)await gonder(m,ss.files)},'ana'),
    btn('Mesaiyi bitir',async()=>{if(!D.mesai){bildir('Açık mesai yok.');return}const m=ozet();ozetKutu.value=m;D.mesailer.unshift({tar:simdi(),metin:m});D.mesailer.length=Math.min(D.mesailer.length,60);D.mesai=null;kaydet();tik();if(D.ayar.webhook)await gonder(m,ss.files)}),
    btn('Görev yeri sayacı',()=>{sayacBas=sayacBas?0:Date.now();tik()}));
  const rek=kutu('Reklam metni','VCFMD | ',2),rsay=h('p',{class:'say'});
  const rciz=()=>rsay.textContent='Bu tarayıcıda sayılan reklam: '+D.reklam.length+' ($'+D.reklam.length*500+')';
  s.append(saat,psaat,alan('Ekran görüntüsü (isteğe bağlı)',ss),bas,alan('Özet',ozetKutu),h('div',{class:'dgm'},kopyaBtn(()=>ozetKutu.value)),
    h('details',{class:'sc'},h('summary',null,'Reklam (/reklam)'),rek,h('div',{class:'dgm'},btn('Kopyala ve say',async()=>{
      const m=rek.value.trim();if(!/^(VCFMD|Vice City Fire Medical Department)/i.test(m)){bildir('Reklam VCFMD etiketi veya departmanın tam adıyla başlamalı.');return}
      if(await kopyala('/reklam '+m)){D.reklam.push(Date.now());kaydet();rciz();bildir('Kopyalandı ve sayıldı.')}},'ana')),rsay));
  clearInterval(zaman);zaman=setInterval(tik,15000);tik();rciz();
}
function sRandevu(s){
  const hs=giris('Hasta'),dr=giris('Doktor',D.ayar.ad),tr=giris('',gun(),'date'),st=giris('','', 'time'),tur=h('select',null,...['Psikiyatri','Kontrol','Ameliyat','Muayene'].map(x=>h('option',null,x)));
  const liste=h('div'),gunSec=giris('',gun(),'date');
  const metin=r=>'**VCFMD · RANDEVU**\n'+r.tur+' · '+r.gun+' '+r.saat+'\nHasta: '+r.hasta+'\nDoktor: '+r.dr;
  const ciz=()=>{
    liste.textContent='';const v=D.randevu.filter(r=>r.gun===gunSec.value).sort((a,b)=>a.saat.localeCompare(b.saat));
    if(!v.length)liste.append(h('p',{class:'say'},'Bu gün için randevu yok.'));
    v.forEach(r=>liste.append(h('div',{class:'satir'},h('span',null,h('b',null,r.saat),' · '+r.hasta+' · '+r.tur+' · '+r.dr),btn('Gönder',()=>gonder(metin(r))),btn('✕',()=>{D.randevu.splice(D.randevu.indexOf(r),1);kaydet();ciz()}))));
  };
  gunSec.onchange=ciz;
  s.append(h('div',{class:'iki'},alan('Hasta',hs),alan('Doktor',dr),alan('Gün',tr),alan('Saat',st),alan('Tür',tur)),
    btn('Randevu ekle',()=>{if(!hs.value.trim()||!tr.value||!st.value){bildir('Hasta, gün ve saat girin.');return}D.randevu.push({hasta:hs.value.trim(),dr:dr.value,gun:tr.value,saat:st.value,tur:tur.value});gunSec.value=tr.value;kaydet();hs.value='';ciz()},'ana'),
    alan('Günün listesi',gunSec),liste);
  ciz();
}
function sNot(s){
  s.append(h('p',{class:'say'},'Notlar hiçbir yere gönderilmez; yalnız bu tarayıcıda durur.'));
  ['Genel',...Object.values(TUR).map(t=>t[0])].forEach(k=>{const e=kutu(k+' notu',D.not[k],3);e.oninput=()=>{D.not[k]=e.value;kaydet()};
    const d=h('details',{class:'sc'},h('summary',null,k+(D.not[k]?' •':'')),e);if(k==='Genel')d.open=true;s.append(d)});
}
function sGonderilen(s){
  if(!D.rapor.length&&!D.mesailer.length)s.append(h('p',{class:'say'},'Henüz kayıt yok.'));
  D.rapor.slice(0,80).forEach(r=>{const t=kutu('',r.metin,8);
    s.append(h('details',{class:'sc'},h('summary',null,(r.g?'✔ ':'• ')+r.tar+' · '+r.tur+(r.ad?' · '+r.ad:'')),t,h('div',{class:'dgm'},kopyaBtn(()=>t.value),
      btn('Discord\u2019a gönder',async()=>{if(await gonder(t.value)){r.g=true;r.metin=t.value;kaydet()}}),btn('Sil',()=>{D.rapor.splice(D.rapor.indexOf(r),1);kaydet();ac(SEKME.findIndex(x=>x[1]===sGonderilen))}))))});
  D.mesailer.slice(0,20).forEach(m=>s.append(h('details',{class:'sc'},h('summary',null,'Mesai · '+m.tar),kutu('',m.metin,6))));
}
function sAyar(s){
  const a=giris('Ad Soyad',D.ayar.ad),r=h('select',null,...['','Stajyer','EMT','Paramedik','Hemşire','Doktor','Uzman Doktor','Başhekim Yardımcısı','Başhekim'].map(x=>h('option',null,x)));
  r.value=D.ayar.rutbe;const w=giris('https://discord.com/api/webhooks/...',D.ayar.webhook,'password');
  const f=h('input',{type:'file',accept:'image/*'});
  f.onchange=()=>{const d=f.files[0];if(!d)return;const i=new Image();i.onload=()=>{const c=h('canvas',{width:96,height:96}),m=Math.min(i.width,i.height);c.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,96,96);D.ayar.foto=c.toDataURL('image/jpeg',.8);kaydet();kimlik();URL.revokeObjectURL(i.src)};i.src=URL.createObjectURL(d)};
  const ice=h('input',{type:'file',accept:'.json'});
  ice.onchange=async()=>{try{const v=JSON.parse(await ice.files[0].text());let n=0;
    Object.values(v.hasta||{}).forEach(x=>{if(x&&x.ad){hastaKaydet(String(x.ad),String(x.kimlik||''),String(x.tel||''),String(x.gor||''));n++}});
    (v.randevu||[]).forEach(x=>{if(x&&x.hasta&&!D.randevu.some(y=>y.gun===x.gun&&y.saat===x.saat&&y.hasta===x.hasta))D.randevu.push({hasta:String(x.hasta),dr:String(x.dr||''),gun:String(x.gun||''),saat:String(x.saat||''),tur:String(x.tur||'')})});
    kaydet();bildir(n+' hasta kaydı alındı.')}catch(e){bildir('Dosya okunamadı.')}};
  s.append(alan('Ad Soyad',a),alan('Rütbe',r),alan('Yüz fotoğrafı',f),alan('Discord webhook (yalnız bu tarayıcıda saklanır)',w),
    btn('Ayarları kaydet',()=>{if(w.value&&!WH.test(w.value.trim())){bildir('Webhook adresi Discord adresi olmalı.');return}D.ayar.ad=a.value.trim();D.ayar.rutbe=r.value;D.ayar.webhook=w.value.trim();kaydet();kimlik();bildir('Ayarlar kaydedildi.')},'ana'),
    ekipKurulum(()=>{w.value=D.ayar.webhook}),
    h('h3',null,'Veritabanını paylaş'),h('p',{class:'say'},'Dışa aktarılan dosyada hasta ve randevu kayıtları bulunur; webhook bulunmaz.'),
    h('div',{class:'dgm'},btn('Dışa aktar',()=>{const u=URL.createObjectURL(new Blob([JSON.stringify({hasta:D.hasta,randevu:D.randevu})],{type:'application/json'}));h('a',{href:u,download:'vcfmd-veritabani.json'}).click();setTimeout(()=>URL.revokeObjectURL(u),2000)})),
    alan('İçe aktar',ice));
}
function ekipKurulum(bitti){
  const kod=kutu('Şifreli kurulum kodu',EKIP,3),anahtar=giris('Ekip anahtarı (en az 12 karakter)','','password'),adres=giris('Webhook adresi (yalnız kod üretirken)','','password');
  const uret=btn('Rastgele anahtar üret',()=>{const a='abcdefghjkmnpqrstuvwxyz23456789';anahtar.type='text';anahtar.value=[...crypto.getRandomValues(new Uint8Array(20))].map(x=>a[x%a.length]).join('')});
  return h('details',{class:'sc'},h('summary',null,'Ekip için şifreli webhook kurulumu'),
    h('p',{class:'say'},'Personel: kurulum kodu ve ekip anahtarıyla bir kez bağlanır. Anahtarı yalnız ekibe özelden verin; giriş şifresiyle aynı olmasın.'),
    kod,anahtar,h('div',{class:'dgm'},btn('Bağlan',async()=>{
      try{const u=await coz(kod.value,anahtar.value);if(!WH.test(u))throw 0;D.ayar.webhook=u;kaydet();bitti();bildir('Discord bağlantısı kuruldu.')}catch(e){bildir('Kod veya ekip anahtarı yanlış.')}},'ana')),
    h('p',{class:'say'},'Yönetici: kod üretmek için adresi ve anahtarı girin.'),adres,h('div',{class:'dgm'},uret,btn('Şifreli kod üret',async()=>{
      const u=adres.value.trim()||D.ayar.webhook;
      if(!WH.test(u)){bildir('Geçerli bir Discord webhook adresi girin.');return}
      if(anahtar.value.length<12){bildir('Ekip anahtarı en az 12 karakter olmalı.');return}
      kod.value=await sifrele(u,anahtar.value);adres.value='';bildir('Kod üretildi. Anahtarı bir yere not edin.')}),kopyaBtn(()=>kod.value)));
}
function sRehber(s){
  s.append(h('p',{class:'say'},'Senaryolar, kitapçık, teşhis, ilaç ve dikiş rehberi. Kullanıcı adı ve şifre ile açılır.'),$('kgiris'));
}

const SEKME=[['Raporlar',sRapor],['Hastalar',sHasta],['Mesai',sMesai],['Randevu',sRandevu],['Notlar',sNot],['Gönderilen',sGonderilen],['Ayarlar',sAyar],['Tıbbi Rehber',sRehber]];
let aktif=0;
if(window.VCFMD_EK){
  const sakla=(tur,ad,metin,g,al)=>{if(ad&&al&&al.kimlik)hastaKaydet(ad,al.kimlik.value,al.tel&&al.tel.value,al.gorunus&&al.gorunus.value);D.rapor.unshift({t:Date.now(),tar:simdi(),tur,ad,metin,g});D.rapor.length=Math.min(D.rapor.length,200);return kaydet()};
  const ek=window.VCFMD_EK({h,btn,alan,giris,kutu,simdi,anah,kopyaBtn,kopyala,bildir,gonder,sakla,D,kaydet,sekme:n=>ac(SEKME.findIndex(x=>x[0]===n))});
  SEKME.splice(1,0,ek[0]);SEKME.splice(SEKME.length-2,0,ek[1]);
}
const depo=$('kgiris'),nav=h('div',{class:'mnav'}),govde=h('div',{class:'mgov'}),bas=h('div',{class:'mbas'});
durum=h('div',{class:'mdurum',role:'status'});
function kimlik(){
  bas.textContent='';
  bas.append(D.ayar.foto?h('img',{src:D.ayar.foto,alt:''}):h('div',{class:'logo'},'✚'),h('div',null,h('b',null,'VCFMD'),h('small',null,'Vice City Fire Medical Department'),h('small',null,D.ayar.ad?'Hoş geldin, '+[D.ayar.rutbe,D.ayar.ad].filter(Boolean).join(' '):'Adını ve rütbeni Ayarlar\u2019dan gir')));
}
function ac(i){
  aktif=i;durum.textContent='';
  if(depo.parentNode&&depo.parentNode!==ANA){ANA.append(depo)}
  depo.hidden=SEKME[i][1]!==sRehber;
  [...nav.children].forEach((b,j)=>b.classList.toggle('on',i===j));
  govde.textContent='';SEKME[i][1](govde);
}
SEKME.forEach(([ad],i)=>nav.append(btn((i+1)%10+' '+ad,()=>ac(i))));
ANA.append(bas,nav,govde,durum);kimlik();ac(0);
window.vcfmdMenu={ac,ad:n=>{if(!D.ayar.ad&&n){D.ayar.ad=n;kaydet();kimlik()}}};
document.addEventListener('keydown',e=>{
  if(!document.body.classList.contains('kilit')||e.ctrlKey||e.altKey||e.metaKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
  if(e.key>='0'&&e.key<='9'){const i=(+e.key+9)%10;if(SEKME[i])ac(i)}
});
})();
