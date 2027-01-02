// ================= DESAIN BARU (versi /baru/) =================
const NXV='v2.0';
const ADMINS=()=>['Admin'];
const ADM=()=>'Admin';
const MCOL={widget:['#B53F48','#F8E9EA'],kasir:['#A6501E','#F8ECE3'],penjualan:['#3D63B0','#E8EEF8'],loss:['#7253B5','#EFEAF7'],stock:['#2B6F72','#E2F1F0'],laporan:['#326E4C','#E5F1E9'],approval:['#8A5300','#FFF1D6'],home:['#0F172A','#EEF1F6']};
const ICO={search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  widget:'<path d="M4 13h6V4H4zM14 20h6v-9h-6zM4 20h6v-3H4zM14 7h6V4h-6z"/>',
  kasir:'<path d="M4 7h16l-1.5 9h-13z"/><circle cx="9" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/><path d="M8 7l1-3h6l1 3"/>',
  penjualan:'<path d="M4 19V5M4 19h16"/><path d="M8 15l3-4 3 2 5-6"/>',
  loss:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M8 11h6"/>',
  stock:'<path d="M3 8l9-5 9 5-9 5z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>',
  laporan:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  approval:'<path d="M5 12l4 4 10-10"/><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9"/>',
  back:'<path d="M15 18l-6-6 6-6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  upd:'<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 4v5h-5"/>',db:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v6c0 1.7 3.6 3 8 3s8-1.3 8-3V5"/><path d="M4 11v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
  so:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3h6v3H9z"/><path d="M8.5 13l2.5 2.5 4.5-5"/>'};
const ic=(k,s)=>`<svg width="${s||18}" height="${s||18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;
SH_ARR.acc=r=>r.id;
// ---- tanggal ----
const dkey=t=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const mkey=t=>dkey(t).slice(0,7);
const sod=(t)=>{const d=new Date(t);d.setHours(0,0,0,0);return +d};
const BULAN=['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const fdate=t=>new Date(t).toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
function period(){const p=S.per||(S.per={k:'hari'});const n=new Date(now());let a,b;
  if(p.k==='hari'){a=sod(n);b=a+864e5}else if(p.k==='minggu'){a=sod(n)-((n.getDay()+6)%7)*864e5;b=a+7*864e5}
  else if(p.k==='bulan'){a=+new Date(n.getFullYear(),n.getMonth(),1);b=+new Date(n.getFullYear(),n.getMonth()+1,1)}
  else if(p.k==='lalu'){a=+new Date(n.getFullYear(),n.getMonth()-1,1);b=+new Date(n.getFullYear(),n.getMonth(),1)}
  else{a=p.a?sod(new Date(p.a)):sod(n);b=(p.b?sod(new Date(p.b)):sod(n))+864e5}
  return {a,b,label:p.k==='hari'?'Hari ini':p.k==='minggu'?'Minggu ini':p.k==='bulan'?'Bulan ini':p.k==='lalu'?'Bulan lalu':fdate(a)+' – '+fdate(b-1)}}
const inP=(x,P)=>x.t>=P.a&&x.t<P.b;
const perBar=()=>{const p=S.per||{k:'hari'};const o=[['hari','Hari ini'],['minggu','Minggu ini'],['bulan','Bulan ini'],['lalu','Bulan lalu'],['custom','Pilih tanggal']];
  return `<div class="nx-seg" role="group" aria-label="Periode">${o.map(([k,l])=>`<button data-a="per" data-v="${k}" class="${p.k===k?'on':''}">${l}</button>`).join('')}</div>${p.k==='custom'?`<label class="nx-date">Dari<input type="date" id="perA" value="${esc(p.a||dkey(now()))}"></label><label class="nx-date">Sampai<input type="date" id="perB" value="${esc(p.b||dkey(now()))}"></label><button class="btn s" data-a="perset">Terapkan</button>`:''}`};
const tokoBar=()=>{const v=S.ftk||'all';return `<div class="nx-seg" role="group" aria-label="Toko">${[['all','Kedua toko'],['Sportsmart','Sportsmart'],['Toko Atas','Toko Atas']].map(([k,l])=>`<button data-a="ftk" data-v="${k}" class="${v===k?'on':''}">${l}</button>`).join('')}</div>`};
const TKS=()=>{const v=S.ftk||'all';return v==='all'?TOKO_LIST.slice():[v]};
const TXT=(tk)=>S.tx.filter(x=>x.toko===tk);
const pic=x=>x.kasir||'—';
function stats(list){const r={laba:0,n:0,omzet:0,pcs:0,m:{'Tunai':0,'QRIS':0,'TF grosir':0,'TF reguler':0},mn:{'Tunai':0,'QRIS':0,'TF grosir':0,'TF reguler':0},pic:{},picN:{},items:{},hpp:0,hppMiss:0,ong:0,ongN:0};
  for(const x of list){if(x.status!=='PEMBALIK')r.n++;r.omzet+=x.total;if(x.ongkir){r.ong+=x.ongkir;if(x.ongkir>0)r.ongN++}const seen={};for(const p of x.pays){r.m[p.m]=(r.m[p.m]||0)+p.amt;if(!seen[p.m]&&x.status!=='PEMBALIK'){r.mn[p.m]=(r.mn[p.m]||0)+1;seen[p.m]=1}}
    const k=pic(x);r.pic[k]=(r.pic[k]||0)+x.total;if(x.status!=='PEMBALIK')r.picN[k]=(r.picN[k]||0)+1;
    for(const i of x.items){r.pcs+=i.q;const key=i.sku||('?'+(i.n||''));r.items[key]=(r.items[key]||0)+i.q;if(i.hpp!=null){r.hpp+=i.q*i.hpp;r.laba=(r.laba||0)+lt(i)-i.q*i.hpp}else if(i.sku)r.hppMiss++}r.laba=(r.laba||0)-(x.disc||0)}
  return r}
const tgt=tk=>{const t=S.cfg&&S.cfg.target?Number(S.cfg.target[tk])||0:0;return t};
const dim=()=>{const n=new Date(now());return new Date(n.getFullYear(),n.getMonth()+1,0).getDate()};
const lossOf=(tk,P)=>S.loss.filter(l=>l.toko===tk&&(!P||inP(l,P)));
const nmOf=k=>k.startsWith('?')?k.slice(1)||'Barang belum terdaftar':(byS[k]?byS[k].n:k);
const pct=(a,b)=>b?Math.min(100,Math.round(a/b*100)):0;
const rpFull=v=>(v<0?'-':'')+Math.round(Math.abs(v)).toLocaleString('id-ID');
const rpK=v=>{const a=Math.abs(v),s=v<0?'-':'';if(a>=1e9)return s+(a/1e9).toFixed(a>=1e10?0:1).replace('.',',')+'M';if(a>=1e6)return s+(a/1e6).toFixed(a>=1e7?0:1).replace('.',',').replace(',0','')+'jt';if(a>=1e3)return s+Math.round(a/1e3)+'rb';return s+a};
const bars=(vals,opt)=>{const T=vals.map(v=>Array.isArray(v.v)?v.v.reduce((a,b)=>a+b,0):v.v);const mx=Math.max(1,...T);const n=vals.length;const fmt=opt.fmt||rpFull;const dense=n>16||(n>7&&!opt.fmt);
  const pts=T.map((t,i)=>vals[i].fut?null:`${((i+.5)/n*100).toFixed(2)},${(100-t/mx*100).toFixed(2)}`).filter(Boolean).join(' ');
  return `<div class="nx-chartw${dense?' dense':''}"><div class="nx-bars" role="img" aria-label="${esc(opt.label)}" style="height:${opt.h||180}px">${vals.map((v,i)=>{const parts=Array.isArray(v.v)?v.v:[v.v];const tot=T[i];return `<div class="nx-b" title="${esc(v.tip)}" style="height:${Math.max(tot?3:0,tot/mx*100)}%">${tot?`<span class="nx-bv">${esc(fmt(tot))}</span>`:''}${parts.map((p,j)=>`<i style="flex:${p||0} 0 0;background:${(opt.col||[])[j]||'var(--acc)'}${v.hi?';opacity:1':''}"></i>`).reverse().join('')}</div>`}).join('')}
  ${opt.line===false?'':`<svg class="nx-line" style="height:${opt.h||180}px" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="#F0A202" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg><div class="nx-dots" style="height:${opt.h||180}px" aria-hidden="true">${T.map((t,i)=>vals[i].fut?'':`<i style="left:${(i+.5)/n*100}%;bottom:${t/mx*100}%"></i>`).join('')}</div>`}</div></div>`};
const legend=()=>`<div class="nx-leg"><span><i style="background:#0F172A"></i>Sportsmart</span><span><i style="background:#B53F48"></i>Toko Atas</span></div>`;
// ---- kartu ----
const kpi=(l,v,s,dark,prog)=>`<div class="nx-kpi${dark?' dk':''}"><span>${l}</span><b>${v}</b>${s?`<small>${s}</small>`:''}${prog!=null?`<div class="nx-prog"><i style="width:${prog}%"></i></div>`:''}</div>`;
const noTiles=h=>{const i=h.indexOf('<div class="tiles"');if(i<0)return h;let d=0,k=i;const re=/<div\b|<\/div>/g;re.lastIndex=i;let m;while((m=re.exec(h))){d+=m[0]==='</div>'?-1:1;if(d===0){k=m.index+6;break}}return h.slice(0,i)+h.slice(k)};
const card=(title,sub,body,extra)=>`<section class="nx-card"${extra||''}><div class="nx-ch"><h2>${title}</h2>${sub?`<span class="mut">${sub}</span>`:''}</div>${body}</section>`;

// ================= WIDGET =================
function widgetData(tks){const n=new Date(now());const P0={a:sod(n),b:sod(n)+864e5};const PM={a:+new Date(n.getFullYear(),n.getMonth(),1),b:+new Date(n.getFullYear(),n.getMonth()+1,1)};
  const per=tks.map(tk=>{const L=TXT(tk);const d=stats(L.filter(x=>inP(x,P0)));const m=stats(L.filter(x=>inP(x,PM)));return {tk,d,m,loss:lossOf(tk,P0).length,L}});
  return {n,P0,PM,per}}
V.widget=()=>{const tks=S.adminOn?TKS():[S.toko];const W=widgetData(tks);const two=tks.length>1;const sum=f=>W.per.reduce((a,p)=>a+f(p),0);
  const td=sum(p=>p.d.omzet),tm=sum(p=>p.m.omzet),tn=sum(p=>p.d.n),tl=sum(p=>p.loss);const T=sum(p=>tgt(p.tk));const Td=T?Math.round(T/dim()):0;
  const split=f=>two?W.per.map(p=>p.tk+' '+f(p)).join(' · '):'';
  const day=new Date(now()).getDate();const daily=[];for(let i=1;i<=dim();i++){const a=+new Date(W.n.getFullYear(),W.n.getMonth(),i),b=a+864e5;daily.push({v:W.per.map(p=>p.L.filter(x=>x.t>=a&&x.t<b).reduce((s,x)=>s+x.total,0)),tip:i+' '+BULAN[W.n.getMonth()],hi:i===day,fut:a>now()})}
  const monthly=BULAN.map((m,i)=>{const a=+new Date(W.n.getFullYear(),i,1),b=+new Date(W.n.getFullYear(),i+1,1);return {v:W.per.map(p=>p.L.filter(x=>x.t>=a&&x.t<b).reduce((s,x)=>s+x.total,0)),tip:m+' '+W.n.getFullYear(),fut:a>now()}});
  const top={};for(const p of W.per)for(const [k,q] of Object.entries(p.m.items)){top[k]=top[k]||{q:0,by:{}};top[k].q+=q;top[k].by[p.tk]=(top[k].by[p.tk]||0)+q}
  const tl5=Object.entries(top).sort((a,b)=>b[1].q-a[1].q).slice(0,20);const tmx=tl5[0]?tl5[0][1].q:1;
  const hours=[];for(let h=8;h<=21;h++){const a=W.P0.a+h*36e5,b=a+36e5;hours.push({v:W.per.map(p=>p.L.filter(x=>x.t>=a&&x.t<b&&x.status!=='PEMBALIK').length+lossOf(p.tk).filter(l=>l.t>=a&&l.t<b).length),tip:String(h).padStart(2,'0')+'.00'})}
  const col=two?['#0F172A','#B53F48']:['var(--acc)'];
  const head=`<div class="nx-head"><div><span class="mut">${new Date(now()).toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}${S.adminOn?' · Admin':''}</span><h1>Widget${two?' kedua toko':' · '+esc(tks[0])}</h1></div><span class="sp"></span>${S.adminOn?tokoBar():''}</div>`;
  return head+`<div class="nx-kpis">${kpi('Omzet hari ini'+(two?' · kedua toko':''),rp(td),Td?'Target harian '+rp(Td)+' · '+pct(td,Td)+'%':'Target belum diisi (PENGATURAN)',1,Td?pct(td,Td):null)}${kpi('Akumulasi bulan ini',rp(tm),T?'Target '+BULAN[W.n.getMonth()]+' '+rp(T)+' · '+pct(tm,T)+'%':split(p=>rp(p.m.omzet)),0,T?pct(tm,T):null)}${kpi('Transaksi hari ini',tn,tn?'Rata-rata '+rp(td/Math.max(1,tn))+' per struk':split(p=>p.d.n))}${kpi('Pengunjung hari ini',tn+tl,tn+' beli + '+tl+' loss sale'+(tn+tl?' · konversi '+pct(tn,tn+tl)+'%':''))}</div>
  ${two?`<div class="nx-split">${W.per.map(p=>`<span><b>${esc(p.tk)}</b> hari ini ${rp(p.d.omzet)} · ${p.d.n} transaksi · bulan ini ${rp(p.m.omzet)}</span>`).join('')}</div>`:''}
  <div class="nx-g2">${card('Penjualan harian',BULAN[W.n.getMonth()]+' '+W.n.getFullYear()+(two?' · ditumpuk per toko':''),bars(daily,{label:'Grafik omzet harian bulan ini',col})+`<div class="nx-ax"><span>1</span><span>${Math.round(dim()/2)}</span><span>${dim()}</span></div>`+(two?legend():''))}
  ${card('Penjualan bulanan',String(W.n.getFullYear()),bars(monthly,{label:'Grafik omzet bulanan tahun ini',col})+`<div class="nx-ax nx-ax12">${BULAN.map(m=>`<span>${m}</span>`).join('')}</div>`+(two?legend():''))}</div>
  <div class="nx-g3">${card('Barang terlaris bulan ini','20 teratas · pcs',!tl5.length?'<p class="mut">Belum ada penjualan bulan ini.</p>':'<div class="nx-top20">'+tl5.map(([k,o],i)=>`<div class="nx-top"><div><b>${i+1}</b><span>${esc(nmOf(k))}</span><b>${o.q}</b></div><div class="nx-prog"><i style="width:${Math.max(4,o.q/tmx*100)}%"></i></div>${two?`<small class="mut">${tks.map(t=>t+' '+(o.by[t]||0)).join(' · ')}</small>`:''}</div>`).join('')+'</div>')}
  ${card('Trafik pengunjung','per jam hari ini · transaksi + loss sale',bars(hours,{label:'Grafik pengunjung per jam',h:140,col,fmt:v=>String(v)})+`<div class="nx-ax"><span>08</span><span>12</span><span>16</span><span>21</span></div>`+(two?legend():''))}
  ${card('Target · '+BULAN[W.n.getMonth()],'',W.per.map(p=>{const t=tgt(p.tk);return `<div class="nx-tg"><div><b>${esc(p.tk)}</b><span>${rp(p.m.omzet)}${t?' / '+rp(t)+' · '+pct(p.m.omzet,t)+'%':''}</span></div><div class="nx-prog"><i style="width:${t?pct(p.m.omzet,t):0}%"></i></div><small class="mut">${t?(p.m.omzet>=t?'Target tercapai':'Kurang '+rp(t-p.m.omzet)+' · perlu '+rp((t-p.m.omzet)/Math.max(1,dim()-day+1))+'/hari'):'Isi TARGET_'+(p.tk==='Toko Atas'?'TOKO_ATAS':'SPORTSMART')+' di tab PENGATURAN'}</small></div>`}).join(''))}</div>`};

// ================= PENJUALAN (kasir) =================
V.penjualan=()=>{const P=period();const L=TX().filter(x=>inP(x,P));const st=stats(L);
  const pays=[['Tunai','Tunai (cash)','masuk kas laci'],['QRIS','QRIS',''],['TF grosir','Transfer grosir',REK.grosir],['TF reguler','Transfer reguler',REK.reguler]];
  const pk=Object.entries(st.pic).sort((a,b)=>b[1]-a[1]);const pmx=pk[0]?Math.max(1,pk[0][1]):1;
  const items=Object.entries(st.items).sort((a,b)=>b[1]-a[1]);
  return `<div class="nx-head"><div><span class="mut">${esc(S.toko)} · ${esc(P.label)}</span><h1>Penjualan</h1></div><span class="sp"></span>${perBar()}</div>
  <div class="nx-kpis">${kpi('Omzet · '+esc(P.label),rp(st.omzet),st.n+' transaksi · '+st.pcs+' pcs',1)}${pays.map(([k,l,d])=>kpi(l,rp(st.m[k]||0),(st.mn[k]||0)+' transaksi'+(d?' · '+esc(d):''))).join('')}${st.ong?kpi('Ongkir diterima',rp(st.ong),st.ongN+' transaksi · tidak masuk omzet, sudah termasuk di cara bayar')+kpi('Ongkir dibayar tunai',rp(L.reduce((a,x)=>a+ongCash(x),0)),'bagian dari Tunai')+kpi('Ongkir dibayar ke kurir',rp(S.out.filter(o=>o.ongkir&&o.toko===S.toko&&inP(o,P)).reduce((a,o)=>a+o.amt,0)),'dari uang laci · tercatat di pengeluaran'):''}${(()=>{const K0=S.kas&&S.kas[S.toko];const lc=(S.closes||[]).filter(c=>c.toko===S.toko).sort((a,b)=>b.t-a.t)[0];const now0=K0?kasSys(K0):(lc?lc.fis:null);const R=cashRekap(S.toko,P);
  const cashNow=now0==null?'':kpi('Sisa cash belum disetor',rp(now0),K0?'= kas sistem sekarang (uang yang harus ada di laci), sudah dikurangi setoran & pengeluaran':'kas sedang tutup · uang fisik saat tutup kas terakhir '+fdate(lc.t)+' '+hm(lc.t),1);
  const rek=R?kpi('Rekap cash · '+esc(P.label),rp(R.end),'Kas awal '+rp(R.awal)+' ('+fdate(R.t0)+' '+hm(R.t0)+') + tunai '+rp(R.tun)+' − pengeluaran '+rp(R.out)+' − setoran '+rp(R.set)+(R.sel?' '+(R.sel>0?'+':'−')+' selisih tutup kas '+rp(Math.abs(R.sel)):'')+(R.adj?' '+(R.adj>0?'+':'−')+' penyesuaian antar shift '+rp(Math.abs(R.adj)):'')+(R.open?' = kas sistem sekarang':' = uang fisik tutup kas terakhir')):'';
  return cashNow+rek})()}</div>
  <div class="nx-g2">${card('Pendapatan per PIC',esc(P.label)+' · total '+rp(st.omzet),pk.map(([k,v])=>{const pm={};let og=0;for(const x of L)if(pic(x)===k){og+=x.ongkir||0;for(const p of x.pays)pm[p.m]=(pm[p.m]||0)+p.amt}const tf=(pm['TF grosir']||0)+(pm['TF reguler']||0);
    return `<div class="nx-picrow"><div class="h"><span>${esc(k)}</span><b>${rp(v)}</b></div><div class="nx-prog"><i style="width:${Math.max(4,v/pmx*100)}%"></i></div><div class="m"><span>Tunai <b>${rp(pm['Tunai']||0)}</b></span><span>QRIS <b>${rp(pm['QRIS']||0)}</b></span><span>Transfer <b>${rp(tf)}</b></span>${pm['Kredit retur']?`<span>Kredit retur <b>${rp(pm['Kredit retur'])}</b></span>`:''}${og?`<span>termasuk ongkir <b>${rp(og)}</b></span>`:''}</div><small class="mut">${st.picN[k]||0} transaksi · ${pct(v,st.omzet)}% omzet · rata-rata ${rp(st.picN[k]?Math.round(v/st.picN[k]):0)}/transaksi</small></div>`}).join('')||'<p class="mut">Belum ada transaksi.</p>')+V.picHari(L,pk.map(([k])=>k))}
  ${card('Barang terjual',esc(P.label)+' · '+items.length+' jenis',`<div class="scroll" style="max-height:360px"><table class="t"><thead><tr><th>Barang</th><th class="r">Pcs</th></tr></thead><tbody>${items.map(([k,q])=>`<tr><td>${esc(nmOf(k))}</td><td class="r"><b>${q}</b></td></tr>`).join('')||'<tr><td colspan="2" class="mut">Belum ada.</td></tr>'}</tbody></table></div><button class="btn s" data-a="xlsjual" style="align-self:flex-start">Unduh Excel</button>`)}</div>
  ${card('Riwayat &amp; koreksi','ketuk transaksi untuk melihat barang yang terjual · semua hari','<div id="riw">'+noTiles(V.riwayat())+'</div>',' id="riwayat"')}
  <div id="kas">${noTiles(V.kas())}</div>`};

// ================= STOCK (kasir) =================
V.stock=()=>{const b=S.baseT[S.toko];const so=S.so[S.toko];const q=(S.sq||'').toLowerCase();
  const rows=b?active().map(x=>({x,s:stock(x.sku)})):[];const minOf=x=>/sarung tangan/i.test(x.c||'')?1:5;
  const minus=rows.filter(r=>r.s<0),urg=rows.filter(r=>r.s>=0&&r.s<=minOf(r.x));const f=S.sf||'urgent';
  const shown=(f==='minus'?minus:f==='semua'?rows:urg).filter(r=>!q||r.x.n.toLowerCase().includes(q)||r.x.sku.toLowerCase().includes(q)).slice(0,300);
  return `<div class="nx-head"><div><span class="mut">${esc(S.toko)}</span><h1>Stock</h1></div></div>
  <div class="nx-kpis">${kpi('Stok awal (hasil SO)',b?fdate(b):'Belum ada',b?'dari SO yang dikunci admin':'Stok tampil setelah admin mengunci SO',1)}${kpi('Perlu dipesan',urg.length,'sarung tangan ≤ 1 · lainnya ≤ 5')}${kpi('Stok minus',minus.length,'perlu dicek ulang')}${kpi('SO',so?(so.locked?'Sudah dikunci':'Sedang berjalan'):'Belum ada',so&&!so.locked?Object.keys(so.counts).length+' SKU dihitung':'')}</div>
  ${card('Pemantauan stok','',`<div class="row" style="gap:8px;align-items:center"><div class="nx-seg">${[['urgent','Perlu dipesan ('+urg.length+')'],['minus','Minus ('+minus.length+')'],['semua','Semua']].map(([k,l])=>`<button data-a="sf" data-v="${k}" class="${f===k?'on':''}">${l}</button>`).join('')}</div><input class="f" id="sq" value="${esc(S.sq||'')}" placeholder="Cari barang / SKU" style="max-width:280px"></div>
  ${b?`<div class="scroll" style="max-height:420px"><table class="t"><thead><tr><th>SKU</th><th>Barang</th><th>Kategori</th><th class="r">Stok</th></tr></thead><tbody>${shown.map(r=>`<tr><td>${esc(r.x.sku)}</td><td>${esc(r.x.n)}</td><td>${esc(r.x.c||'')}</td><td class="r"><b style="${r.s<0?'color:var(--bad)':r.s<=minOf(r.x)?'color:var(--warn)':''}">${r.s}</b></td></tr>`).join('')||'<tr><td colspan="4" class="mut">Tidak ada.</td></tr>'}</tbody></table></div>`:'<p class="mut">Stok belum tersedia: admin perlu mengunci hasil SO toko ini.</p>'}`)}
  <div id="mutasi">${V.mutasi()}</div>`};

// ================= LAPORAN (kasir, tanpa HPP) =================
V.laporanK=()=>{const P=period();const L=TX().filter(x=>inP(x,P));const st=stats(L);const days=[];for(let a=P.a;a<P.b&&days.length<62;a+=864e5){const b=a+864e5;days.push({v:L.filter(x=>x.t>=a&&x.t<b).reduce((s,x)=>s+x.total,0),tip:fdate(a),fut:a>now()})}
  const ls=lossOf(S.toko,P);const g={};for(const l of ls){const k=(l.n||l.q||'').toLowerCase();g[k]=(g[k]||{n:l.n||l.q,c:0});g[k].c++}
  return `<div class="nx-head"><div><span class="mut">${esc(S.toko)} · ${esc(P.label)}</span><h1>Laporan</h1></div><span class="sp"></span>${perBar()}<button class="btn s p" data-a="xlslap">Unduh Excel</button></div>
  <div class="nx-kpis">${kpi('Omzet',rp(st.omzet),st.n+' transaksi',1)}${kpi('Pengunjung',st.n+ls.length,st.n+' beli + '+ls.length+' loss sale')}${kpi('Tunai',rp(st.m['Tunai']))}${kpi('QRIS + Transfer',rp(st.m['QRIS']+st.m['TF grosir']+st.m['TF reguler']))}</div>
  ${card('Omzet per hari',esc(P.label),bars(days,{label:'Grafik omzet per hari'}))}
  <div class="nx-g2">${card('Penjualan per PIC','',Object.entries(st.pic).sort((a,b)=>b[1]-a[1]).map(([k,v])=>`<div class="nx-top"><div><span>${esc(k)}</span><b>${rp(v)}</b></div><small class="mut">${st.picN[k]||0} transaksi</small></div>`).join('')||'<p class="mut">Belum ada.</p>')}
  ${card('Barang yang dicari (loss sale)','',Object.values(g).sort((a,b)=>b.c-a.c).slice(0,12).map(o=>`<div class="nx-top"><div><span>${esc(o.n)}</span><b>${o.c}×</b></div></div>`).join('')||'<p class="mut">Tidak ada.</p>')}</div>
  <p class="note">Laporan bulanan PDF per karyawan menyusul.</p>`};

// ================= ADMIN =================
const atk=(tk,html)=>`<div data-t="${esc(tk)}">${html}</div>`;
const withToko=(tk,f)=>{const p=S.toko;S.toko=tk;try{return f()}finally{S.toko=p}};
const accOf=id=>S.acc.find(a=>a.id===id);
V.aPenjualan=()=>{const P=period();const tks=TKS();let L=tks.flatMap(tk=>TXT(tk).filter(x=>inP(x,P))).sort((a,b)=>b.t-a.t);const st=stats(L);const tab=S.atab||'tx';
  const tabs=[['tx','Transaksi'],['kar','Penjualan per karyawan'],['loss','Loss sale']];
  let body='';
  if(tab==='tx'){const op=S.open||{};const tf=S.atf||'all';const cnt=k=>L.filter(x=>txKind(x)===k).length;const LL=L;L=tf==='all'?L:L.filter(x=>txKind(x)===tf);
    body=`<div class="nx-seg" style="margin-bottom:10px;flex-wrap:wrap">${[['all','Semua',LL.length],['ok','Normal',cnt('ok')],['kor','Dikoreksi / diretur',cnt('kor')],['rev','Pembalik',cnt('rev')],['ulang','Input ulang',cnt('ulang')],['wait','Menunggu koreksi',cnt('wait')]].filter(([k,l,c])=>k==='all'||c).map(([k,l,c])=>`<button data-a="atf" data-v="${k}" class="${tf===k?'on':''}">${l} · ${c}</button>`).join('')}</div><p class="mut" style="margin:-2px 0 10px;font-size:13px">Transaksi yang dikoreksi tetap tercatat; <b>pembalik</b> (angka minus) membatalkannya, jadi omzet bersih otomatis benar. Transaksi yang benar masuk sebagai <b>input ulang</b>.</p><div class="scroll"><table class="t"><thead><tr><th></th><th>Jam</th><th>Toko</th><th>No. struk</th><th>PIC</th><th>Jenis</th><th>Bayar</th><th class="r">Total</th><th class="r">HPP</th><th class="r">Laba</th><th>Status</th><th style="text-align:center">ACC</th></tr></thead><tbody>${L.slice(0,400).map(x=>{const h=x.items.reduce((a,i)=>a+(i.hpp!=null?i.q*i.hpp:0),0);const miss=x.items.some(i=>i.sku&&i.hpp==null);const a=accOf(x.id);const on=a&&a.on;const o=op[x.id];
      return `<tr class="${txCls(x)}"><td><button class="nx-x" data-a="txopen" data-v="${x.id}" aria-label="${o?'Tutup':'Lihat'} rincian ${x.id}">${o?'−':'+'}</button></td><td>${new Date(x.t).toLocaleDateString('id-ID',{day:'2-digit',month:'2-digit'})} ${hm(x.t)}</td><td>${esc(x.toko)}</td><td><b>${x.id}</b></td><td>${esc(pic(x))}</td><td>${esc(x.mode||'')}</td><td>${esc(x.pays.map(p=>p.m).join(' + '))}</td><td class="r">${rp(x.total)}</td><td class="r mut">${miss?'—':rp(h)}</td><td class="r"><b>${miss?'—':rp(x.total-h)}</b></td><td>${txSt(x,L)}</td><td style="text-align:center"><label class="nx-acc" title="${on?'ACC oleh '+esc(a.by)+' '+fdate(a.t)+' '+hm(a.t):'Belum di-ACC'}"><input type="checkbox" data-acc="${x.id}" data-tk="${esc(x.toko)}"${on?' checked':''}><span class="sr">ACC ${x.id}</span></label>${on?`<small class="mut" style="display:block">${esc(a.by)}</small>`:''}</td></tr>${o?`<tr class="nx-det"><td colspan="12"><b style="color:var(--acc)">Rincian barang · ${x.id} · PIC ${esc(pic(x))}</b><table class="t"><thead><tr><th>SKU</th><th>Barang</th><th>Satuan</th><th class="r">Qty</th><th class="r">Harga</th><th class="r">Subtotal</th><th class="r">HPP</th><th class="r">Laba</th></tr></thead><tbody>${x.items.map(i=>`<tr><td>${esc(i.sku||'—')}</td><td><b>${esc(i.sku?(byS[i.sku]||{n:i.sku}).n:i.n)}</b></td><td>${i.uq?esc(i.un)+(i.q/i.uq>1?' (isi '+(i.q/i.uq)+')':''):'PCS'}</td><td class="r">${i.uq||i.q}</td><td class="r">${rp(i.up!=null?i.up:i.p)}</td><td class="r"><b>${rp(lt(i))}</b></td><td class="r mut">${i.hpp!=null?rp(i.q*i.hpp):'HPP belum ada'}</td><td class="r">${i.hpp!=null?rp(lt(i)-i.q*i.hpp):'—'}</td></tr>`).join('')}</tbody></table><span class="mut">${x.disc?'Potongan '+rp(x.disc)+(x.discWhy?' ('+esc(x.discWhy)+')':'')+' · ':''}${esc(x.pays.map(p=>p.m+' '+rp(p.amt)).join(' + '))}${x.ref?' · '+esc(x.ref):''}</span></td></tr>`:''}`}).join('')||'<tr><td colspan="12" class="mut">Belum ada transaksi di periode ini.</td></tr>'}</tbody></table></div>${L.length>400?'<p class="mut">Menampilkan 400 transaksi terbaru. Unduh Excel untuk semuanya.</p>':''}`}
  else if(tab==='kar'){const g={};for(const x of L){const k=x.toko+'|'+pic(x);g[k]=g[k]||{tk:x.toko,n:pic(x),tx:0,o:0,l:0,miss:0};if(x.status!=='PEMBALIK')g[k].tx++;g[k].o+=x.total;for(const i of x.items){if(i.hpp!=null)g[k].l+=lt(i)-i.q*i.hpp;else if(i.sku)g[k].miss++}g[k].l-=x.disc||0}
    const tot={};for(const v of Object.values(g))tot[v.tk]=(tot[v.tk]||0)+v.o;
    body=`<div class="scroll"><table class="t"><thead><tr><th>PIC</th><th>Toko</th><th class="r">Transaksi</th><th class="r">Omzet</th><th class="r">Rata-rata</th><th class="r">Laba kotor</th><th class="r">Porsi toko</th></tr></thead><tbody>${Object.values(g).sort((a,b)=>b.o-a.o).map(v=>`<tr><td><b>${esc(v.n)}</b></td><td>${esc(v.tk)}</td><td class="r">${v.tx}</td><td class="r"><b>${rp(v.o)}</b></td><td class="r">${rp(v.o/Math.max(1,v.tx))}</td><td class="r">${rp(v.l)}${v.miss?' *':''}</td><td class="r">${pct(v.o,tot[v.tk])}%</td></tr>`).join('')||'<tr><td colspan="7" class="mut">Belum ada.</td></tr>'}</tbody></table></div><p class="mut">Omzet dihitung dari PIC (yang melayani). * ada barang tanpa HPP.</p>`}
  else{const ls=tks.flatMap(tk=>lossOf(tk,P));const g={};for(const l of ls){const k=l.toko+'|'+(l.n||l.q||'').toLowerCase();g[k]=g[k]||{tk:l.toko,n:l.n||l.q,c:0,t:0,by:new Set(),w:''};g[k].c++;g[k].t=Math.max(g[k].t,l.t);g[k].by.add(l.by||l.kasir||'');if(l.why||l.note)g[k].w=l.why||l.note}
    body=`<div class="scroll"><table class="t"><thead><tr><th>Barang yang dicari</th><th>Toko</th><th class="r">Kali dicari</th><th>Terakhir</th><th>Oleh</th><th>Catatan</th></tr></thead><tbody>${Object.values(g).sort((a,b)=>b.c-a.c).map(o=>`<tr><td><b>${esc(o.n)}</b></td><td>${esc(o.tk)}</td><td class="r">${o.c}×</td><td>${fdate(o.t)} ${hm(o.t)}</td><td>${esc([...o.by].filter(Boolean).join(', '))}</td><td>${esc(o.w)}</td></tr>`).join('')||'<tr><td colspan="6" class="mut">Tidak ada.</td></tr>'}</tbody></table></div>`}
  const pays=[['Tunai','Tunai',''],['QRIS','QRIS',''],['TF grosir','TF grosir',REK.grosir],['TF reguler','TF reguler',REK.reguler]];
  return `<div class="nx-head"><div><span class="mut">Admin · ${esc(tks.join(' + '))} · ${esc(P.label)}</span><h1>Penjualan</h1></div><span class="sp"></span>${tokoBar()}${perBar()}<button class="btn s p" data-a="xlsadm">Unduh Excel</button></div>
  <div class="nx-kpis">${kpi(tks.length>1?'Omzet kedua toko':'Omzet',rp(st.omzet),st.n+' transaksi',1)}${kpi('Laba kotor',rp(st.laba),st.hppMiss?'tanpa '+st.hppMiss+' baris yang belum ada HPP':'dari HPP patokan')}${pays.map(([k,l,d])=>kpi(l,rp(st.m[k]||0),(st.mn[k]||0)+' transaksi'+(d?' · '+esc(d):''))).join('')}</div>
  ${tks.length>1?`<div class="nx-split">${tks.map(tk=>{const s=stats(L.filter(x=>x.toko===tk));return `<span><b>${esc(tk)}</b> ${rp(s.omzet)} · ${s.n} transaksi · Tunai ${rp(s.m['Tunai'])} · QRIS ${rp(s.m['QRIS'])} · TF ${rp(s.m['TF grosir']+s.m['TF reguler'])}</span>`}).join('')}</div>`:''}
  <section class="nx-card"><div class="nx-seg">${tabs.map(([k,l])=>`<button data-a="atab" data-v="${k}" class="${tab===k?'on':''}">${l}</button>`).join('')}</div>${body}</section>`};
V.aStock=()=>{const tks=TKS();return `<div class="nx-head"><div><span class="mut">Admin · ${esc(tks.join(' + '))}</span><h1>Stock</h1></div><span class="sp"></span>${tokoBar()}</div>
  ${V.aStockBar()}
  ${tks.map(tk=>atk(tk,`<section class="nx-card nx-store"><div class="nx-ch"><h2>Stok ${esc(tk)}</h2><span class="mut">stok sekarang = hasil SO − terjual ± keluar/masuk</span></div>${V.aStockMon(tk)}</section>`)).join('')}
  ${tks.map(tk=>atk(tk,`<section class="nx-card nx-store"><div class="nx-ch"><h2>Stock opname · ${esc(tk)}</h2></div>${withToko(tk,()=>V.soAdmin())}</section>`)).join('')}
  ${tks.map(tk=>atk(tk,`<section class="nx-card"><div class="nx-ch"><h2>Barang keluar / masuk · ${esc(tk)}</h2></div>${withToko(tk,()=>V.rekapMut())}</section>`)).join('')}`};
V.aApproval=()=>{const tks=TKS();let dev='';const parts=tks.map((tk,ix)=>withToko(tk,()=>{const p=S.rep;S.rep='acc';let h;try{h=V.laporan()}finally{S.rep=p}
    h=h.replace(/^[\s\S]*?<div class="accbar">/,'<div class="accbar">');const i=h.indexOf('<h2 style="font-size:20px">Perangkat baru</h2>');
    if(i>=0){const s0=h.lastIndexOf('<section',i);const s1=h.indexOf('<section',h.indexOf('</details>',i));if(s1>0){if(!dev)dev=h.slice(s0,s1);h=h.slice(0,s0)+h.slice(s1)}}
    return atk(tk,`<section class="nx-card nx-store"><div class="nx-ch"><h2>${esc(tk)}</h2></div>${h}</section>`)}));
  return `<div class="nx-head"><div><span class="mut">Admin · ${esc(tks.join(' + '))}</span><h1>Approval</h1></div><span class="sp"></span>${tokoBar()}</div><p class="mut" style="margin:0 0 10px">Semua keputusan tercatat atas nama Admin.</p>${dev}${parts.join('')}`};
V.aLaporan=()=>{const P=period();const tks=TKS();const n=new Date(now());const y=n.getFullYear();
  const monthly=BULAN.map((m,i)=>{const a=+new Date(y,i,1),b=+new Date(y,i+1,1);return {v:tks.map(tk=>TXT(tk).filter(x=>x.t>=a&&x.t<b).reduce((s,x)=>s+x.total,0)),tip:m+' '+y,fut:a>now()}});
  const L=tks.flatMap(tk=>TXT(tk).filter(x=>inP(x,P)));const st=stats(L);
  return `<div class="nx-head"><div><span class="mut">Admin · ${esc(tks.join(' + '))} · ${esc(P.label)}</span><h1>Laporan</h1></div><span class="sp"></span>${tokoBar()}${perBar()}</div>
  <div class="nx-kpis">${kpi('Omzet',rp(st.omzet),st.n+' transaksi',1)}${kpi('HPP',rp(st.hpp),st.hppMiss?st.hppMiss+' baris tanpa HPP':'')}${kpi('Laba kotor',rp(st.laba))}</div>
  ${card('Pendapatan per bulan',String(y)+(tks.length>1?' · ditumpuk per toko':''),bars(monthly,{label:'Grafik pendapatan per bulan',col:tks.length>1?['#0F172A','#B53F48']:['var(--acc)']})+`<div class="nx-ax nx-ax12">${BULAN.map(m=>`<span>${m}</span>`).join('')}</div>`+(tks.length>1?legend():''))}
  <div class="nx-g2">${card('Unduh laporan',esc(P.label)+' · '+esc(tks.join(' + ')),`<div class="nx-dl"><button class="btn p" data-a="xlsadm">Transaksi + tab ITEM dengan HPP (Excel)</button><button class="btn" data-a="xlslap">Ringkasan per hari &amp; per PIC (Excel)</button></div><p class="mut">File Excel berisi kolom Toko, jadi bisa disaring lagi.</p>`)}
  <div></div></div>
  ${tks.map(tk=>{const so=S.so[tk];if(!so)return card('Laporan SO · '+esc(tk),'',`<p class="mut">Belum ada SO untuk toko ini.</p>`);
    return withToko(tk,()=>{const R=soX(so);const pcs=R.reduce((a,r)=>a+r[2],0);const nb=baruIn(so).length;
      return atk(tk,card('Laporan SO · '+esc(tk),(so.locked?'dikunci'+(so.lockT?' '+fdate(so.lockT)+' '+hm(so.lockT):''):'masih berjalan')+' · mulai '+fdate(so.start)+' '+hm(so.start),
      `<div class="nx-kpis" style="margin:0">${kpi('Barang dihitung',R.length+' SKU','',1)}${kpi('Total pcs',pcs.toLocaleString('id-ID'))}${kpi('Barang belum terdaftar',nb,'ada di sheet "Belum terdaftar"')}</div>
      <div style="max-height:420px;overflow:auto">${soXTable(so)}</div><div class="row" style="gap:8px"><button class="btn p" data-a="soxlsx">Unduh hasil SO ${esc(tk)} (Excel)</button></div>`))})}).join('')}`};

// ================= LAYOUT =================
const KMENU=[['widget','Widget','Grafik & target'],['kasir','Kasir','Input penjualan'],['penjualan','Penjualan','PIC, riwayat, kas'],['loss','Loss sale','Barang dicari'],['stock','Stock','Stok, keluar/masuk'],['laporan','Laporan','Per periode']];
const AMENU=[['widget','Widget','Kedua toko jadi satu'],['penjualan','Penjualan','Transaksi, karyawan, loss'],['stock','Stock','SO & keluar/masuk'],['approval','Approval','Perlu persetujuan'],['laporan','Laporan','Excel, SO, HPP']];
function aside(menu,act){const isA=!!S.adminOn;const k=curKas();
  const aN=isA?TOKO_LIST.reduce((a,t)=>a+withToko(t,()=>accN()),0)-(TOKO_LIST.length-1)*devPend().length:0;
  return `<aside class="nx-side" aria-label="Menu utama"><button class="nx-back" data-a="nxback" aria-label="Kembali" title="Kembali">${ic('back',16)}</button>
  <div class="nx-brand"><span class="logo">F</span><div><b>${isA?'Admin Faozansport':'Kasir Faozansport'}</b>${isA?'<small>Admin · semua toko</small>':''}</div></div>
  ${isA?`<div class="nx-who" role="group" aria-label="Nama admin">${ADMINS().map(n=>`<button data-a="admname" data-v="${esc(n)}" class="${n===ADM()?'on':''}">${esc(n)}</button>`).join('')}</div>`:(S.dev&&S.dev.jenis==='ADMIN'?`<div class="nx-who" role="group" aria-label="Pantau kasir toko">${TOKO_LIST.map(t=>`<button data-a="kstoko" data-v="${esc(t)}" class="${t===S.toko?'on':''}">${esc(t)}</button>`).join('')}</div>`:`<div class="nx-store1"><span class="mut">Toko</span><b>${esc(S.toko)}</b></div>`)}
  <nav class="nx-menu">${menu.map(([id,l,s])=>{const [c,p]=MCOL[id];const on=id===act;return `<button data-a="nav" data-v="${id}" class="${on?'on':''}" style="--c:${c};--p:${p}"><span class="nx-i">${ic(id,16)}</span><span class="nx-l"><b>${l}${id==='approval'&&aN?` <em>${aN}</em>`:''}</b><small>${s}</small></span></button>`}).join('')}</nav>
  <div class="nx-foot"><span>${syncPill()}</span><div class="nx-upd"><button data-a="appupd" title="Perbarui aplikasi">${ic('upd',13)}App ${NXV}</button><button data-a="catupd" class="${catNew()?'new':''}" title="${catNew()?'Ada pembaruan data barang':'Perbarui data barang'}">${ic('db',13)}${catNew()?'Data baru':'Data barang'}</button></div>
  ${isA?`<button class="nx-lock" data-a="adminkeluar">${ic('lock',12)}Kunci menu admin</button>`:(k?`<span class="mut">Kasir jaga: <b>${esc(k.by)}</b></span>`:'')}</div></aside>`}
const curMenu=()=>S.adminOn?(S.aview||'widget'):(['widget','kasir','penjualan','loss','stock','laporan'].includes(S.view)?S.view:(S.view==='terjual'||S.view==='riwayat'||S.view==='kas'?'penjualan':S.view==='mutasi'?'stock':'kasir'));
function render(){_stk=null;if(!S.acc)S.acc=[];
  if(!S.dev||S.devStatus!=='AKTIF'){document.body.dataset.m='home';app.innerHTML=V.daftar();save();return}
  if(S.day!==today()){S.day=today()}
  const k=curKas();
  if(!S.adminOn&&(S.front==='so'||S.front==='home'||(!k&&S.front!=='kasir'))){document.body.dataset.m=S.front==='so'?'stock':'home';
    const pg=S.front==='so'?V.soApp():V.home();
    if(S.front!=='so'){app.innerHTML=`<main class="wrap">${pg}</main>`+(S.modal?M[S.modal.type]():'');save();return}
    app.innerHTML=`<header class="top nx-top">${S.front==='so'&&S.dev.jenis!=='SO'?`<button class="nx-back" data-a="home" aria-label="Kembali ke layar Masuk">${ic('back',16)}</button>`:''}<span class="logo">F</span><div class="brand"><b>${S.front==='so'?'Stock Opname':'Faozansport'}</b><small>${esc(S.dev.label||S.dev.nama||'')}${S.front==='so'?' · HP karyawan':''}</small></div><span class="sp"></span>${catPill()}${syncPill()}</header><main class="wrap">${pg}</main>`+(S.modal?M[S.modal.type]():'');
    const _sa=document.getElementById('soL')||document.getElementById('soP')||document.getElementById('soEQ');if(_sa&&!_sa.disabled){_sa.focus({preventScroll:true});_sa.select()}save();return}
  const mn=curMenu();document.body.dataset.m=mn;
  let body;
  if(S.adminOn){body=mn==='widget'?V.widget():mn==='penjualan'?V.aPenjualan():mn==='stock'?V.aStock():mn==='approval'?V.aApproval():V.aLaporan()}
  else if(!k)body=V.mulai();
  else body=mn==='widget'?V.widget():mn==='penjualan'?V.penjualan():mn==='loss'?V.loss():mn==='stock'?V.stock():mn==='laporan'?V.laporanK():V.kasir();
  const so=S.so[S.toko];
  const shift=!S.adminOn&&k?(kasLate(S.toko)?`<div class="nx-late"><b>Sudah lewat ${BATAS_KAS.replace(':','.')}</b> · kas belum ditutup. Hitung uang laci lalu tutup kas.</div>`:'')+`<div class="nx-shift"><span>Shift <b>${esc(k.by)}</b> · kas dibuka ${hm(k.t)}</span><button class="nx-tk" data-a="nav" data-v="penjualan" data-s="kas">${ic('lock',12)}Tutup kas</button></div>`:'';
  let h=`<div class="nx-app">${aside(S.adminOn?AMENU:KMENU,mn)}<div class="nx-main">${shift}${!S.adminOn&&so&&!so.locked?`<div class="sobar"><b>SO toko berjalan sejak ${hm(so.start)}</b><span>penjualan tetap dicatat dan disesuaikan otomatis</span></div>`:''}<main class="wrap">${body}</main></div></div>`;
  if(S.modal)h+=M[S.modal.type]();
  app.innerHTML=h;
  if(S.scrollTo){const e=document.getElementById(S.scrollTo);S.scrollTo=null;if(e)e.scrollIntoView({block:'start'})}
  save();
}
// PIC di keranjang
const _vk=V.kasir;V.kasir=()=>{const h=_vk();const names=KASIR[S.toko]||[];if(!names.length)return h;
  const chips=`<div class="nx-pic" role="group" aria-label="PIC transaksi ini"><span>PIC</span>${names.map(n=>`<button data-a="setkasir" data-v="${esc(n)}" class="${n===curKasir()?'on':''}">${esc(n)}</button>`).join('')}<small>Omzet transaksi ini masuk ke PIC yang dipilih. Kas tetap tanggung jawab kasir shift.</small></div>`;
  return h.replace('<div style="margin-top:6px">',chips+'<div style="margin-top:6px">')};
// Home baru: "Masuk sebagai siapa?" (Kasir / Admin) + logo SO
V.home=()=>{const tab=S.homeTab||'kasir';const isAdmDev=S.dev&&S.dev.jenis==='ADMIN';const mine=S.dev&&S.dev.toko;
  const kasTxt=t=>{const k=S.kas[t];return k?`<strong style="color:#B53F48">Kas dibuka ${hm(k.t)} oleh ${esc(k.by)} →</strong>`:'<strong>Kas belum dibuka →</strong>'};
  const store=(t,ab)=>{const ok=isAdmDev||!mine||mine===t;return `<button class="nx-hc${ok?'':' off'}" data-a="${ok?'hometoko':'noop'}" data-v="${esc(t)}"${ok?'':' aria-disabled="true"'}><span class="nx-hb">${ab}</span><b>${esc(t)}</b><small>${t==='Sportsmart'?'Toko bawah · ':''}kasir ${esc((KASIR[t]||[]).join(', ')||'—')}</small><span class="nx-hs">${ok?kasTxt(t):'Perangkat ini terdaftar untuk '+esc(mine)}</span></button>`};
  const kasir=`<p class="nx-hsub">Pilih toko tempat kamu jaga hari ini</p><div class="nx-hgrid">${store('Sportsmart','SM')}${store('Toko Atas','TA')}</div>`;
  const admin=`<div class="nx-hadm">${isAdmDev?'':''}<div class="nx-who light" role="group" aria-label="Nama admin">${ADMINS().map(n=>`<button data-a="admpick" data-v="${esc(n)}" class="${n===(S.admPick||S.admName||ADMINS()[0])?'on':''}">${esc(n)}</button>`).join('')}</div>
    ${isAdmDev&&S.devStatus==='AKTIF'?`<p class="mut" style="margin:0">Perangkat admin ini sudah terdaftar, tidak perlu password lagi.</p><button class="btn d nx-hgo" data-a="admin">Masuk sebagai admin →</button>`:`<label class="l"><span style="display:flex;align-items:center;gap:6px">${ic('lock',14)} Password admin (sama untuk semua admin)</span><input class="f hi" id="adminPw" type="password" autocomplete="current-password"></label><div id="apErr" class="err"></div><button class="btn d nx-hgo" data-a="adminmasuk">Masuk sebagai admin →</button>`}
    <p class="mut" style="margin:0;font-size:13px">Menu admin menampilkan Sportsmart dan Toko Atas jadi satu. Setiap persetujuan tercatat atas nama admin yang masuk.</p></div>`;
  return `<div class="nx-home2"><button class="nx-solog" data-a="front" data-v="so" aria-label="Stock Opname" title="Stock Opname">${ic('so',26)}<b>SO</b></button>
  <div class="nx-hbrand"><span class="logo">F</span><div><b>Kasir Faozansport</b></div></div>
  <h1>Masuk sebagai siapa?</h1>
  <div class="nx-htab" role="tablist"><button role="tab" data-a="hometab" data-v="kasir" class="${tab==='kasir'?'on':''}">Kasir</button><button role="tab" data-a="hometab" data-v="admin" class="${tab==='admin'?'on':''}">${ic('lock',14)} Admin</button></div>
  ${tab==='kasir'?kasir:admin}
  <p class="nx-hfoot">${S.dev&&S.dev.kode&&!isAdmDev?`Kode masuk perangkat ini: <b>${esc(S.dev.kode)}</b> · `:''}${catPill()} ${syncPill()}</p></div>`};
// modal admin: pilih nama
const _mpw=M.adminpw;M.adminpw=()=>_mpw().replace('<label class="l">Password admin',`<div class="nx-who light" role="group" aria-label="Nama admin">${ADMINS().map(n=>`<button data-a="admpick" data-v="${esc(n)}" class="${n===(S.admPick||ADMINS()[0])?'on':''}">${esc(n)}</button>`).join('')}</div><label class="l">Password admin (sama untuk semua admin)`);
// ---- Koreksi transaksi: selalu lewat persetujuan admin ----
const korTx=p=>S.tx.find(t=>t.id===(p.tx||p.id));
const korOf=id=>S.pending.filter(p=>(p.tx||p.id)===id).sort((a,b)=>b.t-a.t)[0];
A.koreksi=b=>{const x=S.tx.find(t=>t.id===b.dataset.v);if(!x)return;
  if(S.adminOn)return cor(b,'Koreksi');
  const why=val('corWhy');if(!why)return err('corErr','Alasan wajib diisi.');
  if(x.status!=='SELESAI')return err('corErr','Transaksi ini sudah diajukan, diretur, atau dikoreksi.');
  const n=S.pending.filter(p=>(p.tx||p.id)===x.id).length;
  S.pending.push({id:n?x.id+'-K'+(n+1):x.id,tx:x.id,toko:S.toko,kind:'Koreksi',why,by:curKasir(),t:now()});
  x.status='MENUNGGU ADMIN';toast('Koreksi diajukan ke admin (Approval)')};
A.acc=b=>{const p=S.pending.find(x=>x.id===b.dataset.v&&!x.done);if(!p)return;const x=korTx(p);if(x)reverse(x,p.kind,p.why);p.done=1;p.res='DISETUJUI';toast(p.kind+' disetujui, pembalik dibuat')};
A.rej=b=>{const p=S.pending.find(x=>x.id===b.dataset.v&&!x.done);if(!p)return;const x=korTx(p);if(x&&/^MENUNGGU/.test(x.status))x.status='SELESAI';p.done=1;p.res='DITOLAK';toast(p.kind+' ditolak, transaksi tetap seperti semula')};
A.korulang=b=>{const x=S.tx.find(t=>t.id===b.dataset.v);if(!x)return;if(S.cart.length){toast('Kosongkan keranjang dulu');return true}
  S.cart=x.items.map(i=>({sku:i.sku,n:i.n,q:i.q,p:i.p,why:i.why||(!i.sku?i.n:'')}));S.mode=x.mode;S.korUlang=S.korUlang||{};S.korUlang[x.id]=1;S.view='kasir';toast('Perbaiki keranjang lalu bayar ulang');save()};
const _riw=V.riwayat;V.riwayat=()=>{let h=_riw();const x=S.sel&&S.tx.find(t=>t.id===S.sel);
  h=h.replace(/<p class="note" style="margin:0">(Kas transaksi ini sudah ditutup|Kas masih terbuka)[^<]*<\/p>/,'<p class="note" style="margin:0">Koreksi salah input perlu persetujuan admin dulu (Admin › Approval). Setelah disetujui, transaksi dibatalkan dan kamu bisa input ulang yang benar.</p>');
  if(x){const p=korOf(x.id);let st='';
    if(x.status==='MENUNGGU ADMIN'||x.status==='MENUNGGU KEUANGAN')st=`<div class="nx-korst wait"><b>Menunggu persetujuan admin</b><span>${esc(p?p.kind+' · '+p.why:'')}</span></div>`;
    else if(p&&p.res==='DITOLAK'&&x.status==='SELESAI')st=`<div class="nx-korst no"><b>Koreksi terakhir ditolak${p.okBy?' oleh '+esc(p.okBy):''}</b><span>${esc(p.why)}</span></div>`;
    else if(p&&p.kind==='Koreksi'&&x.status==='DIKOREKSI')st=`<div class="nx-korst ok"><b>Koreksi disetujui${p.okBy?' oleh '+esc(p.okBy):''}</b><span>Transaksi sudah dibatalkan dengan pembalik.</span></div>`+(S.korUlang&&S.korUlang[x.id]?'<p class="note" style="margin:0">Transaksi yang benar sudah dimasukkan ulang ke keranjang.</p>':`<button class="btn k" data-a="korulang" data-v="${x.id}">Input ulang transaksi yang benar</button>`);
    if(st)h=h.replace('<p class="note" style="margin:0">Transaksi ini sudah diretur/dikoreksi atau adalah pembalik.</p>',st).replace('<label class="l">Alasan (wajib)',st+'<label class="l">Alasan (wajib)')}
  return h};
const _lapK=V.laporan;V.laporan=()=>{let h=_lapK();if(S.rep!=='acc')return h;
  const i=h.indexOf('<h2 style="font-size:20px">Koreksi setelah kas ditutup</h2>');if(i<0)return h;const j=h.indexOf('</section>',i);
  const P=S.pending.filter(p=>p.toko===S.toko&&!p.done).sort((a,b)=>a.t-b.t);
  const body=`<h2 style="font-size:20px">Koreksi transaksi menunggu</h2><p class="mut" style="margin:0">Setujui: transaksi dibatalkan dengan pembalik, lalu kasir input ulang yang benar. Tolak: transaksi tetap seperti semula.</p>`+(P.map(p=>{const x=korTx(p);return `<div class="nx-korreq"><div class="row" style="gap:8px;align-items:baseline"><b>${esc(p.tx||p.id)}</b><span class="mut">${p.kind} · diajukan ${esc(p.by||'—')} · ${dkey(p.t)} ${hm(p.t)}</span><span class="sp"></span>${x?`<b>${rp(x.total)}</b>`:''}</div>
    ${x?`<div class="mut" style="font-size:13px">${esc(x.kasir||'')} · ${hm(x.t)} · ${x.pays.map(q=>q.m+' '+rp(q.amt)).join(' · ')}</div><div class="nx-kori">${x.items.map(i=>`<div><span>${i.q} × ${esc(i.sku?(byS[i.sku]||{n:i.sku}).n:i.n)}</span><span>${rp(lt(i))}</span></div>`).join('')}</div>`:''}
    <div><b>Alasan:</b> ${esc(p.why||'')}</div><div class="row" style="gap:8px"><button class="btn s p" data-a="acc" data-v="${esc(p.id)}">Setujui</button><button class="btn s" data-a="rej" data-v="${esc(p.id)}">Tolak</button></div></div>`}).join('')||'<p class="mut">Tidak ada yang menunggu.</p>');
  return h.slice(0,i)+body+h.slice(j)};
// Surat jalan: cari barang seperti di kasir
const mMatch=q=>{q=(q||'').toLowerCase().trim();if(!q)return [];return active().filter(x=>q.split(/\s+/).every(w=>(x.n+' '+x.sku).toLowerCase().includes(w))).slice(0,30)};
const mRes=q=>{if(!(q||'').trim())return '<div class="mut nx-msk-hint">Ketik nama barang atau SKU, lalu ketuk barangnya.</div>';const L=mMatch(q);
  return L.map(x=>`<button type="button" class="nx-msk-row${x.sku===S.msku?' on':''}" data-a="mskpick" data-v="${esc(x.sku)}"><span class="ph" aria-hidden="true">${ini(x.n)}</span><span class="t"><b>${esc(x.n)}</b><small>${esc(x.sku)}${soRun()?'':' · stok '+stokTxt(stock(x.sku))}</small></span></button>`).join('')||'<div class="mut nx-msk-hint">Tidak ada barang yang cocok.</div>'};
const mSel=()=>{const x=S.msku&&byS[S.msku];return x?`<div class="nx-msk-sel"><span class="ph" aria-hidden="true">${ini(x.n)}</span><span class="t"><b>${esc(x.n)}</b><small>${esc(x.sku)}${soRun()?'':' · stok '+stokTxt(stock(x.sku))}</small></span><button type="button" class="btn s" data-a="mskclr">Ganti</button></div>`:''};
const mBox=()=>`<div class="nx-mskw"><div class="nx-mskl">Barang</div><input type="hidden" id="mSku" value="${esc(S.msku&&byS[S.msku]?S.msku:'')}"><div id="mskSel">${mSel()}</div>
  <div id="mskFind" style="${S.msku&&byS[S.msku]?'display:none':''}"><label class="nx-msk-q">${ic('search',20)}<span style="position:absolute;left:-9999px">Cari barang</span><input id="mskq" value="${esc(S.mskq||'')}" placeholder="Ketik SKU atau nama barang…" autocomplete="off"></label><div class="nx-msk-list" id="mskList">${mRes(S.mskq)}</div></div></div>`;
const _vmut=V.mutasi;V.mutasi=()=>_vmut().replace(/<label class="l">Barang<select class="f" id="mSku">[^]*?<\/select><\/label>/,mBox());
const mskPaint=()=>{const sel=document.getElementById('mskSel'),f=document.getElementById('mskFind'),h=document.getElementById('mSku');if(!sel)return;
  const ok=S.msku&&byS[S.msku];sel.innerHTML=mSel();f.style.display=ok?'none':'';h.value=ok?S.msku:'';document.getElementById('mskList').innerHTML=mRes(S.mskq);if(!ok){const q=document.getElementById('mskq');if(q)q.focus()}};
A.mskpick=b=>{S.msku=b.dataset.v;mskPaint();const q=document.getElementById('mQ');if(q)q.focus();return true};
A.mskclr=()=>{S.msku='';mskPaint();return true};
const _amut=A.mutasi;A.mutasi=b=>{if(!val('mSku')||!byS[val('mSku')])return err('muErr','Pilih barang dulu: ketik di kolom cari lalu ketuk barangnya.');const r=_amut(b);S.msku='';S.mskq='';return r};
document.addEventListener('input',e=>{const t=e.target;if(t.id!=='mskq')return;S.mskq=t.value;const l=document.getElementById('mskList');if(l)l.innerHTML=mRes(t.value)});
document.addEventListener('keydown',e=>{if(e.target.id==='mskq'&&e.key==='Enter'){e.preventDefault();const L=mMatch(S.mskq);if(L.length){S.msku=L[0].sku;mskPaint();const q=document.getElementById('mQ');if(q)q.focus()}}});
// ---- Lupa tutup kas: batas 21.30 & tutup susulan ----
const BATAS_KAS='21:30';
const batasT=t=>{const d=new Date(t);const [h,m]=BATAS_KAS.split(':').map(Number);d.setHours(h,m,0,0);return d.getTime()};
const kasOf=t=>S.kas&&S.kas[t];
const kasStale=t=>{const k=kasOf(t);return !!(k&&dkey(k.t)<dkey(now()))};
const kasLate=t=>{const k=kasOf(t);return !!(k&&!kasStale(t)&&now()>=batasT(k.t))};
const kasAlert=tks=>{const L=tks.filter(t=>kasStale(t)||kasLate(t));if(!L.length)return '';
  return `<div class="nx-kasal">${L.map(t=>{const k=kasOf(t);return `<div><b>${esc(t)}: ${kasStale(t)?'kas tanggal '+new Date(k.t).toLocaleDateString('id-ID')+' belum ditutup':'sudah lewat '+BATAS_KAS.replace(':','.')+', kas belum ditutup'}</b><span>Dibuka ${hm(k.t)} oleh ${esc(k.by)}.${kasStale(t)?' Kasir harus tutup kas susulan sebelum jualan.':' Segera hitung uang laci dan tutup kas.'}</span></div>`}).join('')}</div>`};
V.susulan=()=>{const k=curKas();const sys=kasSys(k);const names=KASIR[S.toko]||[];const by=S.susBy||'';
  const mine=TX().filter(x=>x.kasId===k.id);const ms=dayStats(mine);
  return `<section class="card nx-sus"><div class="nx-sus-ic">!</div><h2>Kas ${new Date(k.t).toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'})} belum ditutup</h2>
  <p class="mut" style="margin:0">Kas dibuka ${hm(k.t)} oleh <b>${esc(k.by)}</b> dan belum ditutup sampai batas ${BATAS_KAS.replace(':','.')}. Hitung uang laci sekarang dan tutup kas susulan dulu, baru buka kas hari ini.</p>
  <div class="nx-sus-sum"><div><span>Kas awal</span><b>${rp(k.modal)}</b></div><div><span>Transaksi di kas ini</span><b>${ms.n} · ${rp(ms.omzet)}</b></div><div class="t"><span>Kas menurut sistem</span><b>${rp(sys)}</b></div></div>
  <div class="hm-lbl" style="margin:0">Yang menghitung uang laci</div><div class="nx-who light" role="group" aria-label="Yang menghitung">${names.map(n=>`<button data-a="susby" data-v="${esc(n)}" class="${n===by?'on':''}">${esc(n)}</button>`).join('')}</div>
  <label class="l">Uang fisik di laci<input class="f hi" id="fisik" inputmode="numeric" placeholder="${sys}"></label><div id="selisih" class="mut"></div>
  <label class="l">Alasan kas tidak ditutup kemarin (wajib)<input class="f" id="susWhy" placeholder="mis. lupa, listrik mati, buru-buru pulang"></label>
  <label class="l">Alasan selisih (wajib bila tidak cocok)<input class="f" id="fisWhy"></label><div id="tkErr" class="err"></div>
  <button class="btn d" data-a="tutupsus" style="min-height:52px">Tutup kas susulan</button>
  <p class="note" style="margin:0">Tutup susulan masuk ke Admin › Approval untuk dicek admin.</p></section>`};
const _vk0=V.kasir;V.kasir=()=>kasStale(S.toko)?V.susulan():_vk0();
A.susby=b=>{S.susBy=b.dataset.v;const w=document.querySelectorAll('[data-a="susby"]');w.forEach(x=>x.classList.toggle('on',x.dataset.v===S.susBy));return true};
A.tutupsus=()=>{const k=curKas();if(!k)return;const sys=kasSys(k);const f=val('fisik');
  if(!S.susBy)return err('tkErr','Pilih siapa yang menghitung uang laci.');if(f==='')return err('tkErr','Isi uang fisik di laci.');
  const sw=val('susWhy');if(!sw)return err('tkErr','Isi alasan kas tidak ditutup kemarin.');const fis=num(f);const d=fis-sys;if(d!==0&&!val('fisWhy'))return err('tkErr','Selisih '+rp(d)+'. Alasan selisih wajib diisi.');
  const why='[Tutup susulan] '+sw+(val('fisWhy')?' · selisih: '+val('fisWhy'):'');
  S.closes.push({id:uid(),toko:S.toko,kasId:k.id,by:k.by,modal:k.modal,buka:k.t,sys,fis,d,why,t:now(),sus:1,susBy:S.susBy});
  S.lastFisik[S.toko]=fis;S.kas[S.toko]=null;S.kasir[S.toko]=null;S.susBy='';S.view='kasir';toast('Kas susulan ditutup'+(d?' dengan selisih '+rp(d):', cocok')+'. Sekarang buka kas hari ini.')};
MUT_ACTIONS.add('tutupsus');
const _abayar=A.bayar;if(_abayar)A.bayar=b=>{if(kasStale(S.toko)){toast('Kas kemarin belum ditutup. Tutup kas susulan dulu.');return}return _abayar(b)};
const _vw0=V.widget;V.widget=()=>{const h=_vw0();const al=kasAlert(S.adminOn?TKS():[S.toko]);return al?al+h:h};
// ---- Impor penjualan lama (sebelum SO) ----
const IMP_PAY=v=>{v=String(v||'').toLowerCase().replace(/\s+/g,' ').trim();if(!v)return null;if(/tunai|cash|kas$/.test(v))return 'Tunai';if(/qris|qr/.test(v))return 'QRIS';if(/grosir/.test(v))return 'TF grosir';if(/tf|transfer|trf|bca|bank/.test(v))return 'TF reguler';return null};
const impNorm=v=>String(v||'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
let _impIdx=null,_impTok=null;const impFind=(n,hg,tk)=>{if(!_impIdx){_impIdx={};_impTok=[];for(const x of Object.values(byS)){if(x.baru)continue;const q=impNorm(x.n);if(q&&!_impIdx[q])_impIdx[q]=x.sku;_impTok.push([x,new Set(q.split(' '))])}}
  const q=impNorm(n);if(!q)return null;if(_impIdx[q])return {sku:_impIdx[q]};const T=q.split(' ').filter(w=>w.length>1);if(!T.length)return null;
  let C=_impTok.filter(([x,ws])=>T.every(w=>ws.has(w)||[...ws].some(v=>v.startsWith(w)&&w.length>=3)));if(C.length>1&&hg){const P=C.filter(([x])=>Math.round(tk==='Toko Atas'?x.ta:x.sm)===hg||Math.round(x.hk)===hg);if(P.length)C=P}
  return C.length===1?{sku:C[0][0].sku,mirip:1}:null};
const impDate=(d,j)=>{if(typeof d==='number'||typeof j==='number'){const ser=typeof d==='number'?d:null;let y,mo,da,fr=0;
    if(ser!=null){const u=new Date(Math.round((Math.floor(ser)-25569)*864e5));y=u.getUTCFullYear();mo=u.getUTCMonth();da=u.getUTCDate();fr=ser-Math.floor(ser)}else{const k=impDate(d,'');if(!k)return null;const u=new Date(k);y=u.getFullYear();mo=u.getMonth();da=u.getDate()}
    if(typeof j==='number')fr=j-Math.floor(j);else if(String(j||'').trim()){const t=String(j).match(/^(\d{1,2})[:.](\d{2})/);if(t)fr=(+t[1]*60+ +t[2])/1440}
    const mins=Math.round(fr*1440);return new Date(y,mo,da,Math.floor(mins/60),mins%60,0,0).getTime()}
  d=String(d||'').trim();j=String(j||'').trim();let m=d.match(/^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})(?:[ T]+(\d{1,2})[:.](\d{2}))?/),y,mo,da,h=0,mi=0;
  if(m){da=+m[1];mo=+m[2];y=+m[3];if(y<100)y+=2000;if(m[4]!=null){h=+m[4];mi=+m[5]}}else if((m=d.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T]+(\d{1,2}):(\d{2}))?/))){y=+m[1];mo=+m[2];da=+m[3];if(m[4]!=null){h=+m[4];mi=+m[5]}}else return null;
  const t=j.match(/^(\d{1,2})[:.](\d{2})/);if(t){h=+t[1];mi=+t[2]}if(mo<1||mo>12||da<1||da>31||h>23||mi>59)return null;const x=new Date(y,mo-1,da,h,mi,0,0);return x.getMonth()===mo-1?x.getTime():null};
const impHash=str=>{let h=5381;for(let i=0;i<str.length;i++)h=((h<<5)+h+str.charCodeAt(i))>>>0;return h.toString(36).toUpperCase()};
function impParse(rows){const H=(rows[0]||[]).map(h=>impNorm(h));const col=(...names)=>{for(const n of names){const i=H.indexOf(impNorm(n));if(i>=0)return i}return -1};
  const C={tg:col('TANGGAL','WAKTU'),jm:col('JAM'),tk:col('TOKO'),pic:col('PIC','KASIR','SHIFT'),sku:col('SKU'),nm:col('NAMA BARANG','NAMA PRODUK'),q:col('QTY','JUMLAH'),sat:col('SATUAN'),hg:col('HARGA SATUAN','HARGA'),ds:col('DISKON'),cb:col('CARA BAYAR','SISTEM BAYAR'),cb2:col('BAYAR KE-2','CARA BAYAR 2'),am2:col('JUMLAH BAYAR KE-2','JUMLAH BAYAR 2'),og:col('ONGKIR'),md:col('ECERAN/GROSIR','MODE'),nt:col('NO NOTA','NOTA'),kt:col('KETERANGAN','KET')};
  const out={err:[],warn:[],tx:[],lines:0,miss:{},mirip:{}};if(C.tg<0||C.nm<0||C.q<0||C.hg<0||C.cb<0||C.tk<0){out.err.push({r:1,m:'Judul kolom tidak sesuai template. Pakai file Template Impor Penjualan dan jangan ubah baris judul.'});return out}
  const g=(r,i)=>i<0?'':String(r[i]==null?'':r[i]).trim();const G={};
  for(let r=1;r<rows.length;r++){const R=rows[r]||[];if(!R.some(v=>String(v==null?'':v).trim()))continue;const no=r+1;
    const tk=/atas/i.test(g(R,C.tk))?'Toko Atas':/sport|bawah/i.test(g(R,C.tk))?'Sportsmart':null;if(!tk){out.err.push({r:no,m:'TOKO harus Sportsmart atau Toko Atas'});continue}
    const t=impDate(R[C.tg],C.jm<0?'':R[C.jm]);if(!t){out.err.push({r:no,m:'TANGGAL/JAM tidak terbaca (pakai dd/mm/yyyy dan hh:mm)'});continue}
    const so=S.so&&S.so[tk];const cut=so&&so.start?so.start:new Date(2026,11,27).getTime();if(t>=cut){out.err.push({r:no,m:'Tanggal '+new Date(t).toLocaleDateString('id-ID')+' sudah masuk masa SO/aplikasi baru. Hanya penjualan sebelum SO yang boleh diimpor'});continue}
    const q=num(g(R,C.q)),hg=num(g(R,C.hg)),ds=num(g(R,C.ds));if(q<=0){out.err.push({r:no,m:'QTY harus lebih dari 0'});continue}if(hg<=0){out.err.push({r:no,m:'HARGA SATUAN kosong'});continue}
    const md=/grosir/i.test(g(R,C.md))?'Grosir':'Eceran';let cb=IMP_PAY(g(R,C.cb));if(cb==='TF reguler'&&md==='Grosir'&&!/reguler/i.test(g(R,C.cb)))cb='TF grosir';if(!cb){out.err.push({r:no,m:'CARA BAYAR "'+g(R,C.cb)+'" tidak dikenal (Tunai, QRIS, TF grosir, TF reguler)'});continue}
    const nm=g(R,C.nm);let sku=g(R,C.sku).toUpperCase();if(sku&&!byS[sku]){out.warn.push({r:no,m:'SKU '+sku+' tidak ada di katalog, dicocokkan lewat nama'});sku=''}if(!sku){const f=impFind(nm,hg,tk);if(f){sku=f.sku;if(f.mirip){out.mirip[nm]=byS[sku].n+' ('+sku+')'}}}
    if(!sku){out.miss[nm]=(out.miss[nm]||0)+1}if(!sku&&!nm){out.err.push({r:no,m:'NAMA BARANG kosong'});continue}
    const pic=g(R,C.pic)||'—';if(pic!=='—'&&!(KASIR[tk]||[]).includes(pic))out.warn.push({r:no,m:'PIC "'+pic+'" tidak ada di daftar kasir '+tk+' (tetap diimpor)'});
    const kem=/kem|lusin|slop|pak|box|dus|pack|kodi/i.test(g(R,C.sat));let it;
    if(kem&&sku){const k=units(byS[sku]).find(u=>u.u==='kem');if(k)it={sku,n:'',why:'',q:q*k.isi,p:Math.round(hg/k.isi*100)/100,un:k.n,uq:q,up:hg,isi:k.isi};else out.warn.push({r:no,m:'Satuan kemasan untuk '+nm+' tidak ada di katalog, dihitung per pcs'})}
    if(!it)it={sku,n:sku?'':nm,why:sku?'':nm,q,p:hg};it.hpp=sku?byS[sku].hpp:null;const kt=g(R,C.kt);if(kt)it.why=(it.why&&it.why!==nm?it.why+' · ':sku?'':it.why+' · ')+kt;
    const nt=g(R,C.nt);const key=nt?tk+'|'+dkey(t)+'|N'+nt:tk+'|'+t+'|'+pic+'|'+cb+'|'+md;
    const x=G[key]||(G[key]={key,toko:tk,t,kasir:pic,mode:md,items:[],disc:0,pay:{},rows:[]});x.items.push(it);x.disc+=ds;const og=num(g(R,C.og));if(og>0){x.ong=(x.ong||0)+og;x.pay[cb]=(x.pay[cb]||0)+og}const lt=Math.round((it.uq!=null?it.uq*it.up:it.q*it.p))-ds;x.pay[cb]=(x.pay[cb]||0)+lt;const a2=num(g(R,C.am2));if(a2>0){let c2=IMP_PAY(g(R,C.cb2));if(c2==='TF reguler'&&md==='Grosir'&&!/reguler/i.test(g(R,C.cb2)))c2='TF grosir';if(!c2)out.warn.push({r:no,m:'BAYAR KE-2 "'+g(R,C.cb2)+'" tidak dikenal, jumlah ke-2 diabaikan'});else{x.pay[cb]-=a2;x.pay[c2]=(x.pay[c2]||0)+a2}}x.rows.push(no);if(t<x.t)x.t=t;out.lines++}
  for(const x of Object.values(G)){if(Object.values(x.pay).some(v=>v<0)){out.err.push({r:x.rows[0],m:'JUMLAH BAYAR KE-2 lebih besar dari total nota (baris '+x.rows.join(', ')+'), nota ini dilewati'});continue}for(const k in x.pay)if(!x.pay[k])delete x.pay[k];const total=Object.values(x.pay).reduce((a,b)=>a+b,0)-(x.ong||0);
    out.tx.push({id:'IMP-'+pre(x.toko)+'-'+new Date(x.t).toISOString().slice(2,10).replace(/-/g,'')+'-'+impHash(x.key),toko:x.toko,kasir:x.kasir,t:x.t,kasId:null,mode:x.mode,items:x.items,disc:x.disc,discWhy:x.disc?'Diskon (impor data lama)':'',total,pays:Object.entries(x.pay).map(([m,amt])=>({m,amt})),kemb:0,status:'SELESAI',imp:1,why:'Impor data lama',...(x.ong?{ongkir:x.ong,ongWhy:'Ongkir (data lama)'}:{})})}
  out.tx.sort((a,b)=>a.t-b.t);return out}
function impKasParse(rows){const H=(rows[0]||[]).map(h=>impNorm(h));const col=(...n)=>{for(const x of n){const i=H.indexOf(impNorm(x));if(i>=0)return i}return -1};
  const C={tg:col('TANGGAL','WAKTU'),jm:col('JAM'),tk:col('TOKO'),jn:col('JENIS'),by:col('OLEH','PENYETOR','KASIR','SHIFT'),am:col('JUMLAH','KELUAR','NOMINAL'),kt:col('KETERANGAN','KET')};
  const out={err:[],setor:[],out:[]};if(C.tg<0||C.tk<0||C.jn<0||C.am<0){if(rows.length>1)out.err.push({r:1,m:'Sheet Kas lama: judul kolom tidak sesuai template'});return out}
  const g=(R,i)=>i<0?'':String(R[i]==null?'':R[i]).trim();const seen={};
  for(let r=1;r<rows.length;r++){const R=rows[r]||[];if(!R.some(v=>String(v==null?'':v).trim()))continue;const no=r+1;
    const tk=/atas/i.test(g(R,C.tk))?'Toko Atas':/sport|bawah/i.test(g(R,C.tk))?'Sportsmart':null;if(!tk){out.err.push({r:no,m:'Kas lama: TOKO harus Sportsmart atau Toko Atas'});continue}
    const t=impDate(R[C.tg],C.jm<0?'':R[C.jm]);if(!t){out.err.push({r:no,m:'Kas lama: TANGGAL/JAM tidak terbaca'});continue}
    const so=S.so&&S.so[tk];const cut=so&&so.start?so.start:new Date(2026,11,27).getTime();if(t>=cut){out.err.push({r:no,m:'Kas lama: tanggal sudah masuk masa SO/aplikasi baru'});continue}
    const jn=/setor/i.test(g(R,C.jn))?'setor':/keluar|pengeluaran|biaya|beli|petty/i.test(g(R,C.jn))?'out':null;if(!jn){out.err.push({r:no,m:'Kas lama: JENIS harus Setoran atau Pengeluaran'});continue}
    const amt=num(g(R,C.am));if(amt<=0){out.err.push({r:no,m:'Kas lama: JUMLAH harus lebih dari 0'});continue}
    const by=g(R,C.by),why=g(R,C.kt);let id='IMP-K-'+pre(tk)+'-'+impHash(jn+'|'+tk+'|'+t+'|'+amt+'|'+by+'|'+why);while(seen[id])id+='x';seen[id]=1;
    const rec={id,toko:tk,kasId:null,amt,why:why||(jn==='setor'?'Setoran (data lama)':'Pengeluaran (data lama)'),t,by:by||'—',imp:1};if(jn==='setor'){rec.ok=true;rec.okBy='Data lama'}out[jn].push(rec)}
  return out}
const impSum=T=>{const r={};for(const x of T){const k=x.toko;const o=r[k]||(r[k]={n:0,omzet:0,days:{},from:x.t,to:x.t,m:{}});o.n++;o.omzet+=x.total;o.days[dkey(x.t)]=(o.days[dkey(x.t)]||0)+x.total;o.from=Math.min(o.from,x.t);o.to=Math.max(o.to,x.t);for(const p of x.pays)o.m[p.m]=(o.m[p.m]||0)+p.amt}return r};
V.impCard=()=>{const I=S._imp;const old=S.tx.filter(x=>x.imp);const os=impSum(old);const ok=[...S.setor,...S.out].filter(x=>x.imp);const _okShow=0;
  let h=`<section class="nx-card" id="impCard"><div class="row" style="align-items:center;gap:8px"><h3 style="margin:0">Impor penjualan lama (sebelum SO)</h3><span class="sp"></span><a class="btn s" href="${/\/(baru|lama)\//.test(location.pathname)?'../':''}template/Template_Impor_Penjualan.xlsx" download>Unduh template</a></div>
  <p class="mut" style="margin:6px 0 10px">Untuk rekap omzet 1–26 Des dari spreadsheet lama. Data impor masuk laporan, omzet per PIC, barang terjual dan Excel, tetapi <b>tidak mengubah stok dan kas</b>. Transaksi bertanda "Impor" dan tidak bisa dikoreksi kasir. Unggah file yang sama lagi = data diperbarui, tidak dobel.</p>
  ${(old.length||ok.length)?`<div class="nx-imp-old">${['Sportsmart','Toko Atas'].map(t=>{const o=os[t];const ns=S.setor.filter(x=>x.imp&&x.toko===t).length,no=S.out.filter(x=>x.imp&&x.toko===t).length;if(!o&&!ns&&!no)return '';
    return `<div class="row" style="gap:8px;align-items:center"><span><b>${esc(t)}</b> · sudah diimpor ${o?o.n+' transaksi · '+rp(o.omzet)+' · '+new Date(o.from).toLocaleDateString('id-ID')+'–'+new Date(o.to).toLocaleDateString('id-ID'):'0 transaksi'}${ns||no?' · '+ns+' setoran · '+no+' pengeluaran':''}</span><span class="sp"></span><button class="btn s d" data-a="impdel" data-v="${esc(t)}">Batalkan impor ${esc(t)}</button></div>`}).join('')}</div>`:''}
  <label class="btn" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer">Pilih file Excel (.xlsx)<input type="file" id="impFile" accept=".xlsx,.xls" style="display:none"></label>`;
  if(I){const sm=impSum(I.tx);const days=Object.keys(Object.values(sm).reduce((a,o)=>Object.assign(a,o.days),{})).sort();
    const clash=[];for(const [t,o] of Object.entries(sm))for(const d of Object.keys(o.days)){const n=S.tx.filter(x=>x.toko===t&&!x.imp&&dkey(x.t)===d).length;if(n)clash.push(t+' '+d+' ('+n+' transaksi aplikasi)')}
    h+=`<div class="nx-imp-pv"><div class="mut" style="font-size:13px">File: ${esc(I.file)} · ${I.lines} baris barang terbaca → ${I.tx.length} transaksi</div>
    ${Object.entries(sm).map(([t,o])=>`<div class="nx-imp-t"><div class="row" style="gap:8px;align-items:baseline"><b>${esc(t)}</b><span class="mut">${o.n} transaksi · ${new Date(o.from).toLocaleDateString('id-ID')}–${new Date(o.to).toLocaleDateString('id-ID')}</span><span class="sp"></span><b>${rp(o.omzet)}</b></div>
      <div class="mut" style="font-size:13px">${Object.entries(o.m).map(([m,a])=>m+' '+rp(a)).join(' · ')}</div>
      <details><summary class="mut" style="cursor:pointer;font-size:13px">Omzet per hari (cocokkan dengan spreadsheet lama)</summary><table class="t"><tbody>${Object.entries(o.days).sort().map(([d,a])=>`<tr><td>${d.split('-').reverse().join('/')}</td><td class="r">${rp(a)}</td></tr>`).join('')}</tbody></table></details></div>`).join('')}
    ${clash.length?`<div class="nx-korst wait"><b>Tanggal ini sudah punya transaksi dari aplikasi kasir</b><span>${esc(clash.join(', '))}. Pastikan baris di file bukan penjualan yang sudah diinput di aplikasi, supaya omzet tidak dobel.</span></div>`:''}
    ${I.err.length?`<div class="nx-korst no"><b>${I.err.length} baris dilewati (tidak diimpor)</b><span>${I.err.slice(0,15).map(e=>'Baris '+e.r+': '+esc(e.m)).join('<br>')}${I.err.length>15?'<br>…dan '+(I.err.length-15)+' lagi':''}</span></div>`:''}
    ${Object.keys(I.miss).length?`<div class="nx-korst wait"><b>${Object.keys(I.miss).length} nama barang tidak ketemu di katalog</b><span>Tetap masuk omzet sebagai "Barang belum terdaftar". Kalau mau masuk rekap per barang, isi kolom SKU lalu unggah ulang:<br>${Object.entries(I.miss).slice(0,15).map(([n,c])=>esc(n)+' ('+c+' baris)').join(', ')}${Object.keys(I.miss).length>15?', …':''}</span></div>`:''}
    ${Object.keys(I.mirip).length?`<details><summary class="mut" style="cursor:pointer;font-size:13px">${Object.keys(I.mirip).length} nama dicocokkan otomatis (mirip), cek dulu</summary><div class="mut" style="font-size:13px">${Object.entries(I.mirip).slice(0,60).map(([a,b])=>esc(a)+' → '+esc(b)).join('<br>')}</div></details>`:''}
    ${I.warn.length?`<details><summary class="mut" style="cursor:pointer;font-size:13px">${I.warn.length} catatan lain</summary><div class="mut" style="font-size:13px">${I.warn.slice(0,40).map(e=>'Baris '+e.r+': '+esc(e.m)).join('<br>')}</div></details>`:''}
    ${(I.kas.setor.length||I.kas.out.length)?`<div class="nx-imp-t"><b>Kas lama (sheet Kas lama)</b>${['Sportsmart','Toko Atas'].map(t=>{const a=I.kas.setor.filter(x=>x.toko===t),b=I.kas.out.filter(x=>x.toko===t);return a.length||b.length?`<div class="mut" style="font-size:13px">${t}: ${a.length} setoran ${rp(a.reduce((s,x)=>s+x.amt,0))} · ${b.length} pengeluaran ${rp(b.reduce((s,x)=>s+x.amt,0))}</div>`:''}).join('')}<div class="mut" style="font-size:12px">Hanya catatan laporan, tidak mengubah kas. Setoran langsung berstatus Diterima (data lama).</div></div>`:''}
    <div class="row" style="gap:8px">${(I.tx.length||I.kas.setor.length||I.kas.out.length)?`<button class="btn p" data-a="impsave">Simpan ${[I.tx.length?I.tx.length+' transaksi':'',I.kas.setor.length?I.kas.setor.length+' setoran':'',I.kas.out.length?I.kas.out.length+' pengeluaran':''].filter(Boolean).join(' + ')} ke aplikasi</button>`:''}<button class="btn" data-a="impbatal">Batal</button></div></div>`}
  return h+'</section>'};
const _vaL=V.aLaporan;V.aLaporan=()=>_vaL().replace('</h1></div>','</h1></div><button class="btn s" data-a="impgo" style="align-self:center">⇪ Impor penjualan lama</button>')+V.lapCard(TKS())+V.impCard()+V.pettyCard(TKS());
const _vaP=V.aPenjualan;V.aPenjualan=()=>_vaP().replace('</h1></div>','</h1></div><button class="btn s" data-a="impgo" style="align-self:center">⇪ Impor penjualan lama</button>');
A.impgo=()=>{const go=()=>{const c=document.getElementById('impCard');if(c){c.scrollIntoView({behavior:'smooth',block:'start'});c.classList.add('nx-flash');setTimeout(()=>c.classList.remove('nx-flash'),1600)}};if(!document.getElementById('impCard')){A.nav({dataset:{v:'laporan'}});render();setTimeout(go,60)}else go();return true};
document.addEventListener('change',e=>{if(e.target.id!=='impFile')return;const f=e.target.files&&e.target.files[0];if(!f)return;toast('Membaca file…');
  loadXLSX().then(X=>f.arrayBuffer().then(buf=>{const wb=X.read(buf,{type:'array'});const nm=wb.SheetNames.find(n=>/penjualan/i.test(n))||wb.SheetNames[0];
    const rows=X.utils.sheet_to_json(wb.Sheets[nm],{header:1,raw:true,defval:''});_impIdx=null;const r=impParse(rows);const kn=wb.SheetNames.find(n=>/kas/i.test(n));r.kas=kn?impKasParse(X.utils.sheet_to_json(wb.Sheets[kn],{header:1,raw:true,defval:''})):{err:[],setor:[],out:[]};r.err=r.err.concat(r.kas.err);r.file=f.name;S._imp=r;render();
    setTimeout(()=>{const c=document.getElementById('impCard');if(c)c.scrollIntoView({behavior:'smooth',block:'start'})},50)})).catch(er=>toast('File tidak bisa dibaca: '+(er&&er.message||er)))});
A.impbatal=()=>{S._imp=null};
A.impsave=()=>{const I=S._imp;if(!I||!S.adminOn)return;let n=0,u=0;for(const x of I.tx){const i=S.tx.findIndex(t=>t.id===x.id);if(i>=0){S.tx[i]=x;u++}else{S.tx.push(x);n++}}
  let k=0;for(const c of ['setor','out'])for(const x of (I.kas&&I.kas[c])||[]){const i=S[c].findIndex(t=>t.id===x.id);if(i>=0)S[c][i]=x;else S[c].push(x);k++}
  S._imp=null;toast((n||u?n+' transaksi lama diimpor'+(u?', '+u+' diperbarui':''):'')+(k?(n||u?' · ':'')+k+' catatan kas lama':'')+'. Sedang dikirim ke server, biarkan aplikasi tetap terbuka.')};
MUT_ACTIONS.add('impsave');
A.impdel=b=>{const tk=b.dataset.v;if(!S.adminOn)return;const n=S.tx.filter(x=>x.imp&&x.toko===tk).length,ns=S.setor.filter(x=>x.imp&&x.toko===tk).length,no=S.out.filter(x=>x.imp&&x.toko===tk).length;
  if(!confirm('Batalkan impor data lama '+tk+'?\n\nYang dihapus: '+n+' transaksi, '+ns+' setoran, '+no+' pengeluaran hasil impor (ID IMP-…).\nTransaksi asli dari aplikasi kasir tidak ikut terhapus.\n\nSetelah dibatalkan, file bisa diunggah ulang kapan saja.'))return true;
  S.tx=S.tx.filter(x=>!(x.imp&&x.toko===tk));S.setor=S.setor.filter(x=>!(x.imp&&x.toko===tk));S.out=S.out.filter(x=>!(x.imp&&x.toko===tk));S._imp=null;toast('Impor '+tk+' dibatalkan: '+n+' transaksi'+(ns+no?', '+(ns+no)+' catatan kas':'')+' dihapus. Sedang dikirim ke server.')};
MUT_ACTIONS.add('impdel');

{const _ko=A.koreksi,_re=A.retur;A.koreksi=b=>{const x=S.tx.find(t=>t.id===b.dataset.v);if(x&&x.imp)return err('corErr','Transaksi impor data lama tidak bisa dikoreksi di kasir. Admin perbaiki di file lalu unggah ulang.');return _ko(b)};
 A.retur=b=>{const x=S.tx.find(t=>t.id===b.dataset.v);if(x&&x.imp)return err('corErr','Transaksi impor data lama tidak bisa diretur.');return _re(b)}}
// ---- Koreksi hasil SO setelah dikunci (admin, sampai akhir bulan) ----
const korBatas=tk=>{const b=S.baseT[tk];if(!b)return 0;const d=new Date(b);return new Date(d.getFullYear(),d.getMonth()+1,1).getTime()};
const korList=tk=>((S.baseKor||{})[tk]||[]);
V.korForm=tk=>{const K=S.korSku;if(!K||K.toko!==tk)return '';const x=byS[K.sku];if(!x)return '';const cur=withToko(tk,()=>stock(x.sku));
  const open=now()<korBatas(tk);const L=korList(tk).filter(k=>k.sku===x.sku);
  return `<div class="nx-korf"><div class="row" style="gap:8px;align-items:baseline"><b>Koreksi hasil SO · ${esc(x.n)}</b><span class="mut">${esc(x.sku)}</span><span class="sp"></span><button class="btn s" data-a="korbatal">Tutup</button></div>
  ${open?`<div class="mut" style="font-size:13px">Stok sekarang di sistem: <b>${cur}</b> pcs. Isi stok fisik yang benar SEKARANG (hitung ulang barangnya), sistem menyesuaikan hasil SO dengan selisihnya. Batas koreksi: ${new Date(korBatas(tk)-1).toLocaleDateString('id-ID')}.</div>
  <div class="row" style="gap:8px;flex-wrap:wrap"><label class="l" style="flex:0 0 180px">Stok fisik sekarang<input class="f" id="korKe" inputmode="numeric" placeholder="${cur}"></label><label class="l" style="flex:1 1 260px">Alasan (wajib)<input class="f" id="korWhy" placeholder="mis. salah ketik saat SO, barang di rak lain belum terhitung"></label></div>
  <div id="korErr" class="err"></div><div><button class="btn p" data-a="korsimpan" data-v="${esc(x.sku)}">Simpan koreksi atas nama ${esc(ADM())}</button></div>`
  :`<div class="nx-korst no"><b>Batas koreksi hasil SO sudah lewat</b><span>Sesuai aturan, koreksi hasil SO hanya sampai akhir bulan SO (${new Date(korBatas(tk)-1).toLocaleDateString('id-ID')}). Untuk selisih sesudahnya, lakukan SO ulang.</span></div>`}
  ${L.length?`<div class="mut" style="font-size:13px">Koreksi sebelumnya: ${L.map(k=>`${new Date(k.t).toLocaleDateString('id-ID')} ${hm(k.t)} ${k.dari} → ${k.ke} (${k.d>0?'+':''}${k.d}) oleh ${esc(k.by)}`).join(' · ')}</div>`:''}</div>`};
A.korbuka=b=>{const tk=S.adminToko||S.toko;S.korSku={toko:tk,sku:b.dataset.v};setTimeout(()=>{const f=document.querySelector('[data-t="'+tk+'"] .nx-korf');if(f){f.scrollIntoView({behavior:'smooth',block:'center'});const i=document.getElementById('korKe');if(i)i.focus()}},30)};
A.korbatal=()=>{S.korSku=null};
A.korsimpan=b=>{if(!S.adminOn)return;const K=S.korSku;if(!K)return;const tk=K.toko,sku=b.dataset.v;if(now()>=korBatas(tk))return err('korErr','Batas koreksi sudah lewat.');
  const v=val('korKe');if(v==='')return err('korErr','Isi stok fisik sekarang.');const ke=num(v);const why=val('korWhy');if(!why)return err('korErr','Alasan wajib diisi.');
  const dari=withToko(tk,()=>stock(sku));const d=ke-dari;if(!d)return err('korErr','Sama dengan stok sistem, tidak ada yang dikoreksi.');
  S.base[tk]=S.base[tk]||{};S.base[tk][sku]=(S.base[tk][sku]||0)+d;S.baseKor=S.baseKor||{};(S.baseKor[tk]=S.baseKor[tk]||[]).push({sku,n:byS[sku].n,dari,ke,d,why,by:ADM(),t:now()});
  S.korSku=null;toast('Hasil SO '+byS[sku].n+' dikoreksi '+(d>0?'+':'')+d+' pcs')};
MUT_ACTIONS.add('korsimpan');
V.korLog=tk=>{const L=korList(tk).slice().sort((a,b)=>b.t-a.t);if(!L.length)return '';
  return `<details style="margin-top:10px"><summary class="mut" style="cursor:pointer;font-size:13px">Riwayat koreksi hasil SO (${L.length})</summary><div class="scroll" style="max-height:260px"><table class="t"><thead><tr><th>Waktu</th><th>Barang</th><th class="r">Semula</th><th class="r">Menjadi</th><th class="r">Selisih</th><th>Alasan</th><th>Admin</th></tr></thead><tbody>${L.map(k=>`<tr><td>${new Date(k.t).toLocaleDateString('id-ID')} ${hm(k.t)}</td><td>${esc(k.n||k.sku)}<div class="mut" style="font-size:12px">${esc(k.sku)}</div></td><td class="r">${k.dari}</td><td class="r">${k.ke}</td><td class="r"><b>${k.d>0?'+':''}${k.d}</b></td><td>${esc(k.why)}</td><td>${esc(k.by)}</td></tr>`).join('')}</tbody></table></div></details>`};
// ---- Admin Stock: pantau stok per toko ----
const aMin=x=>/sarung tangan/i.test(x.c||'')?1:5;
const aStockRows=tk=>withToko(tk,()=>{const b=S.baseT[tk];if(!b)return null;return active().map(x=>({x,s:stock(x.sku)}))});
V.aStockMon=(tk,ks)=>{const R=aStockRows(tk);const so=S.so[tk];const b=S.baseT[tk];
  if(!R)return `<p class="mut" style="margin:0">Stok tampil setelah hasil SO toko ini dikunci.${so&&!so.locked?' SO sedang berjalan.':''}</p>`;
  const f=S.asf||'urgent',q=(S.asq||'').toLowerCase().trim(),c=S.asc||'';const minus=R.filter(r=>r.s<0),urg=R.filter(r=>r.s>=0&&r.s<=aMin(r.x)),hab=R.filter(r=>r.s===0);
  const tot=R.reduce((a,r)=>a+Math.max(0,r.s),0);const nil=ks?0:R.reduce((a,r)=>a+(r.s>0&&r.x.hpp?r.s*r.x.hpp:0),0);
  let L=f==='minus'?minus:f==='semua'?R:f==='ada'?R.filter(r=>r.s>0):urg;if(c)L=L.filter(r=>(r.x.c||'')===c);if(q)L=L.filter(r=>q.split(/\s+/).every(w=>(r.x.n+' '+r.x.sku).toLowerCase().includes(w)));
  L=L.slice().sort((a,b)=>f==='semua'||f==='ada'?a.x.n.localeCompare(b.x.n):a.s-b.s);const shown=L.slice(0,400);
  return `<div class="nx-kpis">${kpi('Stok awal',fdate(b),'hasil SO yang dikunci',1)}${kpi('Total stok',tot.toLocaleString('id-ID')+' pcs',R.filter(r=>r.s>0).length+' SKU ada stok')}${kpi('Perlu dipesan',urg.length,hab.length+' habis · sarung tangan ≤ 1, lainnya ≤ 5')}${kpi('Stok minus',minus.length,'perlu dicek ulang')}${nil?kpi('Nilai stok (HPP)',rp(nil),'stok × HPP patokan'):''}</div>
  ${ks?'':V.korForm(tk)}
  <div class="row" style="gap:8px;align-items:center;margin:10px 0 6px"><span class="mut" style="font-size:13px">${L.length} barang${L.length>shown.length?' (tampil '+shown.length+', persempit dengan cari)':''}</span><span class="sp"></span><button class="btn s" data-a="xlsstok" data-v="${esc(tk)}"${ks?' data-k="1"':''}>Unduh stok (Excel)</button></div>
  <div class="scroll" style="max-height:460px"><table class="t"><thead><tr><th>SKU</th><th>Barang</th><th>Kategori</th><th class="r">Stok</th><th>Status</th>${ks?'':'<th></th>'}</tr></thead><tbody>${shown.map(r=>`<tr><td>${esc(r.x.sku)}</td><td>${esc(r.x.n)}</td><td class="mut">${esc(r.x.c||'')}</td><td class="r"><b>${r.s}</b></td><td>${r.s<0?'<span class="chip c-bad">Minus</span>':r.s===0?'<span class="chip c-bad">Habis</span>':r.s<=aMin(r.x)?'<span class="chip c-warn">Pesan</span>':'<span class="chip c-ok">Aman</span>'}${korList(tk).some(k=>k.sku===r.x.sku)?' <span class="chip">dikoreksi</span>':''}</td>${ks?'':`<td class="r"><button class="btn s" data-a="korbuka" data-v="${esc(r.x.sku)}">Koreksi</button></td>`}</tr>`).join('')||'<tr><td colspan="6" class="mut">Tidak ada barang.</td></tr>'}</tbody></table></div>${ks?'':V.korLog(tk)}`};
V.aStockBar=()=>{const f=S.asf||'urgent';const cats=[...new Set(active().map(x=>x.c).filter(Boolean))].sort();
  return `<section class="nx-card"><div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><div class="nx-seg">${[['urgent','Perlu dipesan'],['minus','Minus'],['ada','Ada stok'],['semua','Semua']].map(([k,l])=>`<button data-a="asf" data-v="${k}" class="${f===k?'on':''}">${l}</button>`).join('')}</div>
  <select class="f" id="asc" style="max-width:220px"><option value="">Semua kategori</option>${cats.map(c=>`<option${S.asc===c?' selected':''}>${esc(c)}</option>`).join('')}</select>
  <input class="f" id="asq" value="${esc(S.asq||'')}" placeholder="Cari barang / SKU${S.adminOn?' (berlaku untuk semua toko)':''}" autocomplete="off" style="max-width:320px"></div></section>`};
A.asf=b=>{S.asf=b.dataset.v};
A.xlsstok=b=>{const tk=b.dataset.v;const R=aStockRows(tk);if(!R){toast('Stok toko ini belum ada');return true}
  const ks=b.dataset.k==='1'||!S.adminOn;const st=r=>r.s<0?'Minus':r.s===0?'Habis':r.s<=aMin(r.x)?'Perlu dipesan':'Aman';R.sort((a,b)=>a.x.n.localeCompare(b.x.n));xls('Stok '+tk+' '+new Date(now()).toISOString().slice(0,10),ks?[['SKU','Nama barang','Kategori','Stok (pcs)','Status'],...R.map(r=>[r.x.sku,r.x.n,r.x.c||'',r.s,st(r)])]:[['SKU','Nama barang','Kategori','Stok (pcs)','Status','HPP','Nilai stok'],...R.map(r=>[r.x.sku,r.x.n,r.x.c||'',r.s,st(r),r.x.hpp||'',r.x.hpp&&r.s>0?r.s*r.x.hpp:''])]);return true};
document.addEventListener('input',e=>{if(e.target.id!=='asq')return;S.asq=e.target.value;clearTimeout(window._asqT);window._asqT=setTimeout(()=>{const p=e.target.selectionStart;render();const i=document.getElementById('asq');if(i){i.focus();try{i.setSelectionRange(p,p)}catch(_){}}},250)});
document.addEventListener('change',e=>{if(e.target.id!=='asc')return;S.asc=e.target.value;render()});
// Kasir Stock: pemantauan sama seperti admin (tanpa HPP)
const _vstk=V.stock;V.stock=()=>{const h=_vstk();const i=h.indexOf('<div id="mutasi">');const so=S.so[S.toko];
  const head=`<div class="nx-head"><div><span class="mut">${esc(S.toko)}</span><h1>Stock</h1></div></div>`;
  const mon=so&&!so.locked?`<section class="nx-card"><p class="mut" style="margin:0">Stock opname sedang berjalan (mulai ${hm(so.start)}). Angka stok disembunyikan sampai admin mengunci hasil SO.</p></section>`
    :V.aStockBar()+`<section class="nx-card nx-store"><div class="nx-ch"><h2>Stok ${esc(S.toko)}</h2><span class="mut">stok sekarang = hasil SO − terjual ± keluar/masuk</span></div>${V.aStockMon(S.toko,1)}</section>`;
  return head+mon+(i>=0?h.slice(i):'')};
// ---- Laporan bulanan karyawan (PDF lewat cetak) ----
const LP_SAVE=k=>{try{return JSON.parse(localStorage.getItem('lapkar:'+k)||'{}')}catch(_){return {}}};
const LP_PUT=(k,o)=>{try{localStorage.setItem('lapkar:'+k,JSON.stringify(o))}catch(_){}};
const lpSvgBars=(vals,{h=150,fmt=v=>v,c1='#1F2937',c2='#E8202A',lab})=>{const n=vals.length;if(!n)return '';const W=700,pad=26,bw=Math.max(2,(W-pad)/n*0.7),gap=(W-pad)/n;const mx=Math.max(1,...vals.map(v=>v.a));const top=n>7?52:18;const H=h-top;
  return `<svg viewBox="0 0 ${W} ${h+34}" width="100%" role="img" aria-label="${esc(lab||'grafik')}"><line x1="${pad}" y1="${h}" x2="${W}" y2="${h}" stroke="#ccc"/>${vals.map((v,i)=>{const x=pad+i*gap+(gap-bw)/2,ha=v.a/mx*H,hb=(v.b||0)/mx*H;const cx=x+bw/2;const lab=v.a?(n>7?`<text x="${cx+3}" y="${h-ha-3}" font-size="8" fill="#333" transform="rotate(-90 ${cx+3} ${h-ha-3})">${esc(rpFull(v.a))}</text>`:`<text x="${cx}" y="${h-ha-3}" font-size="9" text-anchor="middle" fill="#333">${esc(rpFull(v.a))}</text>`):'';
    return lab+`<rect x="${x}" y="${h-ha}" width="${bw}" height="${ha}" fill="${c1}" opacity=".22"/>${v.b!=null?`<rect x="${x}" y="${h-hb}" width="${bw}" height="${hb}" fill="${c2}"/>`:''}${n<=31&&(n<=16||i%2===0)?`<text x="${x+bw/2}" y="${h+13}" font-size="10" text-anchor="middle" fill="#555">${esc(v.l)}</text>`:''}`}).join('')}
    <polyline points="${vals.map((v,i)=>(v.t||v.m0||0)>now()?null:(pad+i*gap+gap/2)+','+(h-v.a/mx*H)).filter(Boolean).join(' ')}" fill="none" stroke="#F0A202" stroke-width="1.8" stroke-linejoin="round"/><text x="${pad}" y="10" font-size="10" fill="#555">${esc(fmt(mx))}</text></svg>`};
function lapData(tk,nama,P){const L=TXT(tk).filter(x=>inP(x,P));const st=stats(L);const mine=nama?L.filter(x=>pic(x)===nama):[];const ms=stats(mine);
  const ec=L.filter(x=>x.mode!=='Grosir').reduce((a,x)=>a+x.total,0),gr=L.filter(x=>x.mode==='Grosir').reduce((a,x)=>a+x.total,0);
  const days=[];for(let a=P.a;a<P.b&&days.length<62;){const d=new Date(a);const b=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1).getTime();days.push({l:String(d.getDate()),t:a,a:L.filter(x=>x.t>=a&&x.t<b).reduce((s,x)=>s+x.total,0),b:nama?mine.filter(x=>x.t>=a&&x.t<b).reduce((s,x)=>s+x.total,0):null});a=b}
  const y=new Date(P.a).getFullYear();const months=[];for(let m=0;m<12;m++){const a=new Date(y,m,1).getTime(),b=new Date(y,m+1,1).getTime();const X=TXT(tk).filter(x=>x.t>=a&&x.t<b);months.push({m0:a,l:['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'][m],a:X.reduce((s,x)=>s+x.total,0),b:nama?X.filter(x=>pic(x)===nama).reduce((s,x)=>s+x.total,0):null})}
  const out=S.out.filter(o=>o.toko===tk&&inP(o,P)).sort((a,b)=>a.t-b.t),setor=S.setor.filter(o=>o.toko===tk&&inP(o,P)).sort((a,b)=>a.t-b.t);
  const top=Object.entries(st.items).filter(([k,q])=>q>0).sort((a,b)=>b[1]-a[1]).slice(0,10).map(([k,q])=>({n:nmOf(k),q}));
  const lg={};for(const l of lossOf(tk,P)){const k=(l.what||l.n||l.q||'').trim().toLowerCase();if(!k)continue;const o=lg[k]||(lg[k]={n:(l.what||l.n||l.q).trim(),c:0,last:0,note:[]});o.c++;o.last=Math.max(o.last,l.t);if(l.note&&o.note.length<2)o.note.push(l.note)}
  const loss=Object.values(lg).sort((a,b)=>b.c-a.c);return {L,st,mine,ms,ec,gr,days,months,out,setor,top,loss}}
