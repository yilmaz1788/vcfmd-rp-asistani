// VCFMD.asi'deki rapor formları, hazır şablonlar, el kitapları ve ilaç rehberi.
window.VCFMD_EK=function(A){
'use strict';
const {h,btn,alan,giris,kutu,simdi,anah,kopyaBtn,kopyala,bildir,gonder,sakla,D,kaydet}=A;
const bellek={};
const yukle=(ad,json)=>bellek[ad]||(bellek[ad]=fetch(ad).then(y=>{if(!y.ok)throw 0;return json?y.json():y.text()}).catch(e=>{delete bellek[ad];throw e}));
const personel=()=>[D.ayar.rutbe,D.ayar.ad].filter(Boolean).join(' ');
const bugun=()=>new Date().toLocaleDateString('tr-TR');
const sec=(liste,v)=>{const s=h('select',null,...liste.map(x=>h('option',{value:x},x||'—')));if(v!=null)s.value=v;return s};

// alan: [anahtar, etiket, seçenek] · seçenek: 'u' uzun · dizi = açılır liste · metin = mod-veri.json listesi (çoklu)
const EH=['Evet','Hayır'];
const HK=[['hasta','Hasta Adı Soyadı'],['kimlik','Kimlik No'],['tel','Telefon']];
const satirlar=(v,f)=>f.filter(x=>x[0][0]!=='#').map(([k,e])=>v[k]?e+': '+v[k]:'').filter(Boolean);
const DUZ=(baslik,alanlar)=>v=>baslik+'\n\n'+alanlar.map(([k,e])=>e+': '+(v[k]||'')).join('\n\n');

const ADLI=[['#1. VAKA BİLGİLERİ'],['dosya','Dosya No'],['tarih','Tarih / Saat'],['yer','Olay Yeri','yer'],['vaka','Vaka Türü','vaka'],['doktor','Sorumlu Doktor'],['personel','Görevli Sağlık Personeli'],
['#2. HASTA BİLGİLERİ'],['hasta','Hasta Adı Soyadı'],['yas','Yaş'],['kimlik','Kimlik No'],['tel','Telefon'],['meslek','Meslek','meslek'],['gorunus','Dış Görünüş'],['getiren','Hastaneye Getiren','getiren'],['onay','Hasta Onayı (muayene / fotoğraf)',['','Onay verdi (muayene ve fotoğraf)','Yalnız muayeneye onay verdi','Onay vermedi','Bilinci kapalı, onay alınamadı']],
['#3. İLK MUAYENE'],['bilinc','Bilinç Durumu',['','Açık, oryante','Açık, konfüze','Uykuya meyilli','Sözlü uyarana yanıtlı','Ağrılı uyarana yanıtlı','Kapalı']],['genel','Genel Durum',['','İyi','Orta','Kötü','Kritik']],['vital','Vital Bulgular','vital'],['muayene','İlk Muayene Bulguları','muayene'],['sikayet','Şikâyet','sikayet'],
['#4. YARALANMA / HASTALIK TESPİTİ'],['bolge','Bölge','bolge'],['turu','Türü','turu'],['boyut','Sayısı ve Boyutu','boyut'],['dis','Dış Muayene Bulguları','dis'],['ic','İç Muayene Bulguları','ic'],['tetkik','Tetkik ve Görüntüleme Sonuçları','tetkik'],['hasar','Kırık / Organ Hasarı','hasar'],['hayati','Hayati Tehlike',['','Yok','Var','Var, müdahale ile giderildi']],
['#5. TIBBİ MÜDAHALE VE TEDAVİ'],['ilk','Uygulanan İlk Müdahale','islem'],['islem','Yapılan İşlemler','islem'],['ilac','Verilen İlaç / Sıvı','ilac'],['cerrahi','Cerrahi Müdahale','u'],['operator','Operasyonu Yapan'],['komp','Komplikasyon','komp2'],['surec','Tedavi Süreci','surec'],
['#6. SONUÇ'],['tani','Kesin Tanı','tani2'],['tsonuc','Tedavi Sonucu','tsonuc'],['durum','Hastanın Son Durumu',['','Stabil','İyileşmiş','Gözlem altında','Kritik','Hayatını kaybetti']],['taburcu','Taburcu / Yatış / Sevk',['','Taburcu','Servise yatış','Yoğun bakıma yatış','Sevk','Kendi isteğiyle ayrıldı']],['gorus','Doktorun Genel Değerlendirmesi','gorus'],
['#EK-A: ADLİ VAKA'],['beyan','Hastanın Beyanı','beyan'],['bulgu','Adli Nitelik Taşıyan Bulgular','bulgu'],['delil','Alınan Deliller ve Teslim Alan','delil'],['foto','Fotoğraf Kaydı'],['bildirim','Bildirim Yapılan Kurum / Memur / Saat','bildirim'],['adlid','Adli Rapor Durumu',['','Ön','Kesin']],
['#EK-B: DARP'],['dzaman','Darp Tarihi / Saati'],['sekil','Saldırı Şekli','sekil'],['lezyon','Lezyonlar','lezyon'],['savunma','Savunma Yarası','savunma'],['uyum','Bulgular Beyanla Uyumlu mu',['','Uyumlu','Kısmen uyumlu','Uyumsuz']],['derece','Yaralanma Derecesi',['','Hafif','Orta','Ağır']],
['#RAPOR ONAYI'],['hazirlayan','Raporu Hazırlayan / Unvan'],['rtarih','Rapor Tarihi']];
const TURLER=['İstirahat','Darp','Adli Vaka','Sağlık'];
const BELGE=[['dosya','Dosya No'],['hasta','Hasta Adı Soyadı'],['mtarih','Muayene Tarihi'],['kurum','Verileceği Kurum','kurum']];
const ONAY=[['#ONAY'],['doktor','Doktor / Unvan'],['imza','İmza'],['otarih','Tarih']];
const belge=(ad,ek)=>v=>['📄 **ASGH | SAĞLIK DURUM / İSTİRAHAT BELGESİ**','-# Hastaya veya işverene ayrıca verilir. Tanı, adli bilgi ve tıbbi geçmiş yazılmaz.','','BELGE TÜRÜ: '+ad,'',...satirlar(v,BELGE),'','**'+ad+'**',...satirlar(v,ek),'','**ONAY**',...satirlar(v,ONAY)].join('\n');
const IST=[['gun','İstirahat Süresi (gün)'],['basbit','Başlangıç / Bitiş Tarihi'],['kisit','Kısıtlamalar','kisit'],['kontrol','Kontrol Tarihi']];
const SAG=[['amac','Rapor Amacı','amac'],['rsonuc','Sonuç',['','Uygundur','Şartlı Uygundur','Uygun Değildir']],['sart','Şartlar / Kısıtlamalar','kisit'],['gecerli','Geçerlilik Süresi',['','1 ay','3 ay','6 ay','1 yıl']]];

const F=[
['Adli / Darp / Sağlık raporu (ASGH)',[['tur','Rapor türü',TURLER],...ADLI],v=>{
  const out=['📄 **ASGH RAPORU**','RAPOR TÜRÜ: '+TURLER.map(t=>(t===v.tur?'[X] ':'[ ] ')+t).join('  ')];let bas='';
  ADLI.forEach(([k,e])=>{if(k[0]==='#'){bas=k.slice(1)}else if(v[k]){if(bas){out.push('','**'+bas+'**');bas=''}out.push(e+': '+v[k])}});return out.join('\n')},'belge'],
['İstirahat raporu (belge)',[...BELGE,...IST,...ONAY],belge('İSTİRAHAT RAPORU',IST),'belge'],
['Sağlık raporu (belge)',[...BELGE,...SAG,...ONAY],belge('SAĞLIK RAPORU',SAG),'belge'],
['Hasta girişi',[...HK,['gorunus','Kişinin Dış Görünüşü'],['sikayet','Şikayet','sikayetG'],['tedavi','Yapılan Tedavi ve Müdahaleler','tedavi'],['durum','Kişinin Durumu'],['sevk','Sevk Durumu'],['personel','İlgilenen Personel']],
  v=>':hospital: Hasta Girişi\n'+[['hasta','Hasta'],['kimlik','Kimlik No'],['tel','Telefon'],['gorunus','Kişinin Dış Görünüşü'],['sikayet','Şikayet'],['tedavi','Yapılan Tedavi ve Müdahaleler'],['durum','Kişinin Durumu'],['sevk','Sevk Durumu'],['personel','İlgilenen Personel']].map(([k,e])=>e+': '+(v[k]||'')).join('\n'),'vaka'],
['Ameliyat raporu (form)',[...HK,['ontani','Ön Tanı','ontani'],['komp','Komplikasyon','komp'],['materyal','Çıkarılan Materyal','materyal'],['sonuc','Ameliyat Sonucu',['','Başarılı, komplikasyonsuz.','Başarılı. Hasta stabil, müşahadeye alındı.','Başarılı. Hasta yoğun bakıma alındı.','Komplikasyon gelişti, kontrol altına alındı.','Başarısız. Hasta hayatını kaybetti.']],['not','Ameliyat Notu','amelnot'],['personel','İlgilenen Personel(ler)']],
  v=>':hospital: Ameliyat Raporu\n\n'+[['hasta','Hasta'],['kimlik','Kimlik No'],['tel','Telefon'],['ontani','Ön Tanı'],['komp','Komplikasyon'],['materyal','Çıkarılan Materyal'],['sonuc','Ameliyat Sonucu'],['personel','İlgilenen Personel(ler)']].map(([k,e])=>e+': '+(v[k]||'')).join('\n\n')+(v.not?'\n\nAmeliyat Notu: '+v.not:''),'ameliyat'],
['Otopsi formu',[['hasta','Hasta İsmi'],['kimlik','Vatandaşlık Numarası'],['uyruk','Uyruk'],['yas','Yaş'],['kilo','Kilo'],['boy','Boy'],['cinsiyet','Cinsiyeti',['','Erkek','Kadın']],['neden','Ölüm Nedeni','neden'],['mudahale','Müdahaleler','otopsi'],['gorevli','Otopsi Görevlisi'],['madde','Kanda uyuşturucu / ilaç / alkol','u'],['travma','Travma / kırık / çatlak izi','travma'],['dna','DNA veya parmak izi','u'],['rapor','Rapor isteniyor mu, hangi memura?','u']],
  v=>[['hasta','Hasta İsmi'],['kimlik','Vatandaşlık Numarası'],['uyruk','Uyruk'],['yas','Yaş'],['kilo','Kilo'],['boy','Boy'],['cinsiyet','Cinsiyeti'],['neden','Ölüm Nedeni'],['mudahale','Müdahaleler'],['gorevli','Otopsi Görevlisi']].map(([k,e])=>e+': '+(v[k]||'')).join('\n')+'\n\nOtopsi sırasında kişinin kan incelemesinde uyuşturucu/ilaç/alkol bulundu mu?:\n'+(v.madde||'')+'\n\nOtopsi sırasında kişinin vücudunda travma/kırık/çatlak izi bulundu mu?\n'+(v.travma||'')+'\n\nOtopsi sırasında kişinin vücudunda DNA veya parmak izi bulundu mu?:\n'+(v.dna||'')+'\n\nKişi için otopsi raporu isteniyor mu? isteniyorsa hangi memura gönderilecek?:\n'+(v.rapor||'')],
['Olay raporu (form)',[['yazan','RAPORU YAZAN'],['birim','BİRİMLER'],['personel','PERSONELLER'],['yer','OLAY YERİ'],['ihbar','İHBAR SAATİ'],['saat','OLAY SAATİ'],['metin','OLAY RAPORU','u'],['ek','EKLEMEK İSTEDİKLERİNİZ','u']],DUZ('RAPOR TÜRÜ: Olay Raporu',[['yazan','RAPORU YAZAN'],['birim','BİRİMLER'],['personel','PERSONELLER'],['yer','OLAY YERİ'],['ihbar','İHBAR SAATİ'],['saat','OLAY SAATİ'],['metin','OLAY RAPORU'],['ek','EKLEMEK İSTEDİKLERİNİZ']])],
['Konuşlanma (Posting) raporu',[['yazan','RAPORU YAZAN'],['birim','BİRİMLER'],['birimp','BİRİM PERSONELLERİ'],['yer','Konuşlanma noktası'],['sebep','KONUŞLANMA SEBEBİ',['','Bölge Boşluğu','Yoğun Çağrı Bölgesi','Etkinlik','Olay Yeri Bekleme (Standby)','Diğer']],['bas','BAŞLANGIÇ SAATİ'],['bit','BİTİŞ SAATİ'],['ayrilis','AYRILIŞ SEBEBİ',['','Vakaya Yönelim','İstasyona Dönüş','Nokta Değişikliği','Vardiya Sonu']],['not','KONUŞLANMA NOTLARI','u']],DUZ('RAPOR TÜRÜ: Konuşlanma (Posting) Raporu',[['yazan','RAPORU YAZAN'],['birim','BİRİMLER'],['birimp','BİRİM PERSONELLERİ'],['yer','KONUŞLANMA NOKTASI'],['sebep','KONUŞLANMA SEBEBİ'],['bas','BAŞLANGIÇ SAATİ'],['bit','BİTİŞ SAATİ'],['ayrilis','AYRILIŞ SEBEBİ'],['not','KONUŞLANMA NOTLARI']]),'posta'],
['Randevu talebi',[['hasta','Hastanın adı soyadı'],['bolum','Randevu istediği bölüm'],['sikayet','Şikayeti','sikayetG'],['tel','Telefon No'],['rtarih','Randevu tarihi'],['rsaat','Randevu saati'],['doktor','Doktor']],DUZ('**VCFMD · RANDEVU TALEBİ**',[['hasta','Hastanın adı soyadı'],['bolum','Randevu istediği bölüm'],['sikayet','Şikayeti'],['tel','Telefon No'],['rtarih','Randevu tarihi'],['rsaat','Randevu saati'],['doktor','Doktor']])],
['Psikiyatri seans formu',[['doktor','Doktorun adı soyadı'],['asama','Doktorun aşaması',['Asistanlık','Uzmanlık']],['hasta','Hastanın adı soyadı'],['kimlik','Kimlik numarası'],['tel','Telefon numarası'],['detay','Seans detayları','u'],['ilac','Reçete edilen ilaçlar (varsa)','u'],['not','Seans notları','u']],
  v=>DUZ('Doktorun adı soyadı: '+(v.doktor||'')+'\n\nDoktorun aşaması: Asistanlık ['+(v.asama==='Asistanlık'?'X':' ')+'] / Uzmanlık ['+(v.asama==='Uzmanlık'?'X':' ')+']',[['hasta','Hastanın adı soyadı'],['kimlik','Kimlik numarası'],['tel','Telefon numarası'],['detay','Seans detayları'],['ilac','Reçete edilen ilaçlar (Varsa:)'],['not','Seans notları']])(v)],
['Kan bağışı',[['hasta','Kişinin adı'],['yas','Kişinin yaşı'],['tel','Kişinin telefon numarası'],['gorevli','Kan bağışını üstlenen görevli']],DUZ('**KAN BAĞIŞINDA BULUNAN KİŞİ**',[['hasta','Kişinin adı'],['yas','Kişinin yaşı'],['tel','Kişinin telefon numarası'],['gorevli','Kan bağışını üstlenen görevli']])],
['AIDS testi',[['hasta','Kişinin Adı'],['gorevli','Testi üstlenen görevli']],DUZ('**AIDS TESTİ YAPTIRAN KİŞİ**',[['hasta','Kişinin Adı'],['gorevli','Testi üstlenen görevli']])],
['HIV formu',[['hasta','Sivilin adı'],['hiv','Sivilde HIV pozitif tanısı çıktı mı?',EH],['gorevli','Testi yapan personel'],['aids','AIDS ilerlemesi var mı? (CD4 < 200)',EH]],
  v=>DUZ('**HIV FORMU** *Dipnot: HIV+ tanısı alan hastalara enfeksiyonel testler ve sağlık kontrolü yapılmadan doğrudan reçete veya ilaç tedavisine başlanmaz.*',[['hasta','Sivilin adı'],['hiv','Sivil de HIV pozitif tanısı çıktı mı?'],['gorevli','Testi yapan personel'],['aids','Kişi de AIDS ilerlemesi bulunuyor mu?: (CD4 T hücre sayısı 200 altındaysa kandan alınan test sonucu AIDS\u2019tir)']])(v)],
['Aşı formu',[['hasta','Sivilin adı'],['asi','Sivil hangi aşıyı oldu?',['Grip','Tetanos','Hepatit B']],['tarih','Aşılama tarihi'],['gorevli','Aşılamayı üstlenen görevli']],DUZ('**AŞI FORMU**',[['hasta','Sivilin adı'],['asi','Sivil hangi aşıyı oldu?'],['tarih','Aşılama tarihi'],['gorevli','Aşılamayı üstlenen görevli']])],
['Sertifika eğitimi kaydı',[['tur','Eğitim',['İlk yardım','Yangın güvenliği']],['hasta','Sivilin adı'],['yas','Sivilin yaşı'],['tel','Sivilin telefon numarası'],['kazandi','Sertifikayı kazandı mı? (yeni kayıtsa "Yeni kayıt")',['Yeni kayıt','Evet','Hayır']],['gorevli','Eğitimi üstlenen görevli']],
  v=>{const t=v.tur==='Yangın güvenliği';return DUZ(t?'**YANGIN GÜVENLİĞİ EĞİTİMİ İÇİN KAYIT**':'**İLK YARDIM EĞİTİMİ İÇİN KAYIT**',[['hasta','Sivilin adı'],['yas','Sivilin yaşı'],['tel','Sivilin telefon numarası'],['kazandi','Sivil '+(t?'yangın güvenliği':'ilk yardım')+' sertifikasını kazandı mı?'],['gorevli','Eğitimi üstlenen görevli']])(v)}],
['Eğitim sonuç formu',[['egitilen','Eğitim verilen personel adı'],['rozet','Eğitim verilen personel rozet numarası'],['veren','Eğitimi veren personellerin adı'],['verenrozet','Eğitimi veren personellerin rozet numarası'],['konu','Eğitimin konusu'],['saataralik','Tarih ve saat aralığı'],['tamam','Eğitim tamamlandı mı?',EH]],
  v=>DUZ('EĞİTİM SONUÇ FORMU',[['egitilen','Eğitim verilen personel adı'],['rozet','Eğitim verilen personel rozet numarası'],['veren','Eğitimi veren personellerin adı'],['verenrozet','Eğitimi veren personellerin rozet numarası'],['konu','Eğitimin konusu'],['saataralik','Eğitim verilen tarih ve saat aralığı'],['tamam','Eğitim tamamlandı mı?']])(v)+'\n\nChatlog dosyası: (ekte)','zorunlu']
];
// Vardiya başı logbook
const MED=[['#LOJİSTİK VE HİJYEN'],['Araç Dış Temizliği ve Dezenfeksiyonu (Ambulansın Yıkanması)'],['Ambulansın İç Temizliği ve Sedye Temizliği'],['#KRİTİK YAŞAM DESTEK SİSTEMLERİ'],['Oksijen Tüpü Basınç Kontrolü ve Değişimi'],['EKG Monitör / Defibrilatör Batarya ve Ped Kontrolü'],['Travma Çantası ve İlaç Ampul Sayımı (Sadece Paramedik)'],['Ana ve Kombi Sedye Mekanizma/Kilit Kontrolü'],['Aspiratör Cihazı Testi ve Hazne Yıkanması']];
const ITF=[['#MOTOR VE MEKANİK KONTROLLER'],['Araç Sıvıları (Motor Yağı, Su, Hidrolik) ve Yakıt'],['Siren Sistemleri, Telsiz ve Işık barları (Çakar)'],['#YANGIN VE ARAMA-KURTARMA EKİPMANLARI'],['Yangın Hortumları Basınç Kontrolü ve Katlama Düzeni'],['Su Pompası (Pumper) ve Köpük Basınç Testi'],['Mekanik/Hidrolik Ayırıcı-Kesici ve El Aletleri Bakımı'],['Hydrant Testi ve Bakımı / Onarımı']];
const madde=(l,p)=>l.map(x=>[x[0][0]==='#'?x[0]:p+l.indexOf(x),x[0]]);
const LOG=[['ad','Raporu Dolduran Personel'],['rozet','Rozet Numarası'],['ekip','Ekip Rütbeleri'],['plaka','Araç Plaka / Kod No'],['bakan','Vakaya Bakan Personel / Kıdemli Personel'],['#MEDİKAL EKİPMAN VE AMBULANS (EMT / PARAMEDİK)'],...madde(MED,'m'),['psi','Oksijen basıncı (PSI)'],['med_not','Eksik veya Arızalı Medikal Ekipman Notu','u'],['#TEKNİK ARAÇ VE OPERASYONEL (İTFAİYECİ / OPERATÖR)'],...madde(ITF,'i'),['itf_not','Eksik veya Arızalı İtfaiye Ekipman Notu','u'],['#GÜNLÜK ZORUNLU KONDİSYON EĞİTİMİ (FLFIRE)'],['katilan','Katılan Personel Sayısı ve Adları','u'],['program','Uygulanan İstasyon Programı','u'],['ek_egitim','Ek Eğitim'],['sonuc','Eğitim Sonucu ve Personel Sağlık Durumu','u'],['kase','İmza / Kaşe']];
LOG.forEach(x=>{if(/^[mi]\d/.test(x[0]))x[2]='ok'});
F.push(['Vardiya başı logbook',LOG,v=>{const o=['VCFMD MEDİKAL & İTFAİYE VARDİYA BAŞI LOGBOOK RAPORU','Tarih: '+simdi()];let b='';
  LOG.forEach(([k,e,t])=>{if(k[0]==='#'){b=k.slice(1);return}if(t==='ok'){if(b){o.push('','► '+b);b=''}o.push((v[k]?'[X] ':'[ ] ')+e)}else if(v[k]){if(b){o.push('','► '+b);b=''}o.push(e+': '+v[k])}});return o.join('\n')}]);

let secili=0,posta=null;
function sForm(s){
  const ust=sec(F.map(f=>f[0]),F[secili][0]),govde=h('div');
  ust.onchange=()=>{secili=ust.selectedIndex;ciz()};
  s.append(alan('Form',ust),govde);
  async function ciz(){
    const i=secili,[ad,alanlar,uret,ek]=F[i];govde.textContent='Yükleniyor...';
    let V;try{V=await yukle('mod-veri.json',true)}catch(e){govde.textContent='Seçenek listeleri yüklenemedi; bağlantıyı kontrol edip tekrar deneyin.';return}
    if(i!==secili||!govde.isConnected)return;govde.textContent='';
    const al={},v=()=>{const o={};for(const k in al){const e=al[k];o[k]=e.type==='checkbox'?(e.checked?'1':''):e.value.trim()}return o};
    const onizle=kutu('Rapor metni','',12),ekler=h('input',{type:'file',accept:'.txt,.log,image/*',multiple:''});
    const yaz=()=>{onizle.value=uret(v())};
    const dl=h('datalist',{id:'hlf'},...Object.values(D.hasta).map(x=>h('option',{value:x.ad})));
    // hazır şablonlar
    if(ek==='belge'||ek==='vaka'||ek==='ameliyat'){
      const L=ek==='belge'?V.belgeSablon.filter(t=>i===0?t[0]:i===1?'gun'in t[2]:'amac'in t[2]):V[ek+'Sablon'];
      const s2=sec(['',...L.map((t,j)=>j+1+'. '+(t[0]?t[0]+' · ':'')+t[1])]);
      s2.onchange=()=>{const t=L[s2.selectedIndex-1];if(!t)return;
        const koy=(k,x)=>{if(al[k]&&x!=null){al[k].value=x;if(al[k].value!==x&&al[k].tagName==='SELECT')al[k].value=''}};
        if(ek==='belge'){for(const k in t[2])koy(k,t[2][k]);if(al.tur){koy('tur',t[0].startsWith('Adli')?'Adli Vaka':TURLER.find(x=>t[0].startsWith(x))||'Sağlık')}}
        else if(ek==='vaka'){koy('sikayet',t[2].length>1?t[2][0]:t[1]+'.');koy('tedavi',t[2][t[2].length-1])}
        else{koy('ontani',t[2].length>1?t[2][0]:'');koy('not',t[2][t[2].length-1])}
        yaz()};
      govde.append(alan('★ Hazır şablon',s2));
    }
    alanlar.forEach(([k,e,t])=>{
      if(k[0]==='#'){govde.append(h('h3',null,k.slice(1)));return}
      let el;
      if(t==='ok'){el=h('input',{type:'checkbox'});el.onchange=yaz;al[k]=el;govde.append(h('label',{class:'satir'},el,h('span',null,e)));return}
      if(Array.isArray(t))el=sec(t);else el=t?kutu(e,'',2):giris(e);
      al[k]=el;el.oninput=el.onchange=()=>{if(k==='hasta'){const x=D.hasta[anah(el.value)];if(x){if(al.kimlik&&!al.kimlik.value)al.kimlik.value=x.kimlik;if(al.tel&&!al.tel.value)al.tel.value=x.tel;if(al.gorunus&&!al.gorunus.value)al.gorunus.value=x.gor}}yaz()};
      if(k==='hasta')el.setAttribute('list','hlf');
      govde.append(alan(e,el));
      const liste=typeof t==='string'&&t!=='u'&&(t==='sikayetG'?V.sikayet:V['b_'+t]||V[t]);
      if(liste){
        const ara=giris('Hazır seçeneklerde ara'),c=h('div',{class:'cips'});
        const doldur=()=>{const q=anah(ara.value);c.textContent='';liste.filter(x=>x[0]!=='#'&&(!q||anah(x).includes(q))).slice(0,q?60:400).forEach(x=>c.append(btn(x,()=>{
          el.value=el.value?el.value.replace(/\s+$/,'')+(/[.,;]$/.test(el.value.trim())?' ':', ')+x:x;yaz()})))};
        ara.oninput=doldur;const d=h('details',{class:'sc'},h('summary',null,'Seçenekler: '+e),ara,c);d.ontoggle=()=>{if(d.open&&!c.firstChild)doldur()};govde.append(d);
      }
    });
    const on=(k,x)=>{if(al[k]&&!al[k].value)al[k].value=x};
    ['personel','gorevli','yazan','veren'].forEach(k=>on(k,personel()));on('doktor',D.ayar.ad);on('ad',personel());
    ['tarih','mtarih','otarih'].forEach(k=>on(k,bugun()));if(ek==='belge')on('rtarih',bugun());
    govde.append(dl,alan(ek==='zorunlu'?'Chatlog dosyası (zorunlu)':'Chatlog / görsel ekle (yalnız Discord gönderiminde)',ekler),alan('Metin (düzenlenebilir)',onizle),
      h('div',{class:'dgm'},kopyaBtn(()=>onizle.value),
        btn('Kaydet',()=>bildir(sakla(ad,al.hasta?al.hasta.value:'',onizle.value,false,al)?'Kaydedildi.':'Tarayıcı depolamayı engelliyor.')),
        btn('Discord\u2019a gönder',async()=>{if(ek==='zorunlu'&&!ekler.files.length){bildir('Bu form için chatlog dosyası zorunlu.');return}
          if(await gonder(onizle.value,ekler.files))sakla(ad,al.hasta?al.hasta.value:'',onizle.value,true,al)},'ana')));
    if(ek==='posta'){const d=h('p',{class:'say'});govde.append(h('div',{class:'dgm'},btn(posta?'Hatırlatıcıyı durdur':'30 dk hatırlatıcı başlat',e=>{
      if(posta){clearTimeout(posta);posta=null;e.target.textContent='30 dk hatırlatıcı başlat';d.textContent='';return}
      posta=setTimeout(()=>{posta=null;alert('Konuşlanma 30 dakikayı doldurdu: durumunuzu bildirin.')},18e5);e.target.textContent='Hatırlatıcıyı durdur';d.textContent='Sayfa açık kaldığı sürece 30 dakika sonra uyarır.'})),d)}
    yaz();
  }
  ciz();
}

// ---- el kitapları, ilaç ve durum rehberi (tıbbi rehber girişiyle açılır)
const girisli=()=>{try{return !!window.vcfmdAcik||!!sessionStorage.getItem('vcfmdGiris')}catch(e){return !!window.vcfmdAcik}};
let gorunum='kitap',hrf='E',acik=null;
async function kitap(){
  const t=await yukle('mod-kitap.txt'),B=[],C=[];let c;
  for(const l of t.split('\n')){if(l.startsWith('B|')){const p=l.split('|');B.push([p[1],p[2]])}else if(l.startsWith('C|')){const p=l.split('|');c={h:p[1],g:p[2],t:p.slice(3).join('|'),s:[]};C.push(c)}else if(c&&l[0]==='.')c.s.push(l.slice(1))}
  return{B,C};
}
const temiz=l=>l.replace(/^(\.\w|\[\d+\])/,'').trim();
const emir=l=>/^\/(me|do) /.test(temiz(l));
function kopSatir(x){return h('div',{class:'satir'},h('span',null,x),btn('Kopyala',async()=>bildir(await kopyala(x)?'Kopyalandı.':'Kopyalanamadı.')))}
function bolumCiz(k,c,geri){
  const id=c.h+'|'+c.t;D.son=[id,...(D.son||[]).filter(x=>x!==id)].slice(0,8);kaydet();
  k.textContent='';
  const fav=btn((D.fav||[]).includes(id)?'★ Favoride':'☆ Favorile',()=>{const f=new Set(D.fav||[]);f.has(id)?f.delete(id):f.add(id);D.fav=[...f];kaydet();fav.textContent=f.has(id)?'★ Favoride':'☆ Favorile'});
  const adimlar=c.s.filter(emir).map(temiz);
  k.append(h('div',{class:'dgm'},btn('← Liste',geri),fav,adimlar.length?btn('Adım adım uygula',()=>{let n=0;const p=h('div',{class:'sc'});
    const ciz=()=>{p.textContent='';p.append(h('p',{class:'say'},'Adım '+(n+1)+' / '+adimlar.length),h('p',null,adimlar[n]),h('div',{class:'dgm'},btn('Kopyala ve sonraki',async()=>{if(await kopyala(adimlar[n])){if(n<adimlar.length-1){n++;ciz()}else bildir('Son adım kopyalandı.')}else bildir('Kopyalanamadı.')},'ana'),btn('Geri',()=>{if(n){n--;ciz()}}),btn('Kapat',()=>p.remove())))};
    ciz();k.children[1].before(p)},'ana'):null),h('h3',null,c.t));
  c.s.forEach(l=>{
    if(l.startsWith('= '))k.append(h('h4',null,l.slice(2)));
    else if(emir(l))k.append(kopSatir(temiz(l)));
    else if(l[0]==='!'){const [sn,et]=l.slice(1).split('|');const b=btn('⏱ '+et+(+sn?' ('+sn+' sn)':''),()=>{if(b.z){clearInterval(b.z);b.z=0;b.textContent='⏱ '+et;return}const t0=Date.now();b.z=setInterval(()=>{if(!b.isConnected){clearInterval(b.z);return}const g=Math.floor((Date.now()-t0)/1000);b.textContent='⏱ '+et+': '+(+sn?(g>=+sn?'SÜRE DOLDU':(+sn-g)+' sn'):g+' sn')},500)});k.append(b)}
    else if(l.startsWith('/ '))k.append(h('p',{class:'tb'},l.replace(/^\/ | \/$/g,'').replace(/ \/ /g,' · ')));
    else if(!/^[\/\\|_ -]+$/.test(l.replace(/^\.\/ /,'')))k.append(h('p',null,l.startsWith('* ')||l.startsWith('*')?'• '+l.replace(/^\*\s*/,''):l));
  });
}
async function kitapCiz(k){
  const {B,C}=await kitap();
  const ust=sec(B.map(b=>b[1]),(B.find(b=>b[0]===hrf)||B[0])[1]),ara=giris('Tüm kitaplarda ara (en az 3 harf)'),liste=h('div'),oku=h('div');
  const kok=h('div',null,alan('Kitap',ust),alan('Ara',ara),liste);
  const ac=c=>{kok.hidden=true;bolumCiz(oku,c,()=>{oku.textContent='';kok.hidden=false;ciz()})};
  const satir=c=>btn(c.t,()=>ac(c),'tam');
  const ciz=()=>{
    liste.textContent='';const q=anah(ara.value);
    if(q.length>2){const v=C.filter(c=>anah(c.t+' '+c.g+' '+c.s.join(' ')).includes(q));liste.append(h('p',{class:'say'},v.length+' bölüm'),...v.slice(0,60).map(satir));return}
    for(const [ad,l] of [['★ Favoriler',D.fav],['Son bakılanlar',D.son]]){const v=(l||[]).map(id=>C.find(c=>c.h+'|'+c.t===id)).filter(Boolean);if(v.length)liste.append(h('details',{class:'sc'},h('summary',null,ad),...v.map(satir)))}
    const g={};C.filter(c=>c.h===hrf).forEach(c=>(g[c.g]=g[c.g]||[]).push(c));
    for(const ad in g)liste.append(h('details',{class:'sc'},h('summary',null,ad+' ('+g[ad].length+')'),...g[ad].map(satir)));
  };
  ust.onchange=()=>{hrf=B[ust.selectedIndex][0];ciz()};ara.oninput=ciz;ciz();k.append(kok,oku);
}
async function ilacCiz(k,tur){
  const V=await yukle('mod-ilac.json',true),ara=giris('Ara'),liste=h('div');
  const ilac=r=>r.slice(0,1).concat(r.slice(2)).filter(Boolean).join(' · ').replace('#','adet ');
  const R=Object.fromEntries(V.R.map(r=>[r[0],r]));
  const ciz=()=>{
    const q=anah(ara.value);liste.textContent='';
    const uy=x=>!q||anah(JSON.stringify(x)).includes(q);
    if(tur==='paket')V.P.filter(uy).forEach(p=>{const m=p[2].map(n=>R[n]?ilac(R[n]):n).join('\n');
      liste.append(h('details',{class:'sc'},h('summary',null,p[0]),h('p',{class:'say'},p[1]),...m.split('\n').map(x=>h('p',null,'• '+x)),kopyaBtn(()=>m)))});
    else if(tur==='iv')V.I.filter(uy).forEach(x=>liste.append(h('details',{class:'sc'},h('summary',null,x[0]),...[['Ne yapar',x[1]],['Ne zaman',x[2]],['Belirtiler',x[3]],['Doz / uygulama',x[4]]].map(([a,b])=>h('p',null,h('b',null,a+': '),b||'-')))));
    else if(tur==='durum')V.S.filter(x=>uy([x[0],x[1]])).forEach(x=>liste.append(h('details',{class:'sc'},h('summary',null,x[0]),h('p',null,x[1]),...x[2].map(([n,not])=>{const i=V.I[n];return i?h('p',null,'• ',h('b',null,i[0]),' ('+not+') · '+(i[4]||'')):null}))));
    else V.R.filter(uy).slice(0,200).forEach(r=>liste.append(h('details',{class:'sc'},h('summary',null,r[0]+' · '+r[1]),h('p',null,ilac(r)),kopyaBtn(()=>ilac(r)))));
  };
  ara.oninput=ciz;ciz();k.append(alan('Ara',ara),liste);
}
function sKitap(s){
  if(!girisli()){s.append(h('p',{class:'say'},'El kitapları ve ilaç rehberi tıbbi rehber girişiyle açılır.'),btn('Girişe git',()=>A.sekme('Tıbbi Rehber'),'ana'));return}
  const nav=h('div',{class:'cips tur'}),k=h('div');
  const G=[['kitap','El kitapları'],['paket','Reçete paketleri'],['ilac','İlaçlar'],['iv','Damar yolu ilaçları'],['durum','Acil durumlar']];
  const ciz=async()=>{
    [...nav.children].forEach((b,i)=>b.classList.toggle('on',G[i][0]===gorunum));k.textContent='';
    const ic=h('div',null,'Yükleniyor...');k.append(ic);
    try{const y=h('div');await(gorunum==='kitap'?kitapCiz(y):ilacCiz(y,gorunum));ic.textContent='';ic.append(y)}
    catch(e){ic.textContent='İçerik yüklenemedi; bağlantıyı kontrol edip tekrar deneyin.'}
  };
  G.forEach(([id,ad])=>nav.append(btn(ad,()=>{gorunum=id;ciz()})));s.append(nav,k);ciz();
}
return[['Formlar',sForm],['El Kitabı',sKitap]];
};
