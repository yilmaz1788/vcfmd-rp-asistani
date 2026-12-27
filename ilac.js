// İlaç rehberi: yalnızca sekme açılınca yüklenir
(function(){
let V=null,tur='R';
const ayir=t=>{const v={R:[],I:[],P:[],D:[]};let h,k;for(const l of t.split('\n')){if(!l)continue;if(l[0]==='@'){h=l[1];k={ad:l.slice(3),l:[]};v[h].push(k)}else if(h==='R'||h==='I')k.l.push(l.split('|'));else k.l.push(...l.split(/,(?!\d)/))}return v};
// paket adları listedeki ada (parantezsiz hali veya başlangıcı) göre bulunur
const bul=(t,ad)=>{const L=V[t].flatMap(k=>k.l);return L.find(x=>x[0]===ad)||L.find(x=>x[0].split(' (')[0]===ad)||L.find(x=>x[0].startsWith(ad))};
const kd=(ad,metin)=>{const b=el('button',ad);b.type='button';b.onclick=async()=>{await pano(metin);b.textContent="Kopyalandı";setTimeout(()=>b.textContent=ad,900)};return b};
function kart(x){
  const k=el('div','','border-top:1px solid var(--line);padding:8px 0'),r=el('div');r.className='row';r.style.marginTop='4px';
  k.append(el('b',x[0]),el('span'," · "+x[1]));
  if(tur==='R'){
    k.append(el('div',"Rx: "+x[0].split(' (')[0]+" "+x[2]+"  "+x[4]),el('div',"S: "+x[3],'color:var(--dim)'));
    r.append(kd("Reçeteyi kopyala","/me reçeteye "+x[0].split(' (')[0]+" "+x[2]+" "+x[4]+" yazar."),kd("Kullanımı kopyala","/do Reçetede: "+x[3]+"."));
  }else{
    k.append(el('div',"Doz: "+x[2]),el('div',[x[3],x[4]&&"Dikkat: "+x[4]].filter(Boolean).join(' · '),'color:var(--dim)'),x[5]&&el('div',"Vermeden önce: "+x[5],'margin-top:2px'));
    const yol=/nebül/.test(x[2])?"nebülden":/IM/.test(x[2])&&!/IV/.test(x[2])?"kas içine":/infüzyon|saat|\/dk|ünite|torba|bolus|ml/.test(x[2])&&!/IV/.test(x[2])?"damar yolundan serumla":"damar yolundan";
    r.append(kd("/me kopyala","/me "+yol+" "+x[0].split(' (')[0]+" ("+x[2].replace(/ (IV\/IO|IV|IM|nebül)\b/g,'').replace(/arrestte |hızlı /,'')+") uygular."));
  }
  k.append(r);return k;
}
function ciz(){
  const q=norm($('iq').value.trim()),sec=$('idurum').value,o=$('iliste');o.textContent="";
  $('ir').classList.toggle('on',tur==='R');$('ii').classList.toggle('on',tur==='I');
  if(q){const l=V[tur].flatMap(k=>k.l.map(x=>[x,k.ad])).filter(([x,g])=>{const h=norm(x.join(' ')+' '+g);return q.split(/\s+/).every(w=>h.includes(w))});
    o.append(el('div',l.length?l.length+" ilaç":"Eşleşen ilaç yok.",'color:var(--dim)'));l.slice(0,50).forEach(([x])=>o.append(kart(x)));return}
  if(sec!==''){const pk=V[tur==='R'?'P':'D'][+sec],w=window.ETK?ETK.tara(pk.l.join(' '),' '):[];if(w.length){const u=el('div','','background:var(--card2,#fff3cd);border:1px solid var(--line);border-radius:8px;padding:8px;margin:6px 0');u.append(el('b','İlaç uyarıları (bu listede)'));w.forEach(x=>{const d=el('div','','margin-top:4px');d.append(el('b',x.i.join(' + ')+': '),document.createTextNode(x.u));u.append(d)});o.append(u)}
    pk.l.forEach(a=>{const x=bul(tur,a);if(x)o.append(kart(x))});o.append(el('small',tur==='R'?"Örnek paket: alerji, böbrek, gebelik ve kullanılan ilaçlara göre eksilt veya değiştir.":"Örnek liste: hepsi birden verilmez, bulguya göre seç."));return}
  for(const k of V[tur]){const a=el('details'),s=el('summary',k.ad+" ("+k.l.length+")","cursor:pointer;margin-top:10px;font-weight:600");a.append(s);a.addEventListener('toggle',()=>{if(a.open&&a.childElementCount===1)k.l.forEach(x=>a.append(kart(x)))});o.append(a)}
}
function secenek(){const s=$('idurum');s.textContent="";const o=el('option',"Duruma göre seç…");o.value='';s.append(o);V[tur==='R'?'P':'D'].forEach((p,i)=>{const o=el('option',p.ad);o.value=i;s.append(o)})}
const sec=t=>{tur=t;$('iq').value='';secenek();ciz()};
window.ilacAc=async()=>{
  if(V)return;
  try{const y=await fetch('ilac.txt');if(!y.ok)throw 0;V=ayir(await y.text())}catch(e){$('iliste').textContent="İlaç listesi yüklenemedi. Sekmeye tekrar dokun.";return}
  $('ir').onclick=()=>sec('R');$('ii').onclick=()=>sec('I');$('iq').oninput=gecik(()=>{$('idurum').value='';ciz()});$('idurum').onchange=()=>{$('iq').value='';ciz()};
  sec('R');
  lazyJs('etkilesim.js').then(()=>{if($('idurum').value!=='')ciz()}).catch(()=>{});
};
window.ILAC=()=>V&&{...V,bul};
})();