function lapAuto(d,nama){const D=d.days.filter(x=>x.a>0);const best=D.slice().sort((a,b)=>b.a-a.a)[0],low=D.slice().sort((a,b)=>a.a-b.a)[0];const avg=D.length?d.st.omzet/D.length:0;const sh=d.st.omzet?Math.round(d.ms.omzet/d.st.omzet*100):0;
  const omz=d.st.omzet?`Omzet toko periode ini ${rp(d.st.omzet)} dari ${d.st.n} transaksi, rata-rata ${rp(Math.round(avg))} per hari buka (${D.length} hari).${best?` Omzet tertinggi tanggal ${new Date(best.t).toLocaleDateString('id-ID',{day:'numeric',month:'long'})} (${rp(best.a)})`:''}${low&&low!==best?`, terendah tanggal ${new Date(low.t).toLocaleDateString('id-ID',{day:'numeric',month:'long'})} (${rp(low.a)}).`:'.'} ${nama?`Omzet ${nama} ${rp(d.ms.omzet)} dari ${d.ms.n} transaksi (${sh}% dari omzet toko).`:''}`:'Belum ada transaksi pada periode ini.';
  const stk=d.top.length?`Barang terlaris: ${d.top.slice(0,3).map(t=>t.n+' ('+t.q+' pcs)').join(', ')}.${d.loss.length?` Barang yang paling sering dicari tapi tidak ada: ${d.loss.slice(0,3).map(l=>l.n+' ('+l.c+'×)').join(', ')}.`:''}`:'Belum ada barang terjual pada periode ini.';
  const saran=[];if(d.loss.length)saran.push('Usulkan ke admin pengadaan barang yang sering dicari: '+d.loss.slice(0,3).map(l=>l.n).join(', ')+'.');if(d.top.length)saran.push('Pastikan stok barang terlaris ('+d.top.slice(0,3).map(t=>t.n).join(', ')+') selalu tersedia dan dipajang di depan.');
  if(low&&low!==best)saran.push('Siapkan promosi atau tawarkan barang pelengkap di hari-hari sepi seperti tanggal '+new Date(low.t).getDate()+'.');if(nama&&d.ms.n&&d.st.n)saran.push('Target pribadi bulan depan: naikkan omzet saya di atas '+rp(Math.round(d.ms.omzet*1.1/1000)*1000)+' (+10%).');if(!nama&&d.st.n)saran.push('Target toko bulan depan: omzet di atas '+rp(Math.round(d.st.omzet*1.1/1000)*1000)+' (+10%).');
  return {omz,stk,saran}}
