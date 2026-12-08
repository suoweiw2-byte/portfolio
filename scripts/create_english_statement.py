from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4, landscape
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph, Table, TableStyle
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas


OUT = "output/pdf/bank_of_china_transaction_statement_english_pages_1_2.pdf"
PAGE_W, PAGE_H = landscape(A4)


styles = {
    "header": ParagraphStyle(
        "header",
        fontName="Helvetica-Bold",
        fontSize=6.4,
        leading=7.2,
        alignment=TA_CENTER,
    ),
    "cell": ParagraphStyle(
        "cell",
        fontName="Helvetica",
        fontSize=5.4,
        leading=6.1,
        alignment=TA_CENTER,
        splitLongWords=True,
    ),
    "left": ParagraphStyle(
        "left",
        fontName="Helvetica",
        fontSize=5.4,
        leading=6.1,
        alignment=TA_LEFT,
        splitLongWords=True,
    ),
    "right": ParagraphStyle(
        "right",
        fontName="Helvetica",
        fontSize=5.4,
        leading=6.1,
        alignment=TA_RIGHT,
        splitLongWords=True,
    ),
}


columns = [
    "Posting<br/>Date",
    "Posting<br/>Time",
    "Currency",
    "Amount",
    "Balance",
    "Transaction<br/>Name",
    "Channel",
    "Branch<br/>Name",
    "Remarks",
    "Counterparty<br/>Name",
    "Counterparty<br/>Card/Acct No.",
    "Counterparty<br/>Bank",
]


