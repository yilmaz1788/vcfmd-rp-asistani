"""Seçili Discord duyuru kanallarının son mesajlarını duyuru.json dosyasına yazar.

Gerekli ortam değişkeni: DISCORD_BOT_TOKEN (GitHub secret).
Yalnız KANALLAR listesindeki kanallar okunur; listedeki her şey herkese açık yayımlanır.
"""
import json
import os
import re
import sys
import urllib.request
from datetime import datetime, timezone

API = "https://discord.com/api/v10"
SUNUCU = "767382423696441395"
# Yalnız bu kanallar yayımlanır (ic-duyurular, ooc-duyurular, akademi-duyuru).
KANALLAR = {
    "1441930161376333894": "ic-duyurular",
    "1502068359963869244": "ooc-duyurular",
    "1503514360008540220": "akademi-duyuru",
}


def iste(yol: str, token: str):
    istek = urllib.request.Request(
        API + yol,
        headers={"Authorization": "Bot " + token, "User-Agent": "DiscordBot (vcfmd-site, 1.0)"},
    )
    with urllib.request.urlopen(istek, timeout=20) as yanit:
        return json.load(yanit)


def temizle(mesaj: dict) -> str:
    metin = mesaj.get("content", "")
    metin = re.split(r"\n\s*Katılacaklar Listesi", metin)[0]  # aday adları yayımlanmaz
    adlar = {u["id"]: u.get("global_name") or u["username"] for u in mesaj.get("mentions", [])}
    metin = re.sub(r"<@!?(\d+)>", lambda m: "@" + adlar.get(m.group(1), "üye"), metin)
    metin = re.sub(r"<@&\d+>", "@rol", metin)
    metin = re.sub(r"<#\d+>", "#kanal", metin)
    return re.sub(r"<a?:(\w+):\d+>", r":\1:", metin)


def derle(mesajlar: list) -> list:
    sonuc = []
    for m in mesajlar:
        metin = temizle(m)
        for gomulu in m.get("embeds", []):
            parca = "\n".join(x for x in (gomulu.get("title"), gomulu.get("description")) if x)
            if parca:
                metin = (metin + "\n" + parca).strip()
        if m.get("type", 0) in (0, 19) and metin:
            yazar = m["author"]
            sonuc.append(
                {"yazar": yazar.get("global_name") or yazar["username"], "zaman": m["timestamp"], "metin": metin}
            )
    return sonuc


def main() -> int:
    token = os.environ.get("DISCORD_BOT_TOKEN", "")
    if not token:
        print("Kurulum yapılmamış; atlandı.")
        return 0
    kanallar = [
        {"kanal": ad, "mesajlar": derle(iste(f"/channels/{no}/messages?limit=20", token))}
        for no, ad in KANALLAR.items()
    ]
    try:
        with open("duyuru.json", encoding="utf-8") as dosya:
            if json.load(dosya).get("kanallar") == kanallar:
                return 0
    except (OSError, ValueError):
        pass
    veri = {"guncelleme": datetime.now(timezone.utc).isoformat(timespec="seconds"), "kanallar": kanallar}
    with open("duyuru.json", "w", encoding="utf-8") as dosya:
        json.dump(veri, dosya, ensure_ascii=False, indent=1)
    return 0


if __name__ == "__main__":
    sys.exit(main())