function lapHTML(tk,nama,P,key){const d=lapData(tk,nama,P);const au=lapAuto(d,nama);const sv=LP_SAVE(key);const ed=(k,def)=>`<div class="lp-ed" contenteditable="true" data-k="${k}">${sv[k]!=null?sv[k]:esc(def)}</div>`;
  const alamat=(S.cfg&&S.cfg.alamat&&S.cfg.alamat[tk])||'';const tr=(r)=>`<tr>${r.map((v,i)=>`<td${i&&typeof v==='string'&&/^Rp|^\d/.test(v)?' class="r"':''}>${v}</td>`).join('')}</tr>`;
  const tot=a=>a.reduce((s,o)=>s+(o.amt||0),0);const mf=['Tunai','QRIS','TF grosir','TF reguler'];
  return `<div class="lp-page">
  <header class="lp-hd"><div class="lp-logo">FAOZANSPORT</div><div class="lp-ttl"><b>LAPORAN TOKO FAOZANSPORT</b><span>Laporan ${nama?'karyawan':'bulanan toko'} · ${esc(tk)}</span></div></header>
  <table class="lp-meta"><tr><td>Toko</td><td>${esc(tk)}</td><td>Periode</td><td>${new Date(P.a).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})} – ${new Date(P.b-1).toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}</td></tr><tr><td>Alamat</td><td>${esc(alamat||'—')}</td><td>Disusun oleh</td><td>${nama?`<b>${esc(nama)}</b>`:`<span class="lp-ed lp-in" contenteditable="true" data-k="by">${LP_SAVE(key).by!=null?LP_SAVE(key).by:esc(curKasir()||'')}</span>`} · dibuat ${new Date(now()).toLocaleDateString('id-ID')}</td></tr></table>
  <h2>1. Ringkasan Omzet</h2>
  <div class="lp-kpi"><div><span>Omzet toko</span><b>${rp(d.st.omzet)}</b><small>${d.st.n} transaksi</small></div><div><span>Eceran</span><b>${rp(d.ec)}</b></div><div><span>Grosir</span><b>${rp(d.gr)}</b></div>${nama?`<div class="me"><span>Omzet saya</span><b>${rp(d.ms.omzet)}</b><small>${d.ms.n} transaksi · ${d.ms.pcs} pcs</small></div>`:`<div class="me"><span>Rata-rata / transaksi</span><b>${rp(d.st.n?Math.round(d.st.omzet/d.st.n):0)}</b><small>${d.st.pcs} pcs terjual</small></div>`}</div>
  <h3>Omzet per hari</h3>${lpSvgBars(d.days,{lab:'Omzet per hari',fmt:v=>rp(v)})}<div class="lp-leg"><i class="a"></i>Omzet toko${nama?' <i class="b"></i>Omzet saya':''}</div>
  <h3>Omzet per bulan ${new Date(P.a).getFullYear()}</h3>${lpSvgBars(d.months,{h:110,lab:'Omzet per bulan',fmt:v=>rp(v)})}
  ${ed('omz',au.omz)}
  ${nama?'':`<h3>Omzet per karyawan</h3><table class="lp-t"><thead><tr><th>Karyawan (PIC)</th><th class="r">Transaksi</th><th class="r">Omzet</th><th class="r">% omzet</th></tr></thead><tbody>${Object.entries(d.st.pic).sort((a,b)=>b[1]-a[1]).map(([k,v])=>tr([esc(k),String(d.st.picN[k]||0),rp(v),(d.st.omzet?Math.round(v/d.st.omzet*100):0)+'%'])).join('')||tr(['—','0','Rp 0','0%'])}</tbody></table>`}
  <h3>Per cara bayar</h3><table class="lp-t"><thead><tr><th>Cara bayar</th><th class="r">Toko</th>${nama?'<th class="r">Saya</th>':''}</tr></thead><tbody>${mf.map(m=>tr(nama?[m,rp(d.st.m[m]||0),rp(d.ms.m[m]||0)]:[m,rp(d.st.m[m]||0)])).join('')}${d.st.ong?tr(nama?['Termasuk ongkir (tidak masuk omzet)',rp(d.st.ong),rp(d.ms.ong||0)]:['Termasuk ongkir (tidak masuk omzet)',rp(d.st.ong)]):''}</tbody></table>
  <h3>Pengeluaran kas toko</h3>${d.out.length?`<table class="lp-t"><thead><tr><th>Waktu</th><th>Keterangan</th><th>Oleh</th><th class="r">Jumlah</th></tr></thead><tbody>${d.out.map(o=>tr([new Date(o.t).toLocaleDateString('id-ID')+' '+hm(o.t),esc(o.why||''),esc(o.by||''),rp(o.amt)])).join('')}<tr class="tot"><td colspan="3">Total pengeluaran</td><td class="r">${rp(tot(d.out))}</td></tr></tbody></table>`:'<p class="lp-m">Tidak ada pengeluaran kas.</p>'}
  <h3>Setoran tunai ke kantor</h3>${d.setor.length?`<table class="lp-t"><thead><tr><th>Waktu</th><th>Penyetor</th><th>Keterangan</th><th>Status</th><th class="r">Jumlah</th></tr></thead><tbody>${d.setor.map(o=>tr([new Date(o.t).toLocaleDateString('id-ID')+' '+hm(o.t),esc(o.by||''),esc(o.why||''),o.ok?'Diterima'+(o.okBy?' ('+esc(o.okBy)+')':''):'Menunggu',rp(o.amt)])).join('')}<tr class="tot"><td colspan="4">Total setoran</td><td class="r">${rp(tot(d.setor))}</td></tr></tbody></table>`:'<p class="lp-m">Tidak ada setoran.</p>'}
  <h2>2. Catatan Stok Barang</h2>
  <h3>Barang terlaris (pcs)</h3>${d.top.length?`<div class="lp-hb">${d.top.map(t=>`<div><span>${esc(t.n)}</span><i style="width:${Math.round(t.q/d.top[0].q*100)}%"></i><b>${t.q}</b></div>`).join('')}</div>`:'<p class="lp-m">Belum ada.</p>'}
  ${ed('stk',au.stk)}
  <h3>Barang yang dicari (loss sale)</h3>${d.loss.length?`<table class="lp-t"><thead><tr><th>Barang dicari</th><th class="r">Kali</th><th>Terakhir</th><th>Catatan</th></tr></thead><tbody>${d.loss.slice(0,25).map(l=>tr([esc(l.n),String(l.c),new Date(l.last).toLocaleDateString('id-ID'),esc(l.note.join('; '))])).join('')}</tbody></table>`:'<p class="lp-m">Tidak ada loss sale.</p>'}
  <h2>3. Evaluasi</h2><p class="lp-m">Diisi karyawan: apa yang sudah berjalan baik, kendala, dan masukan untuk toko.</p>${ed('eval','')}
  <h2>Rencana bulan depan</h2><p class="lp-m">Saran otomatis:</p><ul class="lp-ul">${au.saran.map(x=>`<li>${esc(x)}</li>`).join('')||'<li>—</li>'}</ul><p class="lp-m">Rencana saya:</p>${ed('plan','')}
  <footer class="lp-ft">Kasir Faozansport · laporan dibuat otomatis dari aplikasi kasir · tanpa HPP/laba</footer></div>`}
