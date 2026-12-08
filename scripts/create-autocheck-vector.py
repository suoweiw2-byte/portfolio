"""Reconstruct the user's AutoCheck UI as editable SVG; no raster assets."""
from pathlib import Path
from html import escape
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import json

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'output'
OUT.mkdir(exist_ok=True)
for name, filename in [('Arial', 'arial.ttf'), ('Arial-Bold', 'arialbd.ttf'), ('Georgia', 'georgia.ttf')]:
    pdfmetrics.registerFont(TTFont(name, str(Path('C:/Windows/Fonts') / filename)))

W, H = 964, 2484
INK, COPY, MUTED, BLUE, ORANGE = '#111111', '#4b5867', '#858585', '#3478ff', '#df4700'
BG, BORDER, LINE = '#fcfbf9', '#e3e1dd', '#eeece8'
parts = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}" role="img" aria-labelledby="title description">',
         '<title id="title">AutoCheck — complete assessment, supporting evidence, deal value, and personal fit</title>',
         '<desc id="description">Vector reconstruction of the three supplied screenshots. A 2023 Kia Telluride SX is a promising candidate, with an independent inspection still required. All visible content is editable vector artwork.</desc>',
         f'<rect width="{W}" height="{H}" fill="{BG}"/>']
text_records = []

def rect(x, y, w, h, fill='#fff', radius=0, stroke=None, **attrs):
    extra = ''.join(f' {k.replace("_", "-")}="{v}"' for k, v in attrs.items())
    parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{radius}" fill="{fill}"' + (f' stroke="{stroke}"' if stroke else '') + extra + '/>')

def line(x1, y1, x2, y2, color=LINE, width=1):
    parts.append(f'<path d="M{x1} {y1}H{x2}" stroke="{color}" stroke-width="{width}" fill="none"/>' if y1 == y2 else f'<path d="M{x1} {y1}L{x2} {y2}" stroke="{color}" stroke-width="{width}" fill="none"/>')

def path(d, fill='none', stroke=None, sw=1.2):
    parts.append(f'<path d="{d}" fill="{fill}"' + (f' stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round"' if stroke else '') + '/>')

def circle(x, y, r, fill='none', stroke=None):
    parts.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"' + (f' stroke="{stroke}" stroke-width="1.15"' if stroke else '') + '/>')

def group(name):
    parts.append(f'<g id="{name}">')

def end():
    parts.append('</g>')

def text(x, y, value, size=14, color=INK, font='Arial', weight=400, spacing=0, anchor='start'):
    family = 'Georgia' if font == 'Georgia' else 'Arial'
    metric = 'Arial-Bold' if weight >= 600 and font != 'Georgia' else font
    width = pdfmetrics.stringWidth(value, metric, size) + spacing * max(0, len(value)-1)
    if anchor == 'middle':
        x -= width / 2
    elif anchor == 'end':
        x -= width
    assert x >= 0 and x + width <= W + 1, (value, x, width)
    ident = f'text-{len(text_records):03d}'
    attrs = f' font-family="{family}" font-size="{size}" font-weight="{weight}" fill="{color}"'
    if spacing:
        attrs += f' letter-spacing="{spacing}"'
    parts.append(f'<text id="{ident}" x="{x:.3f}" y="{y:.3f}"{attrs}>{escape(value)}</text>')
    text_records.append({'id': ident, 'x': x, 'y': y, 'text': value, 'font': family, 'size': size, 'weight': weight, 'spacing': spacing, 'width': width})

def wrap(value, width, size=14, font='Arial', weight=400):
    metric = 'Arial-Bold' if weight >= 600 and font != 'Georgia' else font
    result, current = [], ''
    for word in value.split():
        trial = (current + ' ' + word).strip()
        if current and pdfmetrics.stringWidth(trial, metric, size) > width:
            result.append(current)
            current = word
        else:
            current = trial
    if current:
        result.append(current)
    return result

def paragraph(x, y, value, width, size=14, leading=21, color=COPY, font='Arial', weight=400):
    rows = value if isinstance(value, list) else wrap(value, width, size, font, weight)
    for index, row in enumerate(rows):
        text(x, y + index*leading, row, size, color, font, weight)
    return y + (len(rows)-1)*leading

