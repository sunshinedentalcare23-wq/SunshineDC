"""Generate formal content-request PDF for Dr. Rahul — VoidInk theme."""
from pathlib import Path

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor, white
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_JUSTIFY, TA_CENTER, TA_LEFT
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    PageBreak,
    HRFlowable,
    KeepTogether,
    Image,
    ListFlowable,
    ListItem,
)

OUT = Path(__file__).resolve().parents[1] / "CONTENT-REQUEST-DR-RAHUL.pdf"
LOGO = Path(r"D:\voidinkstudio_workspace\voidinkstudio\public\voidink_logo1.jpeg")
if not LOGO.exists():
    LOGO = Path(r"D:\voidinkstudio_workspace\voidinkstudio\public\voidink_logo.jpeg")

PURPLE = HexColor("#7C3AED")
PURPLE_MID = HexColor("#8B5CF6")
PINK = HexColor("#D946EF")
PURPLE_DARK = HexColor("#5B21B6")
PURPLE_SOFT = HexColor("#F5F3FF")
PINK_SOFT = HexColor("#FDF4FF")
INK = HexColor("#1E1B4B")
MUTED = HexColor("#6B7280")
LINE = HexColor("#E9E5FF")
SOFT = HexColor("#FAFAFC")
COVER_BG = HexColor("#0a0614")
PAGE_W, PAGE_H = A4
MARGIN = 16 * mm


def hf(c, d):
    c.saveState()
    c.setFillColor(PURPLE)
    c.rect(0, PAGE_H - 3 * mm, PAGE_W * 0.55, 3 * mm, fill=1, stroke=0)
    c.setFillColor(PINK)
    c.rect(PAGE_W * 0.55, PAGE_H - 3 * mm, PAGE_W * 0.45, 3 * mm, fill=1, stroke=0)
    c.setFillColor(PURPLE_SOFT)
    c.rect(0, 0, PAGE_W, 11 * mm, fill=1, stroke=0)
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 7.5)
    c.drawString(MARGIN, 4.5 * mm, "VoidInk Studios  ·  Website Content Request  ·  Confidential")
    c.setFillColor(PURPLE)
    c.drawRightString(PAGE_W - MARGIN, 4.5 * mm, f"Page {d.page}")
    c.restoreState()


def cover(c, d):
    c.saveState()
    c.setFillColor(COVER_BG)
    c.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
    c.setFillColor(PURPLE)
    c.rect(0, 0, 7 * mm, PAGE_H * 0.5, fill=1, stroke=0)
    c.setFillColor(PINK)
    c.rect(0, PAGE_H * 0.5, 7 * mm, PAGE_H * 0.5, fill=1, stroke=0)

    # logo
    if LOGO.exists():
        try:
            c.drawImage(
                str(LOGO),
                26 * mm,
                PAGE_H - 52 * mm,
                width=28 * mm,
                height=28 * mm,
                mask="auto",
                preserveAspectRatio=True,
            )
        except Exception:
            pass

    c.setFillColor(PINK)
    c.setFont("Helvetica", 10)
    c.drawString(58 * mm, PAGE_H - 32 * mm, "VOIDINK STUDIOS")
    c.setFillColor(PURPLE_MID)
    c.setFont("Helvetica", 9)
    c.drawString(58 * mm, PAGE_H - 40 * mm, "CLIENT CONTENT BRIEF")

    c.setFillColor(white)
    c.setFont("Helvetica-Bold", 22)
    c.drawString(26 * mm, PAGE_H - 78 * mm, "Website Content Request")
    c.setFont("Helvetica", 12)
    c.setFillColor(HexColor("#C4B5FD"))
    c.drawString(26 * mm, PAGE_H - 90 * mm, "Details required to finalize your dental website")

    c.setFillColor(white)
    c.setFont("Helvetica-Bold", 14)
    c.drawString(26 * mm, PAGE_H * 0.48, "Prepared for")
    c.setFont("Helvetica-Bold", 16)
    c.drawString(26 * mm, PAGE_H * 0.48 - 10 * mm, "Dr. Rahul")
    c.setFont("Helvetica", 10)
    c.setFillColor(HexColor("#DDD6FE"))
    c.drawString(26 * mm, PAGE_H * 0.48 - 20 * mm, "Sunshine Dental Care & Surgery · Clifton, Karachi")

    c.setStrokeColor(PINK)
    c.setLineWidth(2)
    c.line(26 * mm, 48 * mm, 90 * mm, 48 * mm)
    c.setStrokeColor(PURPLE)
    c.setLineWidth(1.2)
    c.line(26 * mm, 45 * mm, 65 * mm, 45 * mm)

    c.setFillColor(HexColor("#A78BFA"))
    c.setFont("Helvetica", 8.5)
    c.drawString(26 * mm, 34 * mm, "Please complete & return via WhatsApp or Email")
    c.setFillColor(HexColor("#F0ABFC"))
    c.drawString(26 * mm, 26 * mm, "voidinkstudios1@gmail.com")
    c.restoreState()