function lapOpen(tk,nama){const P=period();const key=tk+'|'+(nama||'TOKO')+'|'+dkey(P.a)+'|'+dkey(P.b-1);let ov=document.getElementById('lapView');if(!ov){ov=document.createElement('div');ov.id='lapView';document.body.appendChild(ov)}
  ov.innerHTML=`<div class="lp-bar"><b>Laporan ${esc(nama||tk)} · ${esc(P.label)}</b><span class="sp"></span><span class="lp-hint">Teks bergaris putus-putus bisa diketik/diedit langsung.</span><button class="btn p" id="lpPrint">Unduh PDF / Cetak</button><button class="btn" id="lpClose">Tutup</button></div><div class="lp-wrap">${lapHTML(tk,nama,P,key)}</div>`;
  ov.style.display='block';document.body.classList.add('lp-on');ov.scrollTop=0;
  ov.querySelectorAll('.lp-ed').forEach(e=>e.addEventListener('input',()=>{const o=LP_SAVE(key);o[e.dataset.k]=e.innerHTML;LP_PUT(key,o)}));
  ov.querySelector('#lpClose').onclick=()=>{ov.style.display='none';document.body.classList.remove('lp-on')};
  ov.querySelector('#lpPrint').onclick=()=>{const t=document.title;document.title='Laporan '+(nama?nama+' ':'')+tk+' '+dkey(P.a).slice(0,7);window.print();setTimeout(()=>document.title=t,500)}}
