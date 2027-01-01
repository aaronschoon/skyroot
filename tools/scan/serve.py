"""Bake server: shows the downloaded scans to tools/scan/bake.html and saves what it makes into climb/scan/ . Usage: serve.py <folder with ph/>"""
import http.server,os,re,sys
SRC=os.path.abspath(sys.argv[1]);HERE=os.path.dirname(os.path.abspath(__file__));OUT=os.path.abspath(os.path.join(HERE,'..','..','climb','scan'))
class H(http.server.SimpleHTTPRequestHandler):
    def translate_path(s,p):
        q=p.split('?')[0]
        if re.fullmatch(r'/bake\.(html|js)',q):return os.path.join(HERE,q[1:])
        if q.startswith('/scan/') and re.fullmatch(r'/scan/[\w.-]+',q):return os.path.join(OUT,q[6:])
        return super().translate_path(p)
    def do_PUT(s):
        m=re.fullmatch(r'/scan/([\w-]+\.(png|jpg|webp|bin|json))',s.path);n=int(s.headers.get('Content-Length',0))
        if not m or n>4e7:return s.send_error(403)
        open(os.path.join(OUT,m[1]),'wb').write(s.rfile.read(n));s.send_response(200);s.end_headers()
    def end_headers(s):s.send_header('Cache-Control','no-store');super().end_headers()
    def log_message(s,*a):pass
os.chdir(SRC);http.server.ThreadingHTTPServer(('127.0.0.1',8131),H).serve_forever()
