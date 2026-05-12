"""Build script: inlines styles.css into each HTML file at the __STYLES__ marker."""
import os, glob

ROOT = os.path.dirname(os.path.abspath(__file__))
css_path = os.path.join(ROOT, 'styles.css')
js_path = os.path.join(ROOT, 'script.js')

with open(css_path, encoding='utf-8') as f:
    css = f.read()
with open(js_path, encoding='utf-8') as f:
    js = f.read()

cache_bust = '<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate">\n<meta http-equiv="Pragma" content="no-cache">\n<meta http-equiv="Expires" content="0">\n'
inline_css = cache_bust + '<style>\n' + css + '\n</style>'
inline_js = '<script>\n' + js + '\n</script>'

for tmpl in glob.glob(os.path.join(ROOT, 'templates', '*.html')):
    name = os.path.basename(tmpl)
    with open(tmpl, encoding='utf-8') as f:
        html = f.read()
    html = html.replace('__STYLES__', inline_css)
    html = html.replace('__SCRIPT__', inline_js)
    out = os.path.join(ROOT, name)
    with open(out, 'w', encoding='utf-8') as f:
        f.write(html)
    print(f'built {name} ({len(html)} bytes)')
