#!/usr/bin/env python3
"""Import a built Wasm gallery. Never read or publish its source checkout."""
from __future__ import annotations
import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import shutil
import tempfile

ROOT = Path(__file__).resolve().parents[1]
ALLOWED_SUFFIXES = {'.html', '.js', '.css', '.wasm', '.json', '.png', '.jpg', '.jpeg', '.svg', '.webp', '.avif', '.woff', '.woff2', '.glb', '.gltf'}
THEOFRAME_FILES = {'LICENSE-APACHE', 'LICENSE-MIT', 'NOTICE', 'build.json', 'theoframe.js', 'theoframe_bg.wasm'}

def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('dist', type=Path, help='Already-built Loam web/dist directory')
    args = parser.parse_args()
    source = args.dist.resolve()
    if not (source / 'index.html').is_file():
        parser.error('Expected a built gallery with index.html')
    files = []
    for path in sorted(source.rglob('*')):
        if path.is_symlink():
            parser.error(f'Symlink is not a publishable build asset: {path.relative_to(source)}')
        if not path.is_file():
            continue
        relative = path.relative_to(source)
        if any(part.startswith('.') for part in relative.parts):
            parser.error(f'Hidden file is not a publishable build asset: {relative}')
        if relative.parts[0] == 'theoframe':
            if len(relative.parts) != 2 or relative.name not in THEOFRAME_FILES:
                parser.error(f'Theoframe is demo-only; refusing extra file: {relative}')
        elif path.suffix.lower() not in ALLOWED_SUFFIXES:
            parser.error(f'Refusing non-build file: {relative}')
        if path.suffix.lower() in {'.js', '.html', '.json', '.css'}:
            text = path.read_text()
            if any(marker in text for marker in ('/home/', 'file://', 'PRIVATE KEY-----', 'ghp_', 'gho_')):
                parser.error(f'Local path or credential-like data in {relative}')
            if 'sourceMappingURL=' in text:
                parser.error(f'Source maps must be disabled before publication: {relative}')
        files.append((path, relative))
    if not any(relative.suffix == '.wasm' for _, relative in files):
        parser.error('This site only hosts Wasm demos; no Wasm runtime found')
    target = ROOT / 'site/examples'
    if target.exists() and not (target / '_snapshot.json').is_file():
        parser.error('Existing examples directory is not an imported snapshot; refusing replacement')
    records = []
    with tempfile.TemporaryDirectory(prefix='oestromania-gallery-') as temporary:
        staged = Path(temporary) / 'examples'
        staged.mkdir()
        for path, relative in files:
            destination = staged / relative
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(path, destination)
            if destination.suffix in {'.js', '.html'}:
                text = destination.read_text().replace('https://github.com/MederosDigital/loam', 'https://mederosdigital.github.io/oestromania/docs/')
                destination.write_text(text)
        index = staged / 'index.html'
        html = index.read_text()
        breadcrumb = '<aside style="padding:10px 6%;font:11px system-ui;background:#e3e5d8;color:#42503b"><a href="../">Oestromania</a> / <a href="../docs/">Documentation</a> / Wasm experiments</aside>'
        html = html.replace('<body>', '<body>' + breadcrumb, 1)
        index.write_text(html)
        for path in sorted(staged.rglob('*')):
            if path.is_file():
                records.append({'path': path.relative_to(staged).as_posix(), 'bytes': path.stat().st_size, 'sha256': hashlib.sha256(path.read_bytes()).hexdigest()})
        (staged / '_snapshot.json').write_text(json.dumps({'importedAt': datetime.now(timezone.utc).isoformat(), 'runtimePolicy': 'wasm-only', 'theoframePolicy': 'live-demo-only; binaries, glue and license notices; no source maps or source download', 'files': records}, indent=2) + '\n')
        if target.exists():
            shutil.rmtree(target)
        shutil.copytree(staged, target)
    print(f'Imported {len(files)} built assets into site/examples; all demos are Wasm-only.')

if __name__ == '__main__':
    main()
