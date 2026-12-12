from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as a:
 b=a.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 p=b.new_page(viewport={'width':390,'height':844})
 p.set_content(Path('index.html').read_text())
 print(p.evaluate("""()=>{document.querySelectorAll('section').forEach(o=>o.hidden=false);return [document.querySelectorAll('section').length,[...document.links].filter(a=>!document.querySelector(a.hash)).length,[...document.querySelectorAll('section>div')].filter(o=>o.offsetLeft+o.offsetWidth>390||o.offsetTop===322&&o.offsetHeight>139).map(o=>o.innerText)]}"""))
 p.add_style_tag(content='@page{size:390px 844px;margin:0}section{break-after:page}')
 p.pdf(path='Atlas.pdf',print_background=True,prefer_css_page_size=True)
 p.evaluate('show()')
 p.screenshot(path='cover.png')
