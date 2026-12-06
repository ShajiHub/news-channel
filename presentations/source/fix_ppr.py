# pptxgenjs writes one <a:pPr> per run in a multi-run paragraph; PowerPoint uses the first,
# the schema allows only one. Keep the first pPr of every paragraph.
import re, sys, zipfile, shutil, os
PPR = re.compile(r'<a:pPr\b[^>]*/>|<a:pPr\b[^>]*>.*?</a:pPr>', re.S)
def fix_para(m):
    p = m.group(0); seen = [False]
    def keep(mm):
        if seen[0]: return ""
        seen[0] = True; return mm.group(0)
    return PPR.sub(keep, p)
for path in sys.argv[1:]:
    tmp = path + ".tmp"
    with zipfile.ZipFile(path) as zin, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
        for item in zin.infolist():
            data = zin.read(item.filename)
            if item.filename.startswith("ppt/slides/slide") and item.filename.endswith(".xml"):
                data = re.sub(r'<a:p>.*?</a:p>', fix_para, data.decode("utf-8"), flags=re.S).encode("utf-8")
            zout.writestr(item, data)
    os.replace(tmp, path)
