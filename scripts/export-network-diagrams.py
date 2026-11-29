"""Export each source PDF page without changing the original document.

Requires pypdf and Poppler's pdftoppm on PATH. Run from any directory.
"""

import hashlib
import json
import re
import shutil
import struct
import subprocess
from pathlib import Path

from pypdf import PdfReader, PdfWriter


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "public" / "Diagramas_de_red_EDT_Inversiones_Guido.pdf"
OUTPUT = ROOT / "public" / "diagramas-red"
MANIFEST = ROOT / "app" / "data" / "network-diagram-assets.json"
DPI = 144


def main():
    renderer = shutil.which("pdftoppm")
    if not renderer:
        raise SystemExit("Install Poppler and add pdftoppm to PATH before exporting.")

    reader = PdfReader(SOURCE)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    pages = []
    for number, page in enumerate(reader.pages, start=1):
        stem = f"diapositiva-{number:02d}"
        prefix = OUTPUT / stem
        subprocess.run(
            [renderer, "-f", str(number), "-l", str(number), "-singlefile",
             "-r", str(DPI), "-png", str(SOURCE), str(prefix)],
            check=True,
        )
        png = prefix.with_suffix(".png")
        with png.open("rb") as image:
            header = image.read(24)
        if header[:8] != b"\x89PNG\r\n\x1a\n":
            raise ValueError(f"Invalid PNG export for page {number}")
        width, height = struct.unpack(">II", header[16:24])

        writer = PdfWriter()
        writer.add_page(page)
        writer.add_metadata({"/Title": f"Inversiones Guido - Diapositiva {number:02d}"})
        writer.write(prefix.with_suffix(".pdf"))

        text = page.extract_text() or ""
        prefix.with_suffix(".txt").write_text(text, encoding="utf-8")
        phase = re.search(r"Fase (1\.[1-8])", text)
        count = re.search(r"(\d+) actividades", text)
        nodes = []
        matches = list(re.finditer(r"(?m)^(A1(?:\.\d+)+)\s*\n", text))
        for index, match in enumerate(matches):
            end = matches[index + 1].start() if index + 1 < len(matches) else len(text)
            label = text[match.end():end].split("Predecesoras de otras fases")[0]
            nodes.append({"code": match.group(1), "label": " ".join(label.split())})
        own_prefix = f"A{phase.group(1)}." if phase else ""
        activities = [node for node in nodes if node["code"].startswith(own_prefix)] if phase else []
        predecessors = [node for node in nodes if not node["code"].startswith(own_prefix)] if phase else []
        if count and len(activities) != int(count.group(1)):
            raise ValueError(f"Activity count does not match the source on page {number}")
        pages.append({
            "number": number,
            "phase": phase.group(1) if phase else None,
            "activityCount": int(count.group(1)) if count else None,
            "src": f"/diagramas-red/{stem}.png",
            "pdfUrl": f"/diagramas-red/{stem}.pdf",
            "textUrl": f"/diagramas-red/{stem}.txt",
            "width": width,
            "height": height,
            "activities": activities,
            "externalPredecessors": predecessors,
        })

    manifest = {
        "sourceUrl": f"/{SOURCE.name}",
        "sourceSha256": hashlib.sha256(SOURCE.read_bytes()).hexdigest(),
        "pageCount": len(pages),
        "renderDpi": DPI,
        "pages": pages,
    }
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Exported {len(pages)} pages as PNG, individual PDF and UTF-8 text.")


if __name__ == "__main__":
    main()
