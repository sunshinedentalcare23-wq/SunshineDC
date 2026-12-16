"""Generate META-WHATSAPP-CLIENT-BRIEF.pdf"""
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor, white
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_JUSTIFY
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    PageBreak,
    HRFlowable,
    KeepTogether,
)

OUT = Path(__file__).resolve().parents[1] / "META-WHATSAPP-CLIENT-BRIEF.pdf"
TEAL = HexColor("#2a9aa6")
TEAL_DARK = HexColor("#1e7a84")
TEAL_SOFT = HexColor("#e8f7f9")
INK = HexColor("#0f1419")
MUTED = HexColor("#5c6b73")
LINE = HexColor("#e6ecee")
SOFT = HexColor("#f4f7f8")
OK_BG = HexColor("#eef9f4")
OK_BORDER = HexColor("#7bc9a6")
PAGE_W, PAGE_H = A4
MARGIN = 16 * mm


def hf(c, d):
    c.saveState()
    c.setFillColor(TEAL)
    c.rect(0, PAGE_H - 3 * mm, PAGE_W, 3 * mm, fill=1, stroke=0)
    c.setFillColor(LINE)
    c.rect(0, 0, PAGE_W, 11 * mm, fill=1, stroke=0)
    c.setFillColor(MUTED)
    c.setFont("Helvetica", 8)
    c.drawString(MARGIN, 4.5 * mm, "Dentora  ·  Meta WhatsApp Client Brief")
    c.drawRightString(PAGE_W - MARGIN, 4.5 * mm, f"Page {d.page}")
    c.restoreState()


def cover(c, d):
    c.saveState()
    c.setFillColor(HexColor("#0c1116"))
    c.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
    c.setFillColor(TEAL)
    c.rect(0, 0, 7 * mm, PAGE_H, fill=1, stroke=0)
    c.setFillColor(HexColor("#3db8c5"))
    c.setFont("Helvetica", 11)
    c.drawString(26 * mm, PAGE_H - 32 * mm, "CLIENT BRIEF  ·  DEAL FINALIZATION")
    c.setFillColor(white)
    c.setFont("Helvetica-Bold", 26)
    c.drawString(26 * mm, PAGE_H - 50 * mm, "Meta WhatsApp")
    c.setFont("Helvetica-Bold", 18)
    c.drawString(26 * mm, PAGE_H - 62 * mm, "Auto-Messaging for Patients")
    c.setFillColor(HexColor("#a8c5cb"))
    c.setFont("Helvetica", 11)
    c.drawString(26 * mm, PAGE_H - 78 * mm, "Sunshine Dental Care  ·  Dr. Rahul")
    c.drawString(26 * mm, PAGE_H - 90 * mm, "What Meta offers  ·  Pakistan rates  ·  Deal options")
    c.setStrokeColor(TEAL)
    c.setLineWidth(1.5)
    c.line(26 * mm, 42 * mm, 95 * mm, 42 * mm)
    c.setFillColor(HexColor("#8aa3aa"))
    c.setFont("Helvetica", 9)
    c.drawString(26 * mm, 32 * mm, "Utility ~$0.01/msg  ·  Marketing ~$0.047/msg  ·  Setup free")
    c.restoreState()


def S(n, **k):
    b = dict(fontName="Helvetica", textColor=INK, leading=13, spaceAfter=5)
    b.update(k)
    return ParagraphStyle(n, **b)


h1 = S("h1", fontName="Helvetica-Bold", fontSize=15, textColor=TEAL_DARK, spaceAfter=8, leading=18)
h2 = S("h2", fontName="Helvetica-Bold", fontSize=11, textColor=INK, spaceBefore=8, spaceAfter=4, leading=14)
body = S("body", fontSize=9, leading=12.5, alignment=TA_JUSTIFY)
muted = S("muted", fontSize=8.5, leading=11.5, textColor=MUTED)
cell = S("cell", fontSize=8, leading=10.5)
cell_b = S("cell_b", fontSize=8, leading=10.5, fontName="Helvetica-Bold")
label = S("label", fontSize=7.5, textColor=TEAL, fontName="Helvetica-Bold", spaceAfter=2)
quote = S("quote", fontSize=9, leading=12.5, textColor=TEAL_DARK, fontName="Helvetica-Oblique")


