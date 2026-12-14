"""Check local Markdown document links and locally embedded theme SVG assets."""
import re,subprocess
from pathlib import Path
from urllib.parse import unquote,urlsplit
root=Path(__file__).resolve().parents[1]
files=subprocess.check_output(['git','ls-files','-z'],cwd=root).decode().split('\0')
errors=[]
for name in files:
    if not name.endswith('.md'): continue
    if not (name=='README.md' or name.startswith('docs/')): continue
    p=root/name
    s=p.read_text()
    s=re.sub(r'(?ms)^(?:```|~~~).*?^(?:```|~~~).*?$', '',s)
    links=re.findall(r'\]\(([^\s)]+)\)',s)+re.findall(r'(?:src|srcset)="([^"]+)"',s)
    for link in links:
        u=urlsplit(link)
        if u.scheme or u.netloc or not u.path: continue
        target=(p.parent/unquote(u.path)).resolve()
        if not target.is_relative_to(root) or not target.exists(): errors.append(f'{name}: {link}')
if errors: raise SystemExit('\n'.join(errors))
print('PASS local documentation and image links')
