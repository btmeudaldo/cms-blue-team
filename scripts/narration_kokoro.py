"""Genera WAV con Kokoro-82M (voz bf_emma) para la narración MCC.

Uso: <python del venv TTS> -I scripts/narration_kokoro.py <jobs.json>
jobs.json: [{"id": "CRM-01.2", "text": "...", "wav": "ruta/salida.wav"}, ...]
Imprime una línea JSON por diapositiva: {"id": ..., "seconds": ...}.
"""
import json
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro import KPipeline

VOICE = "bf_emma"
RATE = 24000

jobs = json.loads(Path(sys.argv[1]).read_text(encoding="utf-8"))
pipe = KPipeline(lang_code="b", repo_id="hexgrad/Kokoro-82M")
for job in jobs:
    chunks = [audio for _, _, audio in pipe(job["text"], voice=VOICE, speed=1.0)]
    audio = np.concatenate(chunks)
    Path(job["wav"]).parent.mkdir(parents=True, exist_ok=True)
    sf.write(job["wav"], audio, RATE)
    print(json.dumps({"id": job["id"], "seconds": round(len(audio) / RATE, 1)}), flush=True)