def card(x, y, w, h):
    rect(x, y+2, w, h, '#000', 15, opacity='.045')
    rect(x, y, w, h, '#fff', 15, BORDER)

def check(x, y):
    circle(x, y, 6.3, '#fff', '#00b74f')
    path(f'M{x-2.7} {y}l1.8 1.8 3.6-4', stroke='#00b74f', sw=1.1)

def warning(x, y):
    circle(x, y, 6.6, '#fff7ed', '#fb6500')
    line(x, y-3.3, x, y+.9, '#fb6500', 1.2)
    circle(x, y+3.2, .65, '#fb6500')

def chevron(x, y, color=ORANGE):
    path(f'M{x} {y-3}l3 3-3 3', stroke=color, sw=1.1)

def section_label(x, y, label, icon='shield'):
    if icon == 'shield':
        path(f'M{x+6} {y-11}l5 2v4c0 3-2 5-5 7-3-2-5-4-5-7v-4z', stroke=MUTED, sw=1)
        path(f'M{x+3} {y-5}l2 2 4-4', stroke=MUTED, sw=1)
    elif icon == 'deal':
        path(f'M{x+1} {y-8}l3 3 3-3 4 5m-3 0h3v-3', stroke=MUTED, sw=1)
    else:
        circle(x+6, y-8, 2.5, 'none', MUTED)
        path(f'M{x+1} {y}v-2c0-3 10-3 10 0v2m-3-3 3 2 4-5', stroke=MUTED, sw=1)
    text(x+20, y, label, 12, MUTED, spacing=.25)

def chip(x, y, label, fill='#efebf8', color='#55398b', size=11):
    width = pdfmetrics.stringWidth(label, 'Arial', size)+12
    rect(x, y-13, width, 18, fill, 3)
    text(x+6, y, label, size, color)
    return width

group('assessment-heading')
text(64, 78, '2023 KIA TELLURIDE SX', 14, MUTED, spacing=.65)
text(64, 104, 'AWD · 38,000 miles · $37,800', 14, COPY)
line(674, 48, 674, 123, BORDER)
text(698, 75, 'EVIDENCE STATUS', 12, MUTED, spacing=.7)
text(698, 99, 'Inspection report missing', 16, ORANGE)
path('M699 118l6 4-6 4z', '#696969')
text(710, 126, 'View available evidence', 12, COPY)
text(64, 174, 'Promising candidate —', 50, '#111', 'Georgia')
text(64, 234, 'inspection required', 50, '#111', 'Georgia')
paragraph(64, 284, ['Within your listing-price budget, with seating for everyday use and',
                    'extra seats for preferred occasional 6-occupant trips. The asking',
                    'price is $1,550 below the comparable midpoint.'], 620, 18, 28)
line(64, 380, 900, 380, BORDER)
end()

group('critical-checks')
text(64, 420, 'Critical Checks', 18, INK, weight=600)
card(64, 440, 836, 258)
text(86, 475, 'Based on available records', 14)
line(86, 490, 878, 490)
checks = [
    ('Title status', ['No title brands', 'reported']),
    ('Flood history', ['None reported']),
    ('Accident history', ['No accidents', 'reported']),
    ('Odometer', ['No inconsistencies', 'reported']),
    ('Open recalls', ['None found']),
]
for index, (label, rows) in enumerate(checks):
    x = 92+162*index
    check(x, 516)
    text(x+14, 520, label, 13)
    paragraph(x+14, 544, rows, 139, 12, 17)
    text(x+14, 544+len(rows)*17, 'In available records', 11, MUTED)
parts.append('<clipPath id="critical-clip"><rect x="64" y="440" width="836" height="258" rx="15"/></clipPath>')
rect(64, 598, 836, 100, '#fff7ed', clip_path='url(#critical-clip)')
warning(92, 627)
text(110, 632, 'Not verified', 14, ORANGE)
paragraph(110, 655, ['Because unexpected repairs are your main concern, review maintenance records and',
                    'arrange an independent inspection before moving forward.'], 563, 13, 20, ORANGE)
