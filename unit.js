const ub=bank.filter(x=>x.n===1),probs=ub.filter(x=>x.kind==='Problem'),forms=ub.filter(x=>x.f),mc=ub.filter(x=>x.key)
const sections=['Study notes','Book Back Questions','Important Questions','Repeated Questions','Numericals','Derivations','Diagrams','Formula Sheet','Practice Test','Quick Revision']
const pathsU=['notes/1','unit/1',...['priority','papers','numbers','derive','visual','formula','test','quick'].map(x=>'lab/1/'+x)]
const topics=['All topics','Charge','Forces','Fields','Dipoles','Potential','Energy','Flux and Gauss’s law','Conductors and dielectrics','Capacitance','Networks','Applications']
const g=k=>guide.find(v=>v.m*100+v.n===k)
const deriv=[302,303,304,305,307,308,309,312,313,501,502,503,504,505,506,212,215,510,512].map(g)
const linkU=(i,s=sections[i])=>'<a class="btn" href="#'+pathsU[i]+'">'+s+'</a>'
const printU='<button onclick="window.print()">Print A4 / PDF</button>'
function barU(){if(chapter>=2&&chapter<=11)return courseBar();return '<div class="row barU"><a href="#lab/1">← Electrostatics</a><select aria-label="Chapter section" onchange="location.hash=this.value"><option value="lab/1">Chapter menu</option>'+sections.map((s,i)=>'<option value="'+pathsU[i]+'">'+s+'</option>').join('')+'</select></div>'}
function homeU(){
 const done=ub.filter(x=>state.done.includes(x.id)).length
 const labels=['55 answers by mark','73 textbook questions','Focus on core concepts','Compare past papers','15 guided solutions','19 step-by-step answers','20 labelled illustrations','20 cards with examples','15 MCQs · timed or untimed','Summaries and saved work']
 main.innerHTML=`<div class="row barU"><a href="#chapters">← Chapters</a><span>Volume I · Unit 01</span></div><section class="hero model"><div class="tag">CLASS 12 PHYSICS · 2026–27</div><h1>Electrostatics</h1><p>Learn. Practise. Revise. Excel.</p><div class="actions"><a class="btn primary" href="#${esc(state.lastUnit||'notes/1')}">${state.lastUnit?'Continue learning':'Study notes'} →</a><a class="btn ghost" href="#lab/1/test">Practice test</a></div><img src="atom.svg" alt=""></section>
 <div class="row"><h2>Chapter sections</h2><span>${done} of 73 questions completed</span></div><div class="grid unitTiles">${sections.map((s,i)=>`<a href="#${pathsU[i]}" class="panel"><div class="meta">${icon(['book','list','star','cap','formula','book','find','formula','play','chart'][i])} ${String(i+1).padStart(2,'0')}</div><h3>${s}</h3><span class="muted">${labels[i]}</span></a>`).join('')}</div>`
}
function toolsU(id){
 return '<div class="actions">'+[['saved','Bookmark','Saved'],['rev','Revise later','In revision'],['done','Complete','Completed ✓']].map(([k,a,b])=>`<button onclick="mark('${k}','${id}');this.textContent=state.${k}.includes('${id}')?'${b}':'${a}'">${state[k].includes(id)?b:a}</button>`).join('')+`<button onclick="memo('${id}')">My notes</button><button onclick="this.closest('.examQ,article,.sheetTile').classList.add('printMe');window.print()">Print</button></div>`
}
function memo(id){
 dialog.className='';dialog.innerHTML='<h2>Personal note</h2><textarea rows="6" aria-label="Note">'+esc(state.notes?.[id]||'')+'</textarea><p>'+(storageBlocked?'Note is temporary in this session.':'Saved in this browser.')+'</p><div class="actions"><button onclick="dialog.close()">Cancel</button><button class="primary">Save note</button></div>'
 dialog.querySelector('.primary').onclick=()=>{state.notes??={};state.notes[id]=dialog.querySelector('textarea').value;persist();dialog.close()};dialog.showModal()
}
const noteId=v=>'note-'+v.m+'-'+v.n
function topicU(){return '<select aria-label="Filter by topic" onchange="filterU(this.value)">'+topics.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select><span id="foundU" role="status"></span>'}
function filterU(t){let n=0;for(let e of document.querySelectorAll('[data-topic]')){e.hidden=+t!==0&&+e.dataset.topic!==+t;if(!e.hidden)n++}$('#foundU').textContent=n+' answers'}
function panelU(v){return `<details data-topic="${v.t}" class="examQ"><summary><span class="topicLabel">${v.m} MARKS · ${topics[v.t]}</span>${esc(v.title)}</summary><div>${noteBody(v)}${toolsU(noteId(v))}</div></details>`}
function screenU(i,desc,html){
 if(chapter>=2&&chapter<=11)return courseScreen(i,desc,html)
 const file={4:'Numericals',5:'Derivations',7:'Formulas',9:'Quick'}[i]
 if(file)html='<div class="actions"><a download class="btn" href="Unit1-'+file+'.pdf">Download A4 PDF ↓</a></div>'+html
 main.innerHTML=barU()+'<div class="uBody"><div class="row"><h2>'+sections[i]+'</h2>'+printU+'</div><p class="muted">'+desc+'</p>'+html+'</div>'}
function listU(i,n,names){
 const href=j=>'#'+pathsU[i]+'/'+((n+j+names.length)%names.length)
 return `<div class="actions pickU"><select aria-label="Select item" onchange="location.hash='${pathsU[i]}/'+this.value">${names.map((s,k)=>'<option value="'+k+'" '+(n===k?'selected':'')+'>'+(k+1)+' · '+esc(s)+'</option>').join('')}</select><a class="btn" href="${href(-1)}">← Previous</a><a class="btn" href="${href(1)}">Next →</a></div>`
}
const papersU=[
 ['Dipole potential','Same derivation · 5 marks',2022,'35(a)',2026,'34(a)','Derive the potential at a distant point due to an electric dipole.',502],
 ['Conducting spheres','Same MCQ · 1 mark',2024,'10',2026,'1','Compare the force before and after two identical positively charged spheres touch and separate.','Each sphere receives half the total charge. The increase is k(q₁ − q₂)²/(4r²). The force increases for unequal initial charges and stays unchanged for equal charges.'],
 ['Capacitance','Related concepts · 3 and 2 marks',2022,'30',2025,'16','Compare a series combination with the capacitance of square plates of side 5 cm separated by 1 mm.','Series capacitors have a common charge magnitude. Add the reciprocal capacitances. For the plates use A = 0.05² m² and d = 0.001 m. The capacitance in air is 22.1 pF.'],
 ['Dipole torque and potential','Related concepts · 1 and 5 marks',2025,'7',2026,'34(a)','The first asks for the charge from torque. The second asks for dipole potential.','For the torque calculation divide 8 N m by the product of 0.01 m, 200000 N/C and sin 30°. The answer is 8 mC. For potential, add the signed scalar potentials.']]
function refU(y,q){
 const file=y===2022?'May-2022-A':'March-'+y
 const pageNumber=({2022:{'35(a)':10,'30':9},2024:{10:5},2025:{16:7,7:3},2026:{'34(a)':9,1:2}})[y][q]
 const url='Physics-'+file+'.pdf#page='+pageNumber
 return '<a class="btn" target="_blank" rel="noopener" href="'+url+'">'+(y===2022?'May':'March')+' '+y+' · Q'+q+' ↗</a>'
}
const numData=[
 ['Electron transfer','Use the magnitude of charge.',0,'Convert 50 nC to 50 × 10⁻⁹ C. Divide by 1.6 × 10⁻¹⁹ C per electron. Count the electrons only once.'],
 ['Electric force and weight','Find the number lost by each person.',1,'One percent of 10²⁸ is 10²⁶. Multiply by e to obtain 1.6 × 10⁷ C. Square this charge and multiply by k. Divide by 60 × 9.8 N to compare with weight.'],
 ['Semicircle','Resolve each repulsion along the axes.',1,'The two end charges cancel. At 135° and 225° the vertical components cancel and each horizontal contribution is cos 45° times the single force. Add the full horizontal force at 180°.'],
 ['Earth and Moon','Equate the magnitudes of the two inverse-square forces.',1,'Cancel the common distance factor. Multiply the masses by G = 6.67 × 10⁻¹¹ in SI units and divide by k = 9 × 10⁹. Take the positive square root.'],
 ['Free-body diagrams','Draw gravity downwards on all three bodies.',2,'Start each arrow on the body. For positive charges the field force follows E. Reverse the arrow for the negative particle. Include the forces exerted by the support or spring.'],
 ['Moving electron','Resolve horizontal and vertical motion.',2,'Substitute −e for q and divide the force by m. The horizontal speed stays constant. Integrate the vertical acceleration twice using zero initial vertical velocity and displacement.'],
 ['Flux through a prism','Use the outward normal.',6,'Convert the two lengths to 0.15 m and 0.05 m. Multiply their product by 2000 N/C. Assign a negative sign to incoming flux. Apply Gauss’s law with no charge inside.'],
 ['Potential graphs','Take the negative slope on each interval.',5,'Divide successive voltage changes by −0.2 m in the first plot and by −1 cm in the second. The field is constant on each straight segment. Keep the two sets of units separate.'],
 ['Breakdown voltage','Use the magnitude of the potential gradient.',5,'For a uniform field multiply the breakdown field by 0.0006 m and then by 0.001 m. Increasing the distance increases the required voltage proportionally.'],
 ['Energy change','Calculate the two scalar potentials before multiplying by the moving charge.',11,'Use Pythagoras for B. The two potentials are about 2.4 × 10⁶ V and 1.842 × 10⁶ V. Multiply their difference by −2 × 10⁻⁶ C.'],
 ['Capacitor networks','Identify the two measurement terminals before grouping the paths.',307,'For parallel sections add directly. For a series pair divide the product by the sum. Across PQ follow the paths through R and S. Across RS use P and Q. The extra diagonal is parallel in the last part.'],
 ['Flight times','Start with zero speed. Use the field magnitude V/d.',2,'The gap is 0.001 m. Divide 5 V by the gap. Multiply the field by e, then divide by each mass. Take the square root of twice the gap divided by acceleration. For a neutron substitute g.'],
 ['Cloud potential','Treat the field as uniform.',5,'Multiply 3 × 10⁶ V/m by 1000 m. Multiply the resulting voltage by 25 C. This is work at a stated voltage, so do not use the capacitor charging factor of one half.'],
 ['Series and parallel','Reduce the middle parallel group first.',18,'6 μF and 2 μF add to 8 μF. Three equal series sections split 9 V into thirds. Multiply each capacitance by 3 V for charge, then multiply each charge by 1.5 V for energy.'],
 ['Partial dielectric','Identify which pieces share the same potential.',17,'For P each branch has half the area. Add C₀/2 and KC₀/2. For Q each layer has half the spacing. Combine 2C₀ and 2KC₀ in series. Check that K = 1 restores C₀.']]
function numArt(n){return numMath[n].map(([w,h,p])=>'<div class="workMath"><svg role="img" aria-label="'+numData[n][0]+' calculation" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><path fill="currentColor" d="'+p+'"/></svg></div>').join('')}
function workU(n,isNum){
 let v=deriv[n],x=probs[n],d=numData[n],steps=isNum?[['Hint',d[1]],['Formula',n===4?'<p>Electric force F = qE, weight W = mg and spring force magnitude F = kx.</p>':n===11?'<p>Use E = V/d, a = eE/m and t = √(2d/a).</p>':d[2]===307?noteBody(g(307)):formulaBox(forms[d[2]])],['Substitution and reasoning',d[3]+numArt(n)],['Answer',esc(x.answer)]]:v.steps.map(t=>[t.title,workedSteps({steps:[t]})])
 return `<article class="panel solve"><h3>${esc(isNum?x.q:v.title)}</h3>${isNum?sketch(x.id):v.art?'<div class="studyArt">'+v.art+'</div>':''}
 <div class="actions">${isNum?'<button onclick="revealU(1)">Hint</button><button onclick="revealU(2)">Formula</button>':'<button onclick="revealU(1)">Step by step</button><button onclick="revealU(-1)">Recall</button>'}<button onclick="revealU(99)">${isNum?'Full solution':'Learn'}</button><button class="primary" id="nextU" onclick="nextU()">Reveal next step</button></div>
 ${steps.map(([h,b],i)=>'<details class="examQ partU"><summary>'+(i+1)+' · '+h+'</summary><div>'+b+'</div></details>').join('')}${toolsU(isNum?x.id:noteId(v))}</article>`
}
function revealU(n){document.querySelectorAll('.partU').forEach((d,j)=>{d.open=j<n;d.hidden=n>=0&&j>=n});$('#nextU').hidden=n<0||n>=document.querySelectorAll('.partU').length}
function nextU(){const d=[...document.querySelectorAll('.partU')];let next=d.findIndex(x=>!x.open);revealU(next<0?99:next+1)}

const examples=[
 ['Quantisation','Five extra electrons give −8 × 10⁻¹⁹ C.'],
 ['Coulomb force','Two +1 μC charges 0.3 m apart repel with 0.10 N.'],
 ['Field strength','A 2 μC test charge feeling 0.01 N gives 5000 N/C.'],
 ['Dipole moment','For 2 μC and 4 mm, p = 8 × 10⁻⁹ C m.'],
 ['Several charges','+1 C at 2 m and −1 C at 1 m give 1 C m along +x.'],
 ['Potential gradient','A drop of 6 V over 0.3 m gives 20 V/m.'],
 ['Flux','50 N/C normal to 0.2 m² gives 10 N m²/C.'],
 ['Energy density','A field of 1000 V/m in vacuum stores 4.43 μJ/m³.'],
 ['Capacitance','24 μC at 12 V gives 2 μF.'],
 ['Dipole fields','For p = 1 nC m at 1 m in the far field, the axial and equatorial magnitudes are 18 and 9 N/C.'],
 ['Torque','2 μC m in 100 N/C at 90° gives 2 × 10⁻⁴ N m.'],
 ['Point potential','At 0.3 m from −1 nC the potential is −30 V.'],
 ['Dipole potential','At 90° the two distances agree and V = 0.'],
 ['Dipole energy','Reversing a parallel dipole costs 2pE.'],
 ['Gauss’s law','8.85 pC enclosed gives about 1 N m²/C of net flux.'],
 ['Line charge','1 nC/m at 0.1 m gives about 180 N/C.'],
 ['Plane sheet','17.7 pC/m² on an insulating sheet gives about 1 N/C.'],
 ['Parallel plates','0.01 m² plates separated by 1 mm in vacuum give 88.5 pF.'],
 ['Stored energy','2 μF at 10 V stores 100 μJ.'],
 ['Dielectrics','With K = 4 and fixed charge, the energy falls to one quarter.']]
const pictures=['Attraction and repulsion','Coulomb’s law','Field lines','Superposition','Electric dipole','Axial and equatorial fields','Dipole torque','Equipotentials','Electric flux','Gaussian surface','Line charge','Infinite sheet','Spherical shell','Electrostatic induction','Shielding','Parallel plates','Series and parallel','Polarisation','Van de Graaff generator','Lightning conductor']
const refs=[508,508,509,203,502,501,308,211,214,222,503,504,505,511,510,304,307,512,507,314]
const slide={1:['Distance (cm)',10,40,20],6:['Angle (degrees)',0,180,45],8:['Angle to normal (degrees)',0,180,30],15:['Plate spacing (mm)',1,7,4],17:['Relative permittivity',1,8,3]}
let animation
function drawU(i,z){
 let v=g(refs[i]),a=z*Math.PI/180
 if(i===15)return capacitor(z)
 if(v.art&&!slide[i])return v.art
 const L=(x,y,u,w,c='#265ec5')=>`<path d="M${x} ${y}L${u} ${w}" stroke="${c}" stroke-width="2.5"/>`,T=(x,y,t)=>`<text x="${x}" y="${y}" font-size="15" text-anchor="middle" fill="#142952">${t}</text>`,C=(x,y,r,fill='none')=>`<circle cx="${x}" cy="${y}" r="${r}" stroke="#2258aa" fill="${fill}"/>`,A=(x,y,u,w,c)=>L(x,y,u,w,c)+[-.5,.5].map(b=>{let k=Math.atan2(w-y,u-x)+b;return L(u,w,u-9*Math.cos(k),w-9*Math.sin(k),c)}).join(''),Q=(x,y,p)=>C(x,y,16,p?'#ffb194':'#aad8ff')+T(x,y+5,p?'+':'−')
 let s='',msg='',x=64*Math.cos(a),y=64*Math.sin(a)
 if(i===1){let d=3*z,l=240-d,r=240+d,f=6000/z**2;s=Q(l,100,1)+Q(r,100,1)+A(l-16,100,l-27-f,100)+A(r+16,100,r+27+f,100)+T(240,50,z+' cm');msg='Two +1 μC charges · '+(90/z**2).toFixed(3)+' N'}
 if(i===3)s=A(150,160,150,42)+A(150,160,268,160)+A(150,160,268,42,'green')+T(125,94,'E₀')+T(214,183,'E₀')+T(298,34,'√2 E₀')
 if(i===6){s=A(25,25,115,25)+T(70,17,'E')+L(240-x,105+y,240+x,105-y)+A(240-x,105+y,146-x,105+y)+A(240+x,105-y,334+x,105-y)+Q(240-x,105+y,0)+Q(240+x,105-y,1);msg=z+'° · τ / (pE) = '+Math.sin(a).toFixed(2)}
 if(i===7||i===9)s=(i===7?[35,55,85]:[80]).map(r=>C(240,100,r)).join('')+Q(240,100,1)+A(260,100,391,100)+T(410,105,'E')+T(82,105,i===7?'V = kq/r':'Φ = q/ε₀')
 if(i===8){s=A(42,100,417,100)+T(435,105,'E')+L(240-y,100-x,240+y,100+x,'red')+A(240,100,240+x,100-y,'green')+T(240+x,85-y,'n');msg='E = 100 N/C · A = 0.1 m² · θ = '+z+'° · Φ = '+(10*Math.cos(a)).toFixed(2)+' N m²/C'}
 if(i===17){s=L(90,35,90,165,'red')+L(390,35,390,165)+T(60,105,'+Q')+T(420,105,'−Q')+A(120,70,360,70)+T(240,52,'Applied field')+(z>1?A(360,128,120+240/z,128,'green')+T(240,155,'Opposing field'):'');msg='K = '+z+' · Fixed charge · E / E₀ = '+(1/z).toFixed(3)}
 if(i===19)s='<path d="M130 163V85L220 40L310 85V163Z" fill="#e7eeff" stroke="#24477c"/>'+L(220,12,220,40)+L(220,40,320,85)+L(320,85,320,171)+L(296,171,344,171)+L(304,179,336,179)+L(312,187,328,187)+T(157,27,'Terminal')+T(396,110,'Conductor')+T(387,173,'Earth')
 return '<svg viewBox="0 0 480 200" role="img" aria-label="'+pictures[i]+'">'+s+'</svg><b>'+msg+'</b>'
}
function pauseU(){clearInterval(animation);animation=null;if($('#playU'))$('#playU').textContent='Play'}
function animateU(i){
 if(animation)return pauseU()
 let input=$('#rangeU'),dir=1;$('#playU').textContent='Pause'
 animation=setInterval(()=>{if(+input.value>=+input.max)dir=-1;if(+input.value<=+input.min)dir=1;input.value=+input.value+dir;$('#drawingU').innerHTML=drawU(i,+input.value)},Math.max(50,5500/(input.max-input.min)))
}
function visualU(n){
 let [label,min,max,z]=slide[n]||[]
 screenU(6,'Choose a diagram and practise the labels.',listU(6,n,pictures)+`<article class="panel"><h3>${pictures[n]}</h3><div id="drawingU">${drawU(n,z)}</div>${label?`<label>${label}<input type="range" id="rangeU" min="${min}" max="${max}" value="${z}" oninput="pauseU();$('#drawingU').innerHTML=drawU(${n},+this.value)"></label><button id="playU" onclick="animateU(${n})">Play</button><button onclick="pauseU();$('#rangeU').value=${z};$('#drawingU').innerHTML=drawU(${n},${z})">Reset</button>`:''}<button onclick="$('#drawingU').classList.toggle('nolabel')">Toggle labels</button><button onclick="this.closest('article').classList.toggle('largeU')">Enlarge / restore</button>${workedSteps(g(refs[n]))}</article>`)
 if(label&&!matchMedia('(prefers-reduced-motion: reduce)').matches)animateU(n)
}
let testU,clockU
function unitMC(){return bank.filter(x=>x.n===chapter&&x.kind==='MCQ')}
function startU(){
 let count=+$('#countU').value,mins=+$('#timeU').value
 testU={qs:shuffle(unitMC().filter(x=>count||state.rev.includes(x.id))).slice(0,count||15),instant:$('#modeU').value==='Practice',answers:{},flags:{},until:mins?Date.now()+60000*mins:0}
 quizU(0)
 if(mins)clockU=setInterval(()=>{let sec=Math.ceil((testU.until-Date.now())/1000);if(sec<=0)return endU();$('#timerU').textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')},500)
}
function quizU(i){
 const same=testU.current===i
 testU.current=i
 let {qs,answers,flags,instant}=testU,x=qs[i],p=answers[i],shown=instant&&p!=null
 main.innerHTML=barU()+`<article class="panel uBody"><div class="row"><strong>Question ${i+1} / ${qs.length}</strong><b id="timerU"></b></div><progress aria-label="Questions answered" max="${qs.length}" value="${Object.keys(answers).length}"></progress><h3>${esc(x.q)}</h3>${sketch(x.id)}<div class="letters">${x.options.map((_,j)=>`<button class="choice ${shown?(j===x.key.charCodeAt()-97?'good':j===p?'bad':''):p===j?'selected':''}" aria-pressed="${p===j}" onclick="testU.answers[${i}]=${j};quizU(${i})" ${shown?'disabled':''}>${optionLabel(x,j)}</button>`).join('')}</div>${shown?'<strong>'+(p===x.key.charCodeAt()-97?'Correct':'Review this answer')+'</strong>'+solution(x):''}
 <div class="actions"><button onclick="testU.flags[${i}]=!testU.flags[${i}];quizU(${i})">${flags[i]?'Unflag':'Flag for review'}</button>${i<qs.length-1?'<button class="primary" onclick="quizU('+(i+1)+')">Next →</button>':''}<button onclick="if(confirm('Submit with ${qs.length-Object.keys(answers).length} unanswered?'))endU()">Submit</button></div>
 <div class="actions">${qs.map((_,j)=>`<button class="${i===j?'primary':''}" onclick="quizU(${j})">${j+1}${flags[j]?' ⚑':answers[j]!=null?' •':''}</button>`).join('')}</div></article>`
 if(!same){scrollTo(0,0);main.focus({preventScroll:true})}
 else if(shown){$('[role=status]').textContent=p===x.key.charCodeAt()-97?'Correct':'Review this answer';$('.uBody .actions button').focus()}
 else if(p!=null)document.querySelectorAll('.choice')[p].focus()
}
function endU(){
 if(!testU)return
 clearInterval(clockU)
 let {qs,answers,flags}=testU,total=0
 let rows=qs.map((x,i)=>{let p=answers[i],ok=p===x.key.charCodeAt()-97
 if(p!=null){state.tries++;if(ok){state.right++;total++;mark('done',x.id,true)}}
 mark('rev',x.id,!ok||!!flags[i])
 return '<details class="examQ" '+(ok?'':'open')+'><summary>'+(ok?'Correct':'Review')+' · '+esc(x.q)+'</summary><div>Your choice · '+(p==null?'Skipped':esc(x.options[p]))+solution(x)+'</div></details>'}).join('')
 const historyKey=chapter===1?'unitTests':'unitTests'+chapter;state[historyKey]??=[];state[historyKey].push(total+' / '+qs.length);persist();testU=null
 screenU(8,'Missed, skipped and flagged questions are in Quick Revision.','<h2>Score · '+total+' / '+qs.length+'</h2><div class="actions"><button onclick="lab()">New test</button>'+(chapter===1?linkU(9):'<a class="btn" href="#'+courseUrl(9)+'">Quick Revision</a>')+'</div>'+rows);scrollTo(0,0)
}
function quickU(i){
 let saved=guide.filter(v=>['saved','rev'].some(k=>state[k].includes(noteId(v)))||state.notes?.[noteId(v)])
 let marked=ub.filter(x=>state.saved.includes(x.id)||state.rev.includes(x.id)||state.notes?.[x.id])
 screenU(9,'Choose a study window. Longer sessions add recall, derivations and practice.',`<div class="actions">${['5 minutes','15 minutes','30 minutes','Final day'].map((s,j)=>'<a class="btn '+(i===j?'primary':'')+'" href="#lab/1/quick/'+j+'">'+s+'</a>').join('')}<button onclick="$('#myU').scrollIntoView()">My revision list</button></div>
 <article class="panel recapU"><h3>Electrostatics · essentials</h3><p>e ≈ 1.60 × 10⁻¹⁹ C · ε₀ ≈ 8.85 × 10⁻¹² F/m · k ≈ 9 × 10⁹ N m²/C²</p>${[0,1,5,10,14,18].map(j=>'<section><strong>'+examples[j][0]+'</strong>'+formulaBox(forms[j])+'</section>').join('')}</article>
 ${[204,222,308,307,501,502,505,506,507].slice(0,[0,4,7,9][i]).map(k=>panelU(g(k))).join('')}${i>1?linkU(8):''}
 <h2 id="myU">My revision list</h2><p>Bookmarks, personal notes and flagged questions in this browser.</p>
 ${saved.map(v=>panelU(v)+'<p>'+esc(state.notes?.[noteId(v)]||'')+'</p>').join('')}${marked.map(x=>'<details class="examQ"><summary>'+esc(x.q)+'</summary><div>'+solution(x)+'<p>'+esc(state.notes?.[x.id]||'')+'</p>'+toolsU(x.id)+'</div></details>').join('')}${saved.length+marked.length?'':'<p>Bookmark a question to review it here.</p>'}`)
}
function lab(){
 let path=location.hash.split('/'),i=pathsU.indexOf('lab/1/'+path[2]),n=Math.max(0,Math.min(parseInt(path[3])||0,({4:14,5:18,6:19,9:3})[i]||0))
 if(i<2)return homeU()
 if(i===2)screenU(i,'Selected for core principles, derivations and diagram practice. These are study priorities, not predictions.', '<div class="actions">'+topicU()+linkU(4)+'</div>'+[201,204,211,222,303,306,307,308,305,501,502,503,504,505,506,507,511].map(k=>panelU(g(k))).join(''))
 if(i===3)screenU(i,'Selected comparisons from four public exam sessions. Open a source to check the paper.',papersU.map(([t,b,y,q,z,k,p,a])=>`<article class="panel"><span class="topicLabel">${b}</span><h3>${t}</h3><div class="actions">${refU(y,q)}${refU(z,k)}</div><p>${p}</p><details class="examQ"><summary>Review answer</summary><div>${typeof a==='string'?a:noteBody(g(a))}</div></details></article>`).join(''))
 if(i===4||i===5){screenU(i,i===4?'Try the problem first. Reveal a hint or move through the calculation.':'Read the complete derivation, step through it or recall each step from its heading.',listU(i,n,i===4?numData.map(d=>d[0]):deriv.map(v=>v.title))+workU(n,i===4)+(i===4?'<a class="btn" href="#lab/1/numbers/'+[1,2,0,1,5,11,7,6,12,7,13,5,8,14,10][n]+'">Try a related problem →</a>':''));revealU(i===4?0:99)}
 if(i===6)visualU(n)
 if(i===7)electroSheet()
 if(i===8)screenU(i,'Practice gives immediate feedback. Test mode shows answers on submission.',`<article class="panel actions"><label>Mode <select id="modeU"><option>Practice</option><option>Test</option></select></label><label>Questions <select id="countU">${[5,10,15].filter(n=>n<=unitMC().length).map(n=>'<option>'+n+'</option>').join('')}${unitMC().some(x=>state.rev.includes(x.id))?'<option value="0">Revision list</option>':''}</select></label><label>Time <select id="timeU"><option value="0">Untimed</option><option value="5">5 min</option><option value="10">10 min</option><option value="15">15 min</option></select></label><button class="primary" onclick="startU()">Start test →</button></article>${state[chapter===1?"unitTests":"unitTests"+chapter]?.length?'<p>Recent scores · '+state[chapter===1?"unitTests":"unitTests"+chapter].slice(-5).join(' · ')+'</p>':''}`)
 if(i===9)quickU(n)
}
function flashU(){
 let j=Math.floor(Math.random()*20);dialog.className=''
 dialog.innerHTML='<h2>'+examples[j][0]+'</h2><details class="examQ"><summary>Reveal formula</summary>'+formulaBox(forms[j])+'</details><div class="actions"><button onclick="dialog.close()">Close</button><button onclick="flashU()">Next card</button></div>'
 if(!dialog.open)dialog.showModal()
}
window.addEventListener('beforeprint',()=>{document.querySelectorAll('main details').forEach(d=>{if(!d.open){d.dataset.closed=1;d.open=true}if(d.hidden&&d.classList.contains('partU')){d.dataset.hidden=1;d.hidden=false}})})
window.addEventListener('afterprint',()=>{document.querySelectorAll('main details').forEach(d=>{if(d.dataset.closed)d.open=false;if(d.dataset.hidden)d.hidden=true;delete d.dataset.closed;delete d.dataset.hidden});document.querySelectorAll('.printMe').forEach(el=>el.classList.remove('printMe'))})

