"""vo.py VOICE_ID : one ElevenLabs take per line (with timestamps) -> audio/vo/<id>.mp3 + <id>.json"""
import json, os, sys, base64, urllib.request
D = os.path.dirname(os.path.abspath(__file__))
KEY = open(os.path.expanduser("~/.config/elevenlabs/key")).read().strip()
voice = sys.argv[1]; only = sys.argv[2:] 
lines = json.load(open(f"{D}/vo_lines.json"))
os.makedirs(f"{D}/vo", exist_ok=True)
for k, (lid, text) in enumerate(lines):
    if only and lid not in only: continue
    body = {"text": text, "model_id": "eleven_multilingual_v2",
            "voice_settings": {"stability": 0.55, "similarity_boost": 0.8, "style": 0.35, "use_speaker_boost": True, "speed": 1.1},
            "previous_text": " ".join(t for _, t in lines[:k])[-400:] or None,
            "next_text": " ".join(t for _, t in lines[k+1:])[:300] or None}
    req = urllib.request.Request(f"https://api.elevenlabs.io/v1/text-to-speech/{voice}/with-timestamps?output_format=mp3_44100_128",
        data=json.dumps(body).encode(), headers={"xi-api-key": KEY, "content-type": "application/json", "user-agent": "vo-script/1.0"})
    try: j = json.load(urllib.request.urlopen(req, timeout=120))
    except urllib.error.HTTPError as e: sys.exit(f"{lid}: HTTP {e.code} {e.read()[:300]!r}")
    open(f"{D}/vo/{lid}.mp3", "wb").write(base64.b64decode(j["audio_base64"]))
    json.dump({"text": text, "alignment": j["alignment"]}, open(f"{D}/vo/{lid}.json", "w"))
    print(lid, "ok", flush=True)
