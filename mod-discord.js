// Discord paneli: sunucunun herkese açık widget verisini gösterir (bot, token veya mesaj okuma yok).
// Sunucu ayarlarında "Sunucu Widget'ı" açık olmalıdır.
(function(){
'use strict';
const SUNUCU='767382423696441395'; // VCFMD
const ANA=document.getElementById('modmenu');if(!ANA)return;
const ANAHTAR='vcfmd.discord',gecerli=k=>/^\d{17,20}$/.test(k);
const h=(t,o,...c)=>{const e=document.createElement(t);for(const k in o||{}){if(k.startsWith('on'))e[k]=o[k];else if(k==='class')e.className=o[k];else e.setAttribute(k,o[k])}e.append(...c.filter(x=>x!=null&&x!==false));return e};
let kimlik=SUNUCU;try{kimlik=kimlik||localStorage.getItem(ANAHTAR)||''}catch(e){}
const govde=h('div'),panel=h('details',{class:'sc',id:'dcpanel'},h('summary',null,'Discord: sunucuda şu an neler oluyor'),govde);
let sayac=0,istek=0;
const yaz=id=>{kimlik=id;try{localStorage.setItem(ANAHTAR,id)}catch(e){}yukle()};
function kurulum(uyari){
  const g=h('input',{type:'text',inputmode:'numeric',placeholder:'Sunucu kimliği (17-20 rakam)',autocomplete:'off'});
  govde.replaceChildren(h('p',{class:'say'},uyari||'Bağlamak için: Sunucu Ayarları → Widget → "Sunucu Widget’ını Etkinleştir". Aynı sayfadaki sunucu kimliğini buraya yapıştırın.'),g,
    h('div',{class:'dgm'},h('button',{type:'button',class:'ana',onclick:()=>{const v=g.value.trim();if(gecerli(v))yaz(v);else kurulum('Sunucu kimliği 17-20 rakam olmalı.')}},'Bağla')));
}
const degistir=()=>SUNUCU?null:h('button',{type:'button',onclick:()=>{istek++;kurulum()}},'Sunucuyu değiştir');
const dugmeler=(...ek)=>h('div',{class:'dgm'},h('button',{type:'button',onclick:()=>yukle()},'Yenile'),...ek,degistir());
function ciz(v){
  const uyeler=Array.isArray(v.members)?v.members:[],kanallar=(Array.isArray(v.channels)?v.channels:[]).slice().sort((a,b)=>a.position-b.position);
  const DURUM={online:'🟢',idle:'🌙',dnd:'⛔'};
  const satir=u=>h('div',{class:'satir'},h('span',null,(DURUM[u.status]||'⚪')+' '+u.username+(u.game&&u.game.name?' · '+u.game.name:'')));
  const ses=kanallar.map(k=>[k,uyeler.filter(u=>u.channel_id===k.id)]).filter(x=>x[1].length);
  let davet=null;
  if(/^https:\/\/(discord\.gg|discord\.com\/invite)\//.test(v.instant_invite||''))davet=h('a',{href:v.instant_invite,target:'_blank',rel:'noopener noreferrer'},'Sunucuya katıl');
  govde.replaceChildren(h('p',null,h('b',null,String(v.name||'Discord')),' · '+(Number(v.presence_count)||0)+' kişi çevrimiçi'),
    h('h4',null,'Ses kanalları'),...(ses.length?ses.map(([k,l])=>h('div',null,h('p',{class:'say'},'🔊 '+k.name+' ('+l.length+')'),...l.map(satir))):[h('p',{class:'say'},kanallar.length?'Seste kimse görünmüyor.':'Herkese açık ses kanalı yok.')]),
    h('h4',null,'Çevrimiçi'),...(uyeler.length?uyeler.map(satir):[h('p',{class:'say'},'Liste boş.')]),
    h('p',{class:'say'},'Son güncelleme '+new Date().toLocaleTimeString('tr-TR')+' · Mesajlar gösterilmez; Discord en fazla 100 üye verir.'),dugmeler(davet));
}
async function yukle(){
  if(!gecerli(kimlik)){kurulum();return}
  const no=++istek;
  if(!govde.firstChild)govde.replaceChildren(h('p',{class:'say'},'Yükleniyor…'));
  try{
    const y=await fetch('https://discord.com/api/guilds/'+kimlik+'/widget.json',{cache:'no-store',credentials:'omit'});
    if(no!==istek)return;
    if(!y.ok){hata(y.status===403?'Sunucunun widget’ı kapalı. Sunucu Ayarları → Widget bölümünden açın.':y.status===404?'Bu kimlikte sunucu bulunamadı.':y.status===429?'Discord çok sık istek aldı; biraz sonra tekrar deneyin.':'Discord yanıtı: '+y.status);return}
    const v=await y.json();if(no===istek)ciz(v);
  }catch(e){if(no===istek)hata('Discord’a ulaşılamadı. Claude önizlemesinde engellidir; GitHub Pages sürümünde çalışır.')}
}
const hata=m=>govde.replaceChildren(h('p',{class:'say'},m),dugmeler());
panel.addEventListener('toggle',()=>{
  clearInterval(sayac);
  if(!panel.open){istek++;return}
  if(gecerli(kimlik)){yukle();sayac=setInterval(()=>{if(!document.hidden&&document.body.classList.contains('kilit'))yukle()},60000)}else kurulum();
});
ANA.insertBefore(panel,ANA.querySelector('.mnav'));
// Duyurular: duyuru.json dosyasından okunur; Discord hesabı gerekmez.
const liste=h('div'),duyuru=h('details',{class:'sc',id:'dcduyuru',hidden:'',open:''},h('summary',null,'📢 VCFMD duyuruları'),liste);
ANA.insertBefore(duyuru,panel);
const tarih=z=>new Date(z).toLocaleString('tr-TR',String(z).length===10?{day:'2-digit',month:'2-digit',year:'numeric'}:{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
const kart=m=>h('div',{class:'k'},h('b',null,String(m.yazar)),h('span',{class:'say'},' · '+tarih(m.zaman)),h('p',{class:'tb',style:'white-space:pre-wrap'},String(m.metin)));
function duyuruCiz(v){
  const kanallar=(v&&Array.isArray(v.kanallar)?v.kanallar:[]).filter(k=>k.mesajlar&&k.mesajlar.length);
  if(!kanallar.length)return;
  const govde=h('div'),sek=h('div',{class:'dgm'});
  const sec=i=>{[...sek.children].forEach((b,j)=>b.className=i===j?'ana':'');const m=kanallar[i].mesajlar;
    const eski=m.slice(3);
    govde.replaceChildren(...m.slice(0,3).map(kart),eski.length?h('button',{type:'button',class:'tam',onclick:e=>e.target.replaceWith(...eski.map(kart))},'Eski duyurular ('+eski.length+')'):'')};
  kanallar.forEach((k,i)=>sek.append(h('button',{type:'button',onclick:()=>sec(i)},String(k.kanal))));
  liste.replaceChildren(sek,govde,h('p',{class:'say'},'Discord’dan alındı: '+tarih(v.guncelleme)));
  sec(0);duyuru.hidden=false;
}
fetch('duyuru.json',{cache:'no-store'}).then(y=>y.ok?y.json():null).then(duyuruCiz).catch(()=>{});
// Kitapçıklar: bot discord-kitap.json yazınca görünür; yalnız açılınca indirilir.
const kgov=h('div'),kitap=h('details',{class:'sc',id:'dckitap',hidden:''},h('summary',null,'📚 Discord kitapçıkları'),kgov);
ANA.insertBefore(kitap,panel);
const sadelik=s=>String(s).toLocaleLowerCase('tr');
function kitapCiz(v){
  const kanallar=v&&Array.isArray(v.kanallar)?v.kanallar:[];
  const ara=h('input',{type:'text',placeholder:'Kitapçıklarda ara (en az 3 harf)',autocomplete:'off'}),liste=h('div');
  const parca=m=>h('p',{class:'tb',style:'white-space:pre-wrap'},String(m));
  const bolum=(k,mesajlar,acik)=>{const ic=h('div'),d=h('details',{class:'k'},h('summary',null,k.kanal),ic);
    d.addEventListener('toggle',()=>{if(d.open&&!ic.firstChild)ic.append(...mesajlar.map(parca))});if(acik)d.open=true;return d};
  const goster=()=>{const q=sadelik(ara.value.trim());let son='';const cikti=[];
    for(const k of kanallar){
      const m=q.length<3?k.mesajlar:k.mesajlar.filter(x=>sadelik(x).includes(q));
      if(!m.length)continue;
      if(k.kategori!==son){son=k.kategori;cikti.push(h('h4',null,String(son)))}
      cikti.push(bolum(k,m,false));
    }
    liste.replaceChildren(...(cikti.length?cikti:[h('p',{class:'say'},'Sonuç yok.')]))};
  ara.addEventListener('input',goster);
  kgov.replaceChildren(ara,liste,h('p',{class:'say'},'Discord’dan alındı: '+tarih(v.guncelleme)));goster();
}
let kitapIstendi=false;
fetch('discord-kitap.json',{method:'HEAD',cache:'no-store'}).then(y=>{if(y.ok)kitap.hidden=false}).catch(()=>{});
kitap.addEventListener('toggle',()=>{
  if(!kitap.open||kitapIstendi)return;kitapIstendi=true;
  kgov.replaceChildren(h('p',{class:'say'},'Yükleniyor…'));
  fetch('discord-kitap.json',{cache:'no-store'}).then(y=>y.json()).then(kitapCiz).catch(()=>{kitapIstendi=false;kgov.replaceChildren(h('p',{class:'say'},'Yüklenemedi; kapatıp tekrar açın.'))});
});
})();