V.lapCard=(tks)=>{const P=period();const st=S.lapSel||{};const tk=tks.includes(st.tk)?st.tk:tks[0];
  return `<section class="nx-card" id="lapCard"><div class="nx-ch"><h2>Laporan bulanan toko (PDF)</h2><span class="mut">${esc(P.label)} · ganti periode di atas (Bulan ini / Bulan lalu / Pilih tanggal)</span></div>
  ${tks.length>1?`<div class="nx-who light" role="group" aria-label="Toko">${tks.map(t=>`<button data-a="lpsel" data-f="tk" data-v="${esc(t)}" class="${t===tk?'on':''}">${esc(t)}</button>`).join('')}</div>`:''}
  <p class="mut" style="margin:8px 0">Isi: ringkasan omzet toko (grafik per hari dan per bulan), omzet per karyawan, per cara bayar, pengeluaran kas, setoran, barang terlaris, barang dicari, evaluasi, rencana bulan depan. Tanpa HPP/laba.</p>
  <button class="btn p" data-a="lpbuka" data-t="${esc(tk)}" data-v="">Buat laporan ${esc(tk)}</button></section>`};
A.lpsel=b=>{S.lapSel=Object.assign(S.lapSel||{},{[b.dataset.f]:b.dataset.v})};
A.lpbuka=b=>{lapOpen(b.dataset.t,b.dataset.v);return true};
const _vlK=V.laporanK;V.laporanK=()=>_vlK()+V.lapCard([S.toko]);
// ---- Cegah tambah dobel saat ketuk item (ketukan ganda / layar belum selesai update) ----
{let _lastAdd={v:'',t:0};document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a="add"]');if(!b)return;const t=performance.now();
  if(b.dataset.v===_lastAdd.v&&t-_lastAdd.t<450){e.stopImmediatePropagation();e.preventDefault();return}_lastAdd={v:b.dataset.v,t}},true)}
