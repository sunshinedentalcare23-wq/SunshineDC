"""Generate combined PITCH-REPORT + INVOICE PDF for client."""
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor, white, black
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_JUSTIFY, TA_CENTER, TA_RIGHT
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

OUT = Path(__file__).resolve().parents[1] / "PITCH-AND-INVOICE.pdf"

# VoidInk brand: purple → pink + white content pages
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
OK_BG = HexColor("#F5F3FF")
OK_BORDER = HexColor("#8B5CF6")
WARN_BG = HexColor("#FDF4FF")
WARN_BORDER = HexColor("#D946EF")
COVER_BG = HexColor("#0a0614")
COVER_PANEL = HexColor("#140a22")

# keep old names as aliases so rest of file picks up VoidInk theme
TEAL = PURPLE
TEAL_DARK = PURPLE_DARK
TEAL_SOFT = PURPLE_SOFT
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
    c.setFont("Helvetica", 8)
    c.drawString(MARGIN, 4.5 * mm, "VoidInk Studio  ·  Dentora Pitch & Invoice")
    c.setFillColor(PURPLE)
    c.drawRightString(PAGE_W - MARGIN, 4.5 * mm, f"Page {d.page}")
    c.restoreState()


def cover(c, d):
    c.saveState()
    c.setFillColor(COVER_BG)
    c.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
    c.setFillColor(PURPLE)
    c.rect(0, 0, 7 * mm, PAGE_H * 0.55, fill=1, stroke=0)
    c.setFillColor(PINK)
    c.rect(0, PAGE_H * 0.55, 7 * mm, PAGE_H * 0.45, fill=1, stroke=0)
    c.setFillColor(COVER_PANEL)
    c.rect(7 * mm, PAGE_H * 0.40, PAGE_W - 7 * mm, PAGE_H * 0.18, fill=1, stroke=0)

    c.setFillColor(PINK)
    c.setFont("Helvetica", 10)
    c.drawString(26 * mm, PAGE_H - 28 * mm, "VOIDINK STUDIO")
    c.setFillColor(PURPLE_MID)
    c.setFont("Helvetica", 11)
    c.drawString(26 * mm, PAGE_H - 38 * mm, "PROPOSAL  ·  AUGUST 2026")

    c.setFillColor(white)
    c.setFont("Helvetica-Bold", 28)
    c.drawString(26 * mm, PAGE_H - 56 * mm, "Dentora")
    c.setFont("Helvetica", 12)
    c.setFillColor(HexColor("#C4B5FD"))
    c.drawString(26 * mm, PAGE_H - 68 * mm, "Complete Pitch Report + Invoice")

    c.setFillColor(white)
    c.setFont("Helvetica-Bold", 15)
    c.drawString(26 * mm, PAGE_H * 0.50, "Sunshine Dental Care & Surgery")
    c.setFont("Helvetica", 10)
    c.setFillColor(HexColor("#DDD6FE"))
    c.drawString(26 * mm, PAGE_H * 0.50 - 9 * mm, "Prepared for Dr. Rahul  ·  Clifton, Karachi")

    c.setStrokeColor(PINK)
    c.setLineWidth(2)
    c.line(26 * mm, 58 * mm, 95 * mm, 58 * mm)
    c.setStrokeColor(PURPLE)
    c.setLineWidth(1.2)
    c.line(26 * mm, 55 * mm, 70 * mm, 55 * mm)

    c.setFillColor(HexColor("#A78BFA"))
    c.setFont("Helvetica", 9)
    c.drawString(26 * mm, 42 * mm, "Website  ·  AI Chatbot  ·  Appointments  ·  WhatsApp Automation")
    c.setFillColor(HexColor("#F0ABFC"))
    c.drawString(26 * mm, 32 * mm, "Package: PKR 25,000  ·  Domain / Hosting / Meta usage separate")
    c.restoreState()


def S(n, **k):
    b = dict(fontName="Helvetica", textColor=INK, leading=12.5, spaceAfter=4)
    b.update(k)
    return ParagraphStyle(n, **b)


h1 = S("h1", fontName="Helvetica-Bold", fontSize=14, textColor=TEAL_DARK, spaceAfter=7, leading=17)
h2 = S("h2", fontName="Helvetica-Bold", fontSize=10.5, textColor=INK, spaceBefore=7, spaceAfter=3, leading=13)
body = S("body", fontSize=8.5, leading=11.5, alignment=TA_JUSTIFY)
muted = S("muted", fontSize=8, leading=10.5, textColor=MUTED)
cell = S("cell", fontSize=7.5, leading=10)
cell_b = S("cell_b", fontSize=7.5, leading=10, fontName="Helvetica-Bold")
label = S("label", fontSize=7, textColor=TEAL, fontName="Helvetica-Bold", spaceAfter=2)
quote = S("quote", fontSize=8.5, leading=11.5, textColor=TEAL_DARK, fontName="Helvetica-Oblique")
inv_title = S("inv_title", fontName="Helvetica-Bold", fontSize=18, textColor=TEAL_DARK, alignment=TA_CENTER, spaceAfter=8)
right = S("right", fontSize=8.5, leading=11, alignment=TA_RIGHT)


