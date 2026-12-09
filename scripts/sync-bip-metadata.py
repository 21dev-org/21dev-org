"""Sync src/data/bips.ts metadata from a local bitcoin/bips checkout (BIP 3 preamble).

Usage: python3 scripts/sync-bip-metadata.py /path/to/bips-repo
Rewrites title/status/type/layer/authors/assigned/replaces/proposedReplacement/requires
for every entry; keeps the site's own fields (titleZh, summary, importance, relatedBips).
"""
import os, re, sys

repo = sys.argv[1]
EXT = {}
path = 'src/data/bips.ts'
src = open(path).read()

def preamble(n):
    for ext in ('mediawiki', 'md'):
        p = os.path.join(repo, f'bip-{n:04d}.{ext}')
        if os.path.exists(p):
            text = open(p).read()
            EXT[n] = ext
            m = re.search(r'(?s)^(?:<pre>|```)?\s*\n?(.*?)(?:</pre>|```)', text)
            head = m.group(1) if m else text[:3000]
            fields, key = {}, None
            for line in head.splitlines():
                mm = re.match(r'\s{0,4}([A-Za-z-]+):\s*(.*)$', line)
                if mm and not line.startswith('           '):
                    key = mm.group(1); fields[key] = mm.group(2).strip()
                elif key and line.strip():
                    fields[key] += '\n' + line.strip()
            return fields
    raise SystemExit(f'BIP {n}: no file')

def nums(v):
    return [int(x) for x in re.findall(r'\d+', v or '')]

def authors(v):
    names = [re.sub(r'\s*<[^>]*>', '', a).strip() for a in (v or '').split('\n')]
    return ', '.join(n for n in names if n)

def q(s):
    return "'" + s.replace('\\', '\\\\').replace("'", "\\'") + "'"

def rewrite(block):
    n = int(re.search(r'number:\s*(\d+)', block).group(1))
    f = preamble(n)
    keep = {}
    for k in ('titleZh', 'summary', 'importance'):
        m = re.search(rf"\n(\s*){k}:\s*('(?:[^'\\]|\\.)*'),", block)
        if m: keep[k] = m.group(2)
    rel = re.search(r'relatedBips:\s*(\[[^\]]*\])', block)
    ind = '    '
    out = [f'{ind}number: {n},', f'{ind}title: {q(f["Title"])},']
    out.append(f'{ind}file: {q(f"bip-{n:04d}.{EXT[n]}")},')
    if 'titleZh' in keep: out.append(f'{ind}titleZh: {keep["titleZh"]},')
    out.append(f'{ind}status: {q(f["Status"])},')
    out.append(f'{ind}type: {q(f["Type"])},')
    if f.get('Layer'): out.append(f'{ind}layer: {q(f["Layer"])},')
    out.append(f'{ind}authors: {q(authors(f.get("Authors") or f.get("Author")))},')
    if f.get('Assigned'): out.append(f'{ind}assigned: {q(f["Assigned"])},')
    for key, name in (('Requires', 'requires'), ('Replaces', 'replaces'), ('Proposed-Replacement', 'proposedReplacement')):
        if f.get(key): out.append(f'{ind}{name}: {nums(f[key])},')
    for k in ('summary', 'importance'):
        if k in keep: out.append(f'{ind}{k}: {keep[k]},')
    if rel: out.append(f'{ind}relatedBips: {rel.group(1)},')
    return '  {\n' + '\n'.join(out) + '\n  },'

arr = re.search(r'export const bips: BIP\[\] = \[\n(.*?)\n\];', src, re.S)
blocks = re.findall(r'  \{\n.*?\n  \},', arr.group(1), re.S)
new = '\n'.join(rewrite(b) for b in blocks)
src = src.replace(arr.group(1), new)
# file names for every BIP referenced by requires/replaces/proposedReplacement
refs = sorted({int(x) for x in re.findall(r'(?:requires|replaces|proposedReplacement): \[([^\]]*)\]', src) for x in re.findall(r'\d+', x)})
files = {}
for r in refs:
    for ext in ('mediawiki', 'md'):
        if os.path.exists(os.path.join(repo, f'bip-{r:04d}.{ext}')):
            files[r] = f'bip-{r:04d}.{ext}'
body = ',\n'.join(f'  {r}: {q(f)}' for r, f in files.items())
block = '/** File names in bitcoin/bips for BIPs referenced above (generated). */\nexport const bipFiles: Record<number, string> = {\n' + body + ',\n};\n'
src = re.sub(r'/\*\* File names in bitcoin/bips for BIPs referenced above \(generated\)\. \*/\nexport const bipFiles[^;]*;\n', '', src)
src = src.rstrip() + '\n\n' + block
open(path, 'w').write(src)
print('synced', len(blocks), 'entries;', len(files), 'referenced files')
