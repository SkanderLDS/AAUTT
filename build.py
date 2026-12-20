"""Build the single-file site: python3 build.py  ->  dist/index.html"""
import base64, json, os
R = os.path.dirname(os.path.abspath(__file__))
rd = lambda *p: open(os.path.join(R, *p), encoding='utf-8').read()
CODES = 'eg tn ma dz ly sd mr so dj km sa ae qa bh kw om ye iq sy lb jo ps'.split()
fl = {c: 'data:image/svg+xml;base64,' + base64.b64encode(open(os.path.join(R, 'assets', 'flags', c + '.svg'), 'rb').read()).decode() for c in CODES}
DATA = ''.join(rd('src', f) + '\n' for f in ['data_heroes.js', 'data0.js', 'data1.js', 'data2.js', 'data3.js', 'data4.js', 'data5.js'])
t = rd('src', 'template.html')
t = (t.replace('/*DATA*/', DATA)
      .replace('/*FLAGS*/', 'const FLAGS=' + json.dumps(fl) + ';')
      .replace('/*D3G*/', rd('assets', 'd3geo.min.js'))
      .replace('/*WORLD*/', 'const WORLD=' + rd('assets', 'world.json') + ';')
      .replace('/*APP*/', rd('src', 'app.js')))
os.makedirs(os.path.join(R, 'dist'), exist_ok=True)
open(os.path.join(R, 'dist', 'index.html'), 'w', encoding='utf-8').write(t)
print('built', len(t), 'chars')
