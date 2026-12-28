# Membangun aplikasi dari tools/base.html (versi lama) + tools/nx.css + tools/nx.js
#   index.html       = desain baru (alamat utama)
#   baru/index.html  = desain baru (alamat uji, tetap ada)
#   lama/index.html  = versi lama sebagai cadangan
import os
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
base=open(os.path.join(R,'tools/base.html')).read()
css=open(os.path.join(R,'tools/nx.css')).read()
js=open(os.path.join(R,'tools/nx.js')).read()
def paths(s,P):
    def rep(a,b):
        assert s.count(a)==1,(a[:60],s.count(a));return s.replace(a,b)
    s=rep('<link rel="icon" href="icons/icon-192.png">',f'<link rel="icon" href="{P}icons/icon-192.png">')
    s=rep('<link rel="apple-touch-icon" href="icons/icon-180.png">',f'<link rel="apple-touch-icon" href="{P}icons/icon-180.png">')
    s=rep('<script src="config.js"></script>',f'<script src="{P}config.js"></script>')
    s=rep("e.src='lib/xlsx.full.min.js'",f"e.src='{P}lib/xlsx.full.min.js'")
    if P: s=rep("navigator.serviceWorker.register('sw.js')",f"navigator.serviceWorker.register('{P}sw.js',{{scope:'{P}'}})")
    return s
def nx(s,title):
    def rep(a,b):
        assert s.count(a)==1,(a[:60],s.count(a));return s.replace(a,b)
    s=rep('<title>Kasir Faozansport</title>',f'<title>{title}</title>')
    s=rep('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=DM+Sans:wght@400;500;700&display=swap','https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap')
    L=s.split('\n');idx=[i for i,l in enumerate(L) if l.strip()=='</style>'];L.insert(idx[-1]+1,'<style>\n'+css+'\n</style>');s='\n'.join(L)
    s=rep('function render(){_stk=null;','function render0(){_stk=null;')
    s=rep('\nconst start=async d=>{','\n'+js+'\nconst start=async d=>{')
    return s
out={'index.html':paths(nx(base,'Kasir Faozansport'),''),'baru/index.html':paths(nx(base,'Kasir Faozansport · versi baru'),'../'),'lama/index.html':paths(base.replace('<title>Kasir Faozansport</title>','<title>Kasir Faozansport · versi lama</title>'),'../')}
for k,v in out.items():
    os.makedirs(os.path.dirname(os.path.join(R,k)) or R,exist_ok=True);open(os.path.join(R,k),'w').write(v);print(k,len(v))
