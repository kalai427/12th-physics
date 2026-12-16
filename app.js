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
const nav=[['','home','Home'],['chapters','book','Chapters'],['practice','play','Practice'],['formulas','formula','Formulas'],['saved','save','Saved']]
function route(){
clearInterval(clockU);testU=null;if(animation)pauseU()
let [p,num]=location.hash.slice(1).split('/')
if(['lab','notes','unit'].includes(p)&&(!Number.isInteger(+num)||+num<1||+num>chapters.length||(p==='notes'&&+num!==1)))p='chapters'
page=p;chapter=['lab','notes','unit'].includes(p)?+num:0;filter='All';search='';expanded.clear();dialog.close()
$('nav').innerHTML=nav.map(([url,k,name])=>'<a href="#'+url+'" class="'+((page==='unit'||page==='notes'||page==='lab'?'chapters':page)===url?'active':'')+'">'+icon(k)+name+'</a>').join('')
if(chapter&&/^#(notes|unit|lab)\/([1-9]|1[01])(\/[a-z0-9]+)*$/.test(location.hash)){state.lastUnit=location.hash.slice(1);persist()}
if(page==='lab'&&[2,3,4,5,6,7,8,9,10,11].includes(chapter))course()
else if(page==='lab')lab()
else if(page==='notes')study()
else if(page==='trends')examTrends()
else if(page==='practice')setup()
else if(page==='papers'&&num==='2021-A')solve21()
else if(page==='papers'&&/^2022-[ABM]$/.test(num))solve22(num.slice(-1))
else if(page==='papers'&&num==='2023')solve23()
else if(page==='papers'&&num==='2024')solve24()
else if(page==='papers'&&(num==='2025'||num==='2026'))solveRecent(+num)
else if(page==='papers')examPapers()
else browse()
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
main.innerHTML=(!page?'<section class="hero"><img src="atom.svg" alt=""><div class="tag">'+icon('cap')+' Class 12 &nbsp;•&nbsp; Tamil Nadu State Board</div><h1>Physics Question Bank</h1><p>Volumes I &amp; II · 689 textbook questions across 11 units.</p><div class="actions"><a href="#practice" class="btn primary">'+icon('play')+' Start practice</a><a href="#lab/1" class="btn ghost">Electrostatics →</a><a href="#formulas" class="btn ghost">'+icon('formula')+' Formula sheet</a></div></section>':'')+
(chapter<=11&&chapter?barU():chapter?'<a class="muted" href="#chapters">Chapters / Unit '+chapter+'</a>':'')+(chapter===1?notesBar():'')+
(!chapter&&(!page||page==='chapters')?`<a class="panel papersLink" href="#papers">${icon('book')}<span>Public Exam Question Papers<small>2021–2026 · Tamil &amp; English</small></span><span aria-hidden="true">→</span></a>${trendsLink}`:'')+
'<div class="row"><h2>'+title+'</h2><label class="search">'+icon('find')+'<input type="search" placeholder="'+(page==='formulas'?'Search formulas or units':'Search chapters or questions')+'" aria-label="'+(page==='formulas'?'Search formulas or units':'Search chapters or questions')+'" oninput="search=this.value.trim().toLowerCase();results()"></label></div><div class="filters"></div><div id="collection"></div><div id="results"></div>'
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
 if(!page&&!search&&filter==='All'){
 const count=bank.filter(x=>state.done.includes(x.id)).length
 $('#collection').innerHTML=`<section class="panel resume"><div><strong>${count} of ${bank.length} completed</strong><div class="muted">Marked complete or answered correctly · This browser</div></div><div class="actions">${state.lastUnit&&/^(notes|unit|lab)\/([1-9]|1[01])(\/[a-z0-9]+)*$/.test(state.lastUnit)?'<a class="btn" href="#'+state.lastUnit+'">Resume Unit '+Number(state.lastUnit.split("/")[1])+' →</a>':''}<button onclick="review()">Revision · ${state.rev.length}</button></div></section>`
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
function nextQ(){locked=false;if(at===session.length){main.innerHTML='<section class="panel"><h2>Score · '+score+' / '+at+'</h2><p>'+Math.round(score*100/at)+'% correct</p><div class="actions"><button onclick="setup()">New test</button><button onclick="review()">Revision list</button></div></section>';return}
order=["A","B","C","D"];scrollTo(0,0);quiz();$('.choice').focus({preventScroll:true})}
function answer(j){if(locked)return;locked=true;let x=session[at],ok=accepted(x,order[j]);state.tries++;if(ok){state.right++;score++}mark('rev',x.id,!ok);if(ok)mark('done',x.id,true);quiz(j);$('[role=status]').textContent=ok?'Correct':'Answer '+x.key.toUpperCase();$('.panel .primary')?.focus()}
function quiz(j){let x=session[at],ok=accepted(x,order[j])
main.innerHTML='<div class="row"><h2>Practice · '+(at+1)+' / '+session.length+'</h2><button onclick="setup()">End practice</button></div><article class="panel"><div class="meta">'+chapters[x.n-1]+' · '+sourceLabel(x)+'</div>'+promptFor(x)+'<div class="letters">'+order.map((c,i)=>'<button class="choice '+(locked?accepted(x,c)?'good':i===j?'bad':'':'')+'" '+(locked?'disabled':'')+' onclick="answer('+i+')">'+optionLabel(x,i)+'</button>').join('')+'</div>'+(locked?'<h3>'+(ok?'Correct!':'Answer · '+x.key.toUpperCase())+'</h3>'+solution(x)+'<div class="actions"><button class="primary" onclick="at++;nextQ()">'+(at+1===session.length?'View score':'Next question')+'</button></div>':'')+'</article>'}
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
theme();onhashchange=route;route()
