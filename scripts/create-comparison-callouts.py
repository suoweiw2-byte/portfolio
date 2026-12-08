"""Crop the supplied Comparison SVG into vector details with short callouts.

The original outlined UI is preserved. Repeated table slices use the same SVG
group, and only the definitions referenced by a view are included.
"""
from copy import deepcopy
from html import escape
from pathlib import Path
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'output' / 'comparison-callouts'
OUT.mkdir(exist_ok=True)
NS = 'http://www.w3.org/2000/svg'
XLINK = 'http://www.w3.org/1999/xlink'
ET.register_namespace('', NS)
ET.register_namespace('xlink', XLINK)
SOURCE = ET.parse(ROOT / 'output/comparison-source.svg').getroot()
UI = SOURCE.find(f'{{{NS}}}g')
DEFINITIONS = {node.get('id'): node for node in SOURCE.iter() if node.get('id')}


def label(x, value):
    return f'<text x="{x}" y="54" font-family="Arial" font-size="17" font-weight="600" fill="#303330">{escape(value)}</text>'


def leader(d, x, y):
    return f'<path d="{d}" fill="none" stroke="#989d96" stroke-width="1.15" stroke-linejoin="round"/><circle cx="{x}" cy="{y}" r="3" fill="#fcfbf9" stroke="#7a8276" stroke-width="1.15"/>'


def crop(y, height, top):
    return f'<svg x="48" y="{top}" width="968" height="{height}" viewBox="605 {y} 968 {height}" overflow="hidden"><use href="#comparison-ui"/></svg>'


def save(name, title, height, indices, content, notes=''):
    root = ET.fromstring(f'''<svg xmlns="{NS}" width="1064" height="{height}" viewBox="0 0 1064 {height}" fill="none" role="img" aria-labelledby="title description">
<title id="title">{escape(title)}</title>
<desc id="description">Original Comparison interface, with vector callout lines identifying the case-study decisions.</desc>
<rect width="1064" height="{height}" fill="#fcfbf9"/>
<defs><g id="comparison-ui"/></defs>
{content}<g id="editorial-callouts">{notes}</g></svg>''')
    defs = root.find(f'{{{NS}}}defs')
    ui = defs.find(f'{{{NS}}}g')
    for index in indices:
        if UI[index].tag != f'{{{NS}}}mask':
            ui.append(deepcopy(UI[index]))
    while True:
        known = {node.get('id') for node in root.iter() if node.get('id')}
        markup = ET.tostring(root, encoding='unicode')
        references = set(re.findall(r'url\(#([^\)]+)\)', markup))
        missing = references - known
        if not missing:
            break
        for ident in sorted(missing):
            if ident not in DEFINITIONS:
                raise ValueError(f'Unknown SVG definition: {ident}')
            defs.append(deepcopy(DEFINITIONS[ident]))
    assert not list(root.iter(f'{{{NS}}}image')), 'Excerpts must remain vector.'
    assert not list(root.iter(f'{{{NS}}}script'))
    ET.ElementTree(root).write(OUT / f'{name}.svg', encoding='utf-8', xml_declaration=True)
    print(f'{name}: 1064 x {height}')


save('comparison-summary-annotated', 'Compare seating and costs before detailed specifications', 632,
     range(51, 67), crop(470, 452, 130),
     label(64, 'Space vs. cost') + label(696, 'Change the focus') +
     leader('M196 82H44V181H82', 82, 181) +
     leader('M812 82H1024V325H586', 586, 325))

save('comparison-fit-annotated', 'Distinguish everyday seating requirements from occasional preferences', 482,
     range(88, 97), crop(3122, 46, 102) + crop(3175.62, 44, 160) + crop(3523.25, 226, 204),
     label(64, 'Everyday requirement') + label(696, 'Occasional preference') +
     leader('M240 82H44V318H80', 80, 318) +
     leader('M848 82H1024V394H816', 816, 394))

save('comparison-specs-annotated', 'Compare price, seating, and fuel economy in aligned columns', 550,
     [74, 75], crop(1230, 383, 120),
     label(64, 'Same comparison criteria') + label(696, 'Cost differences') +
     leader('M262 82H44V324H82', 82, 324) +
     leader('M794 82H1024V236H936', 936, 236))

save('comparison-cost-space-annotated', 'Supporting criteria: fuel economy, dimensions, and cargo configurations', 592,
     [75], crop(1276.75, 44, 110) + crop(1505.88, 404.62, 154),
     label(64, 'Fuel economy') + label(696, 'Cargo configurations') +
     leader('M178 82H44V194H80', 80, 194) +
     leader('M850 82H1024V388H998', 998, 388))

save('comparison-evidence-annotated', 'Keep history evidence and conditional deal value separate', 660,
     range(78, 88), crop(2585, 520, 96),
     label(64, 'Records have limits') + label(696, 'Value needs context') +
     leader('M232 82H44V284H560', 560, 284) +
     leader('M832 82H1024V548H764', 764, 548))

save('comparison-next-step-annotated', 'Keep inspection gaps and tire costs beside the next actions', 690,
     list(range(69, 74)) + [97], crop(955, 252, 126) + crop(4046, 242, 408),
     label(64, 'Inspect both cars') + label(696, 'Account for tires') +
     leader('M212 82H44V252H340', 340, 252) +
     leader('M810 82H1024V295H980', 980, 295))

save('comparison-full-page', 'Complete Comparison assessment', 4224,
     range(47, 98), crop(160, 4128, 48))
