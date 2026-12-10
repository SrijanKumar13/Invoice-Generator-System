
from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware

from reportlab.lib.pagesizes import A4
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle
)
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.enums import TA_RIGHT, TA_LEFT
from reportlab.lib.units import mm

from datetime import datetime
from io import BytesIO

from models import Invoice


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.post("/generate-pdf")
def generate_pdf(invoice: Invoice):

    pdf_buffer = BytesIO()

    pdf = SimpleDocTemplate(
        pdf_buffer,
        pagesize=A4,
        rightMargin=40,
        leftMargin=40,
        topMargin=40,
        bottomMargin=40
    )

    styles = getSampleStyleSheet()
    content = []

    business = invoice.business
    customer = invoice.customer

    # Custom styles
    title_style = ParagraphStyle(
        "BusinessTitle",
        parent=styles["Title"],
        alignment=TA_LEFT,
        fontSize=22,
        textColor=colors.HexColor("#2563eb")
    )

    heading_style = ParagraphStyle(
        "InvoiceHeading",
        parent=styles["Heading1"],
        alignment=TA_RIGHT,
        fontSize=18
    )

    normal_style = styles["Normal"]

    # Invoice header
    header_data = [
        [
            Paragraph(business.name, title_style),
            Paragraph("TAX INVOICE", heading_style)
        ],
        [
            Paragraph(business.address, normal_style),
            Paragraph("Invoice No: INV-001", normal_style)
        ],
        [
            Paragraph("Phone: " + business.phone, normal_style),
            Paragraph(
                "Date: " + datetime.now().strftime("%d/%m/%Y"),
                normal_style
            )
        ]
    ]

    if business.gstin:
        header_data.append([
            Paragraph("GSTIN: " + business.gstin, normal_style),
            ""
        ])

    header_table = Table(
        header_data,
        colWidths=[260, 220]
    )

    header_table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("ALIGN", (1, 0), (1, -1), "RIGHT"),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))

    content.append(header_table)
    content.append(Spacer(1, 15))

    # Horizontal line
    line = Table([[""]], colWidths=[480], rowHeights=[1])
    line.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#cccccc"))
    ]))

    content.append(line)
    content.append(Spacer(1, 20))

    # Bill From and Bill To
    seller_details = [
        Paragraph("<b>Bill From</b>", normal_style),
        Paragraph(f"<b>{business.name}</b>", normal_style),
        Paragraph(business.address, normal_style),
        Paragraph("Phone: " + business.phone, normal_style)
    ]

    if business.gstin:
        seller_details.append(
            Paragraph("GSTIN: " + business.gstin, normal_style)
        )

    customer_details = [
        Paragraph("<b>Bill To</b>", normal_style),
        Paragraph(f"<b>{customer.name}</b>", normal_style),
        Paragraph(customer.address, normal_style),
        Paragraph("Phone: " + customer.phone, normal_style)
    ]

    if customer.gstin:
        customer_details.append(
            Paragraph("GSTIN: " + customer.gstin, normal_style)
        )

    party_table = Table(
        [[seller_details, customer_details]],
        colWidths=[240, 240]
    )

    party_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#f3f4f6")),
        ("BOX", (0, 0), (-1, -1), 0.5, colors.HexColor("#cccccc")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 12),
        ("RIGHTPADDING", (0, 0), (-1, -1), 12),
        ("TOPPADDING", (0, 0), (-1, -1), 12),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 12),
    ]))

    content.append(party_table)
    content.append(Spacer(1, 20))

    # Invoice items heading
    content.append(
        Paragraph("Invoice Items", styles["Heading2"])
    )

    content.append(Spacer(1, 10))

    # Product table
    table_data = [
        ["#", "Description", "Qty", "Price", "GST", "Amount"]
    ]

    subtotal = 0
    total_gst = 0

    for index, item in enumerate(invoice.items, start=1):

        amount = item.quantity * item.price
        gst_amount = amount * item.gst / 100

        subtotal += amount
        total_gst += gst_amount

        table_data.append([
            str(index),
            Paragraph(item.description, normal_style),
            str(item.quantity),
            f"Rs. {item.price:.2f}",
            f"{item.gst:g}%",
            f"Rs. {amount + gst_amount:.2f}"
        ])

    item_table = Table(
        table_data,
        colWidths=[25, 155, 45, 75, 55, 125]
    )

    item_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#dbeafe")),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.HexColor("#1e3a8a")),
        ("GRID", (0, 0), (-1, -1), 0.5, colors.HexColor("#cccccc")),
        ("ALIGN", (0, 0), (0, -1), "CENTER"),
        ("ALIGN", (2, 1), (-1, -1), "CENTER"),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("PADDING", (0, 0), (-1, -1), 8),
    ]))

    content.append(item_table)

    # Invoice totals
    grand_total = subtotal + total_gst

    content.append(Spacer(1, 20))

    totals_data = [
        ["Subtotal", f"Rs. {subtotal:.2f}"],
        ["Total GST", f"Rs. {total_gst:.2f}"],
        ["Grand Total", f"Rs. {grand_total:.2f}"]
    ]

    totals_table = Table(
        totals_data,
        colWidths=[110, 110],
        hAlign="RIGHT"
    )

    totals_table.setStyle(TableStyle([
        ("ALIGN", (0, 0), (-1, -1), "RIGHT"),
        ("FONTNAME", (0, 0), (-1, -1), "Helvetica"),
        ("FONTSIZE", (0, 0), (-1, -1), 10),
        ("PADDING", (0, 0), (-1, -1), 7),
        ("LINEABOVE", (0, 2), (-1, 2), 1, colors.black),
        ("BACKGROUND", (0, 2), (-1, 2), colors.HexColor("#dbeafe")),
        ("FONTNAME", (0, 2), (-1, 2), "Helvetica-Bold"),
        ("FONTSIZE", (0, 2), (-1, 2), 12),
    ]))

    content.append(totals_table)

    # Thank you message
    content.append(Spacer(1, 35))

    content.append(
        Paragraph(
            "<b>Thank You</b>",
            ParagraphStyle(
                "ThankYou",
                parent=styles["Heading2"],
                alignment=TA_LEFT
            )
        )
    )

    content.append(
        Paragraph("Please Visit Again.", normal_style)
    )

    # Generate PDF
    pdf.build(content)

    pdf_buffer.seek(0)

    return StreamingResponse(
        pdf_buffer,
        media_type="application/pdf",
        headers={
            "Content-Disposition": "attachment; filename=Invoice.pdf"
        }
    )