line(670, 639, 670, 660, '#fce7d4')
text(687, 653, 'Prepare inspection checklist', 13, ORANGE)
chevron(879, 649)
end()

group('three-independent-assessments')
summaries = [
    (64, '#e2ece6', 'VEHICLE CONFIDENCE', ['Positive record', 'indicators'], INK,
     'Available records show no reported history issues. Mechanical condition remains unverified.'),
    (348, '#fff0d8', 'DEAL VALUE', ['Potential value —', 'pending inspection'], INK,
     "The listing is $1,550 below the comparable midpoint. Final value depends on the vehicle’s mechanical condition and inspection findings."),
    (632, '#ece4f7', 'YOUR FIT', ['Meets core needs'], '#452893',
     'Within your listing-price ceiling and meets your everyday seating requirement, with extra seats for occasional trips. Your repair-risk priority remains unassessed.'),
]
for index, (x, tint, label, title, color, body) in enumerate(summaries):
    card(x, 738, 268, 248)
    parts.append(f'<clipPath id="summary-{index}"><rect x="{x}" y="738" width="268" height="248" rx="15"/></clipPath>')
    rect(x, 738, 268, 5, tint, clip_path=f'url(#summary-{index})')
    text(x+20, 773, label, 11.5, MUTED, spacing=.45)
    paragraph(x+20, 807, title, 228, 20, 27, color)
    paragraph(x+20, 865, body, 228, 14, 21)
end()

group('vehicle-confidence-evidence')
text(64, 1045, 'Why AutoCheck Says This', 26, INK, 'Georgia')
section_label(64, 1084, 'VEHICLE CONFIDENCE')
card(64, 1104, 836, 318)
line(64, 1172, 900, 1172)
line(64, 1240, 900, 1240)
rect(65, 1240, 834, 44, '#fcfbf9')
line(64, 1284, 900, 1284)
line(64, 1356, 900, 1356)
parts.append('<clipPath id="evidence-clip"><rect x="64" y="1104" width="836" height="318" rx="15"/></clipPath>')
rect(64, 1356, 836, 66, '#fff7ed', clip_path='url(#evidence-clip)')
text(88, 1133, 'Reliability', 14)
text(88, 1154, 'Source review required', 11, MUTED)
text(284, 1133, 'Rating not confirmed', 14)
text(284, 1154, 'Consumer Reports reliability page', 11, BLUE)
paragraph(480, 1133, 'The available source has not been verified for this model year.', 394, 13, 20)
text(88, 1201, 'Safety', 14)
text(88, 1222, 'Model-year data', 11, MUTED)
text(284, 1201, '2023 IIHS Top Safety Pick+', 14)
text(284, 1222, 'View IIHS source (2023)', 11, BLUE)
text(480, 1201, 'Published safety evidence available', 13, COPY)
text(88, 1267, 'Model-year evidence provides context; it does not verify this vehicle’s current condition.', 13, MUTED)
text(88, 1313, 'Vehicle History', 14)
text(88, 1334, 'VIN records', 11, MUTED)
text(284, 1313, 'No reported history issues', 14)
paragraph(480, 1313, 'Available records show no reported title, flood, accident, or odometer issues.', 394, 13, 20)
text(88, 1383, 'Inspection / Condition', 14, ORANGE)
text(88, 1404, 'Independent inspection', 11, ORANGE)
chip(284, 1383, 'Not verified', '#ffedd6', ORANGE, 12)
paragraph(480, 1383, ['An independent mechanical inspection is not yet available, so',
                     'the vehicle is not purchase-ready.'], 394, 13, 20, ORANGE)
end()

