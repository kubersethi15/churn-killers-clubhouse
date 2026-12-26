from pathlib import Path
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.pdfbase.pdfmetrics import stringWidth

ROOT = Path(__file__).resolve().parent
W, H = 360, 450
INK = HexColor("#132925")
SOFT = HexColor("#46605A")
PAPER = HexColor("#F5F3EA")
GREEN = HexColor("#1D594D")
MINT = HexColor("#DFEBE2")
AMBER = HexColor("#A34520")
WHITE = HexColor("#FFFFFF")

pdf = canvas.Canvas(str(ROOT / "Can_the_Customer_Run_the_Close.pdf"), pagesize=(W, H), pageCompression=1)
pdf.setTitle("Can the Customer Run the Close? | CS calls I would defend")
pdf.setAuthor("Churn Is Dead")

def label(value, x, y, size, color=INK, face="Helvetica"):
    pdf.setFillColor(color)
    pdf.setFont(face, size)
    if x + stringWidth(value, face, size) > W - 18:
        raise ValueError(f"Line overflows: {value}")
    pdf.drawString(x, y, value)

def lines(items, x, y, size, leading, color=INK, face="Helvetica"):
    for i, value in enumerate(items):
        label(value, x, y - i * leading, size, color, face)

def card(x, y, width, height, color):
    pdf.setFillColor(color)
    pdf.roundRect(x, y, width, height, 9, fill=1, stroke=0)

def frame(page):
    pdf.setFillColor(PAPER)
    pdf.rect(0, 0, W, H, fill=1, stroke=0)
    label("CS CALLS I WOULD DEFEND   /   CASE 03", 25, 415, 10, GREEN, "Helvetica-Bold")
    label("HYPOTHETICAL CASE", 25, 394, 10, AMBER, "Helvetica-Bold")
    pdf.setStrokeColor(MINT)
    pdf.line(25, 377, 335, 377)
    pdf.line(25, 47, 335, 47)
    label("CHURN IS DEAD", 25, 27, 9, GREEN, "Helvetica-Bold")
    label(f"{page} / 3", 311, 27, 9, GREEN, "Helvetica-Bold")

frame(1)
lines(["We trained", "70 users."], 25, 330, 40, 45, INK, "Helvetica-Bold")
lines(["The team still", "couldn’t close", "the month."], 25, 225, 36, 41, GREEN, "Helvetica-Bold")
label("Would you mark onboarding complete?", 25, 78, 16, INK, "Helvetica-Bold")
pdf.showPage()

frame(2)
lines(["What the checklist", "can’t tell you"], 25, 338, 29, 34, INK, "Helvetica-Bold")
card(25, 195, 310, 77, WHITE)
label("THE CHECKLIST", 39, 247, 10, SOFT, "Helvetica-Bold")
label("Training and setup are complete.", 39, 219, 15, INK, "Helvetica-Bold")
card(25, 105, 310, 77, MINT)
label("THE CUSTOMER’S WORK", 39, 157, 10, GREEN, "Helvetica-Bold")
lines(["Their finance lead still needs", "help to run the close."], 39, 136, 15, 19, INK, "Helvetica-Bold")
label("The handoff is still open.", 25, 72, 16, GREEN, "Helvetica-Bold")
pdf.showPage()

frame(3)
lines(["Keep one", "item open."], 25, 340, 37, 43, INK, "Helvetica-Bold")
for y, num, text in [(246, "01", "The finance lead runs one real close."), (192, "02", "They name a backup."), (138, "03", "Agree who handles the first exception.")]:
    card(25, y - 17, 310, 44, MINT)
    label(num, 39, y, 11, GREEN, "Helvetica-Bold")
    label(text, 67, y, 13, INK, "Helvetica-Bold")
label("Save for your next onboarding review.", 25, 74, 14, GREEN, "Helvetica-Bold")
pdf.showPage()
pdf.save()