def S(n, **k):
    b = dict(fontName="Helvetica", textColor=INK, leading=12, spaceAfter=4)
    b.update(k)
    return ParagraphStyle(n, **b)


h1 = S("h1", fontName="Helvetica-Bold", fontSize=13, textColor=PURPLE_DARK, spaceAfter=6, leading=16)
h2 = S("h2", fontName="Helvetica-Bold", fontSize=10, textColor=PURPLE, spaceBefore=2, spaceAfter=4, leading=13)
body = S("body", fontSize=8.5, leading=11.5, alignment=TA_JUSTIFY)
muted = S("muted", fontSize=8, leading=10.5, textColor=MUTED)
cell = S("cell", fontSize=8, leading=11)
cell_b = S("cell_b", fontSize=8, leading=11, fontName="Helvetica-Bold")
label = S("label", fontSize=7, textColor=PINK, fontName="Helvetica-Bold", spaceAfter=2)
field = S("field", fontSize=8, leading=11, textColor=MUTED)
bullet = S("bullet", fontSize=8, leading=11)


def section_header(num, title):
    data = [[Paragraph(f"<b>{num}</b>", cell_b), Paragraph(title, h2)]]
    t = Table(data, colWidths=[12 * mm, 166 * mm])
    t.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (0, 0), PURPLE),
                ("TEXTCOLOR", (0, 0), (0, 0), white),
                ("BACKGROUND", (1, 0), (1, 0), PURPLE_SOFT),
                ("ALIGN", (0, 0), (0, 0), "CENTER"),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                ("LEFTPADDING", (0, 0), (0, 0), 4),
                ("RIGHTPADDING", (0, 0), (0, 0), 4),
                ("LEFTPADDING", (1, 0), (1, 0), 8),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                ("BOX", (0, 0), (-1, -1), 0.5, LINE),
            ]
        )
    )
    return t


def field_rows(labels):
    rows = []
    for lab in labels:
        rows.append(
            [
                Paragraph(f"<b>{lab}</b>", cell_b),
                Paragraph("_______________________________________________", field),
            ]
        )
    t = Table(rows, colWidths=[72 * mm, 106 * mm])
    t.setStyle(
        TableStyle(
            [
                ("ROWBACKGROUNDS", (0, 0), (-1, -1), [white, SOFT]),
                ("BOX", (0, 0), (-1, -1), 0.4, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.3, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 5),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ]
        )
    )
    return t


