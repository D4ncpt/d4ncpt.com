"""Restore optional portfolio media from the published site. Python 3.10+."""
from pathlib import Path
from hashlib import sha256
from urllib.request import urlopen
import json
import sys
root = Path(__file__).resolve().parents[1]
for path, digest in json.loads((root / 'assets.json').read_text()).items():
    dest = (root / 'dist' / path).resolve()
    if not dest.is_relative_to(root / 'dist') or dest.suffix not in {'.png','.jpg','.woff2'}:
        raise ValueError(path)
    if dest.exists():
        if sha256(dest.read_bytes()).hexdigest() != digest:
            sys.exit(f'Local file differs. Kept {dest}.')
        continue
    if '--check' in sys.argv:
        sys.exit(f'Missing {dest}')
    with urlopen('https://d4ncpt.com/' + path, timeout=20) as response:
        data = response.read(4000000)
    if sha256(data).hexdigest() != digest:
        sys.exit(f'Unexpected content at {path}. Replace this sample with your own asset.')
    dest.parent.mkdir(parents=True, exist_ok=True)
    with dest.open('xb') as f:
        f.write(data)
    print('Restored', path)
