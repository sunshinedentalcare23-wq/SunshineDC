"""Generate presentation-style CLIENT-PITCH.pdf"""
from pathlib import Path

from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor, white
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_JUSTIFY
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    PageBreak,
    KeepTogether,
    HRFlowable,
)

OUT = Path(__file__).resolve().parents[1] / "CLIENT-PITCH.pdf"

TEAL = HexColor("#2a9aa6")
TEAL_DARK = HexColor("#1e7a84")
TEAL_SOFT = HexColor("#e8f7f9")
INK = HexColor("#0f1419")
MUTED = HexColor("#5c6b73")
LINE = HexColor("#e6ecee")
SOFT = HexColor("#f4f7f8")
ACCENT = HexColor("#3db8c5")
WARN_BG = HexColor("#fff8e8")
WARN_BORDER = HexColor("#e8c96a")
OK_BG = HexColor("#eef9f4")
OK_BORDER = HexColor("#7bc9a6")

PAGE_W, PAGE_H = A4
MARGIN = 18 * mm


def header_footer(canvas, doc):
    canvas.saveState()
    canvas.setFillColor(TEAL)
    canvas.rect(0, PAGE_H - 3.5 * mm, PAGE_W, 3.5 * mm, fill=1, stroke=0)
    canvas.setFillColor(LINE)
    canvas.rect(0, 0, PAGE_W, 12 * mm, fill=1, stroke=0)
    canvas.setFillColor(MUTED)
    canvas.setFont("Helvetica", 8)
    canvas.drawString(MARGIN, 5 * mm, "Dentora  ·  Confidential Client Pitch")
    canvas.drawRightString(PAGE_W - MARGIN, 5 * mm, f"Page {doc.page}")
    canvas.restoreState()


def cover_page(canvas, doc):
    canvas.saveState()
    canvas.setFillColor(HexColor("#0c1116"))
    canvas.rect(0, 0, PAGE_W, PAGE_H, fill=1, stroke=0)
    canvas.setFillColor(TEAL)
    canvas.rect(0, 0, 8 * mm, PAGE_H, fill=1, stroke=0)
    canvas.setFillColor(HexColor("#122028"))
    canvas.rect(8 * mm, PAGE_H * 0.42, PAGE_W - 8 * mm, PAGE_H * 0.18, fill=1, stroke=0)

    canvas.setFillColor(ACCENT)
    canvas.setFont("Helvetica", 11)
    canvas.drawString(28 * mm, PAGE_H - 35 * mm, "CLIENT PITCH  ·  2026")

    canvas.setFillColor(white)
    canvas.setFont("Helvetica-Bold", 32)
    canvas.drawString(28 * mm, PAGE_H - 55 * mm, "Dentora")
    canvas.setFont("Helvetica", 14)
    canvas.setFillColor(HexColor("#a8c5cb"))
    canvas.drawString(28 * mm, PAGE_H - 65 * mm, "Modern Clinic Website + AI Booking Assistant")

    canvas.setFillColor(white)
    canvas.setFont("Helvetica-Bold", 18)
    canvas.drawString(28 * mm, PAGE_H * 0.52, "Sunshine Dental Care & Surgery")
    canvas.setFont("Helvetica", 12)
    canvas.setFillColor(HexColor("#a8c5cb"))
    canvas.drawString(28 * mm, PAGE_H * 0.52 - 10 * mm, "Prepared for Dr. Rahul  ·  Clifton, Karachi")

    canvas.setStrokeColor(TEAL)
    canvas.setLineWidth(1.5)
    canvas.line(28 * mm, 48 * mm, 90 * mm, 48 * mm)

    canvas.setFillColor(HexColor("#8aa3aa"))
    canvas.setFont("Helvetica", 9)
    canvas.drawString(28 * mm, 38 * mm, "From Google Maps listing  →  24/7 digital front desk")
    canvas.drawString(28 * mm, 28 * mm, "Website  ·  AI Chatbot  ·  End-to-End Appointments")
    canvas.restoreState()


def S(name, **kw):
    base = {
        "fontName": "Helvetica",
        "textColor": INK,
        "leading": 14,
        "spaceAfter": 6,
    }
    base.update(kw)
    return ParagraphStyle(name, **base)


