from pathlib import Path
read=lambda f:Path(f).read_text()
js='const D='+read('cities.json')+';\n'+read('design.js')
Path('plugin.txt').write_text(js+read('figma.js'))
Path('index.html').write_text('<!doctype html><meta charset=utf-8><meta name=viewport content="width=390"><title>Elsewhere • Pocket Atlas</title><style>body{margin:0;background:#253d38}section{position:relative;width:390px;height:844px;background:#faf7ef;margin:auto}svg{width:100%;height:auto}a:hover{background:#143e390a;border-radius:16px}</style><body><script>'+js+read('web.js')+'</script>')
Path('public').mkdir(exist_ok=True)
Path('public/index.html').write_bytes(Path('index.html').read_bytes())
