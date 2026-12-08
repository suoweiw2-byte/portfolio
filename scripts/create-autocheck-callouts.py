"""Frame selected groups from the original vector reconstruction with callouts."""
from copy import deepcopy
from pathlib import Path
from html import escape
import xml.etree.ElementTree as ET
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'output' / 'autocheck-callouts'
OUT.mkdir(exist_ok=True)
NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', NS)
SOURCE = ET.parse(ROOT / 'public/crossover-car/autocheck-full-page.svg').getroot()
text_index = 0
for name, file in [('Arial', 'arial.ttf'), ('Arial-Bold', 'arialbd.ttf')]:
    pdfmetrics.registerFont(TTFont(name, str(Path('C:/Windows/Fonts') / file)))

def text(x, y, value, size=14, weight=400, color='#565653'):
    global text_index
    text_index += 1
    return f'<text id="callout-{text_index}" x="{x}" y="{y}" font-family="Arial" font-size="{size}" font-weight="{weight}" fill="{color}">{escape(value)}</text>'

def paragraph(x, y, value, width=310, size=13.5):
    lines, current = [], ''
    for word in value.split():
        trial = (current + ' ' + word).strip()
        if current and pdfmetrics.stringWidth(trial, 'Arial', size) > width:
            lines.append(current)
            current = word
        else:
            current = trial
    if current:
        lines.append(current)
    return ''.join(text(x, y+i*20, line, size) for i, line in enumerate(lines))

def note(x, y, heading, body, width=310):
    return text(x, y, heading, 15, 600, '#303330') + paragraph(x, y+25, body, width)

def leader(d, x, y):
    return f'<path d="{d}" fill="none" stroke="#989d96" stroke-width="1.15" stroke-linejoin="round"/><circle cx="{x}" cy="{y}" r="3" fill="#fcfbf9" stroke="#7a8276" stroke-width="1.15"/>'

def excerpt(group_ids, shift_y, omit_heading=False):
    children = []
    for ident in group_ids:
        source = SOURCE.find(f".//{{{NS}}}g[@id='{ident}']")
        if source is None:
            raise ValueError(ident)
        clone = deepcopy(source)
        if omit_heading:
            for child in list(clone):
                if child.get('aria-label') == 'Why AutoCheck Says This':
                    clone.remove(child)
        children.append(ET.tostring(clone, encoding='unicode'))
    return f'<g transform="translate(0 {shift_y})">' + ''.join(children) + '</g>'

def save(name, title, height, content, notes):
    svg = f'''<svg xmlns="{NS}" width="964" height="{height}" viewBox="0 0 964 {height}" role="img" aria-labelledby="title description">
<title id="title">{escape(title)}</title>
<desc id="description">Selected vector UI details with editorial annotations. Connector lines identify the design decisions discussed in the case study.</desc>
<rect width="964" height="{height}" fill="#fcfbf9"/>
{content}
<g id="editorial-callouts">{notes}</g>
</svg>'''
    ET.fromstring(svg)
    assert '<image' not in svg and 'data:image' not in svg
    (OUT / f'{name}.svg').write_text(svg, encoding='utf-8')
    print(f'{name}: 964 x {height}')

save('autocheck-judgments-annotated', 'Three separate judgments: vehicle evidence, deal value, and personal fit', 468,
     excerpt(['three-independent-assessments'], -698),
     leader('M198 286V326', 198, 286) +
     leader('M482 286V326', 482, 286) +
     leader('M766 286V326', 766, 286) +
     note(84, 355, 'Evidence has limits', 'Positive records leave mechanical condition unverified.', 228) +
     note(368, 355, 'Value is conditional', 'The lower listing price still depends on inspection findings.', 228) +
     note(652, 355, 'Fit has its own criteria', 'Core needs can be met while repair risk remains unassessed.', 228))

save('autocheck-confidence-annotated', 'Vehicle evidence: verify sources and separate history from current condition', 580,
     excerpt(['vehicle-confidence-evidence'], -886, omit_heading=True),
     note(64, 58, 'Verify each source', 'A rating stays unconfirmed until its source is checked.') +
     note(574, 58, 'Keep evidence types distinct', 'Model-year data and VIN records leave current condition unverified.') +
     leader('M236 128H284V230', 284, 230) +
     leader('M802 128H884V504H874', 874, 504))

save('autocheck-value-annotated', 'Deal value: a local price reference and ownership costs that remain conditional', 612,
     excerpt(['deal-value-and-ownership-costs'], -1295),
     note(64, 58, 'Price has a reference', 'Compare the listing with similar local vehicles.') +
     note(574, 58, 'Show the remaining costs', 'Fuel, maintenance, and insurance need more information.') +
     leader('M267 128H478V216', 478, 216) +
     leader('M802 128H884V447H875', 875, 447))

save('autocheck-fit-annotated', 'Personal fit: the AutoMatch profile, visible trade-offs, and unassessed repair risk', 748,
     excerpt(['personal-fit-from-automatch'], -1718),
     note(64, 58, 'Carry needs forward', 'The same AutoMatch profile informs this assessment.') +
     note(574, 58, 'Keep the limits visible', 'Repair-risk priority remains unassessed.') +
     leader('M276 128V168', 276, 168) +
     leader('M802 128H884V582H744', 744, 582))

save('autocheck-next-step-annotated', 'Available history records and a missing inspection connected to an inspection checklist', 492,
     excerpt(['critical-checks'], -250),
     note(64, 58, 'History is one input', 'Available records are shown with their limits.') +
     note(574, 58, 'Make the next step explicit', 'The missing inspection links to a checklist.') +
     leader('M268 128H282V218', 282, 218) +
     leader('M802 128H884V399H890', 890, 399))