h1 = S(
    "h1",
    fontName="Helvetica-Bold",
    fontSize=18,
    textColor=TEAL_DARK,
    spaceBefore=4,
    spaceAfter=10,
    leading=22,
)
h2 = S(
    "h2",
    fontName="Helvetica-Bold",
    fontSize=13,
    textColor=INK,
    spaceBefore=10,
    spaceAfter=6,
    leading=17,
)
h3 = S(
    "h3",
    fontName="Helvetica-Bold",
    fontSize=11,
    textColor=TEAL_DARK,
    spaceBefore=8,
    spaceAfter=4,
    leading=14,
)
body = S(
    "body",
    fontSize=9.5,
    leading=13.5,
    textColor=INK,
    alignment=TA_JUSTIFY,
    spaceAfter=6,
)
body_c = S("body_c", fontSize=9.5, leading=13.5, textColor=INK, alignment=TA_LEFT, spaceAfter=4)
muted = S("muted", fontSize=9, leading=12.5, textColor=MUTED, spaceAfter=4)
bullet = S("bullet", fontSize=9.5, leading=13, textColor=INK, leftIndent=4, spaceAfter=2)
quote = S(
    "quote",
    fontSize=9.5,
    leading=14,
    textColor=TEAL_DARK,
    fontName="Helvetica-Oblique",
    leftIndent=8,
    rightIndent=8,
    spaceBefore=6,
    spaceAfter=6,
)
cell = S("cell", fontSize=8.5, leading=11.5, textColor=INK)
cell_b = S("cell_b", fontSize=8.5, leading=11.5, textColor=INK, fontName="Helvetica-Bold")
label = S("label", fontSize=8, leading=10, textColor=TEAL, fontName="Helvetica-Bold", spaceAfter=2)