page1 = [
    ["2026-08-17", "22:45:57", "RMB", "-200.00", "129,488.77", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Taobao (China) Software Co., Ltd.", "Alipay-Taobao (China) Software Co., Ltd.", "Z2007933000010N", "-------------------"],
    ["2026-08-16", "13:36:49", "RMB", "3,420.00", "129,688.77", "UnionPay Credit", "Card Org Online / Cardless Transaction", "-------------------", "Wang Xiaoying Alipay Balance Withdrawal", "Alipay Payment Technology Co., Ltd.", "20885026597875800156", "-------------------"],
    ["2026-08-16", "13:36:19", "RMB", "-200.00", "126,268.77", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Taobao (China) Software Co., Ltd.", "Alipay-Taobao (China) Software Co., Ltd.", "Z2007933000010N", "-------------------"],
    ["2026-08-15", "11:26:09", "RMB", "-497.22", "126,468.77", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Douyin Pay-Douyin Monthly Pay Repayment", "Douyin Pay-Douyin Monthly Pay Repayment", "49549202 N", "-------------------"],
    ["2026-08-14", "11:18:28", "RMB", "-17.00", "126,965.99", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Shanghai Lazars Information Technology Co., Ltd.", "Alipay-Shanghai Lazars Information Technology Co., Ltd.", "Z2007933000010N", "-------------------"],
    ["2026-08-14", "10:24:56", "RMB", "-200.00", "126,982.99", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Taobao (China) Software Co., Ltd.", "Alipay-Taobao (China) Software Co., Ltd.", "Z2007933000010N", "-------------------"],
    ["2026-08-13", "20:55:07", "RMB", "-64.50", "127,182.99", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Douyin Pay-Luckin Coffee (China) Co., Ltd.", "Douyin Pay-Luckin Coffee (China) Co., Ltd.", "49549202 N", "-------------------"],
    ["2026-08-12", "09:37:47", "RMB", "7,032.00", "127,247.49", "UnionPay Credit", "Card Org Online / Cardless Transaction", "-------------------", "Wang Xiaoying Alipay Balance Withdrawal", "Alipay Payment Technology Co., Ltd.", "20885026597875800156", "-------------------"],
    ["2026-08-12", "09:36:58", "RMB", "-200.00", "120,215.49", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Taobao (China) Software Co., Ltd.", "Alipay-Taobao (China) Software Co., Ltd.", "Z2007933000010N", "-------------------"],
    ["2026-08-11", "09:36:16", "RMB", "-15.80", "120,415.49", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Shanghai Lazars Information Technology Co., Ltd.", "Alipay-Shanghai Lazars Information Technology Co., Ltd.", "Z2007933000010N", "-------------------"],
    ["2026-08-10", "13:29:20", "RMB", "-6.20", "120,431.29", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Zhejiang Yijing Dairy Delivery Co., Ltd.", "Alipay-Zhejiang Yijing Dairy Delivery Co., Ltd.", "Z2007933000010N", "-------------------"],
    ["2026-08-09", "20:04:30", "RMB", "-200.00", "120,437.49", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Taobao (China) Software Co., Ltd.", "Alipay-Taobao (China) Software Co., Ltd.", "Z2007933000010N", "-------------------"],
    ["2026-08-09", "16:57:39", "RMB", "-1,042.00", "120,637.49", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Tenpay-WeChat Transfer", "Tenpay-WeChat Transfer", "Z2004944000010N", "-------------------"],
    ["2026-08-09", "08:15:08", "RMB", "-19.10", "121,679.49", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Shanghai Lazars Information Technology Co., Ltd.", "Alipay-Shanghai Lazars Information Technology Co., Ltd.", "Z2007933000010N", "-------------------"],
    ["2026-08-08", "08:09:25", "RMB", "-15.00", "121,698.59", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Shanghai Lazars Information Technology Co., Ltd.", "Alipay-Shanghai Lazars Information Technology Co., Ltd.", "Z2007933000010N", "-------------------"],
]


page2 = [
    ["2026-08-08", "06:39:58", "RMB", "-200.00", "121,713.59", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Taobao (China) Software Co., Ltd.", "Alipay-Taobao (China) Software Co., Ltd.", "Z2007933000010N", "-------------------"],
    ["2026-08-07", "20:06:58", "RMB", "-25.00", "121,913.59", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Heniantang", "Alipay-Heniantang", "Z2007933000010N", "-------------------"],
    ["2026-08-07", "16:15:22", "RMB", "-157.00", "121,938.59", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Tenpay-WeChat Transfer", "Tenpay-WeChat Transfer", "Z2004944000010N", "-------------------"],
    ["2026-08-07", "16:02:46", "RMB", "-4,150.00", "122,095.59", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Tenpay-WeChat Transfer", "Tenpay-WeChat Transfer", "48429202 N", "-------------------"],
    ["2026-08-07", "13:13:40", "RMB", "-2,999.00", "126,245.59", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Tenpay-JD Mall Platform Merchant", "Tenpay-JD Mall Platform Merchant", "Z2004944000010N", "-------------------"],
    ["2026-08-05", "13:49:59", "RMB", "-5,410.96", "129,244.59", "FX Purchase", "Mobile Banking", "-------------------", "----------", "Wang Xiaoying", "359784886240", "Bank of China Shengzhou Shannan Sub-Branch"],
    ["2026-08-05", "13:20:43", "RMB", "-200.00", "134,655.55", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Taobao (China) Software Co., Ltd.", "Alipay-Taobao (China) Software Co., Ltd.", "Z2007933000010N", "-------------------"],
    ["2026-08-05", "14:00:00", "USD", "-800.00", "0.00", "Cash Withdrawal", "Counter", "Bank of China Shengzhou Shannan Sub-Branch", "----------", "-------------------", "-------------------", "-------------------"],
    ["2026-08-05", "13:49:59", "USD", "800.00", "800.00", "FX Purchase", "Mobile Banking", "-------------------", "----------", "Wang Xiaoying", "359784886240", "Bank of China Shengzhou Shannan Sub-Branch"],
    ["2026-08-04", "19:18:43", "RMB", "-15.00", "134,855.55", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Xu Yuezhen", "Alipay-Xu Yuezhen", "Z2007933000010N", "-------------------"],
    ["2026-08-04", "13:40:38", "RMB", "-694.00", "134,870.55", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-Shengzhou Shanxinfang Restaurant (Sole Proprietorship)", "Alipay-Shengzhou Shanxinfang Restaurant (Sole Proprietorship)", "Z2007933000010N", "-------------------"],
    ["2026-08-04", "10:04:44", "RMB", "-10,000.00", "135,564.55", "Interbank Transfer", "Mobile Banking", "-------------------", "----------", "Wang Xiaoying", "6222031211011505096", "Industrial and Commercial Bank of China"],
    ["2026-08-03", "22:48:38", "RMB", "3,200.00", "145,564.55", "Online Quick Withdrawal", "Bank-Enterprise Link", "-------------------", "--Wang Xiaoying Alipay Balance Withdrawal-0008", "Wang Xiaoying", "20885026597875800156", "Alipay"],
    ["2026-07-31", "18:21:18", "RMB", "-6.00", "142,364.55", "Online Quick Payment", "Bank-Enterprise Link", "-------------------", "Alipay-*Ping", "Alipay-*Ping", "Z2007933000010N", "-------------------"],
    ["2026-07-31", "16:19:03", "RMB", "1,705.00", "142,370.55", "Online Quick Withdrawal", "Bank-Enterprise Link", "-------------------", "--Wang Xiaoying Alipay Balance Withdrawal-0008", "Wang Xiaoying", "20885026597875800156", "Alipay"],
]


def p(text, style="cell"):
    return Paragraph(str(text), styles[style])


def draw_stamp(c, code):
    c.saveState()
    c.setStrokeColor(colors.HexColor("#b31925"))
    c.setFillColor(colors.HexColor("#b31925"))
    c.setLineWidth(2.8)
    cx, cy = PAGE_W - 72, PAGE_H - 55
    c.ellipse(cx - 56, cy - 30, cx + 56, cy + 30, stroke=1, fill=0)
    c.setFont("Helvetica-Bold", 7.4)
    c.drawCentredString(cx, cy + 13, "BANK OF CHINA LTD.")
    c.setFont("Helvetica-Bold", 6.2)
    c.drawCentredString(cx, cy + 2, "Mobile Banking Channel")
    c.drawCentredString(cx, cy - 8, "Business Seal")
    c.setFont("Helvetica-Bold", 7.2)
    c.drawCentredString(cx, cy - 18, code[:8])
    c.drawCentredString(cx, cy - 27, code[8:])
    c.restoreState()


def draw_meta(c, page_no, debit, credit, stamp_code):
    c.setFont("Helvetica-Bold", 15.5)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 42, "Bank of China Transaction Statement")
    draw_stamp(c, stamp_code)
    left_x, mid_x, right_x = 31, 205, 575
    y1, y2, y3 = PAGE_H - 88, PAGE_H - 105, PAGE_H - 122
    c.setFont("Helvetica-Bold", 8)
    c.drawString(left_x, y1, "Transaction Period:")
    c.setFont("Helvetica", 8)
    c.drawString(left_x + 79, y1, "2026-05-19 to 2026-08-18")
    c.setFont("Helvetica-Bold", 8)
    c.drawString(mid_x, y1, "Customer Name:")
    c.setFont("Helvetica", 8)
    c.drawString(mid_x + 67, y1, "Wang Xiaoying")
    c.setFont("Helvetica-Bold", 8)
    c.drawString(right_x, y1, "Page:")
    c.setFont("Helvetica", 8)
    c.drawString(right_x + 38, y1, f"{page_no} / 18")

    c.setFont("Helvetica-Bold", 8)
    c.drawString(left_x, y2, "Debit Card No.:")
    c.setFont("Helvetica", 8)
    c.drawString(left_x + 67, y2, "6217856200068528889")
    c.setFont("Helvetica-Bold", 8)
    c.drawString(mid_x, y2, "Debit Amount:")
    c.setFont("Helvetica", 8)
    c.drawString(mid_x + 61, y2, debit)
    c.setFont("Helvetica-Bold", 8)
    c.drawString(mid_x + 163, y2, "Credit Amount:")
    c.setFont("Helvetica", 8)
    c.drawString(mid_x + 226, y2, credit)
    c.setFont("Helvetica-Bold", 8)
    c.drawString(right_x, y2, "Rows:")
    c.setFont("Helvetica", 8)
    c.drawString(right_x + 38, y2, "15")

    c.setFont("Helvetica-Bold", 8)
    c.drawString(left_x, y3, "Account No.:")
    c.setFont("Helvetica", 8)
    c.drawString(left_x + 57, y3, "359784886240")
    c.setFont("Helvetica-Bold", 8)
    c.drawString(mid_x, y3, "Income/Expense Filter:")
    c.setFont("Helvetica", 8)
    c.drawString(mid_x + 91, y3, "All")
    c.setFont("Helvetica-Bold", 8)
    c.drawString(mid_x + 163, y3, "Currency Filter:")
    c.setFont("Helvetica", 8)
    c.drawString(mid_x + 229, y3, "All")
    c.setFont("Helvetica-Bold", 8)
    c.drawString(right_x, y3, "Print Time:")
    c.setFont("Helvetica", 8)
    c.drawString(right_x + 50, y3, "2026/08/18 09:38:44")


def draw_footer(c, page_no):
    c.setFont("Helvetica", 9)
    c.drawString(20, 47, "Note: 1. The posting date/time is the date/time when the system performs posting processing,")
    c.drawString(20, 34, "and may differ from the actual transaction submission time.")
    c.setFont("Helvetica", 8.5)
    c.drawCentredString(PAGE_W / 2, 20, f"Page {page_no} of 18")


def draw_page(c, rows, page_no, debit, credit, stamp_code):
    draw_meta(c, page_no, debit, credit, stamp_code)
    data = [[p(h, "header") for h in columns]]
    for row in rows:
        formatted = []
        for idx, value in enumerate(row):
            style = "right" if idx in (3, 4) else ("left" if idx in (8, 9, 11) else "cell")
            formatted.append(p(value, style))
        data.append(formatted)
    col_widths = [68, 56, 43, 58, 62, 56, 55, 70, 82, 77, 73, 87]
    tbl = Table(data, colWidths=col_widths, repeatRows=1)
    tbl.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#cfcfcf")),
        ("GRID", (0, 0), (-1, -1), 0.75, colors.black),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("TOPPADDING", (0, 0), (-1, -1), 2.2),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 2.2),
        ("LEFTPADDING", (0, 0), (-1, -1), 2.5),
        ("RIGHTPADDING", (0, 0), (-1, -1), 2.5),
    ]))
    _, h = tbl.wrapOn(c, PAGE_W - 40, PAGE_H)
    tbl.drawOn(c, 30, PAGE_H - 135 - h)
    c.setFont("Helvetica", 8.5)
    c.drawCentredString(PAGE_W / 2, PAGE_H - 145 - h, "--------------------END--------------------")
    draw_footer(c, page_no)
    c.showPage()


def main():
    import os

    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    c = canvas.Canvas(OUT, pagesize=landscape(A4))
    draw_page(c, page1, 1, "2,676.82", "10,452.00", "RFK4HJUM1GTTPN7E")
    draw_page(c, page2, 2, "24,656.96", "5,705.00", "FDGCWAK84PWU5V4K")
    c.save()


if __name__ == "__main__":
    main()
