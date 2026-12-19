(function(){
'use strict';
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>Array.from((r||document).querySelectorAll(s));
const azHareket=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const guvenli=(ad,fn)=>{try{fn();}catch(e){console.error('[defter] '+ad,e);}};
const el=(etiket,sinif,metin)=>{const e=document.createElement(etiket);if(sinif)e.className=sinif;if(metin!=null)e.textContent=metin;return e;};
const tr=(n,k)=>n.toLocaleString('tr-TR',k==null?undefined:{minimumFractionDigits:k,maximumFractionDigits:k});

const AYAR=window.AFI_AYARLAR||{};

/* ---------- marka ve adlar (ayarlar.js) ---------- */
guvenli('marka',()=>{
  const kurum=AYAR.kurum||'afi', ad=AYAR.siteAdi||'Yapay Zekâ Defteri';
  const deger={siteAdi:ad,altBaslik:AYAR.altBaslik||'6. sınıftan liseye',siteAdiTam:kurum+' '+ad,kurumSatiri:kurum==='afi'?'Bir afi projesi.':'Bir afi projesi; '+kurum+' için düzenlendi.'};
  $$('[data-ayar]').forEach(e=>{const v=deger[e.dataset.ayar];if(v)e.textContent=v;});
  document.title=kurum+' '+ad;
});

/* ---------- seviye ---------- */
const SEV='afi-yzd-seviye';
let seviye=[1,2,3].includes(Number(AYAR.varsayilanSeviye))?Number(AYAR.varsayilanSeviye):2;
const seviyeDinle=[];
function seviyeUygula(n,kaydet){
  seviye=n;
  $$('details.kat').forEach(d=>{d.open=Number(d.dataset.kat)<=n;});
  $$('input[data-seviye]').forEach(r=>{r.checked=Number(r.value)===n;});
  seviyeDinle.forEach(f=>f(n));
  if(kaydet){try{localStorage.setItem(SEV,String(n));}catch(e){}}
}
guvenli('seviye',()=>{
  let n=seviye;
  try{const k=Number(localStorage.getItem(SEV));if(k>=1&&k<=3)n=k;}catch(e){}
  $$('input[data-seviye]').forEach(r=>r.addEventListener('change',()=>{
    if(!r.checked)return;
    const capa=r.closest('.yan')?$$('main h2').find(h=>h.getBoundingClientRect().top>=0):null;
    const once=capa?capa.getBoundingClientRect().top:0;
    seviyeUygula(Number(r.value),true);
    if(capa)window.scrollBy(0,capa.getBoundingClientRect().top-once);
  }));
  seviyeUygula(n,false);
});

/* ---------- ilk alıştırma ---------- */
guvenli('ilk',()=>{
  const kok=$('#ilk');if(!kok)return;
  const dugmeler=$$('.cumle',kok);
  const toplam=dugmeler.filter(b=>b.dataset.yanlis==='1').length;
  let bulunan=0;
  dugmeler.forEach(b=>b.addEventListener('click',()=>{
    if(b.dataset.durum)return;
    const yanlis=b.dataset.yanlis==='1';
    b.dataset.durum=yanlis?'yanlis':'dogru';
    const g=b.parentElement.querySelector('.geri');if(g)g.hidden=false;
    if(yanlis){
      bulunan++;
      const w=b.offsetWidth+13,h=b.offsetHeight+5,x=w/100,y=h/100;
      const p=[[3,56],[1,14],[38,2],[66,4],[92,6],[100,26],[98,52],[96,84],[66,98],[40,96],[16,94],[0,78],[5,46]].map(q=>(q[0]*x).toFixed(1)+' '+(q[1]*y).toFixed(1));
      b.insertAdjacentHTML('beforeend','<svg class="daire" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M'+p[0]+'C'+p.slice(1,4).join(' ')+'C'+p.slice(4,7).join(' ')+'C'+p.slice(7,10).join(' ')+'C'+p.slice(10,13).join(' ')+'"/></svg>');
    }
    $('#ilk-durum').textContent=bulunan+' / '+toplam+' yanlış bulundu';
    if(bulunan===toplam){$('#ilk-son').hidden=false;if(window.PUAN)PUAN.kaydet('ilk',20);}
  }));
});

/* ---------- ders 1: kural mı örnek mi ---------- */
guvenli('ayir',()=>{
  const satirlar=$$('#ayir .ayir li');let dogru=0;
  satirlar.forEach(li=>{
    const kutu=el('span','dugmeler');
    [['kural','Kural yeter'],['ornek','Örnek gerekir']].forEach(([deger,yazi])=>{
      const b=el('button','dugme',yazi);b.type='button';
      b.addEventListener('click',()=>{
        if(li.dataset.bitti)return;li.dataset.bitti='1';
        const iyi=deger===li.dataset.c;
        b.dataset.durum=iyi?'dogru':'yanlis';
        $$('button',kutu).forEach(d=>{d.disabled=d!==b;});
        if(iyi)dogru++;
        li.appendChild(el('span','ack',(iyi?'Doğru. ':'Bir daha bak. ')+li.dataset.a));
        $('#ayir-durum').textContent=dogru+' / '+satirlar.length+' doğru';
        if(satirlar.every(x=>x.dataset.bitti)&&window.PUAN)PUAN.kaydet('d1-ayir',dogru*10);
      });
      kutu.appendChild(b);
    });
    li.appendChild(kutu);
  });
});

/* ---------- ders 2: en yakın komşu ---------- */
guvenli('knn',()=>{
  const tuval=$('#knn-tuval');if(!tuval)return;
  const c=tuval.getContext('2d');
  const W=640,H=420,M={l:64,r:14,t:14,b:50};
  const X0=0.7,X1=1.7,Y0=100,Y1=260,K=3;
  const TOHUM=[[.85,150,'E'],[.9,172,'E'],[.88,196,'E'],[.95,160,'E'],[.92,214,'E'],[.86,128,'E'],[1,182,'E'],[.97,228,'E'],
               [1.25,160,'A'],[1.3,192,'A'],[1.4,212,'A'],[1.35,148,'A'],[1.2,232,'A'],[1.45,180,'A'],[1.5,240,'A'],[1.28,132,'A']];
  let nokta=[],soru=null;
  const gx=x=>M.l+(x-X0)/(X1-X0)*(W-M.l-M.r), gy=y=>H-M.b-(y-Y0)/(Y1-Y0)*(H-M.t-M.b);
  const nx=x=>(x-X0)/(X1-X0), ny=y=>(y-Y0)/(Y1-Y0);
  function tahmin(x,y){
    if(!nokta.length)return null;
    const ks=nokta.map(p=>({p,d:Math.hypot(nx(p.x)-nx(x),ny(p.y)-ny(y))})).sort((a,b)=>a.d-b.d).slice(0,K);
    const e=ks.filter(o=>o.p.c==='E').length,a=ks.length-e;
    return {sinif:e===a?ks[0].p.c:(e>a?'E':'A'),e,a,ks};
  }
  function ciz(){
    const yazi=getComputedStyle(document.body).fontFamily;
    c.clearRect(0,0,W,H);
    const ad=10;
    for(let px=M.l;px<W-M.r;px+=ad)for(let py=M.t;py<H-M.b;py+=ad){
      const x=X0+(px+ad/2-M.l)/(W-M.l-M.r)*(X1-X0),y=Y0+(H-M.b-py-ad/2)/(H-M.t-M.b)*(Y1-Y0);
      const t=tahmin(x,y);if(!t)continue;
      c.fillStyle=t.sinif==='E'?'rgba(27,67,184,.10)':'rgba(27,67,184,.30)';
      c.fillRect(px,py,ad,ad);
    }
    c.strokeStyle='#1D2330';c.lineWidth=1.5;c.beginPath();c.moveTo(M.l,M.t);c.lineTo(M.l,H-M.b);c.lineTo(W-M.r,H-M.b);c.stroke();
    c.fillStyle='#1D2330';c.font='13px '+yazi;c.textAlign='center';c.textBaseline='top';
    [.8,1,1.2,1.4,1.6].forEach(v=>{c.fillText(tr(v,1),gx(v),H-M.b+7);});
    c.fillText('boy ÷ en  (1,0 tam yuvarlak, büyüdükçe uzun)',(M.l+W-M.r)/2,H-M.b+27);
    c.textAlign='right';c.textBaseline='middle';
    [120,160,200,240].forEach(v=>{c.fillText(String(v),M.l-8,gy(v));});
    c.save();c.translate(16,(M.t+H-M.b)/2);c.rotate(-Math.PI/2);c.textAlign='center';c.fillText('ağırlık (gram)',0,0);c.restore();
    if(soru){
      const t=tahmin(soru.x,soru.y);
      c.strokeStyle='#1B43B8';c.lineWidth=1.5;c.setLineDash([5,4]);
      if(t)t.ks.forEach(o=>{c.beginPath();c.moveTo(gx(soru.x),gy(soru.y));c.lineTo(gx(o.p.x),gy(o.p.y));c.stroke();});
      c.setLineDash([]);
    }
    c.font='600 12px '+yazi;c.textAlign='center';c.textBaseline='middle';
    nokta.forEach(p=>{
      c.beginPath();c.arc(gx(p.x),gy(p.y),10,0,Math.PI*2);
      c.fillStyle=p.c==='E'?'#1D2330':'#FFFFFF';c.fill();c.lineWidth=2;c.strokeStyle='#1D2330';c.stroke();
      c.fillStyle=p.c==='E'?'#FFFFFF':'#1D2330';c.fillText(p.c,gx(p.x),gy(p.y)+.5);
    });
    if(soru){c.beginPath();c.arc(gx(soru.x),gy(soru.y),8,0,Math.PI*2);c.fillStyle='#FFFFFF';c.fill();c.lineWidth=3;c.strokeStyle='#1B43B8';c.stroke();}
    const e=nokta.filter(p=>p.c==='E').length;
    $('#knn-sayim').textContent='Kâğıtta '+e+' elma, '+(nokta.length-e)+' armut örneği var.';
  }
  function cikti(){
    const o=$('#knn-cikti');
    if(!soru){o.textContent='Kâğıtta bir yere dokun.';return;}
    const t=tahmin(soru.x,soru.y);
    if(!t){o.textContent='Hiç örnek yok. Model bir şey öğrenmedi, tahmin edemez.';return;}
    o.textContent='Model: '+(t.sinif==='E'?'elma':'armut')+'. En yakın '+t.ks.length+' örnek: '+t.e+' elma, '+t.a+' armut.';
  }
  function olcek(){const d=Math.min(window.devicePixelRatio||1,2);tuval.width=W*d;tuval.height=H*d;c.setTransform(d,0,0,d,0,0);ciz();}
  function basa(){nokta=TOHUM.map(t=>({x:t[0],y:t[1],c:t[2]}));soru=null;ciz();cikti();}
  tuval.addEventListener('click',ev=>{
    const r=tuval.getBoundingClientRect();
    const px=Math.min(W-M.r,Math.max(M.l,(ev.clientX-r.left)*W/r.width)),py=Math.min(H-M.b,Math.max(M.t,(ev.clientY-r.top)*H/r.height));
    const x=X0+(px-M.l)/(W-M.l-M.r)*(X1-X0),y=Y0+(H-M.b-py)/(H-M.t-M.b)*(Y1-Y0);
    const mod=($('input[name="knn-mod"]:checked')||{}).value||'sor';
    if(mod==='sor')soru={x,y};else nokta.push({x,y,c:mod});
    ciz();cikti();
  });
  $('#knn-bas').addEventListener('click',basa);
  $('#knn-sil').addEventListener('click',()=>{nokta=[];ciz();cikti();});
  basa();olcek();
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(ciz);
  window.OYUNCAK=window.OYUNCAK||{};
  window.OYUNCAK.knn={ornekler:()=>nokta.slice(),tahmin:(x,y)=>tahmin(x,y)};
});

/* ---------- ders 3 ve 5: oyuncak dil modeli ---------- */
const DERLEM=("bugün hava çok güzel|bugün hava çok soğuk|bugün hava çok sıcak|bugün hava biraz bulutlu|bugün okulda sınav var|bugün okulda maç var|bugün okulda çok eğlendik|bugün parkta top oynadık|yarın hava çok güzel olacak|yarın okulda gezi var|yarın sabah erken kalkacağım|"+
"kedi bahçede uyuyor|kedi bahçede oynuyor|kedi süt içiyor|kedi balık yemeyi çok seviyor|köpek bahçede koşuyor|köpek topu çok seviyor|köpek parkta koşuyor|küçük kedi bahçede uyuyor|küçük köpek parkta oynuyor|"+
"okulda en sevdiğim ders matematik|okulda en sevdiğim ders resim|okulda en sevdiğim ders müzik|en sevdiğim renk mavi|en sevdiğim renk kırmızı|en sevdiğim meyve elma|en sevdiğim meyve armut|öğretmen tahtaya soru yazdı|öğretmen sınıfa kitap getirdi|Ali tahtaya cevabı yazdı|Ayşe sınıfa kitap getirdi|Ali okulda top oynadı|Ayşe parkta kitap okudu|Ayşe kitap okumayı çok seviyor|Ali top oynamayı çok seviyor|"+
"Türkiye'nin başkenti Ankara|Fransa'nın başkenti Paris|İtalya'nın başkenti Roma|Türkiye'nin en kalabalık şehri İstanbul|Fransa'nın en ünlü kulesi Eyfel|İtalya'nın en ünlü yemeği pizza|"+
"yapay zekâ metin yazabilir|yapay zekâ resim çizebilir|yapay zekâ bazen yanlış yazabilir|yapay zekâ çok hızlı yazabilir|dil modeli sıradaki kelimeyi tahmin eder|dil modeli çok metin okudu|model bazen yanlış tahmin eder|"+
"kahvaltıda peynir ve zeytin yedim|kahvaltıda bal ve kaymak yedim|kahvaltıda çay içtim|akşam yemeğinde çorba içtim|akşam yemeğinde pilav yedim|annem çok güzel çorba yapar|babam çok güzel pilav yapar|"+
"deniz çok güzel|dağ çok yüksek|kitap çok güzel|film çok uzun|sınav çok kolay|soru çok zor").split('|');
const MODEL=(()=>{
  const iki=new Map(),uc=new Map();
  const ekle=(m,a,k)=>{let o=m.get(a);if(!o){o=new Map();m.set(a,o);}o.set(k,(o.get(k)||0)+1);};
  DERLEM.forEach(cumle=>{const t=['<s>'].concat(cumle.split(' '),['</s>']);for(let i=1;i<t.length;i++){ekle(iki,t[i-1],t[i]);if(i>=2)ekle(uc,t[i-2]+' '+t[i-1],t[i]);}});
  return {iki,uc};
})();
window.OYUNCAK=window.OYUNCAK||{};window.OYUNCAK.DERLEM=DERLEM;window.OYUNCAK.MODEL=MODEL;
function adaylar(kelimeler,derinlik){
  const son=kelimeler[kelimeler.length-1],onceki=kelimeler.length>=2?kelimeler[kelimeler.length-2]:'<s>';
  let m=derinlik===2?MODEL.uc.get(onceki+' '+son):null,bakilan=2;
  if(!m){m=MODEL.iki.get(son);bakilan=1;}
  if(!m)return {liste:[],bakilan:0};
  const liste=Array.from(m.entries()).map(([k,n])=>({k,n})).sort((a,b)=>b.n-a.n||a.k.localeCompare(b.k,'tr'));
  return {liste,bakilan};
}
function olasilik(liste,T){
  if(T<0.05)return liste.map((o,i)=>({k:o.k,n:o.n,p:i===0?1:0}));
  const g=liste.map(o=>Math.pow(o.n,1/T)),top=g.reduce((a,b)=>a+b,0);
  return liste.map((o,i)=>({k:o.k,n:o.n,p:g[i]/top}));
}
function cek(liste){let r=Math.random(),b=0;for(const o of liste){b+=o.p;if(r<=b)return o.k;}return liste[liste.length-1].k;}

guvenli('dm',()=>{
  if(!$('#dm'))return;
  const BAS=['bugün','kedi','okulda','yapay','Ali','kahvaltıda',"Fransa'nın"];
  let kelime=[BAS[0]],bitti=false;
  const derinlik=()=>Number(($('input[name="dm-d"]:checked')||{}).value||1);
  const sicak=()=>Number($('#dm-t').value);
  $('#dm-sayi').textContent=DERLEM.length;
  DERLEM.forEach(s=>$('#dm-derlem').appendChild(el('li',null,s)));
  function ekle(k){if(k==='</s>'){bitti=true;}else{kelime.push(k);if(kelime.length>=14)bitti=true;}}
  function ciz(){
    const m=$('#dm-metin');m.textContent='';
    const ilk=el('mark',null,kelime[0].charAt(0).toLocaleUpperCase('tr')+kelime[0].slice(1));
    m.appendChild(ilk);m.appendChild(document.createTextNode(' '+kelime.slice(1).join(' ')+(bitti?'.':' …')));
    const kutu=$('#dm-adaylar');kutu.textContent='';
    $('#dm-sec').disabled=$('#dm-bitir').disabled=bitti;
    if(bitti){$('#dm-bilgi').textContent='Cümle bitti. “Baştan”a bas ya da yeni bir başlangıç kelimesi seç.';return;}
    const a=adaylar(kelime,derinlik());
    if(!a.liste.length){bitti=true;ciz();return;}
    const bag=kelime.slice(-a.bakilan).join(' ');
    $('#dm-bilgi').textContent='Model son '+a.bakilan+' kelimeye bakıyor: “'+bag+'”. Okuduğu cümlelerde bundan sonra '+a.liste.length+' farklı şey gelmiş.'+(derinlik()===2&&a.bakilan===1?' (İkiliyi hiç görmediği için tek kelimeye düştü.)':'');
    olasilik(a.liste,sicak()).slice(0,7).forEach(o=>{
      const b=el('button','aday');b.type='button';
      b.appendChild(el('span','k',o.k==='</s>'?'(cümleyi bitir)':o.k));
      const cubuk=el('span','cubuk'),ic=el('i');ic.style.width=(o.p*100).toFixed(1)+'%';cubuk.appendChild(ic);b.appendChild(cubuk);
      b.appendChild(el('span','y','%'+Math.round(o.p*100)));
      b.addEventListener('click',()=>{ekle(o.k);ciz();});
      kutu.appendChild(b);
    });
  }
  function birAdim(){const a=adaylar(kelime,derinlik());if(!a.liste.length){bitti=true;return;}ekle(cek(olasilik(a.liste,sicak())));}
  BAS.forEach(k=>{const b=el('button','dugme',k);b.type='button';b.addEventListener('click',()=>{kelime=[k];bitti=false;ciz();});$('#dm-bas').appendChild(b);});
  $('#dm-sec').addEventListener('click',()=>{birAdim();ciz();});
  $('#dm-bitir').addEventListener('click',()=>{let g=0;while(!bitti&&g++<20)birAdim();ciz();});
  $('#dm-sil').addEventListener('click',()=>{kelime=[kelime[0]];bitti=false;ciz();});
  $$('input[name="dm-d"]').forEach(r=>r.addEventListener('change',ciz));
  $('#dm-t').addEventListener('input',()=>{$('#dm-t-d').textContent=tr(sicak(),1);ciz();});
  ciz();
});

guvenli('bk',()=>{
  if(!$('#bk'))return;
  function kos(d){
    const kutu=$('#bk-sonuc');kutu.textContent='';let yanlis=0;
    for(let i=0;i<20;i++){
      const k=cek(olasilik(adaylar(["Fransa'nın",'başkenti'],d).liste,1));
      const iyi=k==='Paris';if(!iyi)yanlis++;
      kutu.appendChild(el('span',iyi?null:'hata',k));
    }
    $('#bk-ozet').textContent='20 denemede '+(20-yanlis)+' doğru, '+yanlis+' yanlış. '+(yanlis?'Yanlışlar da doğrular kadar düzgün cümleler.':'Daha uzun bağlam, daha az uydurma.');
  }
  $('#bk-1').addEventListener('click',()=>kos(1));
  $('#bk-2').addEventListener('click',()=>kos(2));
});

/* ---------- ders 4: istem ve masa ---------- */
guvenli('ik',()=>{
  if(!$('#ik'))return;
  const P=[
    {ad:'Kim için?',metin:'7. sınıf öğrencisiyim.',soru:'Kime anlatıyor?',belli:'7. sınıf öğrencisine',yok:'belki bir çocuğa, belki bir profesöre',once:true},
    {ad:'Ne kadar?',metin:'En fazla 5 cümle olsun.',soru:'Ne kadar uzun?',belli:'en fazla 5 cümle',yok:'bir cümle de yazabilir, bir sayfa da'},
    {ad:'Nasıl?',metin:'Günlük hayattan bir örnek ver.',soru:'Nasıl anlatacak?',belli:'günlük hayattan örnekle',yok:'belki kuru bir tanımla'},
    {ad:'Sonunda?',metin:'Sonunda beni yoklamak için 2 soru sor.',soru:'Sonunda ne olacak?',belli:'2 soruyla yoklayacak',yok:'anlatıp bırakır'}
  ];
  const acik=P.map(()=>false);
  function ciz(){
    $('#ik-istem').textContent=P.filter((p,i)=>acik[i]&&p.once).map(p=>p.metin+' ').join('')+'Fotosentezi anlat.'+P.filter((p,i)=>acik[i]&&!p.once).map(p=>' '+p.metin).join('');
    const tb=$('#ik-tablo');tb.textContent='';
    P.forEach((p,i)=>{
      const s=el('tr');s.appendChild(el('td',null,p.soru));
      const td=el('td');
      if(acik[i])td.textContent='Belli: '+p.belli+'.';else td.appendChild(el('span','el','Tahmin edecek: '+p.yok+'.'));
      s.appendChild(td);tb.appendChild(s);
    });
    const kalan=acik.filter(a=>!a).length;
    $('#ik-durum').textContent=kalan?'Modelin tahmin etmesi gereken '+kalan+' şey var. Kutuları işaretleyerek azalt.':'Tahmine yer kalmadı. Model ne istediğini biliyor.';
  }
  P.forEach((p,i)=>{
    const b=el('button','dugme',p.ad+' ekle');b.type='button';b.setAttribute('aria-pressed','false');
    b.addEventListener('click',()=>{acik[i]=!acik[i];b.setAttribute('aria-pressed',String(acik[i]));b.textContent=p.ad+(acik[i]?' çıkar':' ekle');ciz();});
    $('#ik-secenek').appendChild(b);
  });
  ciz();
});

guvenli('masa',()=>{
  if(!$('#masa'))return;
  const KAP=60;let oge,soruNo,dosyaNo;
  function sifir(){oge=[{ad:'ön talimat',n:6,t:'sistem'}];soruNo=0;dosyaNo=0;}
  function ciz(){
    let kalan=KAP-oge[0].n,dustu=false;const duran=[],dusen=[];
    for(let i=oge.length-1;i>=1;i--){const o=oge[i];if(!dustu&&o.n<=kalan){duran.unshift(o);kalan-=o.n;}else{dustu=true;dusen.unshift(o);}}
    const izgara=$('#masa-izgara');izgara.textContent='';
    [oge[0]].concat(duran).forEach(o=>{for(let i=0;i<o.n;i++)izgara.appendChild(el('i','t-'+o.t));});
    for(let i=0;i<kalan;i++)izgara.appendChild(el('i'));
    $('#masa-durum').textContent='Masada '+(KAP-kalan)+' / '+KAP+' kare dolu.';
    $('#masa-dusen').textContent=dusen.length?'Masadan düştü: '+dusen.map(o=>o.ad).join(', ')+'. Model bunları artık göremiyor.':'';
  }
  $('#masa-soru').addEventListener('click',()=>{soruNo++;oge.push({ad:soruNo+'. soru',n:4,t:'soru'},{ad:soruNo+'. cevap',n:8,t:'cevap'});ciz();});
  $('#masa-dosya').addEventListener('click',()=>{dosyaNo++;oge.push({ad:dosyaNo+'. dosya',n:20,t:'dosya'});ciz();});
  $('#masa-sil').addEventListener('click',()=>{sifir();ciz();});
  sifir();ciz();
});

/* ---------- ders 7: ajan ---------- */
guvenli('ajan',()=>{
  if(!$('#ajan'))return;
  const ROL={hedef:'Hedef',dusun:'Düşün',yap:'Yap',bak:'Bak',sor:'Sana sor',bitti:'Bitti'};
  const A=[
    {t:'hedef',m:'Cumartesi için sınıf pikniği planla. 24 kişiyiz, bütçemiz 6.000 TL.'},
    {t:'dusun',m:'Piknik açık havada. Önce hava nasıl olacak, ona bakmalıyım.'},
    {t:'yap',m:'hava_durumu(gün: cumartesi, pazar)'},
    {t:'bak',m:'Cumartesi: sağanak yağmur, 14 °C. Pazar: güneşli, 21 °C.'},
    {t:'dusun',m:'Cumartesi olmaz. Pazar uygun görünüyor. Sınıfın takvimine bakayım.'},
    {t:'yap',m:'takvim(gün: pazar)'},
    {t:'bak',m:'Pazar 10.00–13.00 boş. 14.00’te koro provası var.'},
    {t:'dusun',m:'Sabah herkese uyuyor. Şimdi bütçe: kişi başı 275 TL’lik menüyle hesaplayayım.'},
    {t:'yap',m:'hesap_makinesi(24 × 275)'},
    {t:'bak',m:'6.600'},
    {t:'dusun',m:'6.600 TL bütçeyi 600 TL aşıyor. Planı değiştirmeliyim: 240 TL’lik menüyü deneyeyim.'},
    {t:'yap',m:'hesap_makinesi(24 × 240)'},
    {t:'bak',m:'5.760'},
    {t:'dusun',m:'5.760 TL bütçeye sığıyor. Plan hazır. Velilere duyuru göndermek geri alınamaz; önce izin almalıyım.'},
    {t:'sor',m:'Veli grubuna şunu göndereyim mi? “Sınıf pikniği pazar 10.00’da. Kişi başı 240 TL.”'}
  ];
  const EVET=[{t:'yap',m:'mesaj_gonder(veli grubu)'},{t:'bak',m:'Gönderildi.'},{t:'bitti',m:'Piknik pazar 10.00’da, kişi başı 240 TL, toplam 5.760 TL. Duyuru gönderildi.'}];
  const HAYIR=[{t:'bitti',m:'Duyuruyu göndermedim. Plan burada: pazar 10.00, kişi başı 240 TL. İstediğini değiştir, sonra birlikte göndeririz.'}];
  let sira,i,zaman=null,bekliyor;
  const kayit=$('#ajan-kayit');
  function durdur(){if(zaman){clearInterval(zaman);zaman=null;}}
  function dugmeler(){const son=i>=sira.length;$('#ajan-ileri').disabled=$('#ajan-oynat').disabled=son||bekliyor;}
  function goster(a){
    $$('#ajan .dongu span').forEach(s=>s.classList.toggle('aktif',s.classList.contains('a-'+a.t)));
    const li=el('li','kayit kayit-'+a.t);li.appendChild(el('span','rol',ROL[a.t]));
    const g=el(a.t==='yap'?'code':'span',a.t==='dusun'?'makine':(a.t==='sor'?'el':null),a.m);
    const sar=el('div');sar.appendChild(g);
    if(a.t==='sor'){
      bekliyor=true;durdur();
      const dg=el('div','dugmeler');dg.style.marginTop='.5rem';
      [['Onayla',EVET],['Gönderme',HAYIR]].forEach(([y,dal])=>{
        const b=el('button','dugme onay',y);b.type='button';
        b.addEventListener('click',()=>{$$('button',dg).forEach(d=>{d.disabled=true;});sira=sira.concat(dal);bekliyor=false;ileri();});
        dg.appendChild(b);
      });
      sar.appendChild(dg);
    }
    li.appendChild(sar);kayit.appendChild(li);
  }
  function ileri(){if(i<sira.length&&!bekliyor){goster(sira[i]);i++;}if(i>=sira.length)durdur();dugmeler();}
  function basa(){durdur();sira=A.slice();i=0;bekliyor=false;kayit.textContent='';ileri();}
  $('#ajan-ileri').addEventListener('click',ileri);
  $('#ajan-oynat').addEventListener('click',()=>{
    if(azHareket){while(i<sira.length&&!bekliyor)ileri();return;}
    durdur();ileri();zaman=setInterval(ileri,1100);
  });
  $('#ajan-bas').addEventListener('click',basa);
  basa();
});

/* ---------- ders 8: MCP ---------- */
guvenli('mcp',()=>{
  if(!$('#mcp'))return;
  const UY=['Sohbet','Ödev asistanı','Kod yardımcısı','Tarayıcı','Telefon'],AR=['Takvim','Kütüphane','Dosyalar','Hava durumu','Harita','E-posta'];
  let n=3,m=4;
  const W=420,H=300,KW=118,KH=30;
  const ys=k=>{const ara=12,top=k*KH+(k-1)*ara,bas=(H-top)/2;return Array.from({length:k},(_,i)=>bas+i*(KH+ara));};
  const kutu=(x,y,ad)=>'<rect x="'+x+'" y="'+y+'" width="'+KW+'" height="'+KH+'" rx="4" fill="#FFFFFF" stroke="#1D2330" stroke-width="2"/><text x="'+(x+KW/2)+'" y="'+(y+KH/2+4)+'" text-anchor="middle" font-size="12" fill="#1D2330">'+ad+'</text>';
  function ciz(){
    const ya=ys(n),yb=ys(m);let a='',b='';
    ya.forEach(y1=>yb.forEach(y2=>{a+='<line x1="'+(8+KW)+'" y1="'+(y1+KH/2)+'" x2="'+(W-8-KW)+'" y2="'+(y2+KH/2)+'" stroke="#566076" stroke-width="1.5"/>';}));
    const sol=ya.map((y,i)=>kutu(8,y,UY[i])).join(''),sag=yb.map((y,i)=>kutu(W-8-KW,y,AR[i])).join('');
    b+='<rect x="'+(W/2-17)+'" y="14" width="34" height="'+(H-28)+'" rx="4" fill="#FFE74A" stroke="#1D2330" stroke-width="2"/><text transform="translate('+(W/2+4)+' '+(H/2)+') rotate(-90)" text-anchor="middle" font-size="12" font-weight="600" fill="#1D2330">MCP: ortak kural</text>';
    ya.forEach(y=>{b+='<line x1="'+(8+KW)+'" y1="'+(y+KH/2)+'" x2="'+(W/2-17)+'" y2="'+(y+KH/2)+'" stroke="#1D2330" stroke-width="2"/>';});
    yb.forEach(y=>{b+='<line x1="'+(W/2+17)+'" y1="'+(y+KH/2)+'" x2="'+(W-8-KW)+'" y2="'+(y+KH/2)+'" stroke="#1D2330" stroke-width="2"/>';});
    const sar=(ic,ad)=>'<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+ad+'" font-family="inherit">'+ic+'</svg>';
    $('#mcp-a').innerHTML=sar(a+sol+sag,'Standart yokken her uygulama her araca ayrı bağlanır');
    $('#mcp-b').innerHTML=sar(b+sol+sag,'MCP ile herkes ortak kurala bir kez bağlanır');
    $('#mcp-a-y').textContent='Standart yokken: '+n+' × '+m+' = '+(n*m)+' ayrı bağlantı';
    $('#mcp-b-y').textContent='MCP ile: '+n+' + '+m+' = '+(n+m)+' hazırlık';
    $('#mcp-n').textContent=n;$('#mcp-m').textContent=m;
    $('#mcp-ozet').textContent='Yeni bir araç eklenirse standart yokken '+n+' yeni bağlantı yazılır, MCP ile 1.';
  }
  const bagla=(id,fn)=>$(id).addEventListener('click',()=>{fn();ciz();});
  bagla('#mcp-n-eksi',()=>{n=Math.max(1,n-1);});bagla('#mcp-n-arti',()=>{n=Math.min(5,n+1);});
  bagla('#mcp-m-eksi',()=>{m=Math.max(1,m-1);});bagla('#mcp-m-arti',()=>{m=Math.min(6,m+1);});
  ciz();
});

/* ---------- ders 9: skill ---------- */
guvenli('sk',()=>{
  if(!$('#sk'))return;
  const K=[
    {ad:'afis-hazirlama',e:'Okul etkinlikleri için afiş hazırlar. Kullanıcı afiş, poster ya da duyuru görseli istediğinde kullan.',g:['Etkinliğin adını, tarihini, saatini, yerini öğren.','Tek bir ana mesaj seç; en büyük o olsun.','En fazla iki yazı tipi, üç renk kullan.','Taslağı göster; onay almadan bitirme.'],n:900},
    {ad:'deney-raporu',e:'Fen deneyi raporunu amaç, malzeme, yöntem, bulgu, sonuç başlıklarıyla yazar. Kullanıcı deney ya da rapor dediğinde kullan.',g:['Deneyin amacını tek cümleyle yazdır.','Malzemeleri ve adımları sırayla listele.','Ölçümleri tabloya dök.','Sonuçta beklenenle bulunanı karşılaştır.'],n:1100},
    {ad:'sunum-provasi',e:'Sunum provasında dinleyici olur, süre tutar, geri bildirim verir. Kullanıcı sunum çalışmak istediğinde kullan.',g:['Sunumun süresini ve dinleyicisini sor.','Dinle, araya girme.','Üç güçlü yan, iki öneri söyle.','Zor bir dinleyici sorusu sor.'],n:700},
    {ad:'kaynakca-yazma',e:'Kitap ve internet kaynaklarını kaynakça biçiminde düzenler. Kullanıcı kaynak göstermek istediğinde kullan.',g:['Her kaynağın yazarını, yılını, adını iste.','Eksik bilgi varsa uydurma, sor.','Soyadına göre sırala.'],n:600}
  ];
  const G=[['Bilim şenliği için afiş hazırla.','afis-hazirlama'],['Deney raporumu yazmama yardım et.','deney-raporu'],['Yarınki sunumumu prova etmek istiyorum.','sunum-provasi'],['Bana bir bilmece sor.',null]];
  function ciz(secili){
    const kutu=$('#sk-kartlar');kutu.textContent='';
    K.forEach(k=>{
      const d=el('div','skart'+(k.ad===secili?' secili':''));d.appendChild(el('b',null,k.ad));d.appendChild(el('span',null,k.e));
      if(k.ad===secili){const ol=el('ol');k.g.forEach(s=>ol.appendChild(el('li',null,s)));d.appendChild(ol);}
      kutu.appendChild(d);
    });
    const etiket=K.length*100,govde=secili?K.find(k=>k.ad===secili).n:0,tum=K.reduce((a,k)=>a+k.n,0)+etiket;
    const o=$('#sk-olcer');o.textContent='';
    [[etiket,'var(--grafit-2)'],[govde,'var(--sari)']].forEach(([v,r])=>{const i=el('i');i.style.width=(v/tum*100)+'%';i.style.background=r;o.appendChild(i);});
    $('#sk-sayi').textContent='Masada kaplanan yer: etiketler yaklaşık '+etiket+' token'+(govde?' + açılan kart yaklaşık '+govde+' token':'')+'. Dört kartın hepsi açık olsaydı yaklaşık '+tr(tum)+' token tutardı. Sayılar örnektir.';
  }
  G.forEach(([yazi,kart])=>{
    const b=el('button','dugme',yazi);b.type='button';
    b.addEventListener('click',()=>{
      ciz(kart);
      $('#sk-durum').textContent=kart?'Ajan etiketleri okudu, “'+kart+'” kartını çekti ve tamamını şimdi okuyor.':'Hiçbir etiket uymadı. Ajan bunu kendi bildiğiyle yapar; masaya ek yük gelmez.';
    });
    $('#sk-gorev').appendChild(b);
  });
  ciz(null);
});

/* ---------- sözlük ---------- */
guvenli('sozluk',()=>{
  const g=$('#sozluk-ara');if(!g)return;
  g.addEventListener('input',()=>{const a=g.value.trim().toLocaleLowerCase('tr');$$('#sozluk-liste div').forEach(d=>{d.hidden=!!a&&!d.textContent.toLocaleLowerCase('tr').includes(a);});});
});

/* ---------- çevrimdışı önbellek (GitHub Pages) ---------- */
guvenli('sw',()=>{
  if(!('serviceWorker' in navigator))return;
  const h=location.hostname;
  if(!(location.protocol==='https:'||h==='localhost'||h==='127.0.0.1'))return;
  window.addEventListener('load',()=>{navigator.serviceWorker.register('sw.js').catch(()=>{});});
});

/* ---------- gezinme ---------- */
guvenli('gezinme',()=>{
  if(!('IntersectionObserver' in window))return;
  const bag=new Map($$('.rota a').map(a=>[a.getAttribute('href').slice(1),a]));
  const g=new IntersectionObserver(kayitlar=>{
    kayitlar.forEach(k=>{if(!k.isIntersecting)return;bag.forEach(a=>a.removeAttribute('aria-current'));const a=bag.get(k.target.id);if(a)a.setAttribute('aria-current','true');});
  },{rootMargin:'-15% 0px -75% 0px'});
  bag.forEach((a,id)=>{const h=document.getElementById(id);if(h)g.observe(h);});
});
})();