def main():
    story = []
    story.append(PageBreak())

    story.append(Paragraph("THE OPPORTUNITY", label))
    story.append(Paragraph("From a Map Pin to a Patient Channel", h1))
    story.append(
        Paragraph(
            "Right now, Dr. Rahul’s clinic lives mainly on <b>Google Maps</b>. Patients can see a pin — but they cannot "
            "explore the clinic’s story, book after hours, chat about services, or feel the trust of a professional "
            "digital brand before walking in.",
            body,
        )
    )
    story.append(
        Paragraph(
            "<b>Every missed digital touchpoint is a missed patient.</b> Dentora is a complete online front desk for "
            "Sunshine Dental Care — so the practice looks, feels, and converts like a modern clinic.",
            body,
        )
    )

    story.append(Spacer(1, 4 * mm))
    story.append(Paragraph("WHAT WE’RE DELIVERING", label))
    story.append(Paragraph("1. Professional Modern Clinic Website", h2))
    story.append(
        Paragraph(
            "A clean, mobile-first experience that presents Sunshine Dental Care with confidence.",
            muted,
        )
    )

    rows = [
        [Paragraph("<b>Section</b>", cell_b), Paragraph("<b>Business value</b>", cell_b)],
        [Paragraph("Hero", cell_b), Paragraph("First impression — care message, ratings, instant service selection", cell)],
        [Paragraph("Care Journey", cell_b), Paragraph("Assessment → Planning → Treatment → Maintenance", cell)],
        [Paragraph("About", cell_b), Paragraph("Trust via modern tech + gentle care messaging", cell)],
        [Paragraph("Services & Stats", cell_b), Paragraph("98% satisfaction · 2k+ smiles · 4.9 rating", cell)],
        [Paragraph("Doctor Profile", cell_b), Paragraph("Dr. Rahul front &amp; center — bio, rating, one-click Book", cell)],
        [Paragraph("Testimonials", cell_b), Paragraph("Happy Patients social proof", cell)],
        [Paragraph("Insights", cell_b), Paragraph("Educational content that keeps patients engaged", cell)],
        [Paragraph("Contact + Footer", cell_b), Paragraph("Address, hours, WhatsApp, appointment form, brand presence", cell)],
    ]
    t = Table(rows, colWidths=[42 * mm, 130 * mm])
    t.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), TEAL_SOFT),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [white, SOFT]),
                ("BOX", (0, 0), (-1, -1), 0.5, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.4, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 8),
                ("RIGHTPADDING", (0, 0), (-1, -1), 8),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(t)
    story.append(Spacer(1, 3 * mm))
    story.append(
        Paragraph(
            "<b>Result:</b> Patients don’t just find the clinic — they <b>choose</b> it.",
            body_c,
        )
    )

    story.append(Paragraph("2. AI Chatbot — Always-On Digital Assistant", h2))
    story.append(
        Paragraph(
            "A floating Dentora Assistant on every page. Patients can book step-by-step, ask about services, hours, "
            "location, emergencies, Dr. Rahul, and starting prices. Hero service pills open chat pre-filled.",
            body,
        )
    )
    story.append(
        Paragraph(
            "<b>Works after 10 PM. Works on Sunday. Works while Dr. Rahul is with a patient.</b> No receptionist needed "
            "for first contact — the bot qualifies the lead and captures the booking.",
            body_c,
        )
    )

    story.append(Paragraph("3. End-to-End Appointment System", h2))
    story.append(Paragraph("Two booking paths (Contact Form + Chatbot). One pipeline. Zero lead loss.", muted))

    flow_rows = [
        [
            Paragraph("<b>Patient</b><br/><font color='#5c6b73' size='8'>Form or Chatbot</font>", cell),
            Paragraph("→", cell),
            Paragraph("<b>Google Sheet</b><br/><font color='#5c6b73' size='8'>Live lead CRM</font>", cell),
            Paragraph("→", cell),
            Paragraph("<b>Email Alert</b><br/><font color='#5c6b73' size='8'>Clinic inbox</font>", cell),
            Paragraph("→", cell),
            Paragraph("<b>WhatsApp</b><br/><font color='#5c6b73' size='8'>Pre-filled details</font>", cell),
            Paragraph("→", cell),
            Paragraph("<b>Confirm</b><br/><font color='#5c6b73' size='8'>Clinic schedules</font>", cell),
        ]
    ]
    ft = Table(flow_rows, colWidths=[28 * mm, 6 * mm, 28 * mm, 6 * mm, 28 * mm, 6 * mm, 28 * mm, 6 * mm, 28 * mm])
    ft.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), TEAL_SOFT),
                ("BOX", (0, 0), (-1, -1), 0.5, TEAL),
                ("ALIGN", (0, 0), (-1, -1), "CENTER"),
                ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                ("TOPPADDING", (0, 0), (-1, -1), 8),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
            ]
        )
    )
    story.append(ft)
    story.append(Spacer(1, 3 * mm))
    story.append(
        Paragraph(
            "Captured every time: Name · Phone/WhatsApp · Email (optional) · Service · Preferred date · Source · Timestamp",
            muted,
        )
    )

    story.append(PageBreak())

    story.append(Paragraph("BEFORE  VS  AFTER", label))
    story.append(Paragraph("The Business Shift", h1))

    ba = [
        [Paragraph("<b>Before — Google Maps only</b>", cell_b), Paragraph("<b>After — Dentora</b>", cell_b)],
        [Paragraph("Just a map pin", cell), Paragraph("Full professional brand site", cell)],
        [Paragraph("Call during clinic hours only", cell), Paragraph("Book anytime via form or AI chat", cell)],
        [Paragraph("No online doctor profile", cell), Paragraph("Dr. Rahul as Lead Specialist", cell)],
        [Paragraph("No structured leads", cell), Paragraph("Sheet + email + WhatsApp pipeline", cell)],
        [Paragraph("Trust depends on walk-in vibe", cell), Paragraph("Ratings, reviews, stats online", cell)],
        [Paragraph("Manual note-taking", cell), Paragraph("Automated capture end-to-end", cell)],
        [Paragraph("Behind clinics with websites", cell), Paragraph("Competitive digital presence", cell)],
    ]
    bt = Table(ba, colWidths=[86 * mm, 86 * mm])
    bt.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (0, 0), HexColor("#f3f4f5")),
                ("BACKGROUND", (1, 0), (1, 0), TEAL_SOFT),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [white, SOFT]),
                ("BOX", (0, 0), (-1, -1), 0.5, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.4, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 8),
                ("RIGHTPADDING", (0, 0), (-1, -1), 8),
                ("TOPPADDING", (0, 0), (-1, -1), 6),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(bt)

    story.append(Spacer(1, 6 * mm))
    story.append(Paragraph("BUSINESS BENEFITS", label))
    story.append(Paragraph("What Dr. Rahul Gains", h1))

    benefits = [
        ("More Patients", "24/7 booking · multiple CTAs · hero → chatbot → appointment in under a minute"),
        ("Stronger Trust", "Doctor branding, 4.9 rating, testimonials, modern design signals a serious practice"),
        ("Operational Ease", "Leads in Sheets · email notify · WhatsApp follow-up — less phone tag"),
        ("Competitive Edge", "Premium, accessible choice vs clinics that only have Maps + word of mouth"),
        ("Brand Ownership", "Own the storefront, the conversation, and the appointment pipeline"),
    ]
    for title, desc in benefits:
        story.append(KeepTogether([Paragraph(title, h3), Paragraph(desc, muted)]))

    story.append(Spacer(1, 4 * mm))
    story.append(Paragraph("PRODUCT STACK", label))
    story.append(Paragraph("What We’re Handing Over", h1))

    stack = [
        "Live modern website for Sunshine Dental Care",
        "AI chatbot with guided booking + clinic FAQs",
        "Contact appointment form",
        "Google Sheets lead CRM",
        "Email notifications for every booking",
        "WhatsApp deep-links for instant follow-up",
        "Mobile-responsive design",
        "Doctor-centric profile for Dr. Rahul",
        "Trust &amp; testimonial system",
        "Emergency / Call / WhatsApp conversion paths",
    ]
    for i, item in enumerate(stack, 1):
        story.append(Paragraph(f"<b>{i:02d}.</b>  {item}", bullet))

    story.append(PageBreak())

    story.append(Paragraph("SCOPE &amp; OWNERSHIP", label))
    story.append(Paragraph("What’s Included vs Client Responsibility", h1))
    story.append(
        Paragraph(
            "Clear boundaries — so production go-live is smooth and ownership stays with the clinic.",
            muted,
        )
    )

    inc_data = [
        [
            Paragraph(
                "<b>INCLUDED IN OUR SERVICE</b><br/><br/>"
                "• Complete website design &amp; development<br/>"
                "• AI chatbot + appointment booking flows<br/>"
                "• Google Sheets + email notification wiring<br/>"
                "• WhatsApp booking integration<br/>"
                "• Branding setup for Dr. Rahul &amp; Sunshine Dental Care<br/>"
                "• <b>Production deployment</b> once domain &amp; hosting are ready<br/>"
                "• End-to-end launch support so the product goes live properly",
                cell,
            )
        ]
    ]
    inc = Table(inc_data, colWidths=[172 * mm])
    inc.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), OK_BG),
                ("BOX", (0, 0), (-1, -1), 1.2, OK_BORDER),
                ("LEFTPADDING", (0, 0), (-1, -1), 12),
                ("RIGHTPADDING", (0, 0), (-1, -1), 12),
                ("TOPPADDING", (0, 0), (-1, -1), 10),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
            ]
        )
    )
    story.append(inc)
    story.append(Spacer(1, 4 * mm))

    exc_data = [
        [
            Paragraph(
                "<b>NOT INCLUDED — CLIENT PROVIDES</b><br/><br/>"
                "<b>Domain name</b> (e.g. sunshinedental.pk) — clinic owns the brand URL permanently<br/>"
                "<b>Hosting</b> (Vercel / Netlify / preferred host) — clinic chooses plan, billing &amp; control",
                cell,
            )
        ]
    ]
    exc = Table(exc_data, colWidths=[172 * mm])
    exc.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), WARN_BG),
                ("BOX", (0, 0), (-1, -1), 1.2, WARN_BORDER),
                ("LEFTPADDING", (0, 0), (-1, -1), 12),
                ("RIGHTPADDING", (0, 0), (-1, -1), 12),
                ("TOPPADDING", (0, 0), (-1, -1), 10),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
            ]
        )
    )
    story.append(exc)
    story.append(Spacer(1, 4 * mm))

    story.append(
        Paragraph(
            "<b>Important:</b> Domain and hosting are <b>not</b> included. You purchase them under your own preference "
            "and ownership. As soon as they are ready, <b>we deploy your product end-to-end to production</b> — live URL, "
            "SSL, booking pipeline, chatbot — fully production-ready.",
            body,
        )
    )
    story.append(
        Paragraph(
            "This keeps the clinic’s digital asset in their name, billing/ownership clear, and our focus on product quality and launch.",
            muted,
        )
    )

    story.append(Spacer(1, 5 * mm))
    story.append(Paragraph("GO-LIVE CHECKLIST", label))
    story.append(Paragraph("Simple Path to Production", h1))

    checks = [
        "Client selects &amp; purchases domain",
        "Client selects &amp; purchases hosting (or we guide options)",
        "We deploy Dentora to production on that host",
        "Confirm notification option (Sheet + Email now; Meta / Telegram as upgrade)",
        "Soft launch with logo, photos, real reviews",
        "Optional next phase: Maps embed, local SEO, blog, newsletter automation",
    ]
    for i, c in enumerate(checks, 1):
        story.append(Paragraph(f"<b>Step {i}.</b>  {c}", bullet))

    story.append(PageBreak())

    # --- Notification options (English) ---
    story.append(Paragraph("NOTIFICATION OPTIONS", label))
    story.append(Paragraph("How the Clinic Gets Appointment Alerts", h1))
    story.append(
        Paragraph(
            "Every appointment already flows into <b>Google Sheets + Email</b>. "
            "Below are the options for instant alerts on the clinic phone.",
            body,
        )
    )

    story.append(Paragraph("Included today (in the product)", h2))
    incl_rows = [
        [Paragraph("<b>Channel</b>", cell_b), Paragraph("<b>Status</b>", cell_b), Paragraph("<b>Cost</b>", cell_b)],
        [Paragraph("Google Sheet (lead CRM)", cell), Paragraph("Included", cell), Paragraph("Free", cell_b)],
        [Paragraph("Email notification", cell), Paragraph("Included", cell), Paragraph("Free", cell_b)],
        [
            Paragraph("WhatsApp deep-link (patient chat opens with booking details)", cell),
            Paragraph("Included", cell),
            Paragraph("Free", cell_b),
        ],
    ]
    it = Table(incl_rows, colWidths=[88 * mm, 42 * mm, 42 * mm])
    it.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), TEAL_SOFT),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [white, SOFT]),
                ("BOX", (0, 0), (-1, -1), 0.5, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.4, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 7),
                ("RIGHTPADDING", (0, 0), (-1, -1), 7),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(it)

    story.append(Paragraph("Optional upgrades — phone alerts", h2))
    opt_rows = [
        [
            Paragraph("<b>Option</b>", cell_b),
            Paragraph("<b>What you get</b>", cell_b),
            Paragraph("<b>Cost</b>", cell_b),
        ],
        [
            Paragraph("<b>A. Sheet + Email</b><br/><font size='7' color='#5c6b73'>(recommended start)</font>", cell),
            Paragraph("Reliable booking alerts in inbox + sheet", cell),
            Paragraph("<b>Free</b> — already live", cell),
        ],
        [
            Paragraph("<b>B. Meta WhatsApp Cloud API</b>", cell),
            Paragraph(
                "Automatic WhatsApp to clinic when someone books. Setup free; "
                "patient replies in 24h window free; business-first alerts may need templates + small per-message fee",
                cell,
            ),
            Paragraph("Setup free; usage may be charged", cell),
        ],
        [
            Paragraph("<b>C. Telegram bot alerts</b>", cell),
            Paragraph("Instant free alert on Telegram when someone books", cell),
            Paragraph("<b>Free</b>", cell),
        ],
        [
            Paragraph("<b>D. CallMeBot personal WhatsApp</b>", cell),
            Paragraph("Personal WhatsApp ping — often full / limited; not reliable for launch day", cell),
            Paragraph("Free when available", cell),
        ],
    ]
    ot = Table(opt_rows, colWidths=[48 * mm, 82 * mm, 42 * mm])
    ot.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, 0), TEAL_SOFT),
                ("ROWBACKGROUNDS", (0, 1), (-1, -1), [white, SOFT]),
                ("BOX", (0, 0), (-1, -1), 0.5, LINE),
                ("INNERGRID", (0, 0), (-1, -1), 0.4, LINE),
                ("LEFTPADDING", (0, 0), (-1, -1), 7),
                ("RIGHTPADDING", (0, 0), (-1, -1), 7),
                ("TOPPADDING", (0, 0), (-1, -1), 5),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    story.append(ot)
    story.append(Spacer(1, 4 * mm))

    story.append(Paragraph("How to explain Meta WhatsApp", h2))
    meta_box = [
        [
            Paragraph(
                "“Meta WhatsApp Business API is free to set up. Incoming messages and replies inside a 24-hour patient "
                "chat window are free. But when the clinic wants an <b>automatic WhatsApp alert</b> the moment a website "
                "appointment is booked, that is a business-initiated message — Meta may charge a small per-message fee, "
                "and template approval is required. For day-one go-live, <b>Sheet + Email is included and reliable</b>. "
                "WhatsApp auto-alerts can be added as a next-step upgrade.”",
                quote,
            )
        ]
    ]
    mb = Table(meta_box, colWidths=[172 * mm])
    mb.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), WARN_BG),
                ("BOX", (0, 0), (-1, -1), 1.0, WARN_BORDER),
                ("LEFTPADDING", (0, 0), (-1, -1), 12),
                ("RIGHTPADDING", (0, 0), (-1, -1), 12),
                ("TOPPADDING", (0, 0), (-1, -1), 10),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
            ]
        )
    )
    story.append(mb)

    story.append(Paragraph("Our recommendation for launch", h2))
    recs = [
        "Launch with <b>Sheet + Email</b> (included)",
        "Keep <b>patient WhatsApp deep-link</b> for easy confirmation",
        "Add <b>Meta WhatsApp auto-alerts</b> later if the clinic wants phone pings and accepts Meta’s usage pricing",
        "Or enable <b>Telegram alerts</b> first for free instant mobile notifications now",
    ]
    for i, r in enumerate(recs, 1):
        story.append(Paragraph(f"<b>{i}.</b>  {r}", bullet))

    story.append(Spacer(1, 6 * mm))
    story.append(Paragraph("MEETING LINE", label))
    story.append(Paragraph("Positioning for the Conversation", h1))
    quote_box = [
        [
            Paragraph(
                "“Dr. Rahul — today your clinic is mainly on Google Maps. We’re delivering a complete digital front desk: "
                "a professional website, an AI assistant that books patients 24/7, and an end-to-end appointment pipeline "
                "into Google Sheets and email. Domain and hosting stay in your ownership; once ready, we deploy end-to-end "
                "to production. Instant WhatsApp auto-alerts via Meta can be added as an optional upgrade. "
                "This isn’t just a site — it’s a new patient channel for your practice.”",
                quote,
            )
        ]
    ]
    qb = Table(quote_box, colWidths=[172 * mm])
    qb.setStyle(
        TableStyle(
            [
                ("BACKGROUND", (0, 0), (-1, -1), TEAL_SOFT),
                ("BOX", (0, 0), (-1, -1), 0.8, TEAL),
                ("LEFTPADDING", (0, 0), (-1, -1), 12),
                ("RIGHTPADDING", (0, 0), (-1, -1), 12),
                ("TOPPADDING", (0, 0), (-1, -1), 10),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 10),
            ]
        )
    )
    story.append(qb)

    story.append(Spacer(1, 6 * mm))
    story.append(Paragraph("CLOSING ASK", label))
    story.append(Paragraph("What to confirm in the meeting", h1))
    closing = [
        "Soft launch with real logo, photos, and reviews",
        "Preferred <b>domain + hosting</b> so we can deploy to production",
        "Preferred <b>notification option</b> (Sheet + Email now; Meta WhatsApp / Telegram as upgrade)",
        "Clinic WhatsApp + notify email for final ops setup",
        "Optional next phase: Maps embed, local SEO, blog, newsletter",
    ]
    for c in closing:
        story.append(Paragraph(f"•  {c}", bullet))

    story.append(Spacer(1, 8 * mm))
    story.append(HRFlowable(width="100%", thickness=0.6, color=LINE, spaceBefore=2, spaceAfter=8))
    story.append(Paragraph("Prepared for Sunshine Dental Care &amp; Surgery — Dr. Rahul", muted))
    story.append(Paragraph("Shop 73, Clifton Centre, Schon Circle, Block 5 Clifton, Karachi 75600", muted))
    story.append(Paragraph("Product: Dentora — Modern Clinic Website + AI Booking Assistant", cell_b))

    doc = SimpleDocTemplate(
        str(OUT),
        pagesize=A4,
        leftMargin=MARGIN,
        rightMargin=MARGIN,
        topMargin=16 * mm,
        bottomMargin=18 * mm,
        title="Dentora × Sunshine Dental Care — Client Pitch",
        author="Dentora",
    )
    doc.build(story, onFirstPage=cover_page, onLaterPages=header_footer)
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
