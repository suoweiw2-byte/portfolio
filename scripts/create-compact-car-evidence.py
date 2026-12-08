"""Keep the central design argument in one vector excerpt per feature."""
from copy import deepcopy
from html import escape
from pathlib import Path
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'output/compact-car-evidence'
OUT.mkdir(exist_ok=True)
NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', NS)
ET.register_namespace('xlink', 'http://www.w3.org/1999/xlink')


def label(x, y, value):
    return f'<text x="{x}" y="{y}" font-family="Arial" font-size="15" font-weight="600" fill="#303330">{escape(value)}</text>'


def leader(d, x, y):
    return f'<path d="{d}" fill="none" stroke="#989d96" stroke-width="1.15" stroke-linejoin="round"/><circle cx="{x}" cy="{y}" r="3" fill="#fcfbf9" stroke="#7a8276" stroke-width="1.15"/>'


def canvas(width, height, title, content):
    return ET.fromstring(f'''<svg xmlns="{NS}" width="{width}" height="{height}" viewBox="0 0 {width} {height}" fill="none" role="img" aria-labelledby="title description">
<title id="title">{escape(title)}</title>
<desc id="description">Selected original vector UI details, combined to show the design argument. Fine-line annotations identify the judgments, criteria, and remaining checks.</desc>
<rect width="{width}" height="{height}" fill="#fcfbf9"/>
<defs/>{content}</svg>''')


def save(name, root):
    assert not list(root.iter(f'{{{NS}}}image'))
    assert not list(root.iter(f'{{{NS}}}script'))
    ET.ElementTree(root).write(OUT / f'{name}.svg', encoding='utf-8', xml_declaration=True)
    print(f'{name}: {root.get("width")} x {root.get("height")}')


auto = ET.parse(ROOT / 'public/crossover-car/autocheck-full-page.svg').getroot()
auto_root = canvas(964, 502, 'AutoCheck: separate the judgments and make the missing inspection actionable',
    '<g transform="translate(0 -658)"><use href="#three-independent-assessments"/></g>' +
    '<svg x="0" y="374" width="964" height="96" viewBox="0 604 964 96" overflow="hidden"><use href="#critical-checks"/></svg>' +
    label(64, 40, 'Separate the judgments') +
    leader('M198 80V62H766V80', 198, 80) +
    leader('M482 62V80', 482, 80) +
    '<circle cx="766" cy="80" r="3" fill="#fcfbf9" stroke="#7a8276" stroke-width="1.15"/>' +
    label(64, 354, 'Make the inspection gap actionable') +
    leader('M338 350H920V423H890', 890, 423))
for ident in ['three-independent-assessments', 'critical-checks']:
    auto_root.find(f'{{{NS}}}defs').append(deepcopy(auto.find(f'.//{{{NS}}}g[@id="{ident}"]')))
save('autocheck-focused-annotated', auto_root)


source = ET.parse(ROOT / 'output/comparison-source.svg').getroot()
ui = source.find(f'{{{NS}}}g')


def crop(y, height, top):
    return f'<svg x="48" y="{top}" width="968" height="{height}" viewBox="605 {y} 968 {height}" overflow="hidden"><use href="#comparison-ui"/></svg>'


comparison_root = canvas(1064, 576, 'Comparison: aligned prices, required and preferred seating, and remaining checks',
    crop(796, 53, 80) + crop(3605.25, 144, 164) + crop(955, 32, 332) + crop(1030, 178, 366) +
    label(64, 42, 'Everyday requirement') + label(696, 42, 'Occasional preference') +
    leader('M240 66H44V198H80', 80, 198) +
    leader('M848 66H1024V274H816', 816, 274))
defs = comparison_root.find(f'{{{NS}}}defs')
selected_ui = ET.SubElement(defs, f'{{{NS}}}g', {'id': 'comparison-ui'})
for index in [59, 60, 63, 64, 69, 71, 72, 73, 96]:
    selected_ui.append(deepcopy(ui[index]))
definitions = {node.get('id'): node for node in source.iter() if node.get('id')}
while True:
    known = {node.get('id') for node in comparison_root.iter() if node.get('id')}
    refs = set(re.findall(r'url\(#([^\)]+)\)', ET.tostring(comparison_root, encoding='unicode')))
    missing = refs - known
    if not missing:
        break
    for ident in sorted(missing):
        defs.append(deepcopy(definitions[ident]))
save('comparison-focused-annotated', comparison_root)