def tbl(rows, widths, header_bg=TEAL_SOFT):
    t = Table(rows, colWidths=widths)
    t.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), header_bg),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [white, SOFT]),
                ("BOX", (0, 0), (-1, -1), 0.5, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.35, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 5),
                ("RIGHTPADDING", (0, 0), (-1, -1), 5),
                ("TOPPADDING", (0, 0), (-1, -1), 3.5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 3.5),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    return t


def main():
    story = [PageBreak()]

    # --- PITCH ---
    story.append(Paragraph("EXECUTIVE SUMMARY", label))
    story.append(Paragraph("What We Are Delivering", h1))
    story.append(
        Paragraph(
            "From a Google Maps listing to a complete digital front desk: professional website, AI chatbot, "
            "appointment pipeline (Sheet + Email), and Meta WhatsApp automation to patients "
            "(confirmation, reminders, ready/status). Package fee <b>PKR 25,000</b> covers build + automation setup + deployment. "
            "Domain, hosting, and Meta message usage are separate.",
            body,
        )
    )

    story.append(Paragraph("DELIVERABLES", label))
    story.append(Paragraph("A. Website + Chatbot + Appointments", h2))
    story.append(
        Paragraph(
            "Modern mobile clinic site (Hero, Journey, About, Services/Stats, Doctor profile, Testimonials, Insights, Contact, Footer). "
            "AI chatbot for 24/7 booking & FAQs. Form + chatbot → Google Sheet + clinic email.",
            body,
        )
    )

    story.append(Paragraph("B. Meta WhatsApp Automation (patients)", h2))
    wa = [
        [Paragraph("<b>Message</b>", cell_b), Paragraph("<b>When</b>", cell_b)],
        [Paragraph("Booking received", cell), Paragraph("Immediately after site/chatbot booking", cell)],
        [Paragraph("Appointment confirmed", cell), Paragraph("When clinic marks confirmed", cell)],
        [Paragraph("Reminder", cell), Paragraph("~24 hours before visit", cell)],
        [Paragraph("Ready / status", cell), Paragraph("When clinic marks ready (Sheet/status)", cell)],
    ]
    story.append(tbl(wa, [55 * mm, 123 * mm]))
    story.append(Spacer(1, 2 * mm))
    story.append(
        Paragraph(
            "We build templates + triggers + secure integration. Clinic pays Meta ~<b>$0.01 per Utility message</b> (Pakistan). "
            "React never holds the Meta token.",
            muted,
        )
    )

    story.append(Paragraph("SCOPE", label))
    story.append(Paragraph("Included vs Separate", h2))
    scope = [
        [Paragraph("<b>Included in PKR 25,000</b>", cell_b), Paragraph("<b>Client pays separately</b>", cell_b)],
        [
            Paragraph(
                "Website · AI chatbot · Sheet + Email pipeline · WhatsApp automation build · Production deployment · Go-live support",
                cell,
            ),
            Paragraph(
                "Domain · Hosting · Meta WhatsApp per-message usage · Meta Business / WABA setup (guided)",
                cell,
            ),
        ],
    ]
    st = Table(scope, colWidths=[89 * mm, 89 * mm])
    st.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (0, 0), OK_BG),
                ("BACKGROUND", (1, 0), (1, 0), WARN_BG),
                ("BOX", (0, 0), (-1, -1), 0.6, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.4, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(st)

    story.append(Paragraph("WHATSAPP API USAGE (META)", label))
    story.append(Paragraph("Paid by Clinic Directly to Meta", h2))
    rates = [
        [Paragraph("<b>Type</b>", cell_b), Paragraph("<b>Approx. rate</b>", cell_b), Paragraph("<b>Use</b>", cell_b)],
        [Paragraph("Utility", cell_b), Paragraph("~$0.0100 / msg (~Rs 3)", cell), Paragraph("Book, confirm, reminder, ready", cell)],
        [Paragraph("Marketing", cell_b), Paragraph("~$0.0473 / msg (~Rs 13)", cell), Paragraph("Promos (optional later)", cell)],
        [Paragraph("API setup", cell_b), Paragraph("$0 platform fee", cell), Paragraph("Meta Cloud API", cell)],
    ]
    story.append(tbl(rates, [35 * mm, 55 * mm, 88 * mm]))
    story.append(Spacer(1, 2 * mm))
    story.append(Paragraph("Example: 100 bookings × 2 Utility msgs ≈ ~$2/month Meta bill.", muted))

    story.append(Spacer(1, 3 * mm))
    qb = [
        [
            Paragraph(
                "“Complete digital front desk — website, AI chatbot, appointments, and WhatsApp automation. "
                "Build + automation + deployment: <b>PKR 25,000</b>. Domain & hosting are yours. "
                "Meta utility WhatsApp ≈ <b>one US cent per message</b>, paid by the clinic to Meta.”",
                quote,
            )
        ]
    ]
    q = Table(qb, colWidths=[178 * mm])
    q.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), TEAL_SOFT),
                ("BOX", (0, 0), (-1, -1), 0.8, TEAL),
                ("LEFTPADDING", (0, 0), (-1, -1), 8),
                ("TOPPADDING", (0, 0), (-1, -1), 7),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
            ]
        )
    )
    story.append(q)

    # --- INVOICE ---
    story.append(PageBreak())
    story.append(Paragraph("INVOICE", inv_title))
    story.append(Paragraph("Invoice No: <b>DENT-2026-001</b> &nbsp;&nbsp;|&nbsp;&nbsp; Date: <b>7 August 2026</b> &nbsp;&nbsp;|&nbsp;&nbsp; Currency: <b>PKR</b>", muted))
    story.append(Spacer(1, 2 * mm))

    parties = [
        [
            Paragraph(
                "<b>From</b><br/>Dentora / VoidInk Studio<br/>Website · Automation · Deployment",
                cell,
            ),
            Paragraph(
                "<b>Bill To</b><br/>Dr. Rahul<br/>Sunshine Dental Care &amp; Surgery<br/>Shop 73, Clifton Centre, Block 5 Clifton, Karachi",
                cell,
            ),
        ]
    ]
    pt = Table(parties, colWidths=[89 * mm, 89 * mm])
    pt.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), SOFT),
                ("BOX", (0, 0), (-1, -1), 0.5, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.4, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 8),
                ("TOPPADDING", (0, 0), (-1, -1), 6),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(pt)
    story.append(Spacer(1, 4 * mm))

    story.append(Paragraph("A. PROJECT FEES (PAYABLE TO US)", label))
    inv = [
        [Paragraph("<b>#</b>", cell_b), Paragraph("<b>Description</b>", cell_b), Paragraph("<b>Amount (PKR)</b>", cell_b)],
        [Paragraph("1", cell), Paragraph("Clinic website — design & development", cell), Paragraph("Included", cell)],
        [Paragraph("2", cell), Paragraph("AI chatbot — 24/7 booking assistant", cell), Paragraph("Included", cell)],
        [Paragraph("3", cell), Paragraph("Appointment automation — Sheet + Email pipeline", cell), Paragraph("Included", cell)],
        [
            Paragraph("4", cell),
            Paragraph("WhatsApp automation build — Meta templates + triggers + integration", cell),
            Paragraph("Included", cell),
        ],
        [Paragraph("5", cell), Paragraph("Production deployment & go-live support", cell), Paragraph("Included", cell)],
        [
            Paragraph("", cell),
            Paragraph("<b>PACKAGE TOTAL — Website + Automation + Deployment</b>", cell_b),
            Paragraph("<b>25,000</b>", cell_b),
        ],
    ]
    it = Table(inv, colWidths=[12 * mm, 128 * mm, 38 * mm])
    it.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), TEAL_SOFT),
                ("BACKGROUND", (0, -1), (-1, -1), OK_BG),
                ("BOX", (0, 0), (-1, -1), 0.7, TEAL_DARK),
                ("INNERGRID", (0, 0), (-1, -1), 0.35, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 5),
                ("TOPPADDING", (0, 0), (-1, -1), 4),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 4),
                ("ALIGN", (2, 0), (2, -1), "RIGHT"),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
            ]
        )
    )
    story.append(it)
    story.append(Spacer(1, 2 * mm))
    story.append(Paragraph("<b>Amount in words:</b> Twenty-Five Thousand Pakistani Rupees only.", body))

    story.append(Paragraph("B. NOT INCLUDED — CLIENT ARRANGES SEPARATELY", label))
    sep = [
        [Paragraph("<b>Item</b>", cell_b), Paragraph("<b>Details</b>", cell_b), Paragraph("<b>Paid to</b>", cell_b)],
        [
            Paragraph("<b>Domain</b>", cell_b),
            Paragraph("Annual domain (e.g. sunshinedental.pk) — client ownership", cell),
            Paragraph("Domain registrar", cell),
        ],
        [
            Paragraph("<b>Hosting</b>", cell_b),
            Paragraph("Hosting plan (Vercel / Netlify / preferred) — client billing", cell),
            Paragraph("Hosting provider", cell),
        ],
    ]
    story.append(tbl(sep, [32 * mm, 100 * mm, 46 * mm], WARN_BG))
    story.append(Spacer(1, 3 * mm))

    story.append(Paragraph("C. WHATSAPP API USAGE (META — NOT IN PKR 25,000)", label))
    meta = [
        [Paragraph("<b>Type</b>", cell_b), Paragraph("<b>Approx. Meta rate</b>", cell_b), Paragraph("<b>Who pays</b>", cell_b)],
        [Paragraph("Utility (confirm / reminder / ready)", cell), Paragraph("~$0.0100 USD per delivered msg", cell), Paragraph("Clinic → Meta", cell_b)],
        [Paragraph("Marketing (optional later)", cell), Paragraph("~$0.0473 USD per delivered msg", cell), Paragraph("Clinic → Meta", cell_b)],
        [Paragraph("Cloud API setup / platform fee", cell), Paragraph("$0", cell), Paragraph("—", cell)],
    ]
    story.append(tbl(meta, [62 * mm, 70 * mm, 46 * mm], WARN_BG))
    story.append(Spacer(1, 2 * mm))
    story.append(
        Paragraph(
            "Illustrative: 100 bookings/month × 2 Utility msgs ≈ <b>~$2 USD/month</b> Meta bill. "
            "Rates set by Meta; confirm at go-live. We do not invoice Meta usage inside PKR 25,000.",
            muted,
        )
    )

    story.append(Spacer(1, 4 * mm))
    story.append(Paragraph("D. PAYMENT SUMMARY", label))
    summary = [
        [Paragraph("<b>Category</b>", cell_b), Paragraph("<b>Amount</b>", cell_b)],
        [Paragraph("Payable to Dentora / VoidInk Studio", cell_b), Paragraph("<b>PKR 25,000</b>", cell_b)],
        [Paragraph("Domain", cell), Paragraph("Client → Registrar (separate)", cell)],
        [Paragraph("Hosting", cell), Paragraph("Client → Host (separate)", cell)],
        [Paragraph("WhatsApp message usage", cell), Paragraph("Client → Meta (usage-based)", cell)],
    ]
    sm = Table(summary, colWidths=[110 * mm, 68 * mm])
    sm.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), TEAL_SOFT),
                ("BACKGROUND", (0, 1), (-1, 1), OK_BG),
                ("BOX", (0, 0), (-1, -1), 0.7, TEAL_DARK),
                ("INNERGRID", (0, 0), (-1, -1), 0.35, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 6),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
            ]
        )
    )
    story.append(sm)

    story.append(Spacer(1, 5 * mm))
    story.append(Paragraph("E. TERMS (SHORT)", label))
    story.append(Paragraph("1. PKR 25,000 covers website, chatbot, Sheet/Email pipeline, WhatsApp automation build, and deployment labour.", muted))
    story.append(Paragraph("2. Domain, hosting, and Meta per-message charges are paid by the client to third parties.", muted))
    story.append(Paragraph("3. WhatsApp go-live needs client Meta Business / WABA / API number and template approval.", muted))
    story.append(Paragraph("4. Deployment starts after domain + hosting access is provided.", muted))

    story.append(Spacer(1, 8 * mm))
    sig = [
        [
            Paragraph("Client signature<br/><br/>________________________<br/>Date: ______________", cell),
            Paragraph("Provider signature<br/><br/>________________________<br/>Date: ______________", cell),
        ]
    ]
    sg = Table(sig, colWidths=[89 * mm, 89 * mm])
    sg.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("LEFTPADDING", (0, 0), (-1, -1), 4)]))
    story.append(sg)
    story.append(Spacer(1, 6 * mm))
    story.append(HRFlowable(width="100%", thickness=0.5, color=LINE, spaceAfter=4))
    story.append(Paragraph("Invoice DENT-2026-001 · Dentora × Sunshine Dental Care · Confidential", muted))

    doc = SimpleDocTemplate(
        str(OUT),
        pagesize=A4,
        leftMargin=MARGIN,
        rightMargin=MARGIN,
        topMargin=14 * mm,
        bottomMargin=16 * mm,
        title="Dentora Pitch Report & Invoice",
        author="Dentora",
    )
    doc.build(story, onFirstPage=cover, onLaterPages=hf)
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