const _vkB=V.kasir;V.kasir=()=>{let h=_vkB();const q={};for(const l of S.cart||[])if(l.sku){const u=units(byS[l.sku]||{}).find(x=>x.u===(l.u||'pcs'));q[l.sku]=(q[l.sku]||0)+l.q*((u&&u.isi)||1)}
  for(const k in q)h=h.split(`data-a="add" data-v="${k}">`).join(`data-a="add" data-v="${k}"><span class="nx-inc" aria-label="${q[k]} pcs di keranjang">${q[k]}</span>`);return h};
// Rekap cash per periode: sisa awal (kas awal pertama di periode) + tunai − pengeluaran − setoran ± selisih tutup kas
function cashRekap(tk,P){const K=[...S.closes.filter(c=>c.toko===tk).map(c=>({id:c.kasId,t:c.buka,modal:c.modal,d:c.d||0,closed:1})),...(S.kas&&S.kas[tk]?[{id:S.kas[tk].id,t:S.kas[tk].t,modal:S.kas[tk].modal,d:0,closed:0}]:[])].filter(k=>k.t>=P.a&&k.t<P.b).sort((a,b)=>a.t-b.t);
  if(!K.length)return null;const ids=new Set(K.map(k=>k.id));const tun=TXT(tk).filter(x=>ids.has(x.kasId)).reduce((a,x)=>a+x.pays.filter(p=>p.m==='Tunai').reduce((b,p)=>b+p.amt,0),0);
  const out=S.out.filter(o=>o.toko===tk&&ids.has(o.kasId)).reduce((a,o)=>a+o.amt,0),set=S.setor.filter(o=>o.toko===tk&&ids.has(o.kasId)).reduce((a,o)=>a+o.amt,0);
  // kas awal shift berikutnya biasanya = uang laci shift sebelumnya; selisih antara keduanya dihitung sebagai penyesuaian
  const sel=K.filter(k=>k.closed).reduce((s,k)=>s+k.d,0);const last=K[K.length-1];const open=!last.closed;
  const lc=open?null:S.closes.find(z=>z.kasId===last.id);const end=open?kasSys(S.kas[tk]):(lc?lc.fis:0);const adj=end-(K[0].modal+tun-out-set+sel);
  return {t0:K[0].t,awal:K[0].modal,tun,out,set,sel,adj,end,open}}