def main():
    story = [PageBreak()]

    # Header with logo on content page
    if LOGO.exists():
        try:
            logo_img = Image(str(LOGO), width=18 * mm, height=18 * mm)
            head = Table(
                [
                    [
                        logo_img,
                        Paragraph(
                            "<b>VoidInk Studios</b><br/><font color='#6B7280' size='8'>Website Content Request Form</font>",
                            cell,
                        ),
                        Paragraph(
                            "<font color='#7C3AED' size='8'><b>For:</b> Dr. Rahul<br/>Sunshine Dental Care</font>",
                            cell,
                        ),
                    ]
                ],
                colWidths=[22 * mm, 95 * mm, 61 * mm],
            )
            head.setStyle(
                TableStyle(
                    [
                        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                        ("BACKGROUND", (0, 0), (-1, -1), PURPLE_SOFT),
                        ("BOX", (0, 0), (-1, -1), 0.5, LINE),
                        ("LEFTPADDING", (0, 0), (-1, -1), 6),
                        ("TOPPADDING", (0, 0), (-1, -1), 4),
                        ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                    ]
                )
            )
            story.append(head)
            story.append(Spacer(1, 4 * mm))
        except Exception:
            pass

    story.append(Paragraph("Dear Dr. Rahul,", body))
    story.append(
        Paragraph(
            "We hope you are well. We are building your professional dental website and would like to finalize "
            "all content so the site looks complete and accurate. Kindly share the details below at your convenience. "
            "You may fill this form, or reply with the same information via WhatsApp / Email.",
            body,
        )
    )
    story.append(
        Paragraph(
            "If any section needs help (bio writing, service descriptions, etc.), we can draft it for your approval.",
            muted,
        )
    )
    story.append(Spacer(1, 3 * mm))

    # 1
    story.append(section_header("01", "Doctor’s Profile / Introduction"))
    story.append(Spacer(1, 2 * mm))
    story.append(
        field_rows(
            [
                "Full Name (as on website)",
                "Degrees / Qualifications",
                "Years of Experience",
                "Specializations",
                "Awards / Certifications / Memberships",
                "Short bio (optional — we can write)",
            ]
        )
    )
    story.append(Spacer(1, 4 * mm))

    # 2
    story.append(section_header("02", "Clinic Details"))
    story.append(Spacer(1, 2 * mm))
    story.append(
        field_rows(
            [
                "Complete clinic address",
                "Google Maps link (if available)",
                "Clinic timings (days & hours)",
                "Phone number(s)",
                "WhatsApp number",
                "Email address",
                "Facebook / Instagram links",
            ]
        )
    )

    story.append(PageBreak())

    # page 2 header mini
    if LOGO.exists():
        try:
            mini = Image(str(LOGO), width=12 * mm, height=12 * mm)
            mh = Table(
                [[mini, Paragraph("<b>VoidInk Studios</b> — Content Request (continued)", cell)]],
                colWidths=[14 * mm, 164 * mm],
            )
            mh.setStyle(
                TableStyle(
                    [
                        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                        ("LEFTPADDING", (0, 0), (-1, -1), 2),
                    ]
                )
            )
            story.append(mh)
            story.append(Spacer(1, 3 * mm))
        except Exception:
            pass

    # 3
    story.append(section_header("03", "Services List"))
    story.append(Spacer(1, 2 * mm))
    story.append(
        Paragraph(
            "Please tick / list the services you offer. Add a short description if you wish.",
            muted,
        )
    )
    services = [
        "General Dentistry (Fillings, Cleaning, Extractions)",
        "Cosmetic Dentistry (Whitening, Veneers, Smile Makeover)",
        "Orthodontics (Braces / Aligners)",
        "Dental Implants",
        "Root Canal Treatment",
        "Crowns & Bridges",
        "Pediatric Dentistry",
        "Gum Treatment",
        "Other services (please list)",
    ]
    srows = [[Paragraph("<b>☐</b>  " + s, bullet)] for s in services]
    st = Table(srows, colWidths=[178 * mm])
    st.setStyle(
        TableStyle(
            [
                ("ROWBACKGROUNDS", (0, 0), (-1, -1), [white, SOFT]),
                ("BOX", (0, 0), (-1, -1), 0.4, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.25, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
            ]
        )
    )
    story.append(st)
    story.append(Spacer(1, 2 * mm))
    story.append(Paragraph("<b>Extra notes / descriptions:</b> _______________________________________________", field))
    story.append(Spacer(1, 4 * mm))

    # 4
    story.append(section_header("04", "Before & After Gallery"))
    story.append(Spacer(1, 2 * mm))
    story.append(
        Paragraph(
            "Do you have patient before/after photos for the website? If yes, please send high-quality images via "
            "WhatsApp or Email. <b>Ensure patient consent</b> before sharing photos for online use.",
            body,
        )
    )
    story.append(field_rows(["Photos available? (Yes / No)", "How will you send them?"]))
    story.append(Spacer(1, 4 * mm))

    # 5
    story.append(section_header("05", "Pricing / Packages (Optional)"))
    story.append(Spacer(1, 2 * mm))
    story.append(
        Paragraph(
            "If you want prices on the website, share package rates. If not, we will use “Contact for Pricing”.",
            muted,
        )
    )
    story.append(
        field_rows(
            [
                "Teeth Cleaning / Scaling",
                "Teeth Whitening",
                "Braces (Metal / Ceramic / Aligners)",
                "Root Canal",
                "Dental Implants",
                "Smile Makeover Package",
                "Other package / deal",
                "Show prices on site? (Yes / No)",
            ]
        )
    )

    story.append(PageBreak())

    if LOGO.exists():
        try:
            mini = Image(str(LOGO), width=12 * mm, height=12 * mm)
            mh = Table(
                [[mini, Paragraph("<b>VoidInk Studios</b> — Content Request (continued)", cell)]],
                colWidths=[14 * mm, 164 * mm],
            )
            mh.setStyle(
                TableStyle(
                    [
                        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                        ("LEFTPADDING", (0, 0), (-1, -1), 2),
                    ]
                )
            )
            story.append(mh)
            story.append(Spacer(1, 3 * mm))
        except Exception:
            pass

    # 6
    story.append(section_header("06", "Patient Testimonials / Reviews"))
    story.append(Spacer(1, 2 * mm))
    story.append(
        Paragraph(
            "Positive reviews or video testimonials help build trust. Please share any text/video you approve for the site.",
            body,
        )
    )
    story.append(
        field_rows(
            [
                "Text reviews available? (Yes / No)",
                "Video testimonials? (Yes / No)",
                "Google / Facebook review links",
            ]
        )
    )
    story.append(Spacer(1, 4 * mm))

    # 7
    story.append(section_header("07", "Other Preferences"))
    story.append(Spacer(1, 2 * mm))
    story.append(
        field_rows(
            [
                "Color scheme preference",
                "Clinic logo available? (Yes / No)",
                "Anything else you want on the site",
            ]
        )
    )
    story.append(Spacer(1, 2 * mm))
    note = [
        [
            Paragraph(
                "<b>Suggested theme (discussed):</b> VoidInk-inspired purple &amp; pink accents with a clean white layout "
                "(#7C3AED · #D946EF · white). Confirm if you prefer this, or Blue-White / Green-White / other.",
                cell,
            )
        ]
    ]
    nt = Table(note, colWidths=[178 * mm])
    nt.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), PINK_SOFT),
                ("BOX", (0, 0), (-1, -1), 0.8, PINK),
                ("LEFTPADDING", (0, 0), (-1, -1), 8),
                ("TOPPADDING", (0, 0), (-1, -1), 6),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
            ]
        )
    )
    story.append(nt)

    story.append(Spacer(1, 5 * mm))
    story.append(Paragraph("HOW TO RETURN THIS FORM", label))
    story.append(Paragraph("Kindly share completed details via:", h2))
    story.append(Paragraph("• <b>WhatsApp</b> — reply to our chat with answers / photos", bullet))
    story.append(Paragraph("• <b>Email</b> — voidinkstudios1@gmail.com", bullet))
    story.append(
        Paragraph(
            "Once we receive your inputs, we will finalize website content and share a preview for your approval.",
            body,
        )
    )

    story.append(Spacer(1, 5 * mm))
    close = [
        [
            Paragraph(
                "Thank you for your time and cooperation.<br/><br/>"
                "<b>Best regards,</b><br/>"
                "VoidInk Studios<br/>"
                "<font color='#6B7280' size='8'>Website Design · AI Chatbots · Automation</font><br/>"
                "<font color='#7C3AED' size='8'>voidinkstudios1@gmail.com</font>",
                cell,
            )
        ]
    ]
    ct = Table(close, colWidths=[178 * mm])
    ct.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), PURPLE_SOFT),
                ("BOX", (0, 0), (-1, -1), 0.8, PURPLE),
                ("LEFTPADDING", (0, 0), (-1, -1), 10),
                ("TOPPADDING", (0, 0), (-1, -1), 8),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
            ]
        )
    )
    story.append(ct)

    story.append(Spacer(1, 8 * mm))
    sig = [
        [
            Paragraph("Client acknowledgement<br/><br/>________________________<br/>Dr. Rahul · Date: ________", cell),
            Paragraph("Received by VoidInk<br/><br/>________________________<br/>Date: ________", cell),
        ]
    ]
    sg = Table(sig, colWidths=[89 * mm, 89 * mm])
    sg.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP")]))
    story.append(sg)

    doc = SimpleDocTemplate(
        str(OUT),
        pagesize=A4,
        leftMargin=MARGIN,
        rightMargin=MARGIN,
        topMargin=14 * mm,
        bottomMargin=16 * mm,
        title="VoidInk — Website Content Request (Dr. Rahul)",
        author="VoidInk Studios",
    )
    doc.build(story, onFirstPage=cover, onLaterPages=hf)
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
