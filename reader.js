const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const assets={};
const asset=n=>assets[n]||'assets/'+n;
let zh = document.documentElement.lang.startsWith('zh'), selected = 5;
const t = (en,cn) => zh ? cn : en;
const label = n => n==='map' ? t('Kunshan transport map · 1934','崑山水陆交通图 · 1934') : t('Printed edition · p. ','刊印本 · 第 ')+ n + t('',' 页');
const source = (n,key=n) => '<button class="link" data-page="'+n+'" data-key="'+key+'">'+label(n)+' ↗</button>';
const para = pair => '<p>'+t(...pair)+'</p>';
function ledger(){
 const pos=v=>Math.log10(v)/6*100;
 return '<div class="ledger"><div class="meta">'+t('Yuan per shi · select a row','每石报价（元） · 点击任意一行')+'</div>'+
 '<div class="axis"><span>'+t('Year','年份')+'</span><div><i>1</i><i>1k</i><i>1m</i></div><span>'+t('Quoted','原报价')+'</span></div>'+
 prices.map((p,i)=>
  '<button data-i="'+i+'" aria-controls="detail"><span>'+p.year+'</span><span aria-hidden="true" class="plot"><i class="'+(i===4?'bound':i===0||p.display.startsWith('~')?'estimate':'')+'" style="left:'+pos(i===0?4.6:p.value)+'%"></i></span><b>'+p.display.replace('~','≈')+'</b></button>').join('')+
  '<div id="detail" aria-live="polite"></div><div class="key">'+t('Log scale · 1k = 1,000 · 1m = 1,000,000<br>○ Estimate or range (lower end)　› Lower bound','对数刻度 · 1k 为千，1m 为百万<br>○ 约数或区间下端　› 下限')+'</div></div>';
}
function select(i){
 selected=i;
 const p=prices[i];
 all('[data-i]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 const row=all('[data-i]')[i];
 row.after($('#detail'));
 $('#detail').innerHTML='<q lang="zh">'+p.quote+'</q><div>'+t(p.en,p.zh)+'</div>'+source(p.page,'r'+i);
}
const lenses={
 price:[['七十万元','700,000 yuan','报价','r11'],['尚有价无货','No rice to be had','买得到吗？','261']],
 orders:[['五百元左右','Market quote · ≈500','行情 · 约500元','r6'],['规定贬价一百七十元','Fixed rate · 170','征收定价 · 170元','256']],
 measure:[['四十余石','Collected · over 40 shi','征得 · 四十余石','collection'],['持钱欲求升米','Sought · one sheng','求购 · 一升','262']]
};
function closeReading(c){
 let quote=c.quote;
 for(const [word,en,cn,k] of lenses[c.id]){
  quote=quote.replace(word,'<button class="phrase" data-page="'+c.page+'" data-key="'+k+'" title="'+t(en,cn)+'">'+word+'</button>');
 }
 return '<div class="meta">'+t('Zhu Runcang · p. ','朱润苍 · 第')+c.page+t('','页')+'</div><blockquote lang="zh">'+quote+'</blockquote><div class="readings">'+lenses[c.id].map(([word,en,cn,k])=>'<button data-page="'+c.page+'" data-key="'+k+'">'+t(en,cn)+' <span>↗</span></button>').join('')+'</div>';
}
function evidence(c){
 if(c.id==='ledger')return ledger();
 if(c.id!=='passage')return closeReading(c);
 return '<button class="map" data-page="map"><img src="'+asset('map.png')+'" alt="'+label('map')+'"></button>'+source('map')+
 '<blockquote lang="zh">'+c.quote+'</blockquote>'+source(c.page);
}
function render(){
 document.documentElement.lang=t('en','zh-Hans');
 $('#language').textContent=t('中文','EN');
 all('nav a').forEach((e,i)=>e.textContent=t(['Essay','Rice ledger','Requisition','Map','In hand','Sources'][i],['引言','米价簿','征米','水路','升与石','出处'][i]));
 $('.intro .meta').textContent=t('Zhouzhuang, China　/　1937–1945','江苏周庄　/　1937–1945');
 $('.byline').textContent=t('An archival essay by Sitong Chang','档案随笔　/　Sitong Chang');
 $('.intro h1').innerHTML=t('A Price,<br><i>No Rice</i>','有价<i>无货</i>');
 $('.chinese').textContent=t('有价无货','A Price, No Rice');
 $('.chinese').lang=t('zh','en');
 $('.intro p').textContent=t('What did a price mean when a person with money could no longer buy rice?','手里有钱却买不到一升米时，米价还意味着什么？');
 $('.go').innerHTML=t('Read the essay','开始阅读')+' <span>↓</span>';
 $('.leaf').setAttribute('aria-label',label(261));
 $('#essay').innerHTML=chapters.map((c,i)=>'<section class="chapter" id="'+c.id+'"><div class="copy"><div class="meta">0'+(i+1)+' &nbsp; / &nbsp; '+c.year+'</div><h2>'+t(...c.title)+'</h2>'+c.text.map(para).join('')+
 (i===1?'<div class="readings compare"><button data-page="254" data-key="r5">'+t('1942 · 500 yuan','1942 · 五百元')+' <span>↗</span></button><button data-page="254" data-key="change">'+t('Currency order · same page','同页 · 改用储备券')+' <span>↗</span></button><button data-page="256" data-key="r6">'+t('1943 · about 500 yuan','1943 · 伪币五百元左右')+' <span>↗</span></button></div>':'')+
 (i===4?'<button class="go" data-page="261" data-key="end">'+t('Read past the price · p. 261','读到米价之后 · 第261页')+' <span>↗</span></button>':'')+
 '</div><aside>'+evidence(c)+'</aside></section>').join('');
 select(selected);
 $('footer h2').textContent=t('Sources & edition','材料与版本');
 $('#credits').innerHTML=[
  ['Sitong Chang · ARHU 101 · December 2026','Sitong Chang · ARHU 101 · 2026年12月'],
 ['Zhu Runcang, <i lang="zh">贞丰八年血泪录</i>, <i>Jindaishi Ziliao</i>, no. 54 (1984), pp. 234–263. '+source(235)+' · 1946 preface. The scans come from the earlier edition. This selection restores the quotation on p. 254 omitted from its chart. Prices are nominal, with no currency or inflation adjustments. The two 1945 prices on p. 261 share one passage.','朱润苍《贞丰八年血泪录》，《近代史资料》第54号（1984），第234–263页。1946年自序见'+source(235)+'。扫描页取自下方初版网站，本版十二条报价补入了初版图表漏掉的第254页记录，均为名义报价，未换算币种或调整通胀。第261页两次报价出自同一段。'],
 ['<i>Shen Bao</i>, Shanghai, 13 October 1943, p. 3, Rice Control Committee Notice No. 5. Merchant names follow the <a href="https://thedaysthatremain.vercel.app/#case-study" target="_blank" rel="noopener">earlier transcription ↗</a>.','《申报》上海版，1943年10月13日，第3版，《米粮统制委员会通告第五号》。商号据<a href="https://thedaysthatremain.vercel.app/#case-study" target="_blank" rel="noopener">初版转录 ↗</a>。'],
 ['<i lang="zh">崑山</i>, <span lang="zh">京滬滬杭甬鐵路管理局</span>, January 1934, p. 1, DKU Special Collections, regional transport map. Highlights are editorial. Choose “Unmarked page” to hide them.','《崑山》，京沪沪杭甬铁路管理局编印，民国二十三年一月，第1页，昆山杜克大学特藏。所有标记均为编者所加，点击“无标记原页”可隐藏。'],
 ['AI assistance · ChatGPT (OpenAI) assisted with the interpretation, writing, translation, design and code for this edition.','AI 使用说明 · 本版使用 ChatGPT（OpenAI）协助阐释、撰写、翻译、设计与编程。']
 ].map(para).join('');
 $('.end a').textContent=t('Original annotated edition ↗','初版全文与注释 ↗');
 $('.end a:last-child').textContent=t('Back to top ↑','返回顶部 ↑');
 $('#close').textContent=t('Close ×','关闭 ×');
 $('#zoom').setAttribute('aria-label',t('Toggle magnification','切换缩放'));
}
const dialog=$('dialog');
// Percent bounds in the uncropped facsimiles. Multiple keys can refer to one page.
const areas={
 r0:[9,72.7,76,5.2],r1:[15,73.8,33,2.6],r2:[48,57.7,29,2.6],
 r3:[11,51.9,76,5.4],r4:[16,65.3,35,2.7],r5:[11,16,75,5.1],
 change:[16,51.2,58,2.6],r6:[16,46.7,45,2.6],
 r7:[16,84.8,32,2.6],r8:[16,30.9,32,2.6],r9:[16,29.6,34,2.7],
 r10:[34,76.35,16,2.5],r11:[72,76.35,15,2.5],
 261:[18.2,79.15,14.6,2.45],end:[27,84.3,27,2.65],235:[9,62.3,76,5.4],
 256:[29,54.9,32,2.6],258:[11,45.1,75,8.3],
 262:[47.7,56.1,36,2.8],collection:[36,53.4,31,2.6],map:[13.7,77.9,28,18.8]
};
const gloss={
 change:['伪政府禁止民间使用“法币”，迫令改用伪“储备券”。','Zhu reports a ban on fabi and a forced switch to reserve notes.'],
 261:['尚有价无货','Even then, a price but no rice'],end:['此情此景，笔之心酸。','It hurts to write this down.'],
 256:['每石规定贬价一百七十元','Requisition rate · 170 yuan per shi'],
 258:['民间食米不准搬运','Civilian transport of rice prohibited'],
 262:['持钱欲求升米，往往难以购到。','Even with money, a sheng was often hard to buy.'],
 collection:['凑集四十余石','Over forty shi collected'],map:['铁路 · 大河 · 小河','Railway · large river · small river'],
 235:['逐帙考订成篇','Zhu describes revising his records.']
};
let current='261', level=1;
const pairs={
 r5:['254','change','Currency order','改用储备券'],change:['254','r5','500 yuan','五百元'],
 r6:['256','256','Fixed rate','征收定价'],256:['256','r6','Market price','市场行情'],
 r11:['261','261','After the comma','逗号之后'],261:['261','end','End of entry','段落末尾'],end:['261','r11','Back to price','回到报价'],
 collection:['262','262','One sheng','一升'],262:['262','collection','Over 40 shi','四十余石'],
 map:['258','258','Read the order','看运输限制'],258:['map','map','Map legend','看图例']
};
function centerScan(){
 const box=$('.canvas'),sheet=$('.sheet'),[x,y,w,h]=areas[current];
 const target=Math.min(1100,box.clientWidth*90/w);
 sheet.style.width=level===0?'100%':Math.max(box.clientWidth,target*(level===2?1.5:1))+'px';
 $('.mark').hidden=!level;
 $('.mark').style.cssText='left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%';
 box.scrollTo((x+w/2)*sheet.clientWidth/100-box.clientWidth/2,(y+h/2)*sheet.clientHeight/100-box.clientHeight/2);
 $('#zoom').textContent=level===2?'−':'+';
 $('#locate').textContent=level?t('Unmarked page','无标记原页'):t('Find excerpt','定位原文');
}
function openScan(b){
 const n=b.dataset.page,img=$('.canvas img');
 current=b.dataset.key||n;
 level=1;
 const p=prices[Number(current.slice(1))];
 const [line,en]=gloss[current]||[p.quote,p.en];
 const pair=pairs[current];
 $('#focus').innerHTML='<div><span lang="zh">'+line+'</span>'+t('<small>'+en+'</small>','')+'</div><div class="switches">'+(pair?'<button data-key="'+pair[1]+'" data-page="'+pair[0]+'">'+t(pair[2],pair[3])+' →</button>':'')+'<button id="locate"></button></div>';
 $('#focus').scrollTop=0;
 img.src=asset(n==='map'?'map.png':n+'.webp');
 img.alt=$('#viewerTitle').textContent=label(n);
 if(!dialog.open)dialog.showModal();else $('#zoom').focus();
 img.decode().then(centerScan).catch(()=>{img.alt=t('Scan unavailable','原页暂不可用')});
}
window.addEventListener('resize',()=>{if(dialog.open)centerScan()});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(!b)return;
 if(b.hasAttribute('data-i')){
  select(+b.dataset.i);
  const top=b.getBoundingClientRect().top,margin=$('header').offsetHeight+10;
  const bottom=$('#detail').getBoundingClientRect().bottom;
  if(top<margin)scrollBy(0,top-margin);
  else if(bottom>innerHeight)scrollBy(0,Math.min(bottom-innerHeight+16,top-margin));
 }
 if(b.dataset.page)openScan(b);
 if(b.id==='zoom'){level=level===2?1:2;centerScan()}
 if(b.id==='locate'){level=level?0:1;centerScan()}
 if(b.id==='close')dialog.close();
 if(b.id==='language'){
  const list='main > section,.chapter,.copy p,aside,[data-i],#detail,footer';
  const idx=all(list).findLastIndex(s=>s.getBoundingClientRect().top<=innerHeight*.38&&s.getBoundingClientRect().bottom>=innerHeight*.38);
  const offset=all(list)[idx]?.getBoundingClientRect().top;
  zh=!zh;render();
  if(idx>=0)scrollBy(0,all(list)[idx].getBoundingClientRect().top-offset);
 }
});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
function progress(){
 $('#progress').style.transform='scaleX('+scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+')';
 const here=all('.chapter,footer').filter(e=>e.getBoundingClientRect().top<innerHeight*.42).pop();
 all('nav a').forEach(a=>a.classList.toggle('here',a.hash==='#'+here?.id));
}
window.addEventListener('scroll',progress,{passive:true});
render();progress();