group('deal-value-and-ownership-costs')
section_label(64, 1471, 'DEAL VALUE', 'deal')
card(64, 1491, 836, 152)
text(88, 1525, 'Listing Price', 14, MUTED)
text(88, 1564, '$37,800', 32, INK, weight=600)
paragraph(88, 1589, 'Based on comparable vehicles with similar year, trim, mileage, and local market conditions.', 255, 11.5, 17)
rect(390, 1515, 218, 25, '#e2ece6', 4)
text(400, 1532, '$1,550 below comparable midpoint', 12, COPY)
path('M473 1540l5 6 5-6z', '#e2ece6')
text(646, 1537, 'Comparable local range', 11, MUTED)
rect(370, 1560, 442, 6, '#efede9', 3)
rect(552, 1560, 180, 6, '#d3e3d9')
circle(478, 1563, 5, '#161616')
line(642, 1553, 642, 1575, '#728b7d', 1.3)
text(478, 1588, 'Listing $37,800', 11.5, INK, anchor='middle')
text(552, 1621, '$38,500', 11, MUTED, anchor='middle')
text(642, 1621, 'Midpoint $39,350', 11, COPY, anchor='middle')
text(732, 1621, '$40,200', 11, MUTED, anchor='middle')
card(64, 1667, 836, 192)
text(88, 1704, 'Ownership cost considerations', 14)
line(338, 1727, 338, 1797)
line(608, 1727, 608, 1797)
text(88, 1741, 'Annual fuel cost', 13, MUTED)
text(88, 1769, 'Not estimated', 14)
text(362, 1741, 'Near-term maintenance', 13, MUTED)
paragraph(362, 1769, ['Inspection needed to identify near-', 'term work'], 220, 14, 20, INK)
text(632, 1741, 'Insurance', 13, MUTED)
text(632, 1769, 'Personal quote needed', 14)
line(88, 1813, 876, 1813)
text(88, 1839, 'Annual fuel cost needs expected mileage and fuel price.', 12, COPY)
end()

group('personal-fit-from-automatch')
section_label(64, 1903, 'YOUR FIT', 'person')
rect(161, 1890, 206, 18, '#f4f1fa', 2)
text(169, 1903, 'BASED ON YOUR AUTOMATCH PROFILE', 9, '#5d49a0', spacing=.15)
card(64, 1923, 836, 497)
paragraph(88, 1959,
          'Commuting, errands, and family outings · Paved roads and assigned parking · Preferred listing price: $30K–$40K; lower-priced options welcome · 4 everyday occupants required, including the driver · 6 occasional occupants preferred, including the driver',
          788, 13, 19)
line(88, 2008, 876, 2008)
text(88, 2045, 'Purchase Price Fit', 14)
chip(248, 2045, 'Within budget')
paragraph(248, 2073, '$37,800 listing price is $2,200 below your $40,000 listing-price budget. Taxes and fees are excluded.', 216, 13.5, 20)
text(492, 2045, 'Daily Driving Fit', 14)
chip(650, 2045, 'Space–fuel trade-off')
paragraph(650, 2073, 'Fuel economy: 21 mpg combined. Annual fuel cost is not estimated; yearly mileage and fuel price are needed.', 226, 13.5, 20)
text(88, 2184, 'Everyday Seating', 14)
chip(248, 2184, 'Meets requirement')
paragraph(248, 2212, 'Seven seats accommodate your four everyday occupants.', 216, 13.5, 20)
text(492, 2184, 'Occasional Seating', 14)
chip(650, 2184, 'Meets preference')
paragraph(650, 2212, 'Seven seats accommodate your preferred occasional six-person trips.', 226, 13.5, 20)
paragraph(88, 2303, ['Parking and road', 'context'], 145, 14, 19, INK)
paragraph(248, 2331, 'Your profile specifies paved roads and assigned parking. Check this vehicle’s dimensions against your actual parking space.', 216, 13.5, 20)
text(492, 2303, 'Repair-risk priority', 14)
chip(650, 2303, 'Not assessed', '#f5f3ef', COPY)
paragraph(650, 2331, 'Maintenance records and an independent inspection are needed to assess your main concern about unexpected repair bills.', 226, 13.5, 20)
end()

parts.append('</svg>')
svg = '\n'.join(parts)
assert '<image' not in svg and 'data:image' not in svg and '<foreignObject' not in svg
(OUT / 'autocheck-full-page-editable.svg').write_text(svg, encoding='utf-8')
(OUT / 'autocheck-vector-text.json').write_text(json.dumps(text_records, ensure_ascii=False), encoding='utf-8')
print(json.dumps({'width': W, 'height': H, 'text_lines': len(text_records), 'editable_svg': str(OUT / 'autocheck-full-page-editable.svg')}, ensure_ascii=False))
