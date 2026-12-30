"""Run locally with selected project directories. No uploads or source changes."""
import sys, os, hashlib, json, subprocess, csv
from pathlib import Path
from datetime import datetime, timezone
if len(sys.argv)<2: raise SystemExit("Usage: python3 scripts/index-evidence.py PROJECT_DIR [PROJECT_DIR ...]")
roots=[Path(x).expanduser().resolve(strict=True) for x in sys.argv[1:]]
if any(not x.is_dir() or x in (Path.home(),Path('/')) for x in roots): raise SystemExit("Select specific project directories.")
out=Path.home()/("Private-showcase-evidence-"+datetime.now().strftime("%Y%m%d-%H%M%S"))
if any(out.is_relative_to(x) for x in roots): raise SystemExit("Select narrower project folders.")
out.mkdir(mode=0o700)
skip={'node_modules','dist','build','vendor','coverage','cache','caches','__pycache__','venv','target'}
records=[];seen={};history=[];errors=[]
def error(e): errors.append(str(e))
for root in roots:
 for folder,dirs,files in os.walk(root,onerror=error):
  d=Path(folder)
  if '.git' in dirs or '.git' in files:
   try:
    log=subprocess.run(['git','--no-pager','-C',folder,'log','--all','--reverse','--format=%aI%x09%H%x09%an','--name-only','--','*.html','*.css','*.js','*.tsx','*.svg','*.png','*.jpg','*.webp'],capture_output=True,text=True,timeout=90,check=True)
    history.append(folder+'\n'+log.stdout)
   except (OSError,subprocess.SubprocessError,UnicodeError) as e:error(e)
  dirs[:]=[x for x in dirs if not x.startswith('.') and x.lower() not in skip and not (d/x).is_symlink()]
  for name in files:
   p=d/name
   if name.startswith('.') or p.is_symlink() or p.suffix.lower() not in '.html .css .js .ts .jsx .tsx .astro .svg .png .jpeg .jpg .webp .gif .fig .psd .ai .pdf .md'.split(): continue
   try:
    if not p.is_file():continue
    stat=p.stat();h=hashlib.sha256()
    with p.open('rb') as f:
     for block in iter(lambda:f.read(1048576),b''):h.update(block)
    key=h.hexdigest()
    records.append(dict(project=root.name,path=str(p),modified_utc=datetime.fromtimestamp(stat.st_mtime,timezone.utc).isoformat(),bytes=stat.st_size,sha256=key,duplicate_of=seen.get(key)))
    seen.setdefault(key,str(p))
   except OSError as e:error(e)
records.sort(key=lambda x:x['modified_utc'])
(out/'EVIDENCE-INDEX.json').write_text(json.dumps(records,indent=2))
(out/'GIT-HISTORY.txt').write_text('\n'.join(history))
(out/'ERRORS.txt').write_text('\n'.join(errors))
(out/'CONTRIBUTION-MATRIX.md').write_text('# Review locally before sharing\n\nModification times and Git authors alone cannot establish ownership. Match each first version with a dated commit, original brief or collaborator confirmation.\n\n| Project | Ahmed’s initial work | Hamza’s production work | Evidence | Permission |\n|---|---|---|---|---|\n'+''.join('| '+r.name+' | Review | Review | Pending | Pending |\n' for r in roots))
print(out,len(records),'files,',len(seen),'unique,',len(errors),'errors')
