"""Build the three self-contained workshop tools without a server or external requests."""
from html import escape
import json
from pathlib import Path
import re
import sys

HERE = Path(__file__).resolve().parent
SLUGS = ('piccole-serie', 'isola-robotizzata', 'rettifica')


def render(root):
    cases = json.loads((HERE / 'officine.json').read_text())
    assert tuple(cases) == SLUGS
    template = (HERE / 'officine.html').read_text()
    for slug, case in cases.items():
        field = case['field']
        assert field in ('qty', 'v6', 'v7') and len(case['values']) == 9
        original = 50 if field == 'qty' else case['values'][int(field[1:])]
        attrs = {k: escape(str(v)) for k, v in case.items()}
        attrs.update(slug=slug, drawing=case['drawing'], original=str(original),
                     values=json.dumps(case['values']),
                     related=''.join(f'<a href="/demos/{k}/">{escape(c["name"])} →</a>'
                                     for k, c in cases.items() if k != slug))
        html = re.sub(r'@@([a-z]+)@@', lambda m: attrs[m[1]], template)
        assert '@@' not in html
        out = root / 'demos' / slug
        out.mkdir(parents=True, exist_ok=True)
        (out / 'index.html').write_text(html)


if __name__ == '__main__':
    render(Path(sys.argv[1]).resolve())
