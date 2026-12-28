#!/usr/bin/env python3
"""HTML/CSS/JS dosyalarini C byte dizileri olarak build/assets.h dosyasina gomer."""

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "build" / "assets.h"

ASSETS = [
    ("/", "index.html", "text/html; charset=utf-8"),
    ("/index.html", "index.html", "text/html; charset=utf-8"),
    ("/css/styles.css", "css/styles.css", "text/css; charset=utf-8"),
    ("/js/visuals.js", "js/visuals.js", "application/javascript; charset=utf-8"),
    ("/js/questions_a.js", "js/questions_a.js", "application/javascript; charset=utf-8"),
    ("/js/questions_b.js", "js/questions_b.js", "application/javascript; charset=utf-8"),
    ("/js/notes.js", "js/notes.js", "application/javascript; charset=utf-8"),
    ("/js/formulas.js", "js/formulas.js", "application/javascript; charset=utf-8"),
    ("/js/app.js", "js/app.js", "application/javascript; charset=utf-8"),
]


def main() -> None:
    lines = [
        "#ifndef ANALOG_LAB_ASSETS_H",
        "#define ANALOG_LAB_ASSETS_H",
        "",
        "#include <stddef.h>",
        "",
        "typedef struct {",
        "    const char *path;",
        "    const char *mime;",
        "    const unsigned char *data;",
        "    size_t size;",
        "} EmbeddedAsset;",
        "",
    ]

    emitted = {}
    for _, rel, _ in ASSETS:
        if rel in emitted:
            continue
        raw = (ROOT / rel).read_bytes()
        var = "ASSET_" + rel.replace("/", "_").replace(".", "_").upper()
        emitted[rel] = (var, len(raw))
        lines.append(f"static const unsigned char {var}[] = {{")
        for i in range(0, len(raw), 16):
            chunk = ", ".join(f"0x{b:02x}" for b in raw[i : i + 16])
            lines.append(f"    {chunk},")
        lines.append("};")
        lines.append("")

    lines.append("static const EmbeddedAsset EMBEDDED_ASSETS[] = {")
    for url_path, rel, mime in ASSETS:
        var, size = emitted[rel]
        lines.append(f'    {{"{url_path}", "{mime}", {var}, {size}}},')
    lines.append("};")
    lines.append(
        "static const size_t EMBEDDED_ASSETS_COUNT = sizeof(EMBEDDED_ASSETS) / sizeof(EMBEDDED_ASSETS[0]);"
    )
    lines.append("")
    lines.append("#endif")

    OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
    total_bytes = sum(sz for _, sz in emitted.values())
    print(f"Generated {OUT} ({len(emitted)} files, {total_bytes} bytes)")


if __name__ == "__main__":
    main()
