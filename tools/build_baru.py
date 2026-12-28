import re
src=open('./index.html').read()
css=open('tools/nx.css').read()
js=open('tools/nx.js').read()
s=src
def rep(a,b,n=1):
    global s
    c=s.count(a)
    assert c==n,(a[:70],c);s=s.replace(a,b)
rep('<title>Kasir Faozansport</title>','<title>Kasir Faozansport · versi baru</title>')
rep('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=DM+Sans:wght@400;500;700&display=swap','https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap')
rep('<link rel="icon" href="icons/icon-192.png">','<link rel="icon" href="../icons/icon-192.png">')
rep('<link rel="apple-touch-icon" href="icons/icon-180.png">','<link rel="apple-touch-icon" href="../icons/icon-180.png">')
rep('<script src="config.js"></script>','<script src="../config.js"></script>')
rep("e.src='lib/xlsx.full.min.js'","e.src='../lib/xlsx.full.min.js'")
rep("navigator.serviceWorker.register('sw.js')","navigator.serviceWorker.register('../sw.js',{scope:'../'})")
lines=s.split('\n')
# CSS after the 2nd and 3rd style blocks (body styles); put ours after the last </style> before script
idx=[i for i,l in enumerate(lines) if l.strip()=='</style>']
last=idx[-1]
lines.insert(last+1,'<style>\n'+css+'\n</style>')
s='\n'.join(lines)
rep('function render(){_stk=null;','function render0(){_stk=null;')
rep('\nconst start=async d=>{','\n'+js+'\nconst start=async d=>{')
open('./baru/index.html','w').write(s)
print(len(s))
