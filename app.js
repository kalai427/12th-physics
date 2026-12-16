const $=s=>document.querySelector(s),main=$('main'),dialog=$('dialog')
const paths={home:'M3 10l9-8 9 8v11h-6v-7H9v7H3Z',book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',play:'M8 4l12 8-12 8Z',save:'M6 3h12v18l-6-4-6 4Z',moon:'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0',find:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0m-2 5 6 6',chart:'M4 20v-6h3v6zm7 0V4h3v16zm7 0V9h3v11z',star:'M12 2l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z',formula:'M4 8h10M3 21q5 2 6-6l2-9q1-5 6-3m-3 10 7 7m0-7-7 7',cap:'M2 9l10-5 10 5-10 5zM6 12v5q6 4 12 0v-5M22 9v7',list:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z'}
function icon(k){return '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'}
function art(i){
let lines=Array.from({length:7},(_,j)=>'<path d="M38 60 C35 '+(j*31-33)+' 107 '+(j*31-33)+' 104 60"/>').join('')
let forms=[
lines+'<circle cx="38" cy="60" r="15" fill="currentColor"/><circle cx="104" cy="60" r="15" fill="#ef6175" stroke="#ef6175"/><path stroke="white" stroke-width="3" d="M31 60h14m-7-7v14m59-7h14"/>',
'<path d="M18 91V31h31m43 0h31v60H85m-29 0H18zM49 31l5-9 8 18 8-18 8 18 8-18 6 9M56 76v30m9-23v16m10-23v30m10-23v16"/><circle cx="18" cy="62" r="5" fill="currentColor"/><circle cx="123" cy="62" r="5" fill="currentColor"/>',
'<g transform="rotate(32 70 60)"><path d="M39 23v43a31 31 0 0 0 62 0V23" stroke-width="23"/><path d="M39 23v43a31 31 0 0 0 31 31" stroke-width="23" stroke="#fc5964"/><path d="M39 17v15m62-15v15" stroke-width="23" stroke="#b6c7df"/><path d="M39 15Q70 -9 101 15M42 19Q70 1 98 19M51 41h38M51 51h38M51 61h38" stroke-width="1.3"/></g>',
'<path d="M3 60H26'+ 'c40 110 40-110 12 0'.repeat(7)+'H138"/>',
'<path d="M3 60h135M3 60Q20 -12 37 60T71 60T105 60T139 60"/><path stroke="#ed6996" d="M3 60Q20 104 37 60T71 60T105 60T139 60"/>',
'<path d="M67 14L23 99h92Z" fill="currentColor" fill-opacity=".12"/><path d="M1 81l45-26 47 8 45-23"/>'+['red','orange','green','blue','purple'].map((c,j)=>'<path stroke="'+c+'" d="M93 63L138 '+(48+j*10)+'"/>').join(''),
...Array(2).fill('<path d="M2 60h135M2 54l12 6-12 6"/>'+[18,34,50,66,82].map(r=>'<path d="M'+(25+r*.75)+' 16q'+r+' 44 0 88"/>').join('')),
[0,60,120].map(a=>'<ellipse cx="70" cy="60" rx="54" ry="20" transform="rotate('+a+' 70 60)"/>').join('')+'<circle cx="70" cy="60" r="9" fill="currentColor"/>',
'<path d="M4 60h132M45 32v56l50-28zM95 32v56" fill="currentColor"/>',
'<path d="M70 10l44 25v50l-44 25-44-25V35zM26 35l44 25 44-25M70 60v50"/>']
return '<svg viewBox="0 0 140 120" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="'+(i?2.8:1.35)+'">'+forms[i]+'</svg>'}
const progressKey='pozhilTextbook2024'
let storageBlocked=false
function storageWarning(){
 storageBlocked=true
 if(document.getElementById('progressWarning'))return
 const warning=document.createElement('p')
 warning.id='progressWarning'
 warning.className='wrap panel'
 warning.setAttribute('role','alert')
 warning.textContent='Progress cannot be saved in this browser. Changes will last only for this session. Existing data has not been overwritten.'
 main.before(warning)
}
function loadProgress(){
 const defaults={saved:[],done:[],rev:[],tries:0,right:0}
 try{
  const raw=localStorage.getItem(progressKey)
  if(raw===null)return defaults
  const data=JSON.parse(raw)
  if(!data||typeof data!=='object'||Array.isArray(data))throw Error()
  const value={...defaults,...data}
  for(const k of ['saved','done','rev'])if(!Array.isArray(value[k])||!value[k].every(id=>typeof id==='string'))throw Error()
  for(const k of ['right','tries'])if(!Number.isFinite(value[k]))throw Error()
  if(value.notes&&(typeof value.notes!=='object'||Array.isArray(value.notes)||!Object.values(value.notes).every(t=>typeof t==='string')))throw Error()
  for(const [key,val] of Object.entries(value))if(/^unitTests\d*$/.test(key)&&(!Array.isArray(val)||!val.every(v=>typeof v==='string'&&/^[0-9 /]+$/.test(v))))throw Error()
  if(value.lastUnit&&typeof value.lastUnit!=='string')throw Error()
  return value
 }catch{storageWarning();return defaults}
}
let state=loadProgress(),filter='All',search='',chapter=0,page,session,at,choice,order,score,locked=false,expanded=new Set()
function persist(){
 if(storageBlocked)return
 try{localStorage.setItem(progressKey,JSON.stringify(state))}catch{storageWarning()}
}
function theme(toggle){state.dark??=matchMedia('(prefers-color-scheme:dark)').matches;if(toggle)state.dark=!state.dark;document.body.classList.toggle('dark',!!state.dark);$('aside').innerHTML='<button aria-label="Learning progress" onclick="stats()">'+icon('chart')+'</button><button aria-label="Toggle theme" onclick="theme(true)">'+icon(state.dark?'sun':'moon')+'</button>';if(toggle){persist();$('aside button:last-child').focus()}}
paths.paper='M5 2h9l5 5v15H5zM14 2v6h5M9 12h6M9 16h6'
const nav=[['','home','Home'],['chapters','book','Chapters'],['practice','play','Practice'],['papers','paper','Papers'],['formulas','formula','Formulas'],['saved','save','Saved']]
function route(){
clearInterval(clockU);testU=null;if(animation)pauseU()
let [p,num]=location.hash.slice(1).split('/')
if(['lab','notes','unit'].includes(p)&&(!Number.isInteger(+num)||+num<1||+num>chapters.length||(p==='notes'&&+num!==1)))p='chapters'
page=p;chapter=['lab','notes','unit'].includes(p)?+num:0;filter='All';search='';expanded.clear();dialog.close()
$('nav').innerHTML=nav.map(([url,k,name])=>'<a href="#'+url+'" class="'+((page==='unit'||page==='notes'||page==='lab'?'chapters':page==='trends'?'papers':page)===url?'active':'')+'">'+icon(k)+name+'</a>').join('')
$('nav a[href="#papers"]').setAttribute('aria-label','Papers · Public exam question PDFs')
if(chapter&&!location.hash.endsWith("/check")&&/^#(notes|unit|lab)\/([1-9]|1[01])(\/[a-z0-9]+)*$/.test(location.hash)){state.lastUnit=location.hash.slice(1);persist()}
if((page==='notes'&&/^#notes\/1(?:\/read\/\d+)?$/.test(location.hash))||(page==='lab'&&/^#lab\/\d+\/notes(?:\/read\/\d+)?$/.test(location.hash)))readingLesson()
else if(page==='lab'&&location.hash.split('/')[2]==='check'){
 session=shuffle(bank.filter(x=>x.kind==='MCQ'&&x.n===chapter)).slice(0,3)
 at=score=0;nextQ()
}
else if(page==='lab'&&[2,3,4,5,6,7,8,9,10,11].includes(chapter))course()
else if(page==='lab')lab()
else if(page==='notes')study()
else if(page==='trends')examTrends()
else if(page==='practice'&&num==='daily')dailyPractice()
else if(page==='practice')setup()
else if(page==='papers'&&num==='2021-A')solve21()
else if(page==='papers'&&/^2022-[ABM]$/.test(num))solve22(num.slice(-1))
else if(page==='papers'&&num==='2023')solve23()
else if(page==='papers'&&num==='2024')solve24()
else if(page==='papers'&&(num==='2025'||num==='2026'))solveRecent(+num)
else if(page==='papers')examPapers()
else browse()
if(!page)examCountdown()
if(page==='unit'&&location.hash.endsWith('/revision'))choose('Revision')
$('nav .active')?.setAttribute('aria-current','page')
const menu=$('.barU select')
if(menu&&chapter===1)menu.value=pathsU.find(u=>location.hash==='#'+u||location.hash.startsWith('#'+u+'/'))||'lab/1'
document.title=(main.querySelector('h1,h2')?.textContent||'Physics')+' | Pozhil Physics'
main.focus({preventScroll:true})
scrollTo(0,0)
if(page==='lab'&&location.hash.split('/')[2]==='priority')showImportantHistory()
if(page==='unit'||(page==='lab'&&location.hash.split('/')[2]==='priority')){
 const target=main.querySelector('.filters')||main.querySelector('.uBody > .actions')
 target?.insertAdjacentHTML('beforebegin','<p class="muted" style="font-size:14px;margin:10px 0 16px"><strong>Public exams · 2021–2026</strong><br>Asked = same task, wording may vary. Related = similar concept or part of the question. Select a reference for the worked answer. Unlabelled questions may also have appeared.</p>')
}
if(page==='papers')openExamQuestion()
if((page==='notes'||(page==='lab'&&location.hash.split('/')[2]==='notes'))&&!main.querySelector('.reader')){
 main.querySelector('.barU')?.insertAdjacentHTML('afterend','<a class="btn" href="#'+(chapter===1?'notes/1':'lab/'+chapter+'/notes')+'">Read illustrated lessons →</a>')
}
if(page==='unit'){
 const id=location.hash.split('/')[2]
 if(id)Array.from(main.querySelectorAll('[data-bank-id]')).find(el=>el.dataset.bankId===id)?.scrollIntoView()
}
}
function examPapers(){
 const papers=[[2026,9017],[2025,8317],[2024,7417],[2023,6617],...[...'ABM'].map(set=>[2022,5917,set]),...[...'ABM'].map(set=>[2021,4717,set])]
 main.innerHTML=`<section class="archive">
 <a class="muted" href="#chapters">← Chapters</a>
 <h1>Public Exam Question Papers</h1>
 ${trendsLink}
 <p>Class 12 Physics · Tamil &amp; English · 3 hours · 70 marks</p>
 <div class="grid">${papers.map(([year,code,set])=>{
 const month=year===2021?'':year===2022?'May':'March'
 const label=(month?month+' ':'')+year+(set?' · Set '+set:'')
 const file='Physics-'+(month?month+'-':'')+year+(set?'-'+set:'')+'.pdf'
 return `<article class="panel">
 <div class="meta">${icon('book')} PHYSICS · ${code}</div>
 <h2>${label}</h2><p class="muted">PDF · 11 pages</p>
 <div class="actions"><a class="btn primary" href="${file}" target="_blank" rel="noopener" aria-label="Open ${label} Physics PDF in a new tab">Open PDF ↗</a>
 <a class="btn" download href="${file}" aria-label="Download ${label} Physics PDF">Download ↓</a>
 ${year>=2023?'<a class="btn" href="#papers/'+year+'">Worked answers →</a>':year===2022?'<a class="btn" href="#papers/2022-'+set+'">Worked answers →</a>':year===2021&&set==="A"?'<a class="btn" href="#papers/2021-A">Worked answers →</a>':""}
 </div></article>`
 }).join('')}</div>
 <p class="muted">These are the original Physics pages from the Tamil Nadu Directorate of Government Examinations.</p>
 <a class="noteLink" href="https://apply1.tndge.org/dge-notification/questbank" target="_blank" rel="noopener">DGE Question Bank ↗</a></section>`
}
function browse(){
let title=chapter?chapters[chapter-1]:page==='saved'?'Saved questions':page==='formulas'?'Formula sheet':'Browse chapters'
main.innerHTML=
(chapter<=11&&chapter?barU():chapter?'<a class="muted" href="#chapters">Chapters / Unit '+chapter+'</a>':'')+(chapter===1?notesBar():'')+
(!chapter&&page==='chapters'?`${trendsLink}`:'')+
'<div class="row"><h2>'+title+'</h2><label class="search">'+icon('find')+'<input type="search" placeholder="'+(page==='formulas'?'Search formulas or units':'Search chapters or questions')+'" aria-label="'+(page==='formulas'?'Search formulas or units':'Search chapters or questions')+'" oninput="search=this.value.trim().toLowerCase();results()"></label></div><div class="filters"></div><div id="collection"></div><div id="results"></div>'+(!page?dashboard():'')
if(!page){
 const heading=main.querySelector('h2')
 heading.textContent='Physics chapters'
 heading.parentNode.classList.add('chapterHead')
 heading.insertAdjacentHTML('afterend','<select id="chapterFilter" aria-label="Filter chapters and questions" onchange="choose(this.value)"></select>')
}
results()}
function choose(f){filter=f;results()}
const names={MCQ:'MCQ',Short:'Short answer',Long:'Long answer',Problem:'Problems',Concept:'Conceptual'}
function volume(x){return x.n<6?'Volume I':'Volume II'}
function sourceLabel(x){if(practice11.includes(x))return "Unit 11 · Supplementary practice · Q"+x.num;if(x.n===1)return 'Electrostatics · '+names[x.kind]+' · Q'+x.num;return volume(x)+' · Unit '+x.n+' · '+names[x.kind]+' · Q'+x.num}
function matches(x){return (!chapter||chapter===x.n)&&(!search||[chapters[x.n-1],x.q,page==='formulas'?sheetTopics.get(x.id):'',x.f,x.condition,x.kind,...(x.options||[])].join(' ').toLowerCase().includes(search))&&(page!=='formulas'||x.f)&&(page!=='saved'||state.saved.includes(x.id))&&(filter==='All'||filter===volume(x)||filter===names[x.kind]||filter==='Revision'&&state.rev.includes(x.id))}
const colors=['#215ce4,#e7f0ff','#00836f,#ddf8f0','#753ad6,#f1eaff','#be5b09,#fff0d9','#087ca9,#dff5ff','#c03771,#ffe6f1']
function results(){
 const active=document.activeElement, action=active.getAttribute('onclick')
 const opened=[...document.querySelectorAll('.sheetTools[open]')].map(d=>d.parentElement.querySelector('summary').textContent)
 const old=[...main.querySelectorAll('button')].indexOf(active)
 renderResults()
 if(page==='formulas')document.querySelectorAll('.sheetTools').forEach(d=>{if(opened.includes(d.parentElement.querySelector('summary').textContent))d.open=true})
 const key=filter==='Revision'?'rev':page==='saved'?'saved':null
 const notes=key?guide.filter(v=>state[key].includes(noteId(v))&&v.title.toLowerCase().includes(search)):[]
 $('#collection').innerHTML=notes.length?'<section class="panel"><h3>Study notes · '+notes.length+'</h3>'+notes.map(v=>`<a class="noteLink" href="#notes/1/marks/${v.m}/${v.n}">${v.m} marks · Q${v.n} · ${esc(v.title)} →</a>`).join('')+'</section>':''
 briefSaved(key)
 if(key&&$('#collection').children.length&&!$('#results article'))$('#results').replaceChildren()
 if(!page&&$('#studyHome')){
  const home=$('#studyHome')
  // Keep the search field in place as results change.
  if(!search&&filter==='All'){home.outerHTML=dashboard();examCountdown()}
 }
 document.querySelector('[role=status]').textContent=($('#results .row .muted')?.textContent||$('#results .panel')?.textContent||document.querySelectorAll('.card').length+' chapters')+(notes.length?', '+notes.length+' study notes':'')
 if(action&&old>=0&&!active.isConnected){
 const buttons=[...main.querySelectorAll('button')]
 const target=buttons.find(b=>b.getAttribute('onclick')===action)||buttons[Math.min(old,buttons.length-1)]
 target?.focus({preventScroll:true})
 target?.scrollIntoView({block:'nearest',inline:'nearest'})
 }
}
function renderResults(){
$('.filters').innerHTML=(chapter&&chapter<=11?['All','MCQ','Short answer','Long answer','Problems',...([4,6].includes(chapter)?['Conceptual']:[]),'Revision']:page==='formulas'?['All','Volume I','Volume II']:['All','Volume I','Volume II','MCQ','Short answer','Long answer','Problems','Conceptual','Revision']).map(f=>'<button class="'+(filter===f?'selected':'')+'" aria-pressed="'+(filter===f)+'" onclick="choose(\''+f+'\')">'+(f==='All'?icon('list'):f==='Important'?icon('star'):'')+f+'</button>').join('')
if(!page){
 const filters=$('.filters')
 filters.style.display='none'
 const select=$('#chapterFilter')
 if(!select.options.length)for(const btn of filters.children){
  const value=btn.textContent.trim()
  select.add(new Option(value==='All'?'All units':value,value))
 }
 select.value=filter
}
let list=(page==='saved'||filter==='Revision'?bank.concat(practice11):bank).filter(matches),r=$('#results')
const supplements=page==='formulas'?Object.entries(extraSheets).flatMap(([n,rows])=>rows.map(([title,math,note])=>({n:+n,title,math,note}))).filter(x=>(filter==='All'||volume(x)===filter)&&[chapters[x.n-1],x.title,x.math,x.note].join(' ').toLowerCase().includes(search)):[]
if(!list.length&&!supplements.length){r.innerHTML='<div class="panel">'+(filter==='Revision'?'No matching revision questions. Missed MCQs and questions marked for revision appear here.':page==='saved'?'No matching bookmarks. Use Save on a question to keep it here.':'No matches. Try a different search or filter.')+'</div>';return}
if(!chapter&&(!page||page==='chapters')&&!search&&['All','Volume I','Volume II'].includes(filter)){
r.innerHTML='<div class="grid">'+chapters.map((title,i)=>{
let l=list.filter(x=>x.n===i+1),done=l.filter(x=>state.done.includes(x.id)).length,[tone,tint]=colors[i%6].split(',')
if(!l.length)return '';return '<a class="card" href="#'+(i<11?'lab/':'unit/')+(i+1)+'" style="--tone:'+tone+';--tint:'+tint+'"><div class="face">'+art(i)+'<span class="badge">Unit '+String(i+1).padStart(2,'0')+'</span><h3>'+title+'</h3><div class="meta">'+(i===0?'10 sections · 73 questions':l.length+' questions · '+volume(l[0]))+'</div></div><div class="base"><div class="track"><b style="width:'+done/l.length*100+'%"></b></div>'+done+'/'+l.length+' completed</div></a>'}).join('')+'</div>';return}
const available=list.filter(canExpand)
r.innerHTML='<div class="row"><span class="muted">'+(list.length+supplements.length)+' '+(page==='formulas'?'formula card':'question')+(list.length+supplements.length===1?'':'s')+'</span><div class="actions">'+(!available.length?'':'<button onclick="expandAll()">'+(available.every(x=>expanded.has(x.id))?'Hide all':'Show all '+(available.some(hasAnswer)?'answers':'formulas'))+'</button>')+'<button onclick="printCards(this)">Print A4 / PDF</button></div></div>'+ (page==='formulas'?referenceSheet(list,supplements):list.map((x,i)=>card(x,i)).join(''))}
function expandAll(){let l=bank.concat(practice11).filter(matches).filter(canExpand);if(l.every(x=>expanded.has(x.id)))expanded.clear();else l.forEach(x=>expanded.add(x.id));results()}
function toggle(id){expanded.has(id)?expanded.delete(id):expanded.add(id);results()}
function mark(k,id,yes=!state[k].includes(id)){state[k]=state[k].filter(v=>v!==id);if(yes)state[k].push(id);persist()}
function flag(k,id){mark(k,id);if(k!=='saved'&&state[k].includes(id))mark(k==='rev'?'done':'rev',id,false);results()}
function diagram(x){if(![ '1-Short-7','1-Long-4','1-Long-17','1-Long-13'].includes(x.id))return ''
let plates=x.id==='1-Long-17',shell=x.id==='1-Long-13',ax=x.id==='1-Long-4'
if(plates)return '<figure><div>'+capacitor(5)+'</div><label>Plate separation · area 100 cm² in vacuum<input type="range" min="1" max="7" value="5" oninput="this.closest(&quot;figure&quot;).firstElementChild.innerHTML=capacitor(+this.value)"></label></figure>'
return '<svg class="diagram" viewBox="0 0 360 150" fill="none" stroke="currentColor" stroke-width="2">'+(shell?'<circle cx="180" cy="75" r="40"/><circle cx="180" cy="75" r="68" stroke-dasharray="5 5"/><path d="M180 75h40m-40 0v-68"/><text x="195" y="69">R</text><text x="160" y="30">r</text>':ax?'<path d="M25 75h305M110 67v16"/><circle cx="50" cy="75" r="10" fill="#3476ed"/><circle cx="170" cy="75" r="10" fill="#ee6363"/><circle cx="310" cy="75" r="3"/><text x="40" y="53">−q</text><text x="160" y="53">+q</text><text x="104" y="105">O</text><text x="305" y="53">P</text><path d="M110 118H310m-200-5v10m200-10v10"/><text x="205" y="139">r</text>':'<g transform="translate(92 0) scale(1.25)">'+art(0).replace('<svg ','<svg width="140" height="120" ')+'</g>')+'</svg>'}
function capacitor(d){
let left=180-18*d,right=180+18*d
return '<svg class="diagram" viewBox="0 0 360 150" fill="none" stroke="currentColor" stroke-width="2"><path stroke-width="6" d="M'+left+' 16v118M'+right+' 16v118"/><text x="'+(left-34)+'" y="80">+Q</text><text x="'+(right+7)+'" y="80">−Q</text>'+[35,75,115].map(y=>'<g transform="translate('+(left+5)+' '+y+')"><path class="flow" stroke="#357def" stroke-dasharray="8 4" d="M0 0h'+(36*d-10)+'"/><path d="M'+(36*d-20)+' -5l10 5-10 5"/></g>').join('')+'</svg><center>Gap '+d+' mm · Capacitance '+(88.54/d).toFixed(2)+' pF</center>'}
function esc(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')}
function optionLabel(x,i){
 return '<span class="optLetter">'+('ABCD'[i])+'</span><span>'+esc(x.options[i])+'</span>'
}
function promptFor(x){
 const options=x.options&&page!=='practice'?'<div class="optionList">'+x.options.map((o,i)=>'<div>'+optionLabel(x,i)+'</div>').join('')+'</div>':''
 return '<h3>'+esc(x.q)+'</h3>'+sketch(x.id)+options
}
function accepted(x,c){return c===x.key.toUpperCase()}
function writtenNote(x){return x.n===1 && (x.kind==='Short'||x.kind==='Long')}
function hasAnswer(x){return Boolean(lessons[x.id]||writtenNote(x)||x.key||x.answer||x.note)}
function canExpand(x){return hasAnswer(x)||Boolean(x.f && page!=='formulas')}
function formulaBox(x){
 const labels=x.f.split(';')
 return '<div class="formulaBox">'+formulaPaths[x.id].map(([w,h,d],i)=>'<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(labels[i])+'"><path fill="currentColor" d="'+d+'"/></svg>').join('')+'<p>'+esc(x.condition)+'</p></div>'
}
function solution(x){
 if(lessons[x.id])return lessonAnswer(x)
 if(x.n===1&&x.kind==='Problem')return '<div class="answer"><p>'+esc(numData[x.num-1][3])+'</p>'+numArt(x.num-1)+'<p class="guideTip">'+esc(x.answer)+'</p><a class="btn" href="#lab/1/numbers/'+(x.num-1)+'">Guided solution</a></div>'
 if(writtenNote(x))return directAnswer(x)
 let text=''
 if(x.key)text='<p><b>Answer · '+x.key.toUpperCase()+'</b> · '+esc(x.options[x.key.charCodeAt(0)-97])+'</p>'
 if(x.answer)text='<p><b>Solution</b></p><p>'+esc(x.answer)+'</p>'
 if(x.note)text+='<p><b>Pozhil study note</b> · '+esc(x.note)+'</p>'
 return '<div class="answer">'+(x.f&&page!=='formulas'?formulaBox(x):'')+diagram(x)+text+'</div>'
}
function card(x,i,nested=false){let open=canExpand(x)&&expanded.has(x.id),id="'"+x.id+"'",form=page==='formulas'
return '<article class="panel" data-bank-id="'+esc(x.id)+'"><div class="meta">'+sourceLabel(x)+'</div>'+(page==='unit'?examLinks(x.id):'')+promptFor(x)+(form&&!nested?formulaBox(x):'')+'<div class="actions">'+(canExpand(x)?'<button class="primary" aria-expanded="'+open+'" onclick="toggle('+id+')">'+(open?'Hide':'Show')+(hasAnswer(x)?' answer':' formula')+'</button>':'')+['saved','rev','done'].map((k,j)=>'<button class="'+(state[k].includes(x.id)?'on':'')+'" aria-pressed="'+state[k].includes(x.id)+'" onclick="flag(\''+k+'\','+id+')">'+(j?'':icon('save'))+(state[k].includes(x.id)?['Saved','In revision','Completed ✓'][j]:['Save','Revise later','Complete'][j])+'</button>').join('')+'</div>'+(open?solution(x):'')+'</article>'}
function printCards(){window.print()}
function stats(){dialog.className="";dialog.innerHTML='<h2>Learning progress</h2><p>'+bank.filter(x=>state.done.includes(x.id)).length+' of '+bank.length+' questions completed</p><p>'+state.right+' correct in '+state.tries+' MCQ attempts'+(state.tries?' · '+Math.round(100*state.right/state.tries)+'% accuracy':'')+'</p><p>'+state.rev.length+' items for revision · '+state.saved.length+' saved</p><p class="muted">'+(storageBlocked?'Progress is temporary in this session.':'Progress is stored in this browser.')+'</p><div class="actions"><button onclick="review()">Review mistakes & revision</button><button onclick="dialog.close()">Close</button></div>';dialog.showModal()}
function review(){history.pushState(null,'','#chapters');route();choose('Revision')}
function setup(){main.innerHTML='<div class="row"><h2>Practice</h2></div><section class="panel"><h3>Quick MCQ test</h3><p>Practise the 150 textbook MCQs. Select an answer to see the answer key and a study note. Missed questions are saved for revision.</p><div class="actions"><select aria-label="Practice chapter" id="scope"><option value="0">All chapters</option>'+chapters.map((c,i)=>'<option value="'+(i+1)+'">'+c+'</option>').join('')+'</select><button class="primary" onclick="start()">Start test</button></div></section>'}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function start(){let n=+$('#scope').value;session=shuffle(bank.filter(x=>x.kind==="MCQ"&&(!n||x.n===n)));at=score=0;nextQ()}
function lessonReturn(){
 return location.hash.endsWith('/check')?'<a class="btn" href="#'+(chapter===1?'notes/1':'lab/'+chapter+'/notes')+'">Back to study notes</a>':''
}
function nextQ(){locked=false;if(at===session.length){main.innerHTML='<section class="panel"><h2>Score · '+score+' / '+at+'</h2><p>'+Math.round(score*100/at)+'% correct</p><div class="actions"><button onclick="setup()">New test</button><button onclick="review()">Revision list</button>'+lessonReturn()+'</div></section>';return}
order=["A","B","C","D"];scrollTo(0,0);quiz();$('.choice').focus({preventScroll:true})}
function answer(j){if(locked)return;locked=true;let x=session[at],ok=accepted(x,order[j]);state.tries++;if(ok){state.right++;score++}mark('rev',x.id,!ok);if(ok)mark('done',x.id,true);quiz(j);$('[role=status]').textContent=ok?'Correct':'Answer '+x.key.toUpperCase();$('.panel .primary')?.focus()}
function quiz(j){let x=session[at],ok=accepted(x,order[j])
main.innerHTML='<div class="row"><h2>Practice · '+(at+1)+' / '+session.length+'</h2><button onclick="setup()">End practice</button>'+lessonReturn()+'</div><article class="panel"><div class="meta">'+chapters[x.n-1]+' · '+sourceLabel(x)+'</div>'+promptFor(x)+'<div class="letters">'+order.map((c,i)=>'<button class="choice '+(locked?accepted(x,c)?'good':i===j?'bad':'':'')+'" '+(locked?'disabled':'')+' onclick="answer('+i+')">'+optionLabel(x,i)+'</button>').join('')+'</div>'+(locked?'<h3>'+(ok?'Correct!':'Answer · '+x.key.toUpperCase())+'</h3>'+solution(x)+'<div class="actions"><button class="primary" onclick="at++;nextQ()">'+(at+1===session.length?'View score':'Next question')+'</button></div>':'')+'</article>'}
// Public exam references: year suffix.question, ~ for a partial or related task.
// IDs come from the textbook bank or the Unit 1 guide. A/B/M numbers differ.
const examHistory = {
'1-MCQ-15':'22.5','1-Short-2':'~23.34a','1-Short-3':'25.31 ~23.34a',
'1-Short-5':'23.16 26.16','1-Short-10':'21.19 24.18','1-Short-12':'~26.13','1-Short-21':'22.16',
'1-Long-2':'~23.34a','1-Long-4':'~21.35a ~24.38a','1-Long-6':'23.25','1-Long-7':'22.35a 26.34a',
'1-Long-10':'24.32','1-Long-11':'25.34a','1-Long-18':'21.28','1-Long-20':'~22.30',
'guide204':'23.16 26.16','guide211':'~26.13','guide303':'24.32','guide305':'21.28','guide306':'26.25','guide307':'~22.30',
'guide308':'~25.7','guide501':'~21.35a ~24.38a','guide502':'22.35a 26.34a','guide503':'25.34a',
'2-MCQ-3':'24.3','2-Short-7':'22.23','2-Short-13':'~21.25 ~23.26 ~25.25','2-Short-14':'~21.25 ~23.26 ~25.25',
'2-Short-17':'26.17','2-Short-20':'21.18','2-Short-21':'24.20','2-Long-1':'23.37a ~22.26',
'2-Long-4':'22.38b','2-Long-5':'21.25 23.26 25.25','2-Long-7':'24.34b 26.35a','2-Long-8':'25.35a',
'2-Problem-3':'~21.37b ~24.26',
'3-Short-8':'21.21 23.18','3-Short-10':'24.16','3-Short-20':'~23.27','3-Long-7':'~21.34a ~22.36a',
'3-Long-8':'23.35a 26.37a ~25.18','3-Long-10':'25.36a','3-Long-11':'~23.27','3-Long-14':'~22.32 ~25.27',
'3-Long-17':'~22.17 ~24.28 ~26.27',
'4-MCQ-3':'~23.12','4-MCQ-7':'21.3 25.3','4-Short-3':'25.17','4-Short-4':'22.20','4-Short-6':'21.16 26.18',
'4-Short-20':'23.17','4-Long-7':'24.30','4-Long-10':'23.28 ~25.37a','4-Long-15':'22.34b ~21.32','4-Long-16':'21.32',
'4-Long-18':'~24.36b','4-Long-19':'21.38b 23.36a ~26.38b','4-Long-21':'26.28',
'5-Short-1':'22.22','5-Short-2':'24.22','5-Short-3':'~21.36b ~26.36a','5-Short-5':'~21.23 ~26.19',
'5-Short-6':'23.29','5-Long-1':'21.36b 26.36a','5-Long-4':'24.37b ~22.22','5-Long-6':'25.29 ~23.38a',
'5-Long-8':'22.37b','5-Long-9':'25.38b',
'6-Short-2':'~22.25','6-Short-4':'~23.31 ~25.20','6-Short-11':'21.26 ~26.29','6-Short-12':'~26.29','6-Short-13':'23.19',
'6-Short-23':'~24.27','6-Short-28':'21.22','6-Long-2':'23.34b 25.35b','6-Long-7':'21.38a 22.38a','6-Long-9':'24.35b ~26.36b',
'7-Short-6':'25.21','7-Short-10':'25.30','7-Short-20':'21.29 24.31 26.30','7-Short-28':'~26.37b','7-Short-30':'24.17',
'7-Short-31':'22.29 ~26.37b','7-Short-32':'~25.37b','7-Long-4':'~22.35b','7-Long-5':'22.35b','7-Long-7':'23.35b ~26.24',
'7-Long-12':'24.34a','7-Long-15':'~21.37a',
'8-Short-2':'22.18 23.21','8-Short-6':'21.20','8-Short-14':'25.23','8-Long-5':'22.27 23.32 26.35b','8-Long-8':'24.36a',
'8-Long-10':'25.36b','8-Long-13':'23.36b','8-Long-14':'21.27','8-Long-16':'~22.37a',
'9-Short-2':'26.22','9-Short-15':'26.31','9-Short-16':'25.19','9-Short-17':'~26.38a','9-Short-24':'~24.21 ~25.9','9-Short-25':'23.22',
'9-Long-3':'~23.37b','9-Long-4':'22.36b','9-Long-8':'~24.25','9-Long-10':'21.34b 25.38a','9-Long-15':'~24.38b',
'10-MCQ-5':'21.9 23.11','10-Short-3':'22.21','10-Short-4':'25.32','10-Short-14':'24.23','10-Short-29':'~26.34b',
'10-Long-4':'22.34a ~21.31 ~23.23','10-Long-10':'23.38b','10-Long-12':'25.34b','10-Long-16':'24.37a ~21.35b',
'11-MCQ-2':'22.1','11-MCQ-7':'23.15','11-MCQ-10':'24.14','11-Short-3':'~22.1','11-Long-3':'~23.15','11-Long-1':'~25.6'
}
function examLinks(id){
 const refs=examHistory[id]
 if(!refs)return ''
 const count=examFrequency(id).size
 const links=refs.split(' ').map(ref=>{
  const [year,q]=ref.replace('~','').split('.')
  const set=({21:'A',22:'A',25:'A',26:'M'})[year]
  const session=({21:'2021',22:'May 2022'})[year]||'March 20'+year
  const label=session+(set?' · Set '+set:'')+' · Q'+q
  const path='20'+year+(Number(year)<=22?'-A':'')
  return '<a href="#papers/'+path+'/q'+q+'" style="display:inline-flex;align-items:center;min-height:44px;border:1px solid var(--edge);border-radius:10px;padding:6px 10px;color:var(--blue);background:var(--paper);font:600 14px/1.4 system-ui;letter-spacing:normal;text-transform:none">'+(ref.startsWith('~')?'Related':'Asked')+' · '+label+' ↗</a>'
 })
 return (count>1?'<b class="trendStat">Asked in '+count+' exam years</b>':'')+'<span class="examHistory" style="display:flex;flex-wrap:wrap;gap:6px;margin:9px 0 4px">'+links.join('')+'</span>'
}
function showImportantHistory(){
 const ids=new Map(bank.filter(x=>x.n===chapter).map(x=>[x.q,x.id]))
 if(chapter===1)guide.forEach(v=>ids.set(v.title,'guide'+(100*v.m+v.n)))
 for(const summary of main.querySelectorAll('details.examQ > summary')){
  const id=ids.get(summary.lastChild.textContent.trim())
  if(id)summary.insertAdjacentHTML('beforeend',examLinks(id))
 }
}
function openExamQuestion(){
 const match=location.hash.match(/^#papers\/[^/]+\/q(\d+[ab]?)$/)
 if(!match)return
 const row=[...main.querySelectorAll('details.examQ')].find(d=>d.querySelector('summary span')?.textContent.split(' ')[0]==='Q'+match[1])
 if(row){row.open=true;row.scrollIntoView({block:'start'});row.querySelector('summary').focus({preventScroll:true})}
}

// Primary unit per printed question. A = unit 10, B = unit 11.
// Blocks are Parts I–IV, with both alternatives in printed order.
const paperUnits={
 21:'1B459143A672378 472183651 268173A49 391A857264',
 22:'B8A415623829497 13894A526 628A71934 A417398562',
 23:'8752297156A43AB 1436789A2 12345A689 163748295A',
 24:'A529743641187BA 3714295A6 92638471A 723684A519',
 25:'A3425B1697718A7 143967A82 2834571A9 1A26384795',
 26:'123456789AB317A 1245689A7 1234679A8 1A28563794'
}
const trendsLink='<a class="panel papersLink" href="#trends">'+icon('book')+'<span>Public exam analysis<small>Repeated questions · Unit weightage</small></span><span aria-hidden="true">→</span></a>'
function examFrequency(id){
 return new Set((examHistory[id]||'').split(' ').filter(r=>r&&!r.startsWith('~')).map(r=>r.slice(0,2)))
}
function examTrends(){
 const years=Object.keys(paperUnits).reverse()
 const records=[]
 for(const y of years) [...paperUnits[y].replaceAll(' ','')].forEach((code,i)=>{
  const q=i<33?String(i+1):String(34+Math.floor((i-33)/2))+(i%2?'a':'b')
  records.push({y,q,n:parseInt(code,12),marks:i<15?1:i<24?2:i<33?3:5})
 })
 const rows=bank.map(x=>({x,years:examFrequency(x.id)})).sort((a,b)=>b.years.size-a.years.size)
 main.innerHTML=`<a class="muted" href="#papers">← Public exam papers</a>
 <h1 style="margin:18px 0;font-size:clamp(26px,4vw,38px)">Public exam analysis</h1>
 <p class="muted">2021–2026 · One paper per year · Set A for 2021 and 2022</p>
 <div class="actions" style="margin:16px 0"><button id="freqTab">Repeated questions</button><button id="weightTab">Unit weightage</button></div>
 <section id="freqView">
 <p>Ranked by distinct exam years with a direct match. Related questions and shuffled sets do not increase the count. The index is partial, so missing references do not rule out an appearance.</p>
 <div class="trendFilters">
 <label>Frequency<select id="freq"><option value="2+">Repeated · 2+ years</option><option value="3+">3+ years</option><option value="2">Exactly twice</option><option value="1">Once</option><option value="0">No direct match recorded</option><option value="all">All questions</option></select></label>
 <label>Unit<select id="trendUnit"><option value="">All units</option>${chapters.map((c,i)=>'<option value="'+(i+1)+'">'+(i+1)+' · '+esc(c)+'</option>').join('')}</select></label>
 <label>Appeared in<select id="trendYear"><option value="">Any year</option>${years.map(y=>'<option value="'+y+'">20'+y+'</option>').join('')}</select></label>
 <label>Question type<select id="trendKind"><option value="">All types</option>${[...new Set(bank.map(x=>x.kind))].map(k=>'<option value="'+k+'">'+(names[k]||k)+'</option>').join('')}</select></label></div>
 <div id="trendCount" role="status"></div><div id="trendList"></div><button id="moreTrends">Show more questions</button></section>
 <section id="weightView" hidden>
 <p>Share of marks offered by each unit. Each paper offers 110 marks including optional questions and both five-mark alternatives. Students answer 70 marks. Each question is assigned to its primary unit. These are historical figures, not predicted marks.</p>
 <div class="trendFilters"><label>Exam year<select id="weightYear"><option value="">All six years</option>${years.map(y=>'<option value="'+y+'">20'+y+'</option>').join('')}</select></label></div>
 <p id="weightTotal" role="status"></p><div id="weightList"></div></section>`
 function drawWeights(){
  const items=records.filter(r=>!$('#weightYear').value||r.y===$('#weightYear').value)
  const sum=a=>a.reduce((s,r)=>s+r.marks,0),total=sum(items)
  const units=chapters.map((c,i)=>({c,n:i+1,refs:items.filter(r=>r.n===i+1)})).sort((a,b)=>sum(b.refs)-sum(a.refs))
  $('#weightTotal').textContent=items.length+' questions and alternatives · '+total+' marks offered. Expand a unit to check the sources.'
  $('#weightList').innerHTML=units.map(({c,n,refs})=>{
   const marks=sum(refs)
   return `<details class="examQ"><summary>Unit ${n} · ${esc(c)}<b class="trendStat">${marks} marks · ${(marks*100/total).toFixed(1)}%</b><progress aria-label="Marks offered" value="${marks}" max="${total}"></progress></summary><div>${[1,2,3,5].map(m=>{
    const group=refs.filter(r=>r.marks===m)
    return group.length?'<strong>'+group.length+' × '+m+' = '+group.length*m+' marks</strong><div class="actions" style="margin:8px 0 16px">'+group.map(r=>'<a class="btn" href="#papers/20'+r.y+(+r.y<=22?'-A':'')+'/q'+r.q+'">20'+r.y+' · Q'+r.q+'</a>').join('')+'</div>':''
   }).join('')}<a class="btn primary" href="#unit/${n}">Book Back Questions →</a></div></details>`
  }).join('')
 }
 let shown=0,filtered=[]
 function more(){
  const batch=filtered.slice(shown,shown+20)
  $('#trendList').insertAdjacentHTML('beforeend',batch.map(({x,years})=>`<article class="panel"><div class="meta">Unit ${x.n} · ${names[x.kind]||x.kind} · Q${x.num}</div><b class="trendStat">${years.size?'Asked in '+years.size+' exam year'+(years.size===1?'':'s'):'No direct match recorded'}</b>${promptFor(x)}${examLinks(x.id)}<a class="btn" href="#unit/${x.n}/${x.id}">Open textbook question →</a></article>`).join(''))
  shown+=batch.length
  $('#moreTrends').hidden=shown>=filtered.length
  $('#trendCount').textContent=filtered.length?shown+' of '+filtered.length+' questions':'No matching questions. Try another filter.'
 }
 function draw(){
  const f=$('#freq').value,n=$('#trendUnit').value,y=$('#trendYear').value,k=$('#trendKind').value
  filtered=rows.filter(r=>(!n||r.x.n===+n)&&(!y||r.years.has(y))&&(!k||k===r.x.kind)&&(f==='all'||(f.endsWith('+')?r.years.size>=parseInt(f):r.years.size===+f)))
  shown=0;$('#trendList').innerHTML='';more()
 }
 function tab(weight){
  $('#freqView').hidden=weight;$('#weightView').hidden=!weight
  for(const [el,on] of [[$('#freqTab'),!weight],[$('#weightTab'),weight]]){
   el.classList.toggle('primary',on);el.setAttribute('aria-pressed',on)
  }
 }
 $('#freqTab').onclick=()=>tab(false);$('#weightTab').onclick=()=>tab(true)
 $('#moreTrends').onclick=more;$('#weightYear').onchange=drawWeights
 $('#freqView').onchange=draw
 tab(false);draw();drawWeights()
}

const trendStyle=document.createElement('style')
trendStyle.textContent='.trendFilters{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,215px),1fr));gap:12px;margin:18px 0}.trendFilters label{min-width:0;font-weight:600}.trendFilters select{display:block;width:100%;margin-top:5px;font-size:16px}.trendStat{display:block;color:var(--blue);font-size:15px;margin:8px 0}#weightList progress{display:block;width:100%;accent-color:var(--blue)}#weightList .actions{flex-wrap:wrap}#moreTrends[hidden],#freqView[hidden],#weightView[hidden]{display:none}#trendList article{margin:14px 0}#trendList .btn{margin-top:12px}'
document.head.append(trendStyle)
function dailyPractice(){
 const pool=bank.filter(x=>x.kind==='MCQ')
 const day=Math.floor(Date.now()/86400000+5.5/24)
 session=Array.from({length:10},(_,i)=>pool[(day*11+i*17)%pool.length])
 at=score=0;nextQ()
}
function dashboard(){
 const count=bank.filter(x=>state.done.includes(x.id)).length
 const last=/^(?:lab|unit|notes)\/([1-9]|1[01])(?:\/[a-z0-9]+)*$/.exec(state.lastUnit||'')
 const n=last?+last[1]:1
 const focus=chapters.map((name,i)=>({name,n:i+1,num:bank.filter(x=>x.n===i+1&&state.rev.includes(x.id)).length})).sort((a,b)=>b.num-a.num)[0]
 const tiles=[['chart','trends','Exam analysis'],['formula','formulas','Formula sheet'],['play','practice','Practice tests']]
 return `<div id="studyHome"><div class="studyTop">
 <section class="studyBanner"><img alt="" src="atom.svg"><small>CLASS 12 PHYSICS · TAMIL NADU</small>
 <h1>${last?'Continue learning':'Physics Question Bank'}</h1>
 <p>${last?'Unit '+n+' · '+esc(chapters[n-1]):bank.length+' textbook questions across 11 units'}</p>
 <div><a class="btn primary" href="#${last?last[0]:'lab/1'}">${last?'Resume unit':'Start Unit 1'} →</a><a class="btn" href="#practice/daily">${icon('play')} Daily 10 MCQs</a></div></section>
 <section class="studyStats"><div><h2>My progress</h2><button onclick="stats()">Details →</button></div>
 <p><strong>${count} / ${bank.length}</strong> completed</p>
 <progress aria-label="Textbook questions completed" value="${count}" max="${bank.length}"></progress>
 <div class="metrics"><a href="#saved"><b>${state.saved.length}</b>Saved</a><button onclick="review()"><b>${state.rev.length}</b>Review</button><button onclick="stats()"><b>${state.tries?Math.round(state.right/state.tries*100)+'%':'—'}</b>Accuracy</button></div>
 </section></div>
 <div class="shortcuts">${tiles.map(([ic,path,label])=>'<a href="#'+path+'">'+icon(ic)+label+'</a>').join('')}</div>
 <div class="today"><a href="#${focus.num?'unit/'+focus.n+'/revision':'trends'}"><span><strong>Today’s revision</strong><br>${focus.num?'Unit '+focus.n+' · '+esc(focus.name)+' · '+focus.num+' to review':'Explore repeated public exam questions'}</span> →</a>
 <label><span id="dateHint" aria-live="polite">Set exam date</span><input type="date" aria-label="My exam date" onchange="examCountdown(true)"></label></div></div>`
}
function examCountdown(save=false){
 const input=$('#studyHome input[type=date]')
 if(!input)return
 try{
  if(save)localStorage.setItem('pozhilExamDate',input.value)
  else input.value=localStorage.getItem('pozhilExamDate')||''
 }catch{if(save)storageWarning()}
 const days=input.valueAsNumber/86400000-Math.floor(Date.now()/86400000+5.5/24)
 $('#dateHint').textContent=!input.value?'Set exam date':days<0?'Update exam date':days===0?'Exam today':days+' day'+(days===1?'':'s')+' to exam'
}
const homeStyle=document.createElement('style')
homeStyle.textContent=`
.chapterHead{margin:0 0 18px;display:flex;gap:12px}
.chapterHead h2{margin-right:auto}
#chapterFilter{width:155px}
@media screen and (max-width:1150px) and (min-width:761px){header nav{gap:14px}header nav svg{display:none}}
@media screen and (max-width:880px) and (min-width:761px){header nav{gap:9px;font-size:13px}.bar .logo{font-size:18px}}
@media screen and (max-width:760px){
 main .chapterHead{display:grid;grid-template-columns:1fr auto;margin:0 0 14px}
 main .chapterHead h2{font-size:clamp(19px,5vw,24px)}
 main .chapterHead .search{grid-column:1/-1;width:100%}
 #chapterFilter{width:clamp(112px,34vw,155px);padding:10px 6px;font-size:14px}
 header nav a{font-size:clamp(10px,2.9vw,12px)}
 #studyHome .shortcuts a:last-child{grid-column:1/-1}
}
#studyHome{margin:28px 0;display:grid;gap:14px}
.studyTop,.shortcuts{display:grid;gap:14px;grid-template-columns:1.65fr 1fr}
.studyBanner,.studyStats,.shortcuts a,.today{border:1px solid var(--edge);border-radius:18px;background:var(--paper)}
.studyBanner{isolation:isolate;position:relative;overflow:hidden;padding:30px;background:linear-gradient(115deg,#091c47,#143c8e);color:white;display:flex;flex-direction:column;justify-content:center}
.studyBanner img{position:absolute;z-index:-1;width:48%;right:-9%;top:50%;transform:translateY(-50%)}
.studyBanner small{color:#b8dbff;font-weight:700;font-size:12px;letter-spacing:1px}
.studyBanner h1{font-size:clamp(30px,3.3vw,44px);max-width:69%;margin:12px 0;letter-spacing:-1px;text-wrap:balance}
.studyBanner p{max-width:65%;color:#e3edff;margin:0 0 20px}
.studyBanner div,.studyStats>div,.today,.today label{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.studyBanner .btn:not(.primary){color:#112d60;background:white}
.studyStats{padding:22px;display:grid;align-content:center;gap:12px}
.studyStats>div,.today{justify-content:space-between}
.studyStats h2{font-size:22px}
.studyStats button,.metrics a{background:none;border:0;padding:0;min-height:44px;color:var(--blue)}
.studyStats p{margin:0;color:var(--muted)}
.studyStats strong{color:var(--ink);font-size:20px}
.studyStats progress{width:100%;height:12px;accent-color:var(--blue)}
.metrics{border-top:1px solid var(--edge);padding-top:12px}
.metrics>*{display:grid;gap:1px;text-align:center;flex:1;font-size:14px;font-weight:500}
.metrics b{font-size:21px;color:var(--ink)}
.shortcuts{grid-template-columns:repeat(3,1fr)}
.shortcuts a{padding:16px;font-weight:650;justify-content:center}
.shortcuts a:hover{border-color:var(--blue)}
.shortcuts svg,.today strong{color:var(--blue)}
.today{padding:12px 18px;font-size:15px}
.today input{width:auto;font-size:16px;padding:8px}
.today a{min-height:44px;flex:1;min-width:210px}
@media(max-width:900px){.studyTop{grid-template-columns:1fr}.shortcuts{grid-template-columns:repeat(2,1fr)}.studyBanner img{max-width:310px;right:-4%}}
@media(max-width:600px){
 #studyHome,.studyTop,.shortcuts{gap:9px}
 .studyBanner,.studyStats,.today{padding:14px}
 .studyBanner img{width:50%;right:-8%;top:39%}
 .studyBanner h1{font-size:26px;margin:8px 0}
 .studyBanner small{font-size:10px}
 .studyBanner p{font-size:14px;margin-bottom:14px}
 .studyBanner div{gap:6px}.studyBanner .btn{flex:1;padding:10px 2px;font-size:13px;gap:3px;min-height:44px}
 .studyStats{gap:5px}.studyStats h2{font-size:19px}.studyStats strong{font-size:17px}
 .shortcuts a{padding:12px 3px;gap:5px;font-size:14px}
 .today label{width:100%;justify-content:space-between;border-top:1px solid var(--edge);padding-top:10px}
 .today input{max-width:100%}
}
@media(max-width:355px){.shortcuts svg,.studyBanner .btn svg{display:none}}
`
document.head.append(homeStyle)

// Each feature uses the same underlying answer and progress ID as its exam card.
const studyFeatures=[
[7,'Van de Graaff generator','How can a moving belt produce a potential of millions of volts? The belt carries small amounts of charge to a hollow metal dome. Each trip adds charge, raising the potential of the dome relative to its surroundings.',
'For an isolated spherical dome, V = kQ/R. A dome of radius 0.45 m carrying 5 μC reaches approximately (9 × 10⁹ × 5 × 10⁻⁶) / 0.45 = 100,000 V. This estimate neglects leakage.',
'Why does the dome have a smooth surface?','Sharp points concentrate the electric field and encourage charge to leak into the air. The combs use this effect deliberately, while the dome is smooth to reduce it.',
'Can the voltage rise forever?','No. When the surrounding air ionises, charge escapes. Losses eventually limit the potential.'],
[7,'Finding resistance with a metre bridge','A metre bridge lets us measure an unknown resistance by looking for a point where a galvanometer reads zero. The wire has a uniform cross section, so the resistance of each segment is proportional to its length.',
'With unknown X on the left and 6 Ω on the right, a balance length of 40 cm from the left gives X = 6 × 40/60 = 4 Ω.',
'What does a zero reading mean?','The jockey and the junction of the two resistors are at the same potential. No current flows through the galvanometer.',
'Why aim for a balance point near the middle?','A small error in locating the contact has a smaller fractional effect on the ratio of the two lengths.'],
[8,'How a cyclotron accelerates particles','A cyclotron sends a charged particle across the same gap many times. An alternating electric field speeds it up in the gap. Inside each hollow D-shaped electrode, a magnetic field bends its path back towards the gap.',
'For a non-relativistic particle, r = mv/(|q|B). At fixed field strength, doubling its speed doubles the orbit radius.',
'Does the magnetic field increase the speed?','No. The magnetic force is perpendicular to the velocity. The electric field supplies the energy.',
'Why does the voltage reverse?','The particle returns to the gap travelling in the opposite direction. Reversing the field ensures it gains energy again.'],
[15,'How a transformer changes voltage','Two coils on a shared magnetic core can transfer energy without a direct electrical connection. Alternating current in the primary produces changing magnetic flux through the secondary.',
'An ideal transformer with 500 primary turns and 100 secondary turns reduces 230 V to 230 × 100/500 = 46 V.',
'Why is a steady DC supply unsuitable?','After the switching transient, constant flux induces no secondary voltage. A large primary current may overheat the coil.',
'Does a step-up transformer create energy?','No. For an ideal transformer a higher secondary voltage comes with a lower current at the same power.'],
[1,'Maxwell’s equations','Four equations connect electric and magnetic fields to their sources. Two describe flux through closed surfaces. The other two describe circulation around closed paths.',
'Imagine a closed surface around an electric dipole. Its net charge is zero, so the total electric flux is zero even though the field need not vanish at individual points.',
'Why is the net magnetic flux zero?','Magnetic field lines have no isolated starting or ending points. Flux entering a closed surface balances flux leaving it.',
'What changes between charging capacitor plates?','The electric flux changes. The displacement current term accounts for this even when charge does not cross the insulating gap.'],
[2,'Measuring light speed with Fizeau’s wheel','A beam passes through a gap in a rotating wheel, reflects from a distant mirror and returns. If a tooth blocks the returning beam, the wheel has acted as a clock for the round trip.',
'For 500 teeth, a mirror 7,500 m away and first extinction at 20 revolutions per second, c = 4 × 500 × 7,500 × 20 = 3 × 10⁸ m/s.',
'Why use twice the mirror distance?','The light travels to the mirror and back before meeting the wheel again.',
'What is first extinction?','It is the first speed at which the next tooth replaces the outgoing gap before the reflected beam returns.'],
[7,'Single-slit diffraction','Light spreading through a narrow slit produces a broad bright centre and weaker side bands. Different parts of the same wavefront contribute waves that can reinforce or cancel one another.',
'At the first minimum, sin θ = λ/a. With wavelength 500 nm and slit width 0.1 mm, sin θ = 0.005, so θ is about 0.29°.',
'What happens when the slit narrows?','The first minima move farther from the centre, widening the central maximum.',
'Why is the centre bright?','At zero angle all points across the slit have equal optical paths to the far-field observation point. Their contributions add in phase.'],
[8,'Einstein’s photoelectric equation','A photon transfers energy to an electron in a metal. Some of that energy is needed for escape. The rest sets the maximum kinetic energy of the emitted electrons.',
'If the photon energy is 4.5 eV and the work function is 2.0 eV, the maximum kinetic energy is 2.5 eV. A stopping potential of magnitude 2.5 V is needed.',
'What sets the threshold frequency?','The minimum photon energy equals the work function, so the threshold frequency is the work function divided by Planck’s constant.',
'Does brighter light raise the maximum kinetic energy?','At fixed frequency above threshold, greater intensity supplies more photons and can increase the current. The maximum kinetic energy stays the same.'],
[10,'Radioactive decay and half-life','We cannot predict the instant when an individual unstable nucleus will decay. For a large sample, the expected decay rate is proportional to the number of undecayed nuclei.',
'If a sample begins with 8,000 unstable nuclei, after three half-lives the expected number remaining is 8,000 × (½)³ = 1,000.',
'Does half-life depend on the sample size?','No. It is a property of the radioactive nuclide under the given conditions.',
'Is activity the number of nuclei left?','Activity measures decays per second. It equals the decay constant multiplied by the number of undecayed nuclei.'],
[4,'Full-wave rectification','A full-wave rectifier uses both halves of an alternating input. Different diode paths conduct on alternate half cycles, but the current through the load keeps the same direction.',
'A 50 Hz input completes 50 cycles every second. Two output pulses per cycle give a ripple frequency of 100 Hz.',
'Is the output perfectly steady?','No. It is pulsating DC. A smoothing capacitor can reduce the variation.',
'What does a reverse-biased diode do?','It largely blocks current in that branch, leaving the forward-biased path to carry the load current.'],
[3,'How a robot senses and acts','A robot links information about its surroundings to a physical action. Sensors measure, a controller decides and actuators move. Feedback lets the controller adjust its next command.',
'Consider a line-following robot. When the left sensor detects the line to the left of centre, the controller can slow the left wheel. The robot turns left and measures again.',
'What is an actuator?','It converts a control signal and supplied energy into physical action. A motor turning a wheel is one example.',
'Why is feedback useful?','It shows whether an action had the intended effect. The controller can then correct errors caused by changes in the surface or load.']
]
function domeDiagram(){
 return `<figure class="dome"><svg role="img" aria-label="Van de Graaff generator. The left belt strand moves charge from the lower comb to the upper comb connected to the dome." viewBox="0 -24 420 360">
 <g stroke="#6841a4" stroke-width="3" fill="none"><path d="M169 163A93 93 0 1 1 251 163L251 175H169Z" fill="#f0eaff"/><rect x="166" y="176" width="88" height="142" rx="6" fill="#fff3b8"/><rect x="185" y="109" width="50" height="192" rx="25" fill="#fff"/><circle cx="210" cy="134" r="24" fill="#dccbf9"/><circle cx="210" cy="276" r="24" fill="#dccbf9"/><path d="M119 98H176V148M176 124l5 3m-5 6 5 3m-5 6 5 3M90 276H176V290M176 277l5 3m-5 5 5 3M176 276v-10l5 3"/><path d="M200 234v-49l-5 9m5-9 5 9M220 185v49l-5-9m5 9 5-9" stroke="#00796b"/></g>
 <g fill="#5b2589" font-family="Arial" font-size="17" font-weight="bold"><text x="141" y="68">+　 +　 +　 +</text><text x="178" y="182">+</text><text x="178" y="214">+</text><text x="178" y="246">+</text></g>
 <path d="M275 36H308M165 117H112M230 134H313M235 205H301M253 245H304M210 276H310" stroke="#635777" fill="none"/>
 <g font-size="15" fill="#251c3e" font-family="Arial"><text x="312" y="40">Metal dome</text><text x="8" y="121">Upper comb</text><text x="316" y="138">Top roller</text><text x="307" y="210">Moving belt</text><text x="308" y="241">Insulating</text><text x="308" y="257">support</text><text x="314" y="281">Drive roller</text><text x="8" y="263">Lower comb</text><text x="6" y="281">+ Supply</text></g></svg>
 <figcaption>The belt moves up on the left. The upper comb transfers charge to the dome.</figcaption></figure>`
}
function readingLesson(){
 const [featured,name,lead,example,q1,a1,q2,a2]=studyFeatures[chapter-1]
 const base=chapter===1?'notes/1':'lab/'+chapter+'/notes'
 const topics=chapter===1?guide.filter(v=>v.m===5):bank.filter(x=>x.n===chapter&&x.kind==='Long')
 const number=Number(location.hash.split('/read/')[1])||featured
 const item=topics[number-1]||topics[featured-1]
 const active=topics.indexOf(item)+1,feature=active===featured
 const title=x=>x.title||x.q
 const link=i=>'#'+base+'/read/'+i
 const answer=chapter===1?noteBody(feature?{...item,art:''}:item):solution(item)
 const id=chapter===1?noteId(item):item.id
 const related=chapter===1?guide.filter(v=>v.m===2).sort((a,b)=>Number(b.t===item.t)-Number(a.t===item.t)):briefs.filter(v=>v.n===chapter&&v.m===2)
 const words=new Set(title(item).toLowerCase().match(/[a-z]{5,}/g)||[])
 const similarity=v=>(title(v).toLowerCase().match(/[a-z]{5,}/g)||[]).filter(w=>words.has(w)).length
 related.sort((a,b)=>similarity(b)-similarity(a))
 const faqs=feature?[[q1,esc(a1)],[q2,esc(a2)]]:related.slice(0,2).map(v=>[title(v),chapter===1?noteBody(v):briefAnswer(v)])
 main.innerHTML=barU()+`<article class="reader">
 <div class="readModes"><b>Study notes</b>${[2,3,5].map(m=>'<a class="btn" href="#'+base+(chapter===1?'/marks':'')+'/'+m+'">'+m+' marks</a>').join('')}</div>
 <label class="readPick">Unit ${chapter} · ${esc(chapters[chapter-1])}<select aria-label="Choose a lesson" onchange="location.hash=this.value">${topics.map((v,i)=>'<option value="'+link(i+1)+'" '+(v===item?'selected':'')+'>'+(i+1)+'. '+esc(title(v))+'</option>').join('')}</select></label>
 <h1>${esc(feature?name:title(item))}</h1>
 ${feature?'<p>'+esc(lead)+'</p>':''}
 ${chapter===1&&feature?'<h2>How the generator works</h2>'+domeDiagram():''}
 <section class="readingAnswer">${answer}</section>
 ${feature?'<aside class="readExample"><h2>Worked example</h2><p>'+esc(example)+'</p></aside>':''}
 ${toolsU(id)}
 ${faqs.length?'<h2>'+(feature?'Frequently asked questions':'More questions from this unit')+'</h2>'+faqs.map(([q,a])=>'<details class="readFaq"><summary>'+esc(q)+'</summary><div>'+a+'</div></details>').join(''):''}
 <section class="readQuiz"><h2>Test your knowledge</h2><p>Try three multiple-choice questions from Unit ${chapter}. Get feedback after each answer.</p><a class="btn primary" href="#lab/${chapter}/check">Start quiz →</a></section>
 <div class="actions">${active>1?'<a class="btn" href="'+link(active-1)+'">← Previous</a>':''}${active<topics.length?'<a class="btn" href="'+link(active+1)+'">Next lesson →</a>':''}<a class="btn" href="#unit/${chapter}">Book Back Questions</a></div>
 </article>`
}
const readerCSS=document.createElement('style')
readerCSS.textContent=`
.reader{width:min(100%,820px);margin:20px auto;background:var(--paper);color:var(--ink);padding:clamp(14px,4vw,48px);border:1px solid var(--edge);border-radius:16px;line-height:1.75;overflow-wrap:anywhere;--accent:#663ba3}
.dark .reader{--accent:#c6acff}
.reader h1{font-size:clamp(27px,4vw,38px);letter-spacing:-.7px;margin:24px 0 16px}
.reader h2{font-size:22px;line-height:1.3;margin:28px 0 12px;letter-spacing:-.3px}
.reader p{font-size:17px;line-height:1.75;margin:12px 0}
.readModes,.reader .actions{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:15px 0}
.readModes b{color:var(--accent);margin-right:auto;font-size:19px}
.readPick{display:block;color:var(--muted);font-size:14px;font-weight:600}
.readPick select{display:block;width:100%;margin-top:8px;font-size:16px}
.reader .answer{background:none;border:0;padding:0}
.reader .workSteps li{line-height:1.7}
.reader .studyArt,.reader .workMath,.readingAnswer,.readFaq>div{overflow-x:auto;max-width:100%}
.reader .dome{background:white;color:#30224b;text-align:center;border:1px solid #ddd5ed;border-radius:12px;margin:18px 0;padding:8px}
.dome svg{width:min(100%,490px)}
.dome figcaption{font-size:14px;padding:8px}
.reader .readExample,.readQuiz{display:block;padding:18px;background:var(--bg);border-left:4px solid var(--accent);border-radius:8px;margin:22px 0}
.reader .readExample h2,.readQuiz h2{margin:0;color:var(--accent)}
.readFaq{border-bottom:1px solid var(--edge);padding:14px 0}
.readFaq summary{cursor:pointer;font-weight:650}
.readQuiz .primary{background:#6736a2;color:white;border:none;width:fit-content;padding:12px 24px}
@media(max-width:600px){.readModes b{width:100%}.readModes .btn{flex:1;font-size:14px;padding:10px 3px}.reader p{font-size:16px}.reader{margin-top:12px}}
@media print{.readModes,.readPick,.readQuiz,.reader .actions{display:none!important}.reader{width:100%;padding:0;border:0}.dome{break-inside:avoid}}
`
document.head.append(readerCSS)

theme();onhashchange=route;route()
