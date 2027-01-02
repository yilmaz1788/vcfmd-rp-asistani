"""Tek bir Discord duyuru kanalının son mesajlarını duyuru.json dosyasına yazar.

Gerekli ortam değişkenleri: DISCORD_BOT_TOKEN (GitHub secret), DUYURU_KANAL (GitHub variable).
Kanal @everyone'a kapalıysa hiçbir şey yayımlanmaz.
"""
import json
import os
import re
import sys
import urllib.request

API = "https://discord.com/api/v10"
SUNUCU = "767382423696441395"
KANALI_GOR = 1 << 10


def iste(yol: str, token: str):
    istek = urllib.request.Request(
        API + yol,
        headers={"Authorization": "Bot " + token, "User-Agent": "DiscordBot (vcfmd-site, 1.0)"},
    )
    with urllib.request.urlopen(istek, timeout=20) as yanit:
        return json.load(yanit)


def herkese_kapali(kanal: dict) -> bool:
    return any(
        o["id"] == SUNUCU and int(o.get("deny", 0)) & KANALI_GOR
        for o in kanal.get("permission_overwrites", [])
    )


def temizle(mesaj: dict) -> str:
    metin = mesaj.get("content", "")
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
    kanal_no = os.environ.get("DUYURU_KANAL", "")
    if not token or not kanal_no.isdigit():
        print("Kurulum yapılmamış; atlandı.")
        return 0
    kanal = iste("/channels/" + kanal_no, token)
    if kanal.get("guild_id") != SUNUCU or herkese_kapali(kanal):
        print("Bu kanal VCFMD'de herkese açık değil; yayımlanmadı.")
        return 1
    veri = {"kanal": kanal.get("name", "duyuru"), "mesajlar": derle(iste(f"/channels/{kanal_no}/messages?limit=20", token))}
    with open("duyuru.json", "w", encoding="utf-8") as dosya:
        json.dump(veri, dosya, ensure_ascii=False, indent=1)
    return 0


if __name__ == "__main__":
    sys.exit(main())
