"""Build the single-file site: python3 build.py  ->  dist/index.html"""
import base64, json, os, shutil
R = os.path.dirname(os.path.abspath(__file__))
rd = lambda *p: open(os.path.join(R, *p), encoding='utf-8').read()
CODES = 'eg tn ma dz ly sd mr so dj km sa ae qa bh kw om ye iq sy lb jo ps'.split()
fl = {c: 'data:image/svg+xml;base64,' + base64.b64encode(open(os.path.join(R, 'assets', 'flags', c + '.svg'), 'rb').read()).decode() for c in CODES}
DATA = ''.join(rd('src', f) + '\n' for f in ['data_heroes.js', 'data0.js', 'data1.js', 'data2.js', 'data3.js', 'data4.js', 'data5.js', 'data_types.js', 'data_tourism.js'])
t = rd('src', 'template.html')
t = (t.replace('/*DATA*/', DATA)
      .replace('/*FLAGS*/', 'const FLAGS=' + json.dumps(fl) + ';')
      .replace('/*D3G*/', rd('assets', 'd3geo.min.js'))
      .replace('/*WORLD*/', 'const WORLD=' + rd('assets', 'world.json') + ';')
      .replace('/*APP*/', rd('src', 'app.js')))
os.makedirs(os.path.join(R, 'dist'), exist_ok=True)
open(os.path.join(R, 'dist', 'index.html'), 'w', encoding='utf-8').write(t)
# videos and posters stay separate files (they cannot be inlined): dist/media/ next to index.html
src_media = os.path.join(R, 'assets', 'media')
dst_media = os.path.join(R, 'dist', 'media')
if os.path.isdir(src_media):
    if os.path.isdir(dst_media):
        shutil.rmtree(dst_media)
    shutil.copytree(src_media, dst_media)
print('built', len(t), 'chars')
