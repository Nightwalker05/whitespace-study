const id=s=>document.getElementById(s)
const $=s=>document.querySelector(s)
const all=s=>Array.from(document.querySelectorAll(s))
const image=(key,size=640)=>'images/'+key+'-'+size+'.webp'
const stages=['top','proposal','study','about']
function progress(){
 const pos=scrollY+120
 let current=stages.filter(k=>k==='top'||id(k).getBoundingClientRect().top+scrollY<=pos).pop()
 all('nav a').forEach(a=>a.hash==='#'+current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
 id('progress').style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/(document.documentElement.scrollHeight-innerHeight)))+')'
}
addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress)
new ResizeObserver(progress).observe(document.body)
function controls(target,choices,fn){
 const root=id(target)
 choices.forEach((choice,i)=>{
  let b=document.createElement('button');b.textContent=choice
  b.onclick=()=>{[...root.children].forEach(x=>x.setAttribute('aria-pressed',String(x===b)));fn(i)}
  root.append(b)
 })
 root.firstChild.click()
}
const factors=[
 ['S','Strengths','Multilingual design and film','Internal · Portfolio evidence','The Kurdistan Film Office identity pairs English and Kurdish lettering. Café 29 shows packaging, while Rasan shows outdoor applications. The internship adds experience in video storytelling.','Confirm which team members can review each language and who can deliver a short film on schedule.','SO','ST'],
 ['W','Weaknesses','Little proof of overseas delivery','Internal · Evidence gap','The selected cases explain visual choices but do not document an overseas contract, a verified outcome and a buyer reference together. Other evidence may exist inside the studio.','Audit English case studies and ask which clients can confirm scope, timing and results. Separate overseas buyers from local distributors.','WO','WT'],
 ['O','Opportunities','Exporters and overseas partners','External · Market hypothesis','Foreign brands entering Iraq may need local packaging and agency support. Food trade exhibitors and Kurdish business networks offer ways to identify decision makers.','Identify who controls the artwork budget. Approach ten relevant brand owners and ten agencies before selecting a market.','SO','WO'],
 ['T','Threats','Price pressure and buyer uncertainty','External · Risk to test','A buyer comparing remote suppliers may choose a low quote or prefer a familiar agency when revisions, timing or fees are unclear. The blind study cannot measure these pressures.','Ask about the last three lost or delayed proposals. Record the customer’s stated reason rather than assuming price caused the loss.','ST','WT']
]
const routes=[
 ['SO','Strength + opportunity','Offer local adaptation','International access','Match the studio’s multilingual work with exporters entering Iraq. Show an agency the film office identity, then propose one Arabic and Kurdish brand application.','Count overseas introductions that turn into a paid brief. Record the commissioning country separately from the launch market.'],
 ['WO','Weakness + opportunity','Publish one English case','Visibility','Give prospective buyers who cannot visit Erbil a concrete reference. Share a Café 29 film and an approved client quote with owners preparing a launch abroad.','Use a dedicated link and count qualified enquiries. If visits bring no briefs, ask which proof was missing.'],
 ['ST','Strength + threat','Demonstrate local judgement','Credibility','When buyers compare on price, show two Rasan billboard applications. Explain how language, layout and viewing distance shaped the work, then verify where it ran.','Ask which design decision mattered to the buyer. Track overseas proposal acceptance and reasons for losses.'],
 ['WT','Weakness + threat','Limit the first commitment','Credibility and access','When buyers cannot verify past delivery abroad, offer one paid adaptation, one revision, a language reviewer, the fee and a deadline.','Track on-time handovers, revisions and repeat projects over 90 days. A trial should stay small enough for the team to deliver.']
]
const saved=[0,0]
function matrix(mode){
 const list=mode?routes:factors
 id('guide').textContent=mode?'TOWS pairs one internal factor with one external factor. Choose a pairing to see the action and how to test it.':'SWOT separates what the studio controls from conditions in the market. Select a factor to examine the evidence.'
 const grid=id('matrix')
 grid.replaceChildren()
 list.forEach(([code,label,title],i)=>{
  const b=document.createElement('button')
  b.innerHTML='<span>'+code+'</span><div><b>'+label+'</b><small>'+title+'</small></div>'
  b.onclick=event=>{
   saved[mode]=i
   Array.from(grid.children).forEach(a=>a.setAttribute('aria-pressed',String(a===b)))
   const [, ,heading,status,why,test,...links]=list[i]
   const detail=id('analysis')
   detail.innerHTML='<p class="label">'+status+'</p><h3>'+heading+'</h3><p>'+why+'</p><p><strong>'+(mode?'Measure progress. ':'Check the evidence. ')+'</strong>'+test+'</p>'
   const related=mode?code.split(''):links
   const wrap=document.createElement('div');wrap.className='related'
   for(const key of related){
    const link=document.createElement('button')
    link.textContent=mode?factors.find(f=>f[0]===key)[1]:key+' action'
    link.onclick=()=>goToModel(key)
    wrap.append(link)
   }
   detail.append(wrap)
   if(event.isTrusted && matchMedia('(max-width:900px)').matches && detail.getBoundingClientRect().top>innerHeight-245){
    grid.scrollIntoView({block:'start'})
   }
  }
  grid.append(b)
 })
 grid.children[saved[mode]].click()
}
function goToModel(code){
 let mode=Number(code.length===2)
 saved[mode]=(mode?routes:factors).findIndex(row=>row[0]===code)
 id('models').children[mode].click()
 id(matchMedia('(max-width:900px)').matches?'matrix':'strategy').scrollIntoView()
 id('matrix').children[saved[mode]].focus({preventScroll:true})
}
controls('models',['SWOT','TOWS'],matrix)
all('[data-route]').forEach(b=>b.onclick=()=>goToModel(b.dataset.route))
const work=[
 {name:'Café 29',theme:'Coffee · Packaging',brief:'How can someone recognise a café across different cup sizes and languages?',answer:'A brush-like numeral, green and cream connect the wordmark, stationery and takeaway packaging.',test:'Use the proposed film to ask overseas café owners which details would help them brief the studio.',pics:[['cafe','Takeaway cups across sizes',41],['caf3','Brushstroke numeral mark',3],['caf31','Stationery in the brand palette',31],['caf46','Graphic pattern on a takeaway box',46],['caf56','Two ways to sign an ice cream cup',56]]},
 {name:'Rasan',theme:'Food · Outdoor campaign',brief:'How can a food brand convey a sense of place across outdoor formats?',answer:'A landscape, a short line and a prominent mark connect the brand story with its billboard layouts.',test:'Ask the client which campaign sites can be verified before using the work as a reference.',pics:[['rasan','Our Country’s Story campaign',15],['ras16','A second landscape treatment',16],['ras25','Rural photography and visual direction',25],['billboard','Two outdoor advertising applications',26],['ras34','Agricultural imagery in the strategy guide',34]]},
 {name:'Kurdistan Film Office',theme:'Culture · Multilingual identity',brief:'How can one institution keep a recognisable voice across films, events and writing systems?',answer:'A framed mountain mark and consistent layout give different scripts and film stills a common structure.',test:'Demonstrate how a partner agency could adapt a design for local readers while retaining the original identity.',pics:[['kfo','Editorial film layouts',15],['kfo1','Framed mountain mark',1],['kfo8','Arabic and Kurdish type choices',8],['kfo12','Identity on event bags',12],['identity','Titles and portraits in a second palette',16]]}
]
const viewer=id('viewer')
let current=0,picture=0,start
function slide(i){
 const pics=work[current].pics
 picture=(i+pics.length)%pics.length
 const [key,caption,page]=pics[picture]
 id('detail').alt=caption
 const detail=id('detail')
 detail.sizes='(max-width:760px) 92vw, 740px'
 detail.srcset=image(key)+' 640w, '+image(key,1360)+' 1360w'
 detail.src=image(key,1360)
 id('caption').textContent=caption+' · Guide p. '+page
 id('count').textContent=(picture+1)+' / '+pics.length
}
function show(k){
 current=k
 const item=work[k]
 id('caseName').textContent=item.name
 id('story').innerHTML='<p><b>Challenge</b> '+item.brief+'</p><p><b>Approach</b> '+item.answer+'</p><p><b>International test</b> '+item.test+'</p>'
 slide(0);viewer.showModal();viewer.scrollTop=0
}
work.forEach(({name,theme,pics},i)=>{
 const item=document.createElement('button')
 item.dataset.case=i
 item.innerHTML='<img loading="lazy" src="'+image(pics[0][0])+'" alt=""><strong>'+name+'</strong><span>'+theme+' · 5 images</span>'
 id('gallery').append(item)
})
all('[data-case]').forEach(b=>{b.setAttribute('aria-haspopup','dialog');b.onclick=()=>show(+b.dataset.case)})
id('close').onclick=()=>viewer.close()
id('next').onclick=()=>{slide(picture+1);viewer.scrollTop=0}
id('prev').onclick=()=>{slide(picture-1);viewer.scrollTop=0}
viewer.onkeydown=e=>{if(e.key==='ArrowRight')slide(picture+1);if(e.key==='ArrowLeft')slide(picture-1)}
viewer.onclick=e=>{if(e.target===viewer){let r=viewer.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)viewer.close()}}
id('detail').addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true})
id('detail').addEventListener('touchend',e=>{if(!start)return;let t=e.changedTouches[0],dx=t.clientX-start.clientX;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(t.clientY-start.clientY)*1.5)slide(picture+(dx<0?1:-1));start=null},{passive:true})
const studios=['Koto','Whitespace','Robot Food'], cats=['Coffee','Food','Organizations'],keys=['ABC','BCA','CAB']
const cases=[
 [['Brewbike','https://daverax.com/project/brewbike'],['Café 29'],['Everground','https://www.robot-food.com/work/co-op-everground/']],
 [['Gustini','https://koto.com/projects/gustini'],['Rasan'],['Over the Spoon','https://www.robot-food.com/work/over-the-spoon/']],
 [['Norton Museum of Art','https://koto.com/projects/the-norton-museum-of-art'],['Kurdistan Film Office'],['StepChange','https://www.robot-food.com/work/stepchange-charity-identity/']]
]
function boards(){
 if(id('rounds').children.length)return
 controls('rounds',cats,k=>{
  id('boardImage').src=image('round'+(k+1))
  id('boardImage').alt=cats[k]+' comparison board, three anonymous rows in the order listed below'
  id('board').href=image('round'+(k+1),1360)
  id('projects').replaceChildren()
  for(const letter of 'ABC'){
   const i=keys[k].indexOf(letter),[label,url]=cases[k][i]
   const row=document.createElement('div')
   row.innerHTML='<b>'+letter+'</b><span>'+studios[i]+'</span>'
   const link=document.createElement(url?'a':'button'); link.textContent=label
   if(url)link.href=url;else link.onclick=()=>show(k)
   row.append(link);id('projects').append(row)
  }
 })
}
all('a[href="#boards"]').forEach(a=>a.addEventListener('click',()=>{id('boards').open=true;boards()}))
id('boards').ontoggle=()=>{if(id('boards').open)boards()}
function deepLink(){
 if(location.hash==='#boards'){id('boards').open=true;boards()}
 if(location.hash.toLowerCase()==='#tows')goToModel('SO')
 if(location.hash.toLowerCase()==='#swot')goToModel('S')
}
addEventListener('hashchange',deepLink)
let round=-1,metric=0,rows,comparison=0
const chart=id('chart')
function select(items,value,name,change){
 const el=document.createElement('select')
 el.setAttribute('aria-label',name)
 for(const [i,label] of items)el.add(new Option(label,i))
 el.value=value
 el.onchange=()=>{change(+el.value);draw();chart.querySelector('[aria-label="'+name+'"]').focus({preventScroll:true})}
 return el
}
function draw(){
 const records=rows.filter(d=>round<0||d.k===round)
 const names=[...studios,'No preference','None']
 const scores=studios.map((_,i)=>records.reduce((sum,d)=>sum+d.scores[i],0)/records.length)
 const first=names.map(s=>records.filter(d=>d.first===s).length)
 const location=metric===3
 chart.innerHTML='<div class="row"><h4>'+['Mean rating out of 5','First-contact choices','Within-founder comparison','Business locations'][metric]+'</h4></div>'
 if(!location)chart.firstChild.append(select([[-1,'All rounds'],[0,'Coffee'],[1,'Food'],[2,'Organizations']],round,'Round',v=>round=v))
 if(metric===2)chart.firstChild.append(select([[0,'vs Koto'],[2,'vs Robot Food']],comparison,'Peer studio',v=>comparison=v))
 const desc=document.createElement('p');desc.className='fine'
 desc.textContent=(location?'50 businesses':round<0?'All three rounds':cats[round]+' round')
 chart.append(desc)
 function bar(label,ratio,number,highlight){
  let row=document.createElement('div')
  row.className='bar'+(highlight?' focus':'')
  row.innerHTML='<span></span><div><i style="width:'+ratio*100+'%"></i></div><b>'+number+'</b>'
  row.firstChild.textContent=label
  chart.append(row)
 }
 function percent(v,n){return Number((100*v/n).toFixed(1))+'%'}
 let message
 if(metric===0){
  scores.forEach((value,i)=>bar(round<0?studios[i]:cases[round][i][0]+' · '+studios[i],value/5,value.toFixed(2),i===1))
  message=round<0?'Each average uses 150 scores per studio. Choose a round to see individual projects.':'Each bar averages 50 scores for one project. A different brief could produce a different result.'
 }else if(metric===1){
  names.forEach((v,i)=>bar(v,first[i]/records.length,first[i]+' · '+percent(first[i],records.length),i===1))
  let matched=records.filter(d=>studios.includes(d.first)&&d.scores[studios.indexOf(d.first)]===Math.max(...d.scores)).length
  let selected=records.length-first[3]-first[4]
  message='Across '+records.length+' decisions, a studio was selected '+selected+' times. In '+matched+' of those selections the chosen design was also rated highest, including ties. Each choice belongs to one round.'
 }else if(metric===2){
  const totals=new Map()
  for(const d of records)totals.set(d.person,(totals.get(d.person)||0)+d.scores[1]-d.scores[comparison])
  const diffs=[...totals.values()]
  ;[1,0,-1].forEach((s,i)=>{
   const n=diffs.filter(d=>Math.sign(d)===s).length
   bar(['Whitespace higher','Equal ratings',studios[comparison]+' higher'][i],n/diffs.length,n+' · '+percent(n,diffs.length),s===1)
  })
  message='For each of the 50 founders, compare '+(round<0?'the two studio averages':'the two project ratings')+'. The counts keep ties and show how often individual preferences differ from the overall order.'
 }else{
  const groups={}
  for(const d of rows.filter(r=>r.k===0))groups[d.country]=(groups[d.country]||0)+1
  Object.entries(groups).sort((a,b)=>b[1]-a[1]).forEach(([country,n])=>bar(country,n/50,n+' · '+percent(n,50)))
  message='Poland and Germany account for 72% by design. The mix cannot tell us which countries are more likely to buy.'
 }
 const note=document.createElement('p')
 note.className='note';note.textContent=message;chart.append(note)
}
fetch('simulated.csv').then(r=>{if(!r.ok)throw Error();return r.text()}).then(csv=>{
 rows=csv.trim().split(/\r?\n/).slice(1).map(line=>{
  const [source,person,country,category,a,b,c,choice]=line.split(',')
  if(source!=='SIMULATED ONLY'||!person.startsWith('MOCK-'))throw Error()
  const k=cats.indexOf(category),order=keys[k]
  return {person,k,country,first:studios[order.indexOf(choice)]||choice,scores:[...order].map(letter=>Number([a,b,c]['ABC'.indexOf(letter)]))}
 })
 if(rows.length!==150)throw Error()
 controls('metrics',['Ratings','First contact','Head to head','Locations'],i=>{metric=i;draw()})
}).catch(()=>{chart.textContent='The charts could not load. The same figures are available in the poster PDF.'})
const mobile=document.createElement('div')
mobile.id='mobileNav'
const nav=$('nav').cloneNode(true)
nav.className='wrap'
mobile.append(nav)
$('header').after(mobile)
function updateNav(){
 const top=matchMedia('(max-width:760px)').matches?mobile:$('header')
 if(id('progress').parentNode!==top)top.append(id('progress'))
 progress()
}
updateNav()
addEventListener('resize',updateNav)
deepLink()
