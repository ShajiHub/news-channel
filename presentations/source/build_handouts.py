# Turns presentations/handouts/*.md into branded PDFs with headless Chrome.
import base64, re, subprocess, sys, tempfile
from pathlib import Path
import markdown

REPO = Path(sys.argv[1])
ASSETS = Path(sys.argv[2])
SRC = REPO / "presentations" / "handouts"
GITHUB = "https://github.com/ShajiHub/news-channel/blob/main/"
wordmark = base64.b64encode((ASSETS / "wordmark-small.png").read_bytes()).decode()
logo = base64.b64encode((ASSETS / "logo-small.png").read_bytes()).decode()

CSS = """
@page { size: A4; margin: 18mm 16mm 18mm 16mm; }
body { font-family: Calibri, Carlito, Arial, sans-serif; font-size: 11pt; line-height: 1.45; color: #1C4528; }
header { display: flex; align-items: center; justify-content: space-between; border-bottom: 2px solid #B8CDB9; padding-bottom: 8px; margin-bottom: 14px; }
header img { height: 46px; }
h1 { color: #00452B; font-size: 24pt; margin: 4px 0 2px; }
h2 { color: #00452B; font-size: 15pt; margin: 18px 0 6px; break-after: avoid; }
h3 { color: #1C4528; }
p strong:first-child { color: #00452B; }
a { color: #00452B; }
code { font-family: "Courier New", monospace; background: #EDF2EC; padding: 0 3px; border-radius: 3px; font-size: 10pt; color: #00452B; }
pre { background: #063F2E; color: #F8F1E9; padding: 10px 12px; border-radius: 8px; font-size: 9.5pt; line-height: 1.35; overflow-wrap: anywhere; white-space: pre-wrap; break-inside: avoid; }
pre code { background: none; color: #F8F1E9; padding: 0; font-size: 9.5pt; }
table { border-collapse: collapse; margin: 8px 0; width: 100%; break-inside: avoid; }
th { background: #00452B; color: #F8F1E9; text-align: left; padding: 5px 8px; }
td { border: 1px solid #B8CDB9; padding: 5px 8px; vertical-align: top; }
tr:nth-child(even) td { background: #F4F7F3; }
hr { border: none; border-top: 1px solid #B8CDB9; margin: 16px 0; }
li { margin: 2px 0; }
.foot { margin-top: 24px; font-size: 9pt; color: #1C4528; border-top: 1px solid #B8CDB9; padding-top: 6px; display: flex; gap: 10px; align-items: center; }
.foot img { height: 34px; }
"""

for md_file in sorted(SRC.glob("module-*.md")):
    text = md_file.read_text(encoding="utf-8")
    # repo-relative links become GitHub links in the PDF
    text = re.sub(r"\]\((\.\./\.\./)([^)]+)\)", lambda m: f"]({GITHUB}{m.group(2)})", text)
    text = text.replace("- [ ]", "- ☐")
    body = markdown.markdown(text, extensions=["fenced_code", "tables", "sane_lists"])
    html = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>{md_file.stem}</title><style>{CSS}</style></head>
<body><header><img src="data:image/png;base64,{wordmark}" alt="Shaji Creative Labs"><span>NB News course · Learner handout</span></header>
{body}
<div class="foot"><img src="data:image/png;base64,{logo}" alt=""><span>Course and examples by Shaji Creative Labs for the Coding for Future program. Organised with help from Claude, an AI assistant. github.com/ShajiHub/news-channel</span></div>
</body></html>"""
    with tempfile.NamedTemporaryFile("w", suffix=".html", delete=False, encoding="utf-8") as f:
        f.write(html)
    pdf = md_file.with_suffix(".pdf")
    subprocess.run(["google-chrome", "--headless", "--no-sandbox", "--disable-gpu", "--no-pdf-header-footer",
                    f"--print-to-pdf={pdf}", f"file://{f.name}"], check=True, capture_output=True)
    print(pdf)
