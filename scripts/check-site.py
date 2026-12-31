#!/usr/bin/env python3
"""Validate the static Pages surface and the allowlisted Wasm gallery snapshot."""
from __future__ import annotations
import hashlib
from html.parser import HTMLParser
import json
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / 'site'
THEOFRAME_FILES = {'LICENSE-APACHE', 'LICENSE-MIT', 'NOTICE', 'build.json', 'theoframe.js', 'theoframe_bg.wasm'}
FORBIDDEN = {'.rs', '.ts', '.tsx', '.map', '.blend', '.npz', '.obj', '.py', '.toml', '.lock', '.pt', '.pth', '.ckpt', '.safetensors', '.onnx', '.pkl', '.npy'}
CYCLE_NOTICES = {'cycle/ExMR-LICENSE.txt', 'cycle/roadbike-motion-NOTICE.md'}
CYCLE_RUNTIME_FILES = CYCLE_NOTICES | {'cycle/roadbike.glb', 'cycle/roadbike.json', 'cycle/roadbike-mount-motion.json'}

class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.path = path
        self.refs = []
        self.ids = set()
        self.feed(path.read_text())
    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            assert attrs['id'] not in self.ids, f'Duplicate id in {self.path}: {attrs["id"]}'
            self.ids.add(attrs['id'])
        for attr in ('href', 'src'):
            if attr in attrs:
                self.refs.append(attrs[attr])

pages = {path.resolve(): Page(path) for path in SITE.rglob('*.html')}
for path, page in pages.items():
    for ref in page.refs:
        url = urlsplit(ref)
        if url.scheme or url.netloc:
            continue
        raw = unquote(url.path)
        if raw.startswith('/oestromania/'):
            raw = raw.removeprefix('/oestromania/')
            target = SITE / raw
        elif raw.startswith('/'):
            target = SITE / raw.lstrip('/')
        else:
            target = path.parent / raw if raw else path
        target = target.resolve()
        if target.is_dir():
            target = target / 'index.html'
        assert target.is_relative_to(SITE.resolve()), f'Link escapes site: {path}: {ref}'
        assert target.is_file(), f'Broken local link: {path.relative_to(SITE)}: {ref}'
        # The gallery's anchor targets are rendered by its JS application.
        if url.fragment and target in pages and not target.is_relative_to(SITE / 'examples'):
            assert unquote(url.fragment) in pages[target].ids, f'Missing anchor: {path}: {ref}'

files = [path for path in SITE.rglob('*') if path.is_file()]
for path in files:
    assert not path.is_symlink(), f'Symlink in public site: {path}'
    assert path.suffix.lower() not in FORBIDDEN, f'Private/source file in public site: {path}'
    if path.suffix in {'.html', '.js', '.css', '.json'} or (path.is_relative_to(SITE / 'examples') and path.relative_to(SITE / 'examples').as_posix() in CYCLE_NOTICES):
        text = path.read_text()
        assert 'sourceMappingURL=' not in text, f'Source map in {path}'
        assert '/home/' not in text and 'file://' not in text, f'Local path in {path}'
        assert not any(secret in text for secret in ('ghp_', 'gho_', 'PRIVATE KEY-----')), f'Credential-like data in {path}'

examples = SITE / 'examples'
manifest = json.loads((examples / '_snapshot.json').read_text())
assert manifest['runtimePolicy'] == 'wasm-only'
expected = {record['path'] for record in manifest['files']}
actual = {path.relative_to(examples).as_posix() for path in examples.rglob('*') if path.is_file() and path.name != '_snapshot.json'}
assert expected == actual, 'Gallery contains unrecorded or missing assets'
for record in manifest['files']:
    path = examples / record['path']
    assert path.stat().st_size == record['bytes'], f'Unexpected file size: {path}'
    assert hashlib.sha256(path.read_bytes()).hexdigest() == record['sha256'], f'Changed snapshot file: {path}'
assert any(path.suffix == '.wasm' for path in examples.rglob('*')), 'No Wasm demo runtime'
for path in examples.rglob('*'):
    if path.is_file() and path.suffix.lower() in {'.md', '.txt'}:
        assert path.relative_to(examples).as_posix() in CYCLE_NOTICES, f'Unapproved gallery text/source file: {path}'
if (examples / 'cycle').exists():
    assert {path.relative_to(examples).as_posix() for path in (examples / 'cycle').rglob('*') if path.is_file()}.issubset(CYCLE_RUNTIME_FILES), 'Unapproved Cycle reconstruction or inference artifact'
if (examples / 'cycle/roadbike-mount-motion.json').exists():
    assert all((examples / name).is_file() for name in CYCLE_NOTICES), 'Missing Cycle motion credits or license notice'
    assert (examples / 'cycle/roadbike.glb').is_file(), 'Missing canonical clean road bicycle'
if (examples / 'theoframe').exists():
    assert {p.name for p in (examples / 'theoframe').iterdir()} == THEOFRAME_FILES, 'Unexpected Theoframe publication'
assert (SITE / '.nojekyll').is_file()
print(f'Checked {len(pages)} HTML pages, all local links, {len(files)} public files, and {len(expected)} recorded Wasm-gallery assets.')
