# VCFMD RP Asistanı

SA-MP roleplay için Doktor / Paramedik / İtfaiye `/me` ve `/do` akışı üreten tek sayfalık uygulama.
Claude, ChatGPT veya Gemini seçilebilir.

> Yalnızca oyun içi roleplay içindir. Gerçek tıbbi rehber değildir.

## Kullanım
- **API anahtarıyla:** anahtarını gir, akış sayfada oluşur. Anahtar yalnızca seçilen sağlayıcıya gönderilir.
- **Anahtarsız:** istemi kopyala, yapay zekâ sitesine yapıştır, yanıtı sayfaya geri getir.
- Hazır senaryolar yapay zekâ olmadan çalışır.
- Anahtarsız taramada yapay zekâ sitesi yeni sekmede açılır; istem panodadır.

API anahtarını bu depoya asla yazma.

## Özellikler
- Yapay zekâdan tarat: vakayı analiz edip müdahale, teşhis ve ameliyat akışı yazdırır.
- Çoklu yaralanma oluşturucu: bölge ve yaralanma türü seçerek akış kurar.
- Teşhis rehberi: şikâyete göre hangi tetkikin neden kullanılacağı.
- Kitapçık araması.
- Ana ekranda hızlı notlar, kırık ve madde krizi senaryoları, dikiş rehberi; telefona uyumlu; ana ekrana eklenebilir ve bir kez açıldıktan sonra çevrimdışı çalışır.

## Dosyalar
- `index.html` — uygulama
- `senaryo.js`, `coklu.js`, `detay.js` — hazır ve çoklu yaralanma senaryoları
- `teshis.js` — teşhis rehberi
- `kitap.json` — sunucu kitapçık metinleri
- `ek-rehber.json` — yapay zekâ ile eklenen bölümler

Önceki sürüm `yedek-2026-12-11-14` dalındadır.