// Pendapatan per PIC per hari
V.picHari=(L,names)=>{if(!L.length||!names.length)return '';const D={};for(const x of L){const d=dkey(x.t);const o=D[d]||(D[d]={});const k=pic(x);o[k]=(o[k]||0)+x.total;o._=(o._||0)+x.total;o['#'+k]=(o['#'+k]||0)+(x.status!=='PEMBALIK'?1:0)}
  const days=Object.keys(D).sort().reverse();if(days.length<1)return '';const fd=d=>{const [y,m,a]=d.split('-');return new Date(+y,+m-1,+a).toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short'})};
  return `<div class="nx-pich"><div class="row" style="align-items:center;gap:8px;margin:12px 0 6px"><b style="font-size:14px">Per hari</b><span class="sp"></span><button class="btn s" data-a="xlspich">Unduh Excel</button></div>
  <div class="scroll" style="max-height:340px"><table class="t"><thead><tr><th>Tanggal</th>${names.map(k=>`<th class="r">${esc(k)}</th>`).join('')}<th class="r">Total</th></tr></thead><tbody>${days.map(d=>{const o=D[d];const mx=Math.max(...names.map(k=>o[k]||0));return `<tr><td>${fd(d)}</td>${names.map(k=>`<td class="r${o[k]&&o[k]===mx&&names.length>1?' nx-pmx':''}">${o[k]?rp(o[k]):'<span class="mut">—</span>'}${o['#'+k]?`<div class="mut" style="font-size:11px">${o['#'+k]} trx</div>`:''}</td>`).join('')}<td class="r"><b>${rp(o._)}</b></td></tr>`}).join('')}</tbody></table></div></div>`};
A.xlspich=()=>{const P=period();const L=TX().filter(x=>inP(x,P));const st=stats(L);const names=Object.keys(st.pic).sort((a,b)=>st.pic[b]-st.pic[a]);const D={};for(const x of L){const d=dkey(x.t);const o=D[d]||(D[d]={});o[pic(x)]=(o[pic(x)]||0)+x.total}
  xls('Pendapatan per PIC per hari '+S.toko+' '+P.label,[['Tanggal',...names,'Total'],...Object.keys(D).sort().map(d=>[d.split('-').reverse().join('/'),...names.map(k=>D[d][k]||0),names.reduce((s,k)=>s+(D[d][k]||0),0)]),['TOTAL',...names.map(k=>st.pic[k]),st.omzet]]);return true};
// ---- Admin: sisa uang cash tiap toko ----
const cashNowOf=tk=>{const K=S.kas&&S.kas[tk];if(K)return {v:kasSys(K),open:1,t:K.t,by:K.by,modal:K.modal};const c=(S.closes||[]).filter(x=>x.toko===tk).sort((a,b)=>b.t-a.t)[0];return c?{v:c.fis,open:0,t:c.t,by:c.by}:null};
V.cashCards=tks=>{const L=tks.map(tk=>{const c=cashNowOf(tk);const ps=S.setor.filter(s=>s.toko===tk&&!s.ok);const pend=ps.reduce((a,s)=>a+s.amt,0);
    return kpi('Sisa cash · '+esc(tk),c?rp(c.v):'—',c?(c.open?'kas buka · '+esc(c.by)+' sejak '+hm(c.t)+' · uang yang harus ada di laci':'kas tutup · uang fisik saat tutup kas '+fdate(c.t)+' '+hm(c.t)+' ('+esc(c.by)+')')+(pend?' · setoran menunggu diterima '+rp(pend):''):'belum ada kas',1)});
  const tot=tks.map(cashNowOf).reduce((a,c)=>a+(c?c.v:0),0);
  return `<div class="nx-kpis nx-cashrow">${L.join('')}${tks.length>1?kpi('Total sisa cash kedua toko',rp(tot),'belum disetor ke kantor'):''}</div>`};
{const _vaPc=V.aPenjualan;V.aPenjualan=()=>{const h=_vaPc();const i=h.indexOf('<div class="nx-kpis');return i<0?h:h.slice(0,i)+V.cashCards(TKS())+h.slice(i)}}
{const _vwA=V.widget;V.widget=()=>{const h=_vwA();if(!S.adminOn)return h;const i=h.indexOf('<div class="nx-g2">');const c=V.cashCards(TKS());return i<0?h+c:h.slice(0,i)+c+h.slice(i)}}
// ---- Status transaksi: normal / dikoreksi / pembalik / input ulang ----
const txKind=x=>x.status==='PEMBALIK'?'rev':(x.status==='DIKOREKSI'||x.status==='DIRETUR')?'kor':/^MENUNGGU/.test(x.status||'')?'wait':(x.ulangDari||x.retFrom)?'ulang':'ok';
const txCls=x=>({rev:'nx-tx-rev',kor:'nx-tx-kor',wait:'nx-tx-wait',ulang:'nx-tx-ulang',ok:''})[txKind(x)];
const txSt=(x,L)=>{const k=txKind(x);const all=S.tx;
  if(k==='rev')return `<span class="chip c-bad">Pembalik</span><small class="nx-txref">membatalkan <b>${esc(x.refId||'')}</b>${x.ref&&/^Retur/.test(x.ref)?' (retur)':''}${x.why?' · '+esc(x.why):''}</small>`;
  if(k==='kor'){const r=all.find(t=>t.refId===x.id);const u=all.find(t=>t.ulangDari===x.id||t.retFrom===x.id);return `<span class="chip c-warn">${x.status==='DIRETUR'?'Diretur':'Dikoreksi'}</span><small class="nx-txref">${r?'pembalik <b>'+esc(r.id)+'</b>':''}${u?' · input ulang <b>'+esc(u.id)+'</b>':''}</small>`}
  if(k==='wait')return `<span class="chip c-warn">Menunggu koreksi</span>`;
  if(k==='ulang')return `<span class="chip c-info">Input ulang</span><small class="nx-txref">${x.ulangDari?'pengganti <b>'+esc(x.ulangDari)+'</b>':'tukar barang dari <b>'+esc(x.retFrom)+'</b>'}</small>`;
  return `<span class="chip c-ok">Selesai</span>`};
A.atf=b=>{S.atf=b.dataset.v};
{const _ku=A.korulang;A.korulang=b=>{const r=_ku(b);if(S.cart.length)S.korFrom=b.dataset.v;return r};
 const _by=A.bayar;A.bayar=b=>{const n0=S.tx.length,kf=S.korFrom;const r=_by(b);if(S.tx.length>n0&&kf){S.tx[S.tx.length-1].ulangDari=kf;S.korFrom=null}return r}}
// ---- Hapus riwayat petty cash (pengeluaran manual + impor Kas lama), bayar kurir ongkir tetap ----
const pettyOf=tk=>S.out.filter(o=>o.toko===tk&&!o.ongkir&&!o.imp);
V.pettyCard=tks=>{const L=tks.map(tk=>[tk,pettyOf(tk)]).filter(([t,a])=>a.length);if(!L.length)return '';
  return `<section class="nx-card" id="pettyCard"><div class="nx-ch"><h2>Petty cash yang diinput di kasir</h2><span class="mut">petty cash sekarang dicatat di luar aplikasi</span></div>
  ${L.map(([tk,a])=>`<div class="row" style="gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)"><span><b>${esc(tk)}</b> · ${a.length} catatan · ${rp(a.reduce((s,o)=>s+o.amt,0))}</span><span class="sp"></span><button class="btn s d" data-a="pettydel" data-v="${esc(tk)}">Hapus riwayat ${esc(tk)}</button></div>
    <details><summary class="mut" style="cursor:pointer;font-size:13px">Lihat catatannya</summary><div class="mut" style="font-size:13px">${a.slice().sort((x,y)=>y.t-x.t).slice(0,60).map(o=>fdate(o.t)+' '+hm(o.t)+' · '+esc(o.why||'')+' · '+esc(o.by||'')+' · '+rp(o.amt)).join('<br>')}</div></details>`).join('')}
  <p class="mut" style="font-size:12px;margin:8px 0 0">Yang dihapus hanya petty cash yang diinput di kasir. Riwayat hasil <b>upload/impor Kas lama</b> dan <b>bayar kurir dari ongkir</b> tidak ikut dihapus. Penghapusan tidak bisa dibatalkan.</p></section>`};
A.pettydel=b=>{const tk=b.dataset.v;if(!S.adminOn)return;const a=pettyOf(tk);if(!a.length)return true;
  if(!confirm('Hapus '+a.length+' catatan petty cash '+tk+' ('+rp(a.reduce((s,o)=>s+o.amt,0))+')?\n\nRiwayat hasil upload/impor dan bayar kurir dari ongkir tidak ikut dihapus.\nPenghapusan ini permanen dan tidak bisa dibatalkan.'))return true;
  const ids=new Set(a.map(o=>o.id));S.out=S.out.filter(o=>!ids.has(o.id));toast(a.length+' catatan petty cash '+tk+' dihapus. Sedang dikirim ke server.')};
MUT_ACTIONS.add('pettydel');
// ---- aksi ----
const stampAdm=()=>{const n=ADM(),t0=now()-15000;for(const s of S.setor)if(s.ok&&!s.okBy)s.okBy=n;for(const c of S.closes)if(c.ok&&!c.okBy)c.okBy=n;for(const p of S.pending){if(p.done&&!p.okBy)p.okBy=n;if(p.done&&!p.res)p.res='DISETUJUI'};for(const m of S.mut)if((m.st==='SETUJU'||m.st==='TOLAK')&&(m.okBy==='Admin'||!m.okBy)&&(m.okT||0)>t0)m.okBy=n};
for(const a of MUT_ACTIONS){const f=A[a];if(f)A[a]=b=>{const r=f(b);if(S.adminOn)stampAdm();return r}}
Object.assign(A,{
  hometab:b=>{S.homeTab=b.dataset.v;setTimeout(()=>{const e=document.getElementById('adminPw');if(e)e.focus()},30)},noop:()=>true,
  hometoko:b=>{if(S.dev&&S.dev.jenis==='ADMIN'&&TOKO_LIST.includes(b.dataset.v)){S.toko=b.dataset.v;S.cart=[];_stk=null}S.front='kasir';S.view='kasir'},
  kstoko:b=>{if(S.cart&&S.cart.length){toast('Selesaikan atau kosongkan keranjang dulu.');return true}S.toko=b.dataset.v;_stk=null;S.view='kasir'},
  nav:b=>{const v=b.dataset.v;if(S.adminOn)S.aview=v;else S.view=v;S.modal=null;S.soItem=null;if(b.dataset.s)S.scrollTo=b.dataset.s;else window.scrollTo(0,0)},
  nxback:()=>{if(S.adminOn){if((S.aview||'widget')!=='widget'){S.aview='widget';return}S.front='home';A.adminkeluar();return}const m=curMenu();if(m!=='kasir'&&curKas()){S.view='kasir';return}S.front='home'},
  per:b=>{S.per={...(S.per||{}),k:b.dataset.v}},perset:()=>{S.per={k:'custom',a:val('perA'),b:val('perB')}},
  ftk:b=>{S.ftk=b.dataset.v},atab:b=>{S.atab=b.dataset.v},sf:b=>{S.sf=b.dataset.v},
  txopen:b=>{S.open=S.open||{};S.open[b.dataset.v]=!S.open[b.dataset.v]},
  admname:b=>{S.admName=b.dataset.v;toast('Masuk sebagai admin '+b.dataset.v)},admpick:b=>{S.admPick=b.dataset.v;S.admName=b.dataset.v},
  appupd:()=>{toast('Memuat versi terbaru…');(navigator.serviceWorker&&navigator.serviceWorker.getRegistration?navigator.serviceWorker.getRegistration().then(r=>r&&r.update()):Promise.resolve()).finally(()=>setTimeout(()=>location.reload(),400));return true},
  xlsjual:()=>{const P=period();const st=stats(TX().filter(x=>inP(x,P)));xls('Barang terjual '+S.toko,[['Barang','SKU','Pcs'],...Object.entries(st.items).sort((a,b)=>b[1]-a[1]).map(([k,q])=>[nmOf(k),k.startsWith('?')?'':k,q])]);return true},
  xlslap:()=>{const P=period();const tks=S.adminOn?TKS():[S.toko];const L=tks.flatMap(tk=>TXT(tk).filter(x=>inP(x,P)));const days={};for(const x of L){const k=dkey(x.t)+'|'+x.toko;days[k]=days[k]||[dkey(x.t),x.toko,0,0,0,0,0,0];const d=days[k];if(x.status!=='PEMBALIK')d[2]++;d[3]+=x.total;for(const p of x.pays){const i={'Tunai':4,'QRIS':5,'TF grosir':6,'TF reguler':7}[p.m];if(i)d[i]+=p.amt}}
    const pics={};for(const x of L){const k=x.toko+'|'+pic(x);pics[k]=pics[k]||[x.toko,pic(x),0,0];if(x.status!=='PEMBALIK')pics[k][2]++;pics[k][3]+=x.total}
    xls('Laporan '+tks.join('+')+' '+P.label,[['Tanggal','Toko','Transaksi','Omzet','Tunai','QRIS','TF grosir','TF reguler'],...Object.values(days).sort((a,b)=>a[0]<b[0]?-1:1)],[['Toko','PIC','Transaksi','Omzet'],...Object.values(pics)],'Per PIC');return true},
  xlsadm:()=>{const P=period();const tks=TKS();const L=tks.flatMap(tk=>TXT(tk).filter(x=>inP(x,P))).sort((a,b)=>a.t-b.t);
    const T=[['No. struk','Tanggal','Jam','Toko','PIC','Kasir shift','Jenis','Total','Tunai','QRIS','TF grosir','TF reguler','Status','Ref','ACC oleh']];
    for(const x of L){const m=k=>x.pays.filter(p=>p.m===k).reduce((a,p)=>a+p.amt,0);const a=accOf(x.id);T.push([x.id,dkey(x.t),hm(x.t),x.toko,pic(x),(S.kas[x.toko]&&S.kas[x.toko].id===x.kasId?S.kas[x.toko].by:''),x.mode||'',x.total,m('Tunai'),m('QRIS'),m('TF grosir'),m('TF reguler'),x.status,x.ref||'',a&&a.on?a.by:''])}
    const I=[['No. struk','Tanggal','Toko','PIC','SKU','Barang','Kategori','Satuan','Qty (pcs)','Harga/pcs','Total','HPP/pcs','Laba']];
    for(const x of L)for(const i of x.items){const c=byS[i.sku];I.push([x.id,dkey(x.t),x.toko,pic(x),i.sku||'',c?c.n:i.n||'',c?c.c:'Belum terdaftar',i.un||'pcs',i.q,i.p,lt(i),i.hpp??'',i.hpp!=null?lt(i)-i.q*i.hpp:''])}
    xls('Transaksi '+tks.join('+')+' '+P.label,T,I,'ITEM');return true}
});
function xls(name,rows,rows2,name2){loadXLSX().then(X=>{const wb=X.utils.book_new();X.utils.book_append_sheet(wb,X.utils.aoa_to_sheet(rows),'Data');if(rows2)X.utils.book_append_sheet(wb,X.utils.aoa_to_sheet(rows2),name2||'Data 2');X.writeFile(wb,name.replace(/[^\w +-]/g,'').trim()+'.xlsx')}).catch(()=>toast('Gagal membuat file Excel'))}

// pilih toko dari data-t (admin)
document.addEventListener('click',e=>{const b=e.target.closest('[data-t]');if(b&&S.adminOn)S.adminToko=b.dataset.t},true);
// ACC centang
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.acc){if(!S.adminOn){t.checked=!t.checked;return}const before=flat();const id=t.dataset.acc;let a=accOf(id);if(!a){a={id,toko:t.dataset.tk};S.acc.push(a)}a.on=t.checked;a.by=ADM();a.t=now();const ops=diffOps(before,flat());if(ops.length)enqueue(ops);render()}
  if(t.id==='sq'){S.sq=t.value;render()}});