def main():
    story = [PageBreak()]
    story.append(Paragraph("OVERVIEW", label))
    story.append(Paragraph("What Meta WhatsApp Can Do for the Clinic", h1))
    story.append(
        Paragraph(
            "Meta WhatsApp Cloud API lets Sunshine Dental Care send automatic WhatsApp messages under the clinic brand "
            "when a patient books, when an appointment is confirmed, and when a product/treatment item is ready. "
            "API setup has no Meta platform fee; Meta charges per delivered billable message.",
            body,
        )
    )

    story.append(Paragraph("USE CASES → META CATEGORY", label))
    story.append(Paragraph("Mapped to Dentora Flows", h1))
    rows = [
        [Paragraph("<b>Need</b>", cell_b), Paragraph("<b>Category</b>", cell_b), Paragraph("<b>When</b>", cell_b)],
        [Paragraph("Patient books on website/chat", cell), Paragraph("<b>Utility</b>", cell_b), Paragraph("Right after booking", cell)],
        [Paragraph("Appointment confirmed", cell), Paragraph("<b>Utility</b>", cell_b), Paragraph("Staff confirms", cell)],
        [Paragraph("Visit reminder", cell), Paragraph("<b>Utility</b>", cell_b), Paragraph("~24h before", cell)],
        [Paragraph("Product / report / item ready", cell), Paragraph("<b>Utility</b>", cell_b), Paragraph("Status = ready", cell)],
        [Paragraph("Promo / offers", cell), Paragraph("<b>Marketing</b>", cell_b), Paragraph("Campaigns", cell)],
    ]
    t = Table(rows, colWidths=[70 * mm, 40 * mm, 58 * mm])
    t.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), TEAL_SOFT),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [white, SOFT]),
                ("BOX", (0, 0), (-1, -1), 0.5, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.4, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(t)
    story.append(Spacer(1, 3 * mm))
    story.append(
        Paragraph(
            "<b>Key point:</b> Booking + status + ready alerts = Utility (cheapest transactional). Promos = Marketing (higher).",
            body,
        )
    )

    story.append(Paragraph("PAKISTAN RATES", label))
    story.append(Paragraph("Approx. Meta Cost per Delivered Message", h1))
    story.append(
        Paragraph(
            "Billed by Meta to the clinic WhatsApp Business Account (USD). PKR is illustrative (~280 PKR/USD).",
            muted,
        )
    )
    pr = [
        [Paragraph("<b>Type</b>", cell_b), Paragraph("<b>USD</b>", cell_b), Paragraph("<b>~PKR</b>", cell_b), Paragraph("<b>Use</b>", cell_b)],
        [Paragraph("Utility", cell_b), Paragraph("$0.0100", cell), Paragraph("~Rs 2.8", cell), Paragraph("Booking, reminder, ready", cell)],
        [Paragraph("Authentication", cell_b), Paragraph("$0.0100", cell), Paragraph("~Rs 2.8", cell), Paragraph("OTP", cell)],
        [Paragraph("Marketing", cell_b), Paragraph("$0.0473", cell), Paragraph("~Rs 13", cell), Paragraph("Offers / campaigns", cell)],
        [Paragraph("Service (24h reply)", cell_b), Paragraph("$0 today", cell), Paragraph("Rs 0", cell), Paragraph("Free-form reply if patient wrote first", cell)],
    ]
    pt = Table(pr, colWidths=[42 * mm, 30 * mm, 28 * mm, 68 * mm])
    pt.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), TEAL_SOFT),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [white, SOFT]),
                ("BOX", (0, 0), (-1, -1), 0.5, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.4, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(pt)
    story.append(Spacer(1, 2 * mm))
    story.append(
        Paragraph(
            "<b>Note:</b> From <b>1 Oct 2026</b>, Meta plans to charge for service replies and utility-inside-window messages that are free today. Re-check Meta rate card at go-live.",
            muted,
        )
    )

    story.append(Paragraph("MONTHLY COST EXAMPLES (UTILITY)", label))
    story.append(Paragraph("If each booking sends 2 Utility msgs (received + reminder/ready)", h2))
    ex = [
        [Paragraph("<b>Bookings/mo</b>", cell_b), Paragraph("<b>Msgs</b>", cell_b), Paragraph("<b>Meta ~USD</b>", cell_b), Paragraph("<b>~PKR</b>", cell_b)],
        [Paragraph("50", cell), Paragraph("100", cell), Paragraph("~$1.00", cell), Paragraph("~Rs 280", cell)],
        [Paragraph("100", cell), Paragraph("200", cell), Paragraph("~$2.00", cell), Paragraph("~Rs 560", cell)],
        [Paragraph("300", cell), Paragraph("600", cell), Paragraph("~$6.00", cell), Paragraph("~Rs 1,680", cell)],
        [Paragraph("500", cell), Paragraph("1,000", cell), Paragraph("~$10.00", cell), Paragraph("~Rs 2,800", cell)],
    ]
    et = Table(ex, colWidths=[42 * mm, 42 * mm, 42 * mm, 42 * mm])
    et.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), OK_BG),
                ("BOX", (0, 0), (-1, -1), 0.8, OK_BORDER),
                ("INNERGRID", (0, 0), (-1, -1), 0.4, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ("ALIGN", (0, 0), (-1, -1), "CENTER"),
            ]
        )
    )
    story.append(et)

    story.append(PageBreak())
    story.append(Paragraph("DEAL OPTIONS", label))
    story.append(Paragraph("What to Offer the Client", h1))

    opts = [
        (
            "<b>Option 1 — Included now (no Meta fees)</b>",
            "Google Sheet + Email to clinic + WhatsApp deep-link (patient opens chat). Meta messaging cost: <b>Rs 0</b>.",
        ),
        (
            "<b>Option 2 — Meta auto WhatsApp to patients (recommended upgrade)</b>",
            "Auto confirmation + reminders + ready/status. Meta ~<b>$0.01 per Utility message</b>. Clinic pays Meta usage. We build templates + triggers.",
        ),
        (
            "<b>Option 3 — Patients + staff WhatsApp alert</b>",
            "Same as Option 2 + clinic phone via API (~$0.01 each) OR keep staff on free Email/Telegram.",
        ),
        (
            "<b>Option 4 — Marketing later</b>",
            "Offers/campaigns at ~<b>$0.0473/msg</b> — separate from booking utilities.",
        ),
    ]
    for title, desc in opts:
        story.append(KeepTogether([Paragraph(title, h2), Paragraph(desc, body)]))

    story.append(Spacer(1, 3 * mm))
    box = [
        [
            Paragraph(
                "“Meta WhatsApp lets us auto-message every patient when they book, when confirmed, and when something is ready "
                "— under your clinic name. API setup is free; Meta charges roughly <b>one US cent per utility message</b> in Pakistan. "
                "Fifty bookings with confirmation + reminder is about <b>one dollar a month</b> in Meta fees. "
                "Sheet and Email stay included either way.”",
                quote,
            )
        ]
    ]
    bt = Table(box, colWidths=[178 * mm])
    bt.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), TEAL_SOFT),
                ("BOX", (0, 0), (-1, -1), 0.8, TEAL),
                ("LEFTPADDING", (0, 0), (-1, -1), 10),
                ("TOPPADDING", (0, 0), (-1, -1), 8),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
            ]
        )
    )
    story.append(bt)

    story.append(Paragraph("REQUIREMENTS", label))
    story.append(Paragraph("Client Owns vs We Build", h1))
    story.append(
        Paragraph(
            "<b>Client:</b> Meta Business verification, WABA, API phone number, Meta payment method, patient WhatsApp opt-in.",
            body,
        )
    )
    story.append(
        Paragraph(
            "<b>We build:</b> Cloud API integration, approved Utility templates, booking/status triggers, optional staff notify, delivery handling.",
            body,
        )
    )

    story.append(Paragraph("QUICK FAQ", label))
    story.append(Paragraph("Answers for Final Negotiation", h1))
    faq = [
        [Paragraph("<b>Question</b>", cell_b), Paragraph("<b>Answer</b>", cell_b)],
        [Paragraph("Is Meta free?", cell), Paragraph("Setup free. Business-initiated delivered msgs usually paid.", cell)],
        [Paragraph("Auto booking msg to patient?", cell), Paragraph("Yes — approved Utility template.", cell)],
        [Paragraph("Product ready msg?", cell), Paragraph("Yes — Utility status template.", cell)],
        [Paragraph("Cost per booking (1–2 msgs)?", cell), Paragraph("~$0.01–$0.02 (~Rs 3–6).", cell)],
        [Paragraph("Who pays Meta?", cell), Paragraph("Clinic (Meta billing on their WABA).", cell)],
        [Paragraph("Need Meta for Sheet+Email?", cell), Paragraph("No — that already works without Meta.", cell)],
    ]
    ft = Table(faq, colWidths=[58 * mm, 120 * mm])
    ft.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), TEAL_SOFT),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [white, SOFT]),
                ("BOX", (0, 0), (-1, -1), 0.5, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.4, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(ft)
    story.append(Spacer(1, 6 * mm))
    story.append(HRFlowable(width="100%", thickness=0.5, color=LINE, spaceAfter=6))
    story.append(
        Paragraph(
            "Sources: developers.facebook.com/docs/whatsapp/pricing — Pakistan Utility $0.0100 / Marketing $0.0473 (confirm at go-live). Not a Meta invoice.",
            muted,
        )
    )
    story.append(Paragraph("Dentora × Sunshine Dental Care — for deal finalization", cell_b))

    doc = SimpleDocTemplate(
        str(OUT),
        pagesize=A4,
        leftMargin=MARGIN,
        rightMargin=MARGIN,
        topMargin=14 * mm,
        bottomMargin=16 * mm,
        title="Meta WhatsApp Client Brief",
        author="Dentora",
    )
    doc.build(story, onFirstPage=cover, onLaterPages=hf)
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
