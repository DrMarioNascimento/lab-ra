from pathlib import Path
p=Path(__file__).parent
s=(p/'index.template.html').read_text()
for tag,name in [('STYLE','style.css'),('ENGINE','engine.js'),('APP','app.js')]:s=s.replace(f'/* {tag} */',(p/name).read_text())
(p/'index.html').write_text(s)