const _adm=A.admin;A.admin=b=>{S.aview=S.aview||'widget';S.ftk=S.ftk||'all';return _adm(b)};
const _am=A.adminmasuk;if(_am)A.adminmasuk=b=>{S.admName=S.admPick||ADMINS()[0];S.aview='widget';return _am(b)};
// Daftarkan perangkat: pilihan Admin
const _vdaf=V.daftar;V.daftar=()=>{let h=_vdaf();h=h.replace(/<small>Pendaftaran perangkat[^<]*<\/small>/,'');const R=S.reg||{};const adm=R.jenis==='ADMIN';
  h=h.replace(`<button data-a="dvset" data-f="jenis" data-v="SO" class="${R.jenis==='SO'?'on':''}">HP Stock Opname karyawan</button>`,`$&<button data-a="dvset" data-f="jenis" data-v="ADMIN" class="${adm?'on':''}">${ic('lock',14)} Admin</button>`);
  const tk=h.indexOf('<div class="hm-lbl">Toko</div>');
  if(tk>=0){const segEnd=h.indexOf('</div>',h.indexOf('<div class="hm-seg">',tk))+6;
    h=h.slice(0,segEnd-6)+`<button data-a="dvset" data-f="toko" data-v="Admin" class="${adm?'on':''}">Admin · kedua toko</button>`+h.slice(segEnd-6)}
  h=h.replace('<button class="btn sop-cancel" data-a="dvadmin" style="min-height:48px">Saya admin (masuk dengan password)</button>','');
  if(adm){const a=h.indexOf('<div id="dvErr"');const b=h.indexOf('<section class="card"',a);
    if(a>=0&&b>a)h=h.slice(0,a)+`<section class="card" style="display:flex;flex-direction:column;gap:10px;text-align:left"><b>Daftar sebagai perangkat admin</b><p class="mut" style="margin:0;font-size:13px">Perangkat admin langsung aktif setelah password benar, tidak perlu persetujuan. Bisa memantau dan membuka kasir kedua toko.</p><div class="nx-who light" role="group" aria-label="Nama admin">${ADMINS().map(n=>`<button data-a="admpick" data-v="${esc(n)}" class="${n===(S.admPick||ADMINS()[0])?'on':''}">${esc(n)}</button>`).join('')}</div><label class="l"><span style="display:flex;align-items:center;gap:6px">${ic('lock',14)} Password admin (sama untuk semua admin)</span><input class="f hi" id="adminPw" type="password" autocomplete="current-password"></label><div id="apErr" class="err"></div><button class="btn d" data-a="adminmasuk" style="min-height:52px">Daftar &amp; masuk sebagai ${esc(S.admPick||ADMINS()[0])}</button></section>`+h.slice(b)}
  return h};
const _dvset=A.dvset;A.dvset=b=>{const f=b.dataset.f,v=b.dataset.v;S.reg=S.reg||{};
  if((f==='jenis'&&v==='ADMIN')||(f==='toko'&&v==='Admin')){S.reg.jenis='ADMIN';S.reg.toko='Admin';S.reg.nama='';return}
  if(f==='jenis'&&S.reg.jenis==='ADMIN')S.reg.toko='';if(f==='toko'&&S.reg.jenis==='ADMIN')S.reg.jenis='';return _dvset(b)};
